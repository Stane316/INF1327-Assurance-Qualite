# CONTRIBUTING — Guide de contribution

Bienvenue dans le dépôt collaboratif de l'UE INF1327 — Assurance qualité et test de logiciel.

Ce document définit les règles que chaque membre doit respecter pour contribuer aux travaux pratiques.

**Toute contribution au dépôt implique le respect de ces conventions.**

---

# 1. Principes généraux

Notre organisation repose sur les principes suivants :

- Chaque membre possède un périmètre de travail clairement défini.
- Chaque membre travaille sur sa propre branche Git.
- La branche `main` ne doit jamais être utilisée directement pour développer.
- Toute modification doit être proposée par Pull Request.
- Le chef de groupe centralise la revue et l'intégration.
- Les références originales du professeur sont conservées sans modification.

Nous utilisons une organisation simple, sans branche `develop`.

## 1.1. Hiérarchie Git

```text
                         main
                    (branche protégée)
                           |
              +------------+------------+
              |            |            |
           tp1/stan    tp1/dylan    tp1/marcus
              |            |            |
           tp1/mike    tp1/HHuriel    tp1/marcel
              |            |            |
              +------------+------------+
                           |
                    Pull Requests
                           |
                   Revue par Stan
                           |
                    Intégration main
```

Chaque branche est indépendante et part de `main`.

Les Pull Requests constituent le seul circuit normal d'intégration dans `main`.

# 2. Répartition des responsabilités — TP1

Le TP1 porte sur les tests unitaires du projet GestNotes.

La répartition est la suivante :

| Membre  | Exercice         | Périmètre                                                           |
| ------- | ---------------- | ------------------------------------------------------------------- |
| Stan    | Exercice 1       | Validation d'une note — R1                                          |
| Dylan   | Exercice 2       | Moyenne pondérée — R2                                               |
| Marcus  | Exercice 3       | Mentions et valeurs limites — R3                                    |
| Mike    | Exercice 4       | Étudiant — R4                                                       |
| HHuriel | Exercice 5       | UE et semestre — R5 et R6                                           |
| Marcel  | Exercices 6 et 7 | Classement, bulletin et publication — R7 et R8 ; couverture de code |

**Responsabilités complémentaires de Stan :**
- Exercice 8 : coordination et rédaction du rapport d'anomalies à partir des défauts confirmés par tous les contributeurs.
- Exercice bonus : développement de R9 selon la méthode TDD.
- Intégration des contributions.
- Vérification globale de la conformité du TP.
- Préparation et validation du livrable final.

L'exercice 7 est transversal : Marcel analyse la couverture de l'ensemble des tests et transmet les lacunes aux contributeurs concernés. Chaque auteur reste responsable de compléter les tests de son propre périmètre.

# 3. Organisation des fichiers de contribution

Pour éviter les conflits, chaque membre travaille d'abord dans son propre dossier.

```text
TP1/
│
├── contributions/
│   ├── stan/
│   ├── dylan/
│   ├── marcus/
│   ├── mike/
│   ├── HHuriel/
│   └── marcel/
│
├── tests/
│
├── gestnotes/
│
└── livrables/
```

## 3.1. Fichiers temporaires attendus

| Membre  | Fichier ou production de contribution         |
| ------- | --------------------------------------------- |
| Stan    | `contributions/stan/test_notes_r1.py`         |
| Dylan   | `contributions/dylan/test_notes_r2.py`        |
| Marcus  | `contributions/marcus/test_notes_r3.py`       |
| Mike    | `contributions/mike/test_etudiant_r4.py`      |
| HHuriel | `contributions/HHuriel/test_ue_r5_r6.py`      |
| Marcel  | `contributions/marcel/test_bulletin_r7_r8.py` |

HHuriel peut également ajouter ses fixtures provisoires dans `contributions/HHuriel/conftest.py`.

Stan conservera son brouillon de rapport d'anomalies et son travail TDD dans son dossier personnel.

## 3.2. Intégration des tests définitifs

Les fichiers de contribution servent à travailler séparément. Ils ne remplacent pas la structure finale exigée par le professeur.

Après vérification, le travail sera consolidé comme suit :

