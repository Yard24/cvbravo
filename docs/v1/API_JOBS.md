# Contrats API et orchestration — étape 009
Proposition versionnée /api/v1, non endpoints déployés. JSON UTF-8, identifiants UUID, dates ISO UTC, pagination par curseur. Session vérifiée côté serveur, propriétaire déduit de la session jamais du corps. Validation stricte des entrées et références privées. Réponses succès {data, requestId}, erreurs {error:{code,message,retryable},requestId}. 400 entrée invalide, 401 session absente, 404 ressource absente ou inaccessible, 409 conflit, 413 taille, 429 quota, 503 indisponibilité. Aucun détail interne ou donnée personnelle dans erreurs/logs. Mutations asynchrones 202 avec jobId et resourceId ; Idempotency-Key obligatoire pour mutations à effet externe, portée propriétaire/opération, empreinte du corps, conflit si réutilisée avec corps différent.

| Méthode et route | Entrée → résultat | Contrôle |
|---|---|---|
| POST /documents | upload privé autorisé → documentId, jobId | taille/MIME/hash, quota |
| GET /documents/:id | → état extraction, avertissements | propriétaire |
| GET /profile | → faits, preuves, révision | propriétaire |
| PATCH /profile | révision attendue, modifications → nouvelle révision | concurrence optimiste |
| GET /questions | → questions utiles regroupées | déduplication, priorité |
| POST /questions/:id/answers | réponse, révision → answerId | pas de confirmation implicite |
| GET /matches | curseur, filtres facultatifs → scores, raisons, blocages | profil courant, offres actives |
| POST /applications | offerId → dossier brouillon, jobId | unicité candidat/offre |
| GET /applications/:id | → dossier, pièces, état, preuves | propriétaire |
| POST /applications/:id/prepare | révision → jobId | pas de soumission |
| POST /applications/:id/authorize | version dossier, scope, expiry → consentId | confirmation explicite |
| POST /applications/:id/submit | consentId, version dossier → jobId | mandat valide, éligibilité, dossier figé |
| POST /consents/:id/revoke | → revokedAt | bloque nouvelles tentatives |
| GET /jobs/:id | → état, progression, erreur publique | propriétaire |
| POST /webhooks/whatsapp | événement fournisseur → accusé | signature sur corps brut, anti-rejeu, identité liée |
| POST /admin/sources/:id/collect | → jobId | rôle admin, source autorisée |

Routes proposées : pas de changement des routes existantes avant migration. Les uploads volumineux utilisent URL signée courte et finalisation vérifiée ; aucun téléchargement arbitraire de URL candidat. Les webhooks ne font pas de traitement long ; stockage durable de l'événement avant accusé. Consentement WhatsApp distinct du mandat de candidature.

## Graphe de tâches
document.finalized → extract → evidence → profile.reconcile → career.discover → match.profile.
offer.collect → offer.normalize → offer.upsert → match.offer (par lots, offres actives).
match pertinent → application.prepare (si préférence/mandat de préparation) → cv.adapt + letter.generate + requirements.check → dossier.ready ou needs_input.
Réponse utile → profile.reconcile ou requirements.check ; ne pas répéter les questions résolues.
Dossier autorisé → submission.dispatch → receipt.reconcile. Aucun envoi sur simple score ou ouverture de lien.

## File durable
États queued, running, retry_wait, succeeded, failed, cancelled, needs_review. Job contient kind, owner, resource reference, revision, idempotency key, attempts, next_run_at, lease_until, lease_token. Claim atomique avec verrou de ligne et SKIP LOCKED ou équivalent ; lease expirée récupérable, token vérifié pour finalisation et heartbeat. Outbox transactionnelle pour déclencher les tâches après commit métier. Déduplication unique par kind/owner/resource/revision ; traitements réentrants, résultats écrits transactionnellement. Workers limités par fournisseur et propriétaire, équité et backpressure. Proposition initiale : 5 tentatives pour erreurs transitoires, backoff exponentiel avec jitter et plafond 1h ; respecter Retry-After. Erreurs permanentes sans retry. Dead-letter et reprise admin journalisée. Aucun retry aveugle d'une soumission au résultat incertain : réconciliation ou revue humaine, même clé fournisseur si supportée. Révocation vérifiée juste avant effet externe ; une action déjà engagée peut ne pas être annulable.

## Automatisation et sécurité
Collecte mutualisée, matching incrémental sur révisions profil/offre, pas de scan complet systématique. Préférences métier facultatives. Questions seulement si utiles, bloquantes pour une offre pertinente ou nécessaires à la fidélité ; notifications regroupées et consenties. Pas de candidature inventée, pas de pièce fabriquée. Les adaptateurs fournisseurs restent abstraits, pas de coût engagé. Observabilité : compteurs, latence, âge file, retries, erreurs, identifiant de corrélation sans contenu CV. Tests synthétiques : isolation A/B, idempotence, concurrence claim, lease expirée, révocation, webhook invalide/dupliqué, échec partiel, soumission incertaine, absence de poste cible. Contrats à implémenter et tester ultérieurement ; aucune garantie de débit ni de disponibilité externe.
