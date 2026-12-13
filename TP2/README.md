# TP 2 – BDD avec Behave, Gherkin et Selenium

UE INF1327 – Assurance qualité et test de logiciel

Vous testez **GestNotes Web** (dossier `app/`) en BDD : les scénarios sont écrits
en Gherkin français (`features/*.feature`), automatisés en Python avec **Behave**,
et exécutés dans un vrai navigateur avec **Selenium**, en suivant le modèle
**Page Object** (dossier `pages/`).

## Installation

1. Python 3.10 ou plus récent et le navigateur **Google Chrome**.
2. Dans ce dossier :

```
pip install -r requirements.txt
```

Selenium télécharge automatiquement le bon pilote de Chrome au premier lancement
(connexion Internet nécessaire la première fois).

## Lancer les scénarios

```
behave                      # le navigateur s'ouvre : vous voyez les tests se dérouler
behave -D headless=oui      # navigateur invisible, plus rapide
behave features/connexion.feature            # une seule fonctionnalité
behave -n "Connexion réussie"                # un seul scénario (par son nom)
```

Vous pouvez aussi ouvrir `app/index.html` dans votre navigateur pour utiliser
l'application à la main. Compte de test : `prof@univ.edu` / `Prof2026!`

## Organisation

```
app/index.html                l'application à tester (ne pas modifier)
features/
  connexion.feature           scénarios Gherkin (un exemple fourni)
  environment.py              démarrage et arrêt du navigateur
  steps/connexion_steps.py    implémentation des étapes
pages/
  page_connexion.py           page objet « connexion » (complète)
  page_notes.py               page objet « notes » (à compléter)
behave.ini                    configuration (langue française)
```
