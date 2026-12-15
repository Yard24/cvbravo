# Registre d'avancement
2026-12-15 — V0 archivée et develop/v1 créée selon confirmations GitHub. Base : 1c006180b05c5a4a18254551ea149386a7c19875. Documentation initiale préparée. Audit partiel du code : package.json, arborescence, cvparse.ts, CvAtelier.tsx, pages CV/offres/candidatures. Aucun test d'exécution V1 ni déploiement validé. 0/100 étapes entièrement validées.
Prochaine action : étape 001, inventaire exhaustif des routes et composants ; puis audit extraction, RPC, RLS et cron. Pour chaque étape noter statut, commit, preuves, tests exécutés, limites et prochaine action. Ne pas modifier main ou archive/v0.

## Point de reprise 2026-12-15
Étape 001 : inventaire complet de l'arbre V0 et composants enregistré dans AUDIT_INITIAL.md. Étapes 002 et 004 : audit partiel des routes analyse et collecte. Étapes 003 et 005 : accès schéma/RPC/RLS à obtenir. Correctif anticipé candidatures : commit 6280c986dc65c88442660120d8a77484cc56a946, tests non exécutés. 1/100 étape documentaire validée (001) ; aucune fonctionnalité V1 validée en exécution. Prochaine action : audit parser et contrat de données, puis tests de référence.

## Audit moteur CV
Étape 002 : audit statique du parseur et contrat documentés dans CV_SOURCE_CONTRACT.md. Module lib/cv-source.ts créé (48ca0e0e6b78b8822204d3d70dfdad289d6ee130), tests tests/cv-source.test.ts écrits mais non exécutés. Module non raccordé à l'API. Étape 002 audit documentaire terminé ; 2/100 étapes documentaires validées, aucune validation fonctionnelle en exécution. Prochaine action : exécuter tests, intégrer comparaison source/préremplissage sans exposer les données privées ; auditer schéma/RPC/RLS avant persistance.

## Intégration import et comparaison
Commits a8f47e5a22367fa16786cc5dc45eb8787b277708 (API : limite blob 20 Mo, refus OCR >60000, texte extrait et avertissements), ed421967877b7c451bf3fa793194875ed9beba8c (contrat client), cccfef4fbd7371457de627cecc95d06db5dc59e1 (comparaison et confirmation avant création). Comparaison texte/JSON provisoire, pas de correspondance champ-ligne ni de récupération photo. Texte renvoyé uniquement dans réponse authentifiée CV ; stockage/RLS à vérifier. Tests et build non exécutés. 2/100 étapes documentaires validées. Prochaine action : tests, revue ergonomique, preuves champ-source et audit Supabase.

## Traçabilité initiale
Étape 026 anticipée, non validée : module de correspondances littérales champ/ligne (2cd2d19baf26147dfabe797ca4d2683d5b0890a1), test écrit (be52c4bfdc341d361b84992ba4a49b45fb34c15a), affichage dans revue import (69d4da497ca74603ab3decbe5adbe2b74ca40bad). Correspondances uniques, ambiguës ou absentes ; aucune validation factuelle, correspondances multilignes non gérées. Tests/build non exécutés. Étape 006 : quatre noms relevés dans .env.example sans valeurs ; inventaire complet des usages restant. Étape 003 toujours à auditer. 2/100 étapes documentaires validées.

## Correspondances multilignes
Étape 026 : correspondances littérales sur plusieurs lignes et détection de répétitions sur une même ligne codées (3dd51a43bd20f50b444d3ad4b3c977be6cdeea9a), deux tests ajoutés (16e5f02574440efae62d06a1ab09ff6735af8e68). Tentative de clone develop/v1 dans environnement local échouée : DNS github.com indisponible. Tests non exécutés ; aucune validation fonctionnelle. Prochaine action : environnement CI ou transfert des sources de test, audit Supabase. Compteur 2/100 documentaire inchangé.