| Fichier final | Contenu | Responsable de consolidation |
|---|---|---|
| `tests/test_notes.py` | R1, R2 et R3 | Stan |
| `tests/test_etudiant.py` | R4 | Stan après contribution de Mike |
| `tests/test_ue.py` | R5 et R6 | Stan après contribution d'HHuriel |
| `tests/conftest.py` | Fixtures communes | Stan après contribution d'HHuriel |
| `tests/test_bulletin.py` | R7 et R8 | Stan après contribution de Marcel |
| `tests/test_rattrapage.py` | R9, bonus | Stan |

Cette consolidation est particulièrement importante pour `test_notes.py` : Stan, Dylan et Marcus travaillent tous sur le module `notes.py`, mais aucun d'eux ne doit écraser directement le travail de l'autre.

Les fichiers temporaires de contribution seront retirés du livrable final après consolidation et vérification.

# 4. Règles techniques du TP1

## 4.1. Respect du code original

Le dossier `référence/` ne doit jamais être modifié.

Dans la copie de travail `TP1/`, le code métier original de `gestnotes/` ne doit pas être modifié pour rendre les tests passants.

La seule exception autorisée est l'exercice bonus R9, qui demande explicitement la création de :

```text
TP1/gestnotes/rattrapage.py
```

Il est interdit de corriger les défauts des fonctions originales pour masquer les anomalies recherchées par le TP.

## 4.2. Conception des tests

Chaque test doit correspondre à un comportement précis.

Les tests doivent privilégier :
- Des noms explicites.
- Les partitions d'équivalence.
- Les valeurs limites.
- Les tables de décision.
- La paramétrisation avec `pytest.mark.parametrize`.
- Les fixtures pour les objets réutilisés.
- Les mocks pour isoler les services externes.

Une erreur de test doit être distinguée d'une véritable anomalie du logiciel.

Un test conforme au cahier des charges peut légitimement échouer lorsque le logiciel contient un défaut.

Ne supprimez pas un test pertinent et ne modifiez pas son résultat attendu dans le seul but d'obtenir une exécution entièrement verte.

## 4.3. Gestion des anomalies

Toute anomalie suspectée doit être signalée à Stan avec :

- Le module concerné.
- La règle du cahier des charges.
- Le nom du test.
- Les données d'entrée.
- Le résultat attendu.
- Le résultat obtenu.
- La sortie ou preuve d'exécution.

Seules les anomalies effectivement démontrées seront intégrées au rapport final.

# 5. Installation et exécution

Les commandes doivent être exécutées depuis la racine du projet `TP1/`, et non depuis la racine générale du dépôt.

```bash
cd TP1
```

## 5.1. Installation

```bash
python -m pip install -r requirements.txt
```

## 5.2. Exécuter les contributions individuelles

Exemple pour Dylan :

```bash
pytest -v contributions/dylan/test_notes_r2.py
```

Chaque contributeur doit exécuter son fichier avant de proposer son travail.

Les fichiers de contribution étant provisoires et situés hors de `tests/`, ils ne sont pas inclus dans la découverte automatique habituelle du projet.

## 5.3. Exécuter les tests intégrés

```bash
pytest -v
```

## 5.4. Mesurer la couverture

```bash
pytest --cov=gestnotes --cov-branch --cov-report=term-missing
```

Générer le rapport HTML :

```bash
pytest --cov=gestnotes --cov-branch --cov-report=html
```

Le rapport sera disponible dans :

```text
TP1/htmlcov/index.html
```

L'objectif demandé par le professeur est d'atteindre au moins 90 % de couverture des branches.

Toute couverture annoncée doit être appuyée par le rapport d'exécution réel.

# 6. Workflow Git obligatoire

## 6.1. Récupérer le dépôt

Chaque membre clone le dépôt une seule fois sur son ordinateur :

```bash
git clone https://github.com/Stane316/INF1327-Assurance-Qualite.git
```

Entrer dans le dépôt :

```bash
cd INF1327-Assurance-Qualite
```

## 6.2. Créer sa branche personnelle

Avant de commencer :

```bash
git switch main
git pull --ff-only origin main
git switch -c tp1/prenom
```

Remplacez `prenom` par votre identifiant de branche attribué.

Exemples :

```text
tp1/stan
tp1/dylan
tp1/marcus
tp1/mike
tp1/HHuriel
tp1/marcel
```

