# Signalement d'anomalie — TP2 / F1 (Connexion)

Auteur : Mike (exercice 1)
Destinataires : Marcel (coordination du rapport) et Stan (revue)
Preuve jointe : `TP2/captures/ANO-TP2-F1-01_blocage_apres_trois_echecs.png` (capture générée automatiquement par `features/environment.py` en cas d'échec)

---

## ANO-TP2-F1-01 — Le compte n'est pas bloqué après trois échecs consécutifs

| Champ | Contenu |
|---|---|
| Identifiant | ANO-TP2-F1-01 |
| Titre | Après trois échecs de connexion consécutifs, le compte n'est pas bloqué |
| Scénario Gherkin | `TP2/contributions/mike/connexion.feature` — « Blocage après trois échecs consécutifs » |
| Règle non respectée | F1 : après 3 échecs consécutifs, message « Compte bloqué pendant 15 minutes » et bouton « Se connecter » désactivé |
| Étapes de reproduction | 1. Ouvrir la page de connexion<br>2. Saisir `prof@univ.edu` avec un mot de passe incorrect, cliquer sur « Se connecter »<br>3. Répéter l'opération 3 fois au total |
| Données d'entrée | e-mail `prof@univ.edu`, mot de passe incorrect (×3) |
| Résultat attendu | Après le 3ᵉ échec : message « Compte bloqué pendant 15 minutes » et bouton « Se connecter » désactivé |
| Résultat obtenu | Après le 3ᵉ échec : message « Identifiants incorrects », bouton toujours actif ; le blocage n'intervient qu'au **4ᵉ** échec |
| Cause probable | `TP2/app/index.html` : `echecs++` puis `if (echecs > ESSAIS_MAX)` avec `ESSAIS_MAX = 3` → condition stricte, le blocage démarre à 4 échecs au lieu de 3 |
| Sortie Behave | `Failing scenarios: features/connexion.feature:29 Blocage après trois échecs consécutifs` — synthèse : `8 scenarios passed, 1 failed` ; étape en échec : `Alors le message de connexion est "Compte bloqué pendant 15 minutes"` |
| Commande exécutée | `behave -D headless=oui` (copie temporaire de test, non commitée) |
| Nature | **Défaut de l'application**, pas une erreur de test : le scénario est conforme à F1 et ne doit pas être modifié pour verdir |
| Sévérité (justifiée) | **Majeure** : la protection contre les essais successifs (anti-force brute) ne s'enclenche pas au seuil prévu par F1 ; l'application reste utilisable par ailleurs → ni bloquante ni critique |
| Priorité proposée | Haute |