## Exécution locale isolée
Node 22.16.0, ts-node transpile-only CommonJS : reproduction manuelle des deux modules cv-source et cv-evidence récupérés via GitHub et des six assertions de référence dans un harnais CJS local. Résultat TAP : 6 tests, 6 réussis, 0 échec. Ce n'est pas une exécution du dépôt cloné, ni un contrôle TypeScript, ni un build Next.js. Correction du précédent décompte : six tests et non sept. Étape 007 partiellement réalisée, étape 026 partiellement vérifiée. Compteur officiel 2/100 inchangé. Prochaine action : rendre les tests reproductibles dans le dépôt, vérifier compilation et audit base.

## Tests reproductibles
Étape 007 : scripts/test-unit.cjs créé (042a87df51700e9868602cc31709a36d667805a3), commandes npm test et npm run typecheck ajoutées (05e79df28011ea1547879a77fd0d17f547cc792d). Harnais isolé utilisant TypeScript déjà déclaré, sans nouvelle dépendance. Exécution du nouveau script et compilation complète non vérifiées. Roadmap synchronisée pour 001 et 002. Compteur 2/100. Prochaine action : exécuter les commandes sur le dépôt, puis audit base et détection des incertitudes.

## Questions de clarification
Étapes 027/028 anticipées : moteur déterministe de questions pour champs manquants et correspondances incertaines (dba2ffeee57b5b37ba86ec907986f8edfddba369), trois tests ajoutés (a88543fc66d22a6c00ae9eada6ad1bfad67db658), lanceur actualisé (87a018bb886973da984ab48248d660e5e09ec81c). Contact facultatif, aucune exigence de photo ou expérience, aucune modification automatique des données. Pas encore intégré à l'interface ou WhatsApp ; tests nouveaux non exécutés. Compteur 2/100. Prochaine action : exécution reproductible, interface de réponses et audit base.

## Orientation propriétaire : autonomie maximale
AGENTS, REQUIREMENTS et DECISIONS actualisés (6ebd7da3c3422771307068863763ced8aeaef7ee, ef6e5888e4fd9babba5d339a70a3860a1004906e, 57c0507d7ac3b1585eb105d11216b32f69552ca3). Question systématique sur poste cible supprimée, répétitions littérales non interrogées (692ad0139bd94caeffd032889125b24f5a5f3a88), tests adaptés (c90f2bb985c5254fe02bceaac44c4211546f4086). Matching multi-métiers, regroupement et déduplication persistante des questions restent à implémenter. Tests non exécutés. 2/100 inchangé.

## Découverte autonome de métiers
Étapes 071/073 anticipées : module career-discovery (69e381300946c1dfbd0226a4d99a534688650da4), trois tests (d74c25daae7fe8733ea60eeda967165969178074), lanceur actualisé (f11492a5dc8789346204392f91f6e4c119c98bf1). Signaux issus des postes, diplômes et compétences, sans identité/contact ; règles injectées, score ordinal 3/2/1 par type de signal, preuves par champ. Catalogue métier réel, éligibilité, matching offres et intégration restent à réaliser. Tests non exécutés. 2/100 inchangé.

## Audit base — inventaire initial
Étapes 003/005 partielles : projet accessible contenant les quatre RPC attendues identifié par interrogation des catalogues PostgreSQL. 16 tables bd_ recensées, toutes avec RLS activée ; 24 fonctions bd_ recensées. Plusieurs fonctions SECURITY DEFINER autorisent EXECUTE à anon, notamment ingestion, matching et enregistrement documentaire ; vérifier contrôles internes, signatures, search_path et politiques avant toute conclusion de vulnérabilité. Aucune donnée métier lue, aucune modification SQL. Association au déploiement à confirmer. Compteur officiel 2/100 inchangé. Prochaine action : audit des définitions RPC et politiques, sans publier de secrets ni détails sensibles.


## Audit RPC métier
Étape 003 partielle : huit définitions inspectées en lecture seule. Les RPC serveur contrôlent un secret via une fonction interne ; matching individuel et préparation vérifient l'identité, préparation filtre le CV par propriétaire. Matching actuel : intersection de mots-clés, poids titre 3, seuil configurable (défaut 6), fenêtres de 3/45 jours selon mode, un match par utilisateur/offre, notification groupée. Pas de filtre explicite d'expiration ou d'éligibilité dans la fonction ; conflits ignorés, donc pas de recalcul des scores existants. Préparation : copie du CV, commande, tâche IA et dossier ; ne prouve ni adaptation ni soumission. Vérifier politiques, contraintes, concurrence et worker avant validation. Aucun test dynamique ni modification de base. Compteur 2/100 inchangé.


