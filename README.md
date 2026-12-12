# INF1327 — Assurance qualité et test de logiciel

**UE :** Bases du génie logiciel  
**Établissement :** IFRI — Université d'Abomey-Calavi  
**Responsable de groupe :** Stan  
**Équipe :** 6 membres

Dépôt collaboratif consacré aux travaux pratiques de l'UE INF1327. Il centralise les références pédagogiques, les contributions individuelles, les travaux intégrés et les livrables de groupe.

---

## 1. Objectif du dépôt

Ce dépôt constitue notre espace de travail commun pour les trois travaux pratiques du cours d'Assurance qualité et test de logiciel.

Il poursuit quatre objectifs :

- Centraliser les documents et ressources fournis par l'enseignant.
- Organiser les contributions de chaque membre.
- Faciliter la collaboration, le contrôle et l'intégration du travail.
- Conserver un historique structuré et traçable des réalisations.

Notre démarche repose sur les principes de l'assurance qualité logicielle : conformité aux exigences, traçabilité, reproductibilité, vérification et documentation.

## 2. Organisation du dépôt

```text
INF1327-Assurance-Qualite/
│
├── README.md
├── CONTRIBUTING.md
│
├── référence/
│   └── Documents et ressources originales du professeur
│
├── TP1/
│   ├── gestnotes/
│   ├── tests/
│   ├── contributions/
│   ├── livrables/
│   ├── pytest.ini
│   ├── requirements.txt
│   └── README.md
│
├── TP2/
│
└── TP3/
```

### `référence/`

Contient les documents pédagogiques et les ressources originales transmis par l'enseignant : supports de cours, sujets de TP, code source et autres fichiers de référence.

**Ce répertoire est conservé à l'état original.** Les travaux et modifications doivent être effectués dans les espaces dédiés aux TP.

### `TP1/`, `TP2/` et `TP3/`

Ces répertoires contiennent respectivement nos espaces de travail pour les trois travaux pratiques.

Chaque TP dispose de sa propre structure, de ses contributions, de ses tests et de ses livrables.

Le premier TP porte sur les tests unitaires du projet GestNotes avec Python et pytest.

## 3. Travail pratique 1 — Tests unitaires

**Sujet :** Tester le projet GestNotes avec Python et pytest.

**Environnement technique :**
- Python 3.10 ou supérieur.
- pytest.
- pytest-cov.

L'objectif est de vérifier la conformité du logiciel aux exigences fonctionnelles, de concevoir des cas de test pertinents, de mesurer la couverture du code et de documenter les anomalies constatées.

Le dossier `TP1/` constitue notre copie de travail du projet fourni par l'enseignant.

Les règles métier R1 à R8 doivent être vérifiées par des tests. Une fonctionnalité supplémentaire R9 est proposée sous forme d'exercice bonus en TDD.

**Important :** le code métier original de GestNotes ne doit pas être corrigé pendant les exercices de test. Les défauts doivent être révélés et documentés. L'unique ajout métier autorisé concerne le module `gestnotes/rattrapage.py` de l'exercice bonus.

## 4. Organisation de l'équipe

Le groupe est constitué de six membres :

| Membre | Rôle |
|---|---|
| Stan | Chef de groupe — coordination et intégration |
| Dylan | Contributeur |
| Marcus | Contributeur |
| Mike | Contributrice |
| HHuriel | Contributeur |
| Marcel | Contributeur |

La répartition détaillée des exercices, des responsabilités et des modalités de contribution est définie dans [`CONTRIBUTING.md`](CONTRIBUTING.md).

## 5. Workflow collaboratif

Le dépôt utilise un workflow Git simple :

- `main` : branche principale protégée, destinée aux travaux validés.
- Branches individuelles : espaces de travail des contributeurs.
- Pull Requests : mécanisme de proposition, de vérification et d'intégration des contributions.

Aucune branche `develop` n'est utilisée.

Les contributeurs travaillent sur leurs branches respectives et proposent leurs modifications via des Pull Requests vers `main`.

Le chef de groupe assure la revue, la coordination et l'intégration des contributions.

## 6. Démarrer

### Prérequis

- Git.
- Python 3.10 ou supérieur pour TP1.
- Un compte GitHub disposant d'une invitation acceptée au dépôt.

### Récupérer le dépôt

```bash
git clone https://github.com/Stane316/INF1327-Assurance-Qualite.git
cd INF1327-Assurance-Qualite
```

### Consulter les règles de collaboration

Avant toute contribution, lire attentivement [`CONTRIBUTING.md`](CONTRIBUTING.md).

Ce document définit les branches, les commandes Git, les conventions de fichiers, les responsabilités et le processus de Pull Request.

## 7. Principes de qualité

Tout travail réalisé dans ce dépôt doit respecter les principes suivants :

1. **Conformité :** chaque réalisation doit répondre aux consignes du sujet.
2. **Traçabilité :** les modifications doivent être associées à leur auteur et à leur objectif.
3. **Reproductibilité :** les tests et les procédures doivent pouvoir être exécutés par un autre membre.
4. **Lisibilité :** les fichiers, fonctions, tests et documents doivent être clairement nommés.
5. **Intégrité :** les références originales et les comportements du code testé ne doivent pas être altérés.
6. **Collaboration :** chaque membre assume sa partie et signale rapidement les difficultés.

## 8. Communication et coordination

WhatsApp est utilisé pour les échanges rapides, les annonces et le suivi des difficultés.

GitHub reste notre référence commune pour :
- Le code et les tests.
- Les branches et les commits.
- Les Pull Requests.
- Les revues et les décisions d'intégration.
- Les livrables versionnés.

Toute décision technique importante ayant une incidence sur le travail commun doit être communiquée au groupe.

---

**UE INF1327 — Bases du génie logiciel**  
*Assurance qualité et test de logiciel — Travail collaboratif.*