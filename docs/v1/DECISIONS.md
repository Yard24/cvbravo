# Décisions
- Validé par propriétaire : préserver V0, construire V1 ambitieuse, avancer sans demander validation à chaque micro-étape, documenter 100 étapes.
- Organisation retenue : archive/v0, develop/v1, main inchangée ; GitHub référentiel permanent, Vercel preview avant production.
- Propositions à confirmer : identité bleu nuit/émeraude, noms modules, architecture workers et fournisseurs, objectifs de catalogue et couverture, maintien secondaire des autres services.
- Défaut constaté : candidature marquée envoyée lors de l'ouverture du lien ; à corriger.
- Dépôt public : ne jamais y stocker données candidats, secrets ou documents personnels.
- Sauvegarde Git du code ne constitue pas une sauvegarde de la base ou du stockage ; prévoir stratégie distincte autorisée.
- Décision propriétaire : automatisation maximale et sollicitation minimale ; ne pas demander systématiquement le poste visé, proposer les offres compatibles avec le profil. Préférences facultatives et questions ciblées uniquement.

- Proposition technique 008 : modèle canonique séparant faits, preuves, hypothèses métier, versions et consentements ; références privées cohérentes par propriétaire. Migration additive en preview, choix SQL et fournisseurs à confirmer aux étapes suivantes.

- Proposition 009 : API versionnée, outbox transactionnelle, jobs à lease et retries bornés ; réconciliation obligatoire avant nouvelle tentative de soumission incertaine. Paramètres de retry provisoires, fournisseur non choisi.

- Étapes 010/011 : migration additive avec portes de recette et palette nuit/émeraude provisoire intégrée au CSS existant ; thème système conservé. Aucun déploiement ni validation visuelle finale.

- 012/013 : composants React natifs réutilisables, navigation CV/emploi prioritaire, services secondaires conservés ; recette mobile/clavier différée à 020.

- 014–017 : accueil carrière, nom/téléphone facultatifs à l'inscription, import avant choix du modèle, services secondaires conservés ; aucune promesse de bot WhatsApp actif.

- 018–020 : filtres sur métadonnées réelles, bibliothèque en lecture/téléchargement uniquement, pas de suppression avant politique de conservation ; recette navigateur obligatoire avant clôture 020.

- 020–021 : smoke Chromium sur trois largeurs, Playwright version épinglée installé en CI ; validation extension et taille partagée, pas de garantie MIME/signature. Garder 020 ouvert jusqu'à recette.

- 022–025 : préserver source normalisée et séparateurs de pages ; signatures préliminaires ne remplacent pas validation complète. OCR scan PDF et extraction médias Word restent ouverts ; ne pas déclarer fidélité intégrale.

- OCR PDF : fallback local pour PDF sans texte, limite provisoire 10 pages, 2000 px ; pas de service OCR payant ajouté. Texte OCR non attesté et à vérifier ; PDF mixtes non couverts.

- PDF mixtes : OCR uniquement pages sans texte, texte natif prioritaire ; limite dix pages OCR, pages blanches à traiter. Word : signaler médias non extraits sans prétendre les avoir reconnus.

- 026–030 : maximum cinq questions proposées, facultatives, sans poste cible ni contact obligatoire ; réponses limitées aux champs autorisés, autres corrections dans éditeur. Pas de persistance de provenance annoncée.

- 031–035 : poursuivre sans attendre recette humaine, distinguer code intégré, tests automatiques et recette. Moteur déclaratif opt-in, trois styles provisoires, photo locale uniquement, pagination CSS non garantie. Aucun remplacement du rendu existant avant validation.

- Références utilisateur : neuf CV, un visuel publicitaire exclu du comptage. 20 variantes par famille, sans reproduction exacte ni données personnelles des références. Aucun indicateur graphique de niveau ; texte explicite uniquement. Version linéaire ATS proposée sans garantie universelle. Les modèles historiques restent à harmoniser.

- Exigence propriétaire : finition premium comparable aux références, neuf compositions maîtres distinctes puis vingt variantes chacune. Les configurations ne valent pas modèles validés. Suggestions sectorielles non contraignantes ; mode linéaire et sans photo par défaut, pas de règles pays inventées. Recette humaine différée.

- Studio 041–045 : prototype privé sans persistance, réorganisation intra-section, aperçu A4 à 96 dpi approximatif, avertissement sans troncature. Pas de garantie impression ; sauvegarde et versions à intégrer ensuite.