## Lot 003–006
003 : association ENTREPRYZ confirmée par .env.example et lib/config.ts ; inventaire et huit RPC déjà inspectés. Colonnes, contraintes et autres RPC à compléter.
004 : vercel.json programme la collecte à 05:17 UTC chaque jour ; route RSS/Atom séquentielle, limite 60 items/source et 15 s/requête, durée totale 60 s. Correctif 9bcaad781a742e8de370e8ed94bb433dfd1e2f8d : secret manquant signalé, erreurs ingestion/matching visibles, réponse 502 si collecte partielle, matching inconnu null. Audit statique réalisé ; SSRF, pagination, budget global et tests restent à traiter.
005 : politiques des 16 tables inspectées via pg_policies ; propriété et rôles présents, contrôle fin des privilèges de colonnes, fonctions de rôles, stockage et tests intercomptes encore requis. Middleware vérifie session, pas le rôle admin à lui seul. Aucun test d'accès dynamique.
006 : quatre variables déclarées dans .env.example, usages confirmés dans config, cron et analyse documentaire. Deux publiques, deux serveur ; valeurs non reproduites. Recherche exhaustive du dépôt et configuration effective du déploiement à vérifier.
Aucune modification de production. Compteur officiel 2/100 inchangé ; lot partiellement exécuté, build et tests non exécutés.


## Collecte bornée
Commit e72f7fb781da7a2245b82883c616f290a6c2addb : budget de lancement des lectures 40 s, timeout individuel plafonné à 15 s, lecture progressive limitée à 2 Mo par flux, sources non traitées signalées. Les appels RPC ne sont pas bornés par ce budget ; reprise équitable des sources et protection SSRF restent à implémenter. Seuils provisoires choisis pour la route de 60 s. Tests/build non exécutés. Le propriétaire prévoit une recette ultérieure ; poursuivre le code sans confondre implémentation et validation. 2/100 validées.


## Protection des routes administratives
Étape 005 : commit 10bbf50a57d2b34b26eb8fd42d8edaed5a4aef59. Middleware contrôle désormais le rôle staff pour /admin et admin pour sources, tarifs, équipe et journal, conformément à la navigation existante. Refus par défaut si RPC échoue, redirection vers espace candidat et conservation des cookies rafraîchis. Ne remplace pas RLS ni les contrôles API. Tests de rôles, build et audit des privilèges de colonnes restent à réaliser. Aucun déploiement. 2/100 validées.


## Clôture audit documentaire 003
Inventaire réel via catalogues PostgreSQL : 16 tables, toutes avec clé primaire et RLS ; nombres de colonnes et contraintes PK/FK/UNIQUE/CHECK relevés. 25 RPC (correction du décompte initial 24), signatures et définitions examinées, toutes avec search_path fixé. Contrôles propriétaire des créations CV/commande/candidature, secret des opérations serveur, rôle admin des opérations équipe, paiement test conditionné au mode test. Les colonnes de rôle du profil ne sont pas modifiables par authenticated. Limites : matching lexical sans expiration ni recalcul, tâches IA non vérifiées en exécution, concurrence et références intercomptes à tester, configuration de paiement et privilèges restants à vérifier en 005/082/090. Aucun appel métier ni écriture SQL. Étape 003 audit documentaire terminé ; 3/100 étapes documentaires validées, aucune validation fonctionnelle complète. Prochaine étape 004.


## Clôture audit documentaire 004
Chaîne vérifiée statiquement : Vercel cron quotidien 05:17 UTC, GET/POST autorisés par secret ou admin, sources actives via RPC, RSS/Atom/RDF, 60 items/source, normalisation texte/date, insertion dédupliquée URL, journal et matching global. Correctifs précédents : erreurs RPC et limites de lecture. Commit 172fa27a626906fd7a4609addef13b1b38fca34f : priorité aux sources les moins récemment lues, HTTPS sans identifiants et refus de redirections. Ce filtrage ne constitue pas une protection SSRF complète (DNS/IP privées à traiter). Commit 7d0816c7a18ba28e0f814c67f52d7591f5f1b5aa : interface admin affiche résultats partiels et erreurs. Limites : sources en échec d'ingestion peuvent rester prioritaires, pas de pagination ni reprise durable, RPC non bornées, exécution cron réelle et autorisation des sources non vérifiées. À traiter en 061–070 et 090. Aucun appel aux flux ni déploiement ; build/tests non exécutés. Audit documentaire 004 terminé, 4/100 étapes documentaires validées. Prochaine étape 005.