Chaque branche doit être créée une seule fois.

Ne créez pas de branche portant le nom d'un autre membre.

## 6.3. Travailler et enregistrer ses modifications

Vérifier les fichiers modifiés :

```bash
git status
```

Ajouter uniquement ses propres fichiers :

```bash
git add TP1/contributions/prenom/
```

Créer un commit explicite :

```bash
git commit -m "test(tp1): implement assigned exercise"
```

Envoyer sa branche sur GitHub :

```bash
git push -u origin tp1/prenom
```

Pour les commits suivants :

```bash
git add TP1/contributions/prenom/
git commit -m "test(tp1): improve test coverage"
git push
```

Ne créez pas de commits sans message explicite.

## 6.4. Garder sa branche à jour

Lorsque Stan intègre de nouvelles contributions dans `main`, les autres membres peuvent actualiser leur branche :

```bash
git fetch origin

git switch main
git pull --ff-only origin main

git switch tp1/prenom
git merge main
```

Résoudre les éventuels conflits avant de continuer, puis envoyer les modifications :

```bash
git push
```

En cas de conflit ou de doute, demander de l'aide avant de poursuivre. Ne forcez jamais un push pour contourner un conflit.

## 6.5. Ouvrir une Pull Request

Une fois le travail prêt :

1. Aller sur le dépôt GitHub.
2. Ouvrir l'onglet Pull Requests.
3. Créer une nouvelle Pull Request.
4. Choisir sa branche personnelle comme branche source.
5. Choisir `main` comme branche de destination.
6. Donner un titre explicite.
7. Décrire les fichiers et les tests réalisés.
8. Publier la Pull Request.

Exemple :

```text
Base : main
Compare : tp1/dylan
```

Stan examine la contribution et donne son accord avant l'intégration.

**Il ne faut pas fusionner soi-même sa Pull Request dans `main`.**

# 7. Convention de nommage des commits

Utiliser des messages courts, précis et compréhensibles.

Exemples :

```text
test(tp1): add R1 note validation cases
test(tp1): add weighted average tests
test(tp1): cover student validation rules
test(tp1): add UE and semester test cases
test(tp1): add bulletin and ranking tests
docs(tp1): document identified anomalies
feat(tp1): implement R9 recovery feature
```

Les types de commits recommandés sont :

- `test` : ajout ou amélioration de tests.
- `feat` : nouvelle fonctionnalité autorisée.
- `docs` : documentation.
- `refactor` : réorganisation sans changement de comportement.
- `chore` : maintenance et organisation.

# 8. Règles de Pull Request et de revue

Chaque Pull Request doit contenir :

### Description
- L'exercice concerné.
- La règle fonctionnelle concernée.
- Les fichiers ajoutés ou modifiés.

### Vérifications
- Commandes exécutées.
- Résultats observés.
- Tests réussis et tests échoués.
- Anomalies éventuellement révélées.

### Engagements
- Aucun fichier de référence original modifié.
- Aucune correction non autorisée du code métier.
- Aucun fichier appartenant à un autre contributeur écrasé.
- Travail conforme à la répartition des exercices.

Stan effectue la revue et décide de l'intégration.

Une Pull Request peut être acceptée, renvoyée pour modification ou refusée si elle ne respecte pas le cahier des charges.

# 9. Communication et signalement des blocages

En cas de difficulté :
1. Ne pas attendre la dernière minute.
2. Expliquer précisément le problème dans WhatsApp.
3. Indiquer le fichier, la commande et le message d'erreur.
4. Préciser ce qui a déjà été essayé.

Les décisions qui affectent les fichiers communs doivent être communiquées avant toute modification.

# 10. Objectif de la contribution

Le but n'est pas simplement de produire des fichiers ou d'accumuler des commits.

Nous cherchons à livrer un travail cohérent, vérifiable, reproductible et conforme aux exigences du professeur.

Chaque membre est responsable de la qualité de sa contribution.

Le chef de groupe est responsable de l'intégration, de la cohérence globale et de la validation du livrable final.

---

**UE INF1327 — Assurance qualité et test de logiciel**  
*Une contribution claire, une intégration maîtrisée, un livrable vérifiable.*