# Audit initial — 15 décembre 2026

Base V0 : 1c006180b05c5a4a18254551ea149386a7c19875. Arbre Git récursif récupéré, truncated=false.

## Inventaire
- Public : accueil, CV, atelier CV, mémoires, business plan, connexion, inscription.
- Espace : CV et détail, offres, candidatures, commandes et détail, notifications, mémoires rédaction/relecture, business plan.
- Admin : accueil, commandes et détail, équipe, journal, offres, tarifs.
- API : documents/analyser, cron/offres ; callback auth.
- Composants : AuthCadre, AuthForm, BpComposer, BpPublic, CvAtelier, CvForm, CvPreview, Effets, EspaceShell, EventailModeles, Faq, FileDrop, HeroVisuel, ModelesVitrine, RelectureCalculator, Site.
- Bibliothèques : config, cvparse, exemple, modeles, pricing, settings, types, clients Supabase serveur et navigateur.

## Constats vérifiés dans le code
- Analyse : authentification et préfixe chemin utilisateur contrôlés ; PDF texte et DOCX texte brut, TXT/MD ; OCR image fourni par navigateur, limité à 60000 caractères ; PDF scanné non traité ; pas de récupération de mise en page/photo dans cette route ; pas de limite de taille explicite dans cette route avant lecture. RPC bd_register_document. Parser heuristique, perte potentielle de sections non reconnues.
- Collecte : RSS/Atom, 60 items/source, descriptions limitées à 6000 caractères, localisation vide ; séquentielle, timeout 15 s/source et maxDuration 60 s ; erreurs RPC ingestion/matching ignorées. URL de source utilisée directement : vérifier contrôle des sources et protection SSRF. Autorisation CRON_SECRET ou bd_is_admin. Aucune preuve de couverture réelle ni d'exécution du cron.
- Middleware : authentification des espaces et admin ; autorisation admin et RLS à auditer séparément. Aucun schéma SQL/migration dans arbre V0.
- Candidatures : ouverture de lien marquait envoyé. Correction V1 commit 6280c986dc65c88442660120d8a77484cc56a946 : déclaration explicite, erreurs signalées ; aucune preuve automatique de réception, tests non exécutés.

## Suite
Auditer parser exhaustivement, récupérer schéma/RPC/RLS via accès Supabase autorisé, vérifier limites et contrats, créer tests de référence. Aucun accès DB ni exécution build dans cet audit. Priorité : intégrité des données CV et exactitude des états de candidature.