## Clôture audit documentaire 005
Contrôles réels en lecture seule : privilèges EXECUTE des 25 RPC, SELECT des 16 tables, UPDATE des colonnes profils/candidatures/commandes/paiements/tâches IA, politiques Storage et caractère privé du bucket documentaire. Fonctions internes non exécutables par anon/authenticated ; opérations serveur protégées par secret selon audit 003 ; rôles non modifiables directement, références candidature et montants non modifiables directement. Documents privés avec politiques propriétaire/équipe ; aucun accès aux contenus effectué. Middleware et EspaceShell relus, contrôles de rôle côté serveur ajoutés précédemment. Limites : tests intercomptes et sessions réelles, transitions de statut, minimisation des droits équipe, rétention/suppression et contrôle des paramètres publics à approfondir avant production. Audit documentaire terminé, 5/100 étapes documentaires validées ; aucune validation fonctionnelle complète. Aucun changement SQL ni déploiement. Prochaine étape 006.


## Clôture inventaire documentaire 006
Contrat .env.example et usages connus vérifiés sur develop/v1 : NEXT_PUBLIC_SUPABASE_URL (adresse publique), NEXT_PUBLIC_SUPABASE_ANON_KEY (clé publique soumise à RLS), BD_SERVER_SECRET (serveur uniquement, RPC ingestion/analyse), CRON_SECRET (serveur uniquement, autorisation cron). Aucun contenu de clé reproduit. Commit d150d8c5f60aa2259a863f782e858334155e168b : exclusion des variantes .env.* sauf exemple. Limites : recherche GitHub indexée sur branche par défaut uniquement, exhaustivité des usages develop/v1 et historique des secrets non certifiés ; présence effective des variables sur hébergement non vérifiée ; valeurs publiques de secours existantes à revoir avant migration. Aucun changement de configuration distante. Inventaire du contrat déclaré terminé, 6/100 étapes documentaires validées, tests fonctionnels non exécutés. Prochaine étape 007.


## Validation des tests de référence 007
Workflow V1 checks créé au commit 7402bc97870c7d9da6a87ecc82c662deb9f8b25b. Exécution GitHub Actions 49590890197 : npm ci, npm test et npm run typecheck terminés avec succès selon les statuts des étapes du job 152707667563. Build encore en cours lors du relevé. Tests synthétiques, aucune recette E2E ni validation production. Étape 007 tests de référence validée ; 7/100 étapes validées (six documentaires et une de tests automatisés). Build à vérifier séparément. Prochaine étape 008 modèle de données cible.


## Étape 008 — modèle cible
DATA_MODEL.md, commit 62cd1e1b9b577caf9dff4e8932a728959837fed4, relu depuis develop/v1 : entités, relations, invariants, mapping V0, migration additive et tests attendus. Modèle logique uniquement, aucune migration SQL ni validation fonctionnelle. 8/100 étapes validées (sept documentaires, une tests de référence). Prochaine étape 009.


## Étape 009 — contrats API et jobs
API_JOBS.md créé et relu sur develop/v1 (0cecbf53b83b4f4ae63eb1760b0492aabeeee90c) : routes, erreurs, autorisation, idempotence, graphe de tâches, leases, retries, réconciliation et tests attendus. Contrats documentaires uniquement ; aucune route ni worker nouveau déployé. 9/100 étapes validées (8 documentaires, 1 tests de référence). Prochaine étape 010.


## Étapes 010/011
Plan MIGRATION_PLAN.md (d5f11fa2ee576b0d8817282afdd34819171c5ca6) : architecture de travail et portes de recette, sans migration réelle. Code graphique intégré dans globals.css (483392d6c66757b02b92f856ac68c248e425612b) et layout.tsx (9b10f7dd284c47012086f524096e8d67837b4dd3), documentation 2208a67666165fb36dafe4007fe8345f895a0a8b. Build du run 49590890197 annulé après tests/typecheck réussis ; nouvelle CI à vérifier, rendu visuel non testé. 11/100 jalons de feuille de route, pas 11% fonctionnel ; étape 011 code intégré, recette en attente. Prochaine étape 012.


