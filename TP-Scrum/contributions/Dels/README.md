# BiblioCampus - Incrément US09 (Prêt étudiant de 14 jours)

Prototype front-end autonome (HTML, CSS, JavaScript, CSV, JSON) réalisé pour **US09 - Épopée E4 (Enregistrer et suivre les prêts)**.

## User Story & Critère d'acceptation

- **US09** : *En tant que bibliothécaire, je veux enregistrer un prêt étudiant afin de conserver sa date et son échéance de 14 jours.*
- **Critère d'acceptation** : *Étant donné qu'un étudiant peut emprunter un exemplaire, quand le bibliothécaire enregistre le prêt, alors une date d'échéance correspondant à la règle des 14 jours est associée au prêt. Le mode exact de calcul est à confirmer avec le client.*

## Fichiers de l'incrément

- `index.html` : interface bibliothécaire (formulaire d'enregistrement de prêt + aperçu en direct de l'échéance + tableau des prêts enregistrés).
- `style.css` : styles responsives (thème clair/sombre cohérent avec le prototype BiblioCampus).
- `app.js` : calcul de l'échéance (+14 jours via `Temporal.PlainDate` avec repli calendrier UTC sûr), chargement CSV/JSON avec copie de secours hors-ligne, validation accessible (`:user-invalid` + ARIA), persistance locale (`localStorage`) et export JSON/CSV.
- `livres.csv` : catalogue d'ouvrages d'exemple avec nombre d'exemplaires disponibles.
- `prets.json` : jeu de données initial d'étudiants et de prêts d'exemple.

## Utilisation

- **Serveur local (recommandé)** : lancer un serveur statique dans `contributions/Dels` (ex. `python3 -m http.server 8000`) puis ouvrir `http://localhost:8000`.
- **Ouverture directe** : double-cliquer sur `index.html` fonctionne également grâce à la copie de secours intégrée des données CSV/JSON.

## Hypothèses, question client (Q5) et limites (DoD)

- **Hypothèse provisoire (Q5 à confirmer avec Mme Mensah)** : le prototype applique actuellement **+14 jours calendaires** à partir de la date de prêt. Les règles exactes (jours ouvrés, report en cas de jour de fermeture, heure limite de retour) ne sont pas figées et restent à valider avec le client.
- **Limites du prototype** : aucun back-end ni base de données réelle ; la persistance repose sur `localStorage` et peut être exportée en JSON ou CSV. Le plafond de 3 livres simultanés relève de **US10** et le retour d'exemplaire relève de **US11**.