- Exports : première version linéaire textuelle, impression native navigateur et DOCX minimal ; pas de prétention de fidélité graphique premium. Historique limité à la session pour éviter stockage local persistant de données privées. PNG et persistance durable à compléter.

- Assistant : consentements séparés par finalité, refus par défaut, questions différables, session locale expérimentale. Aucun fournisseur externe choisi ni appel payant. Consentement local non suffisant pour candidature réelle ; persistance et contrôle serveur requis.

- WhatsApp : Cloud API officielle envisagée, secrets serveur WHATSAPP_VERIFY_TOKEN, WHATSAPP_APP_SECRET, WHATSAPP_PHONE_ID. Aucun compte activé. Refus de confirmer réception avant persistance durable ; plafond webhook provisoire 256 Kio. Règles de notification à vérifier auprès du fournisseur avant activation ; STOP doit être persisté avant tout envoi.

- Collecte : sources candidates non autorisées par défaut dans le nouveau registre ; vérifier droits et quotas avant activation. Déduplication prudente par URL sans paramètres publicitaires, pas de fusion sur seul titre. Registre et provenance durable restent à raccorder ; cron historique conservé.

- Offres : ne pas déduire expiration de la seule ancienneté ; erreur temporaire = état inconnu. Index local limité aux résultats chargés ; couverture inconnue si pays absent. Reprise exponentielle provisoire, non raccordée au cron ; pas de fréquence supplémentaire activée.

- Matching : préférences facultatives et départage secondaire, score lexical provisoire non probabiliste, exigences inconnues à vérifier avant soumission. Adaptation initiale limitée à l'ordre des compétences, sans modifier les faits ni la chronologie. Aucun changement du moteur serveur historique.

- Dossier : génération déterministe sans faits nouveaux, documents approuvés et appartenant au candidat uniquement. Autorisation spécifique à l'offre et à la révision, contrôle serveur transactionnel à implémenter. Aucune relance automatique après tentative incertaine ; reçu nécessaire pour confirmer. Revue préalable provisoire, mandat automatique futur à définir.

- Confidentialité : permissions minimales, accès staff assigné proposé pour nouveaux dossiers, journal sans contenu personnel, durée de rétention à valider. Helpers non raccordés aux contrôles serveur existants ; aucune suppression automatique ni migration activée.

- Supervision 089 : classification pure des snapshots et compteurs agrégés sans identifiants exposés ; aucune relance automatique, aucun accès à une file distante. Intégration durable et interface à compléter.

## 2026-12-15 — Intégration de develop/v1 dans le site public (autorisée par le propriétaire)
- Le propriétaire confie la suite du développement à un seul agent et autorise la mise en production du lot.
- Conservé et déjà branché : lecture des PDF scannés (OCR navigateur, 10 pages), contrôle de format et de signature des fichiers, notes d'extraction Word, collecte RSS durcie (HTTPS seul, taille et délai bornés, dédoublonnage), page Mes documents, garde d'accès admin dans le middleware, confirmation explicite d'envoi de candidature, primitives accessibles (lien d'évitement, menu au clavier).
- Branché dans ce lot : export Word (lib/cv-docx.ts réécrit avec titres, dates et puces aux couleurs du modèle) dans l'atelier et l'éditeur ; aperçu du CV à la place du JSON brut après import.
- Retiré du site public : pages d'essai /cv/catalogue-v1, /cv/apercu-v1, /espace/cv/studio-v1, /espace/assistant-v1. Les bibliothèques et leurs tests restent dans le dépôt.
- Accueil et navigation : retour à l'ouverture de la marque (trois services) ; menu CV et emploi, Mémoires, Business plan, Tarifs.
- Vercel : déploiements automatiques désactivés pour develop/v1 (quota gratuit dépassé par les commits unitaires) ; seule la branche main déploie.

## 2026-12-15 : charte « Le bureau » et bouton clair/sombre
Le propriétaire juge le design trop générique. Nouvelle direction : fond papier clair (#eef1ee), encre bleu nuit (#10213a), vert Bravo (#0b6e4f, menthe #5fd3b4 en sombre), surligneur jaune (#ffd84d) ; titres en Fraunces, texte en Plus Jakarta Sans (Inter et Sora retirés). Le thème suit le téléphone puis le choix du bouton (attribut data-theme, mémorisé dans localStorage bd_theme, appliqué avant l'affichage). Accueil réécrit : documents posés sur un bureau (seule animation), services en rangées avec de vraies illustrations (mémoire corrigé, business plan, CV), carte des prix lue dans bd_settings, plus d'apparition au défilement.