## Étapes 012/013 — composants et navigation
Primitives accessibles intégrées (e869249cfd8a2351283282aaa05dddffc92854b8), navigation publique orientée CV/emploi/modèles et fermeture Escape (e8fa8ab012a208a0336d8cb425d769c159a82dd4), espace connecté avec liens actifs, accès direct contenu et états accessibles (8ac12ac57e61f1c1f32d05e097c4346d44baf2e1). Code relu sur branche ; CI et recette clavier/mobile restent à vérifier. 13/100 jalons de feuille de route, non taux fonctionnel. Prochaine étape 014 accueil.


## Étapes 014–017
Accueil orienté carrière et import (3b638682), inscription simplifiée avec nom/téléphone facultatifs et gestion erreurs (2dbf706f, fe00ffcf), tableau de bord priorisant offres/candidatures et distinguant erreurs des zéros (22402cde), import avant choix modèle et état occupé (8bd472e0). Code intégré, CI et recette navigateur non confirmées. Import conserve comparaison source/JSON provisoire et RPC historiques ; idempotence serveur et questions intégrées restent à faire. 17/100 jalons de feuille de route, pas taux fonctionnel. Prochaine étape 018 catalogue.


## Étapes 018–020
Catalogue recherche accent-insensible et filtre style (6e9d1f6b), bibliothèque privée des documents avec téléchargement et filtre propriétaire (5e3b2c0e, aebb4659), focus clavier et annonces upload (1a2e7b50). Colonnes bd_documents vérifiées par lecture catalogue SQL sans mutation. CI run 49597058837 sur 24a822bb : npm ci, tests, typecheck et build réussis. Nouvelle CI à confirmer ; recette responsive et accessibilité navigateur non exécutée, étape 020 reste ouverte. 19/100 jalons intégrés, 020 en cours. Catalogue limité aux trois modèles existants ; suppression documents non implémentée.


## 020–021
CI 49597672316 réussie sur 1f12cdb9 (catalogue et documents). Tests navigateur publics 360/768/1440 ajoutés (7a6303df, a7a50be1), exécution non confirmée ; accessibilité complète et espace connecté non couverts. Validation commune extension/type de document/taille 20 Mio et rejet vide intégrée client/serveur (caae0308, 1d505fbb, 5385d8c5), tests limites ajoutés (b85a5ed2), CI à confirmer. Validation de signature binaire et corpus restent à faire. 20 jalons intégrés sur 100 si 021 compté, 020 reste ouvert ; aucune production modifiée.


## 020 et 022–025 — reprise
CI 49599085872 : tests/typecheck/build réussis, navigateur bloqué par Ubuntu 26.04 incompatible Playwright 1.56.1. Correctif runner 24.04 et installation isolée (232060b2), nouvelle exécution non confirmée. Deux vulnérabilités signalées lors de l'installation précédente, audit à approfondir. Signatures binaires préliminaires, séparation pages PDF et normalisation source (bbef31c7, 48b03cd4), tests ajoutés (48794fa5, 9b740ebb). OCR image court accepté et verrou client ; PDF scanné non OCR automatique, médias Word non extraits, parseur toujours borné et heuristique. 022/025 en cours de recette, 023/024 partiels, aucun jalon supplémentaire déclaré validé. Aucun déploiement.


## Reprise OCR PDF
Run 49601735339 : 17 tests réussis, typecheck échoué sur PDFDocumentProxy.destroy absent. Correctif 9e349297 ; fallback OCR PDF vide côté navigateur (bf2d8efa), rendu séquentiel, limite provisoire 10 pages et 2000 px, texte client non vérifié, réservé CV. PDF mixtes et médias Word restent ouverts. CI et recette OCR non confirmées. 20 jalons cochés, aucun nouveau jalon clôturé.


