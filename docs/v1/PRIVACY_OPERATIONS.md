# Protection des données — plan de recette
Les helpers applicatifs ne remplacent pas RLS ni les contrôles serveur. Tester avec deux candidats synthétiques, un staff assigné/non assigné et un admin : SELECT/INSERT/UPDATE/DELETE, RPC, chemins stockage, liens signés et accès direct API. Refuser par défaut. Ne pas accorder au staff un accès global aux nouveaux dossiers.

Suppression : demande authentifiée, inventaire des documents, versions, conversations, dossiers, consentements, copies fournisseurs et sauvegardes ; vérifier obligations de conservation et traitements en cours ; suppression contrôlée, preuve et notification. Durées à valider par finalité et juridiction avant activation. Aucun effacement automatique activé.

Audit : identifiants internes, action, résultat, horodatage serveur ; aucun contenu de CV, jeton, URL signée ou message. Journal append-only côté serveur, accès restreint, durée à définir. Tester falsification et accès interutilisateurs. Les helpers ne constituent pas un journal durable.
