# Modèle de données cible — étape 008
Proposition logique, non migration exécutée. UUID pour identités, timestamps UTC, propriétaire explicite sur chaque agrégat privé. Les noms ci-dessous sont logiques et ne constituent pas encore des noms SQL définitifs.

| Entité | Relations et attributs essentiels | Invariant |
|---|---|---|
| Candidate | 1:1 auth user, locale, pays facultatif | identité distincte des hypothèses métier |
| Preference | candidate, mobilité, pays, contrats, langues, métiers facultatifs | absence de préférence ne bloque pas |
| SourceDocument | candidate, storage key, MIME, hash, extraction status | objet privé, déduplication par propriétaire et hash |
| Extraction | document, moteur/version, texte, warnings | version immuable |
| Fact | candidate, type, valeur structurée, état proposé/confirmé/rejeté | jamais de fait inventé |
| Evidence | fact, extraction, page, offsets, extrait | provenance vérifiable, plusieurs preuves possibles |
| Question | candidate, fact/offer facultatif, fingerprint, priorité, état | une question ouverte par empreinte et propriétaire |
| Answer | question, canal, valeur, date, validation | réponse réutilisable, pas de confirmation implicite |
| CareerHypothesis | candidate, occupation code, score, evidence IDs, model version | distinct des faits, plusieurs métiers possibles |
| CVVersion | candidate, parent, fact snapshot, template version, mode, offer facultative | versions immuables, rendu reproductible |
| TemplateVersion | template, version, layout schema, assets license | version publiée immuable |
| OfferSource | URL, pays, autorisation, cadence, statut | collecte uniquement autorisée |
| Offer | source, external ID, canonical URL, fingerprint, dates, requirements | déduplication, expiration explicite ou inconnue |
| Match | candidate, offer, profile revision, algorithm version, score, reasons, blockers | unicité par révision et version ; score non synonyme d'éligibilité |
| Application | candidate, offer, match, status | unique candidat/offre ; transitions contrôlées |
| ApplicationArtifact | application, CV version/lettre/pièce, hash, version | chaque dossier fige ses versions |
| Consent | candidate, scope, channel, granted/revoked, expiry, policy version | mandat vérifié au moment de soumettre |
| SubmissionAttempt | application, consent, idempotency key, channel, result, receipt | aucune confirmation sans preuve |
| Conversation | candidate, channel, verified external identity, consent | identité WhatsApp vérifiée avant liaison |
| Message | conversation, provider message ID, direction, question facultative | déduplication webhook, accès privé |
| Job | owner facultatif, kind, payload reference, idempotency key, attempts, lease, next run, status | reprise bornée, pas de CV brut dans logs |
| AuditEvent | actor, action, resource reference, timestamp, outcome | journal minimisé, accès restreint |

## Relations et isolation
Toutes les références privées entre agrégats doivent garantir le même propriétaire par FK composite (owner_id,id) ou contrôle transactionnel équivalent. RLS propriétaire par défaut, accès équipe limité au besoin métier et journalisé. Les offres et modèles publiés sont des ressources partagées ; aucun profil candidat n'est partagé avec elles. Les workers ne reçoivent que des références et des droits minimaux. Les secrets restent hors des tables exposées. Index : propriétaire/date, offres source/external ID et expiration, matches propriétaire/offre, jobs status/next_run, messages provider ID. Les données personnelles ne figurent pas dans les clés d'idempotence.

## Cycle de candidature
brouillon → prêt → autorisé → soumis → confirmé ; échec récupérable, entretien et clôture selon événements. Autorisé exige mandat explicite non révoqué et dossier complet ; soumis exige tentative réelle ; confirmé exige reçu ou preuve externe. Ouverture de lien = événement de navigation uniquement. Une révocation bloque toute nouvelle tentative.

## Correspondance avec V0
bd_profiles → Candidate ; bd_documents → SourceDocument ; bd_cvs → CVVersion historique (sans prétendre disposer de provenance) ; bd_job_sources/offers → OfferSource/Offer ; bd_job_matches → Match historique ; bd_applications → Application ; bd_ai_jobs → Job historique ; bd_notifications → événements de notification. Commandes/paiements restent séparés. Ne pas transformer les statuts historiques en preuve de soumission. Les faits extraits de V0 restent proposés jusqu'à validation ou preuve suffisante.

## Migration et confidentialité
Ajouter les nouvelles structures en preview isolée, backfill idempotent par lots, vérifier comptes/relations et absence de références croisées, double lecture temporaire, bascule contrôlée, rollback par feature flag sans suppression V0. Politique de conservation à définir par catégorie ; export et suppression incluent documents, messages et dérivés, avec exceptions légales documentées. Aucun délai arbitraire ni fournisseur WhatsApp/IA choisi ici. Tests synthétiques obligatoires : isolation A/B, révocation, déduplication, reprise job, version CV et suppression. Les contrats API et SQL détaillés relèvent des étapes 009/010 et migrations ultérieures.