## PDF mixtes et médias Word
PDF : OCR demandé uniquement pour pages sans texte, fusion serveur dans ordre original et conservation texte natif (ed8715e9, 79ff6f47). Word : détection images intégrées via Mammoth et avertissement visible (46c8969e, 46488d18), original conservé ; pas encore extraction des pixels ni OCR des médias. Pages contenant texte et image non couvertes, pages réellement blanches peuvent bloquer. CI nouvelle non confirmée ; 20 jalons cochés, aucun nouveau clôturé.


## 026–030 — intégration anticipée
Revue de provenance et questions facultatives limitées, validation des réponses nom/poste/début et intégration avant brouillon (1d6c9390, 8de0fb5f). Corpus synthétique FR/EN et tests de validation ajoutés. Réponses non persistées séparément, provenance non durable, couverture corpus limitée ; CI à confirmer. Les étapes 020, 022–030 restent ouvertes, 20 jalons cochés. Aucun déploiement.


## 031–035 — moteur déclaratif expérimental
Schéma versionné, blocs sans troncature, styles, photo locale filtrée et pictogrammes décoratifs (41bc4bcc, f60eca84), aperçu opt-in (eeda05d3), page synthétique /cv/apercu-v1 (a92cacde), tests unitaires ajoutés. Pagination CSS préliminaire (break-inside, widows/orphans), pas de découpage A4 mesuré ni export validé. Ancien rendu reste défaut. CI non confirmée. Développement atteint 035, 20 jalons cochés ; validations humaines différées selon demande, lacunes techniques restent ouvertes.

## 036–040 — collection expérimentale
180 configurations (9 familles × 20), moteur graphique et page /cv/catalogue-v1, variante linéaire sans photo, compétences et langues textuelles (660808a4, 4e3cb013, 9773f0e8). Variations de palette, police, largeur, forme décorative. Pas encore 180 compositions vérifiées individuellement ; structure commune, familles métiers/pays non intégrées, export et ATS non testés. Étape 040 ouverte, aucun nouveau jalon validé. Aucun déploiement.

## 040 — passage de tranche
Sélection indicative par secteur et tests catalogue ajoutés ; pays non utilisé pour déduire des règles locales. 180 configurations, neuf épreuves graphiques PDF présentées hors dépôt, pas de validation humaine ni preuve de 50 modèles originaux finalisés. CI non confirmée. 20 jalons cochés, travail engagé jusqu'à 040 ; poursuivre 041 sans clôturer les validations ouvertes.

## 041–045 — Studio expérimental
Route privée /espace/cv/studio-v1 : édition des champs et listes, ordre des expériences/formations, sélection des 180 configurations, couleurs, mode linéaire, aperçu 794×1123 px et mesure DOM de débordement. Tests unitaires ajoutés. État en mémoire seulement, pas de chargement de CV existant ni sauvegarde ; ordre global des rubriques et pagination réelle restent ouverts. Contraste personnalisé non contrôlé, CI et recette non confirmées. 45 étapes abordées, 20 cochées. Aucun déploiement.

## 046–050 — exports partiels
Versions temporaires restaurables en mémoire, impression navigateur PDF ATS linéaire, export texte et DOCX OOXML sans dépendance (5f0d9e9e, eaddc56c, 878fba66, 763bd7df). Pas de sauvegarde durable, PDF premium ni PNG ; Word linéaire sans photo ni styles premium. Tests d'ouverture Word, extraction PDF, fidélité, CI et impression non exécutés. Étapes 046–050 ouvertes ; 50 abordées, 20 cochées. Aucun déploiement.

## 051–055 — assistant local
Moteur consentement par portée, révocation et expiration ; sessions locales, questions limitées à trois, réponses et refus exclus des répétitions ; interface /espace/assistant-v1 ; contrat fournisseur IA avec contrôle consentement (2ae6d535, 4d490722). Tests ajoutés non exécutés. Pas de fournisseur réel, ni historique durable, ni chargement CV existant, ni fusion des réponses au CV. 55 étapes abordées, 20 cochées. Aucun déploiement.

