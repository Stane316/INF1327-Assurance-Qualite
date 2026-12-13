# INF1327 — Assurance qualité et test de logiciel

**UE :** Bases du génie logiciel  
**Établissement :** IFRI — Université d’Abomey-Calavi  
**Groupe :** OG  
**Responsable :** ANIAMBOSSOU Stane-Junior

Ce dépôt rassemble les ressources de cours et les travaux pratiques du groupe en assurance qualité et test de logiciel. Il permet de conserver les références, les contributions, les tests, les rapports et l’historique des revues.

## Accès rapide

- [Guide de contribution](CONTRIBUTING.md)
- [Références du cours et des TP](référence/)
- [TP1 — Tests unitaires](TP1/README.md)
- [TP2 — BDD avec GestNotes Web](TP2/README.md)
- [Sujet du TP1](référence/TP1_Tests_unitaires_sujet.pdf)
- [Sujet du TP2](référence/TP2_BDD_sujet.pdf)
- [Support du cours](référence/Presentation_AQ_Test_INF1327.pdf)

## Équipe

| Membre | Responsabilité générale |
|---|---|
| ANIAMBOSSOU Stane-Junior | Chef de groupe, coordination et intégration |
| DENAKPO Huriel | Contribution aux travaux pratiques |
| GBAGUIDI Dylan | Contribution aux travaux pratiques |
| FANGNIGBE Marcus | Contribution aux travaux pratiques |
| GOUTHON Mike | Contribution aux travaux pratiques |
| DINLA Marcel | Contribution aux travaux pratiques |

La répartition par TP figure dans le [guide de contribution](CONTRIBUTING.md). Le nom `stan` est conservé là où il correspond à des chemins ou branches historiques du TP1 ; pour le TP2, le dossier personnel de Stane est `contributions/stane/`.

## Organisation du dépôt

```text
INF1327-Assurance-Qualite/
├── README.md                  Présentation générale du dépôt
├── CONTRIBUTING.md            Règles communes et répartition par TP
├── référence/                 Documents et sources originaux du professeur
├── TP1/                       Travail sur les tests unitaires
└── TP2/                       Travail BDD sur GestNotes Web
```

D’autres dossiers pourront être ajoutés lorsqu’un nouveau sujet sera fourni. Leur structure et leurs règles dépendront de leur propre énoncé : aucune exigence de TP3 n’est supposée ici.

Les ressources originales dans `référence/` sont conservées en lecture seule. Chaque dossier de TP contient une copie de travail organisée selon le sujet ; les changements autorisés dépendent des consignes de ce TP.

## TP1 — Tests unitaires

Le [TP1](TP1/README.md) porte sur la vérification du projet GestNotes avec Python et pytest : règles R1 à R8, rapport d’anomalies, couverture et bonus R9 en TDD. Le code métier original ne doit pas être corrigé pour faire passer les tests ; l’ajout du module de rattrapage correspond au bonus explicitement prévu.

Exemples de commandes depuis `TP1/`, après installation des dépendances :

```bash
python -m pytest -v
python -m pytest --cov=gestnotes --cov-branch --cov-report=term-missing
```

La sélection de tests et la version exacte doivent être précisées lors de toute communication de résultats ou de couverture. Le README et le sujet TP1 restent les références pour ce travail.

## TP2 — BDD

Le [TP2](TP2/README.md) porte sur GestNotes Web avec Gherkin français, Behave, Selenium et le modèle Page Object. Les scénarios couvrent la connexion, la saisie des EC et les résultats. L’application `TP2/app/index.html` ne doit pas être modifiée : les défauts constatés sont documentés avec des captures.

Prérequis du projet fourni : Python 3.10 ou supérieur et Google Chrome. Depuis `TP2/` :

```bash
python -m pip install -r requirements.txt
python -m behave
python -m behave -D headless=oui
```

Les brouillons dans `TP2/contributions/` ne sont pas automatiquement chargés par Behave ; leur intégration dans `features/` et `pages/` est coordonnée après revue. Le sujet TP2 définit les livrables et la modalité ; toute adaptation doit être confirmée pour ce TP.

## Collaboration

- `main` est la branche principale protégée ; aucun développement direct dessus.
- Chaque membre travaille dans sa branche et propose une Pull Request vers `main`.
- Stane coordonne la revue et l’intégration, avec l’approbation requise par les règles GitHub.
- Les consignes du sujet du TP concerné priment sur les exemples généraux de ce dépôt.
- Aucun push forcé, aucune suppression de branche et aucune modification de `main` sans autorisation appropriée.
- Les résultats communiqués sont ceux réellement obtenus ; un échec doit être analysé, non masqué.

Voir le [guide de contribution](CONTRIBUTING.md) pour la répartition, les conventions Git et les procédures de revue.

## Communication

Le groupe utilise WhatsApp pour les échanges rapides et GitHub pour les branches, les commits, les Pull Requests et leur revue. Signalez rapidement tout blocage avec la commande utilisée, le message obtenu et le contexte. Les décisions affectant les fichiers communs doivent être communiquées à l’équipe.
