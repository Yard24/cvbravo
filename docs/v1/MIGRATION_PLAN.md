# Plan de migration — étape 010
Architecture de travail retenue : Next.js UI/API, PostgreSQL et stockage privé, workers durables derrière contrats API_JOBS, modèle DATA_MODEL. Fournisseurs et coûts non validés.
1. Préserver V0 et main ; inventorier schéma et dépendances, sauvegarde base/objets autorisée et restauration testée.
2. Créer preview isolée avec données synthétiques, secrets distincts, aucun envoi réel.
3. Migrations additives versionnées : profils/faits/preuves, offres/matches, dossiers/consentements, jobs/messages. Tests RLS et références propriétaires avant backfill.
4. Backfill idempotent, réconciliation des comptes et statuts, aucune preuve de soumission inventée. Double lecture et feature flags ; comparaison des résultats.
5. Recette : npm ci/test/typecheck/build, E2E mobile, isolation A/B, fidélité CV, révocation, reprise, charge et coûts mesurés. Bloquer promotion si échec.
6. Après autorisation propriétaire, bascule progressive, surveillance, rollback application et flags ; conserver anciennes structures jusqu'à validation. Aucun changement destructif automatique.
Ce plan est une validation documentaire interne, non une migration exécutée ni une autorisation de production.