## 056–060 — fondation WhatsApp
Webhook GET challenge et POST HMAC SHA256 sur corps brut, plafond 256 Kio, filtrage numéro professionnel, extraction texte et références média, règles STOP et fenêtre de notification (e14c0ac0, deb0c9f7). Trois tests synthétiques ajoutés (1436b3d0), non exécutés. POST renvoie volontairement 503 pour messages tant que boîte durable non raccordée ; aucun téléchargement média, envoi, liaison compte ou désinscription persistante. Configuration Meta et tests réels absents. 60 étapes abordées, 20 cochées. Aucun déploiement.

## 061–065 — Bravo Jobs
Inventaire de neuf sources candidates non vérifiées, politique d'autorisation, normalisation URL/texte/date et déduplication exacte par URL au sein du lot, raccordées au cron RSS existant (97e35fe6, e875b57e, aa595fed). Tests ajoutés non exécutés. Pas de nouveau connecteur API actif, registre d'autorisation non raccordé au cron, pas de déduplication intersources durable ni de preuve de couverture. 65 étapes abordées, 20 cochées. Aucun déploiement.

## 066–070 — cycle de vie offres
Utilitaires état selon échéance explicite et HTTP, index inversé en mémoire, calcul de reprise et sélection sources dues, couverture par pays explicite (8b436b9c). Filtre des 100 correspondances chargées et erreurs de lecture visibles (53889f66). Quatre tests ajoutés dont 10 000 annonces synthétiques, non exécutés. Aucun contrôle réseau de liens, index serveur, planificateur durable ni mesure réelle de couverture. 70 étapes abordées, 20 cochées. Aucun déploiement.

## 071–075 — matching explicable
Moteur pur de préférences facultatives, exclusion des offres expirées ou exigences explicitement non satisfaites, signalement des exigences inconnues, score lexical avec preuves issues du CV, classement et adaptation par réorganisation des compétences sans suppression (63c074f2). Trois tests ajoutés (76854af8), non exécutés. Pas de raccordement RPC, extraction des exigences ni persistance des préférences ; score non calibré. 75 étapes abordées, 20 cochées. Aucun déploiement.

## 076–080 — dossier et autorisation
Moteur pur de lettre factuelle, réutilisation des documents approuvés du propriétaire, liste des pièces manquantes, dossier ciblé, contrôle d'autorisation lié à la révision et à l'échéance, état incertain sans reçu (f27be12d). Trois tests ajoutés (5c512700), non exécutés. Aucun connecteur de soumission, stockage durable, extraction automatique des pièces ou contrôle transactionnel serveur ; lettre textuelle provisoire. 80 étapes abordées, 20 cochées. Aucun envoi ni déploiement.

## 081–085 — administration et confidentialité
Matrice de permissions applicatives, contrôle des chemins privés, construction minimale d'événements audit et condition de suppression avec blocages (81b011bc). Trois tests ajoutés (eae8faa8), non exécutés. Plan de recette isolation/rétention (a0e16fc3). Middleware existant relu ; aucune modification des politiques DB, aucun journal durable ni suppression effective. 85 étapes abordées, 20 cochées. Aucun déploiement.

## Reprise — supervision 089
CI 49618543856 sur 79b76e29 : installation, tests, typecheck, build et smoke navigateur réussis. Supervision pure des leases, retries et compteurs ajoutée (fe4078a1), trois tests synthétiques (b1989887), runner raccordé (5e189dd7). Nouvelle CI non confirmée. Pas de supervision durable ni interface admin ; 089 reste ouverte, 20 jalons cochés. Aucun paiement, déploiement ou accès aux données réelles.

## 2026-12-15 — Lot d'intégration publié
- Vérifié localement : npm test (50 réussis, 0 échec), npm run typecheck, next build ; captures sombre et clair, ordinateur et téléphone, sans débordement horizontal ; export Word ouvert dans LibreOffice.
- Non vérifié : parcours connectés de bout en bout (pas de compte de test), lecture OCR sur un vrai scan.

## 2026-12-15 : refonte visuelle
Fait : jetons de couleur clair/sombre, bouton de thème (site public, espace, connexion), en-tête pleine largeur transparent puis dépoli, logo, accueil réécrit, FAQ et galerie de modèles restylées. Vérifié : typecheck, build, captures clair/sombre sur ordinateur et téléphone de /, /cv, /memoires, /business-plan, /connexion, /cv/creer sans débordement horizontal ni erreur de page. Non vérifié : pages connectées (pas de session de test).
