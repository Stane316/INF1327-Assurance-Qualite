# TP 1 – Tests unitaires : projet GestNotes

UE INF1327 – Bases du génie logiciel – Assurance qualité et test de logiciel

GestNotes est une petite application de gestion des notes d'une université.
Votre mission : écrire des **tests unitaires** pour vérifier que le code
respecte le cahier des charges (règles R1 à R8, dans le sujet du TP et dans
les commentaires du code). **Le code contient des défauts** : à vous de les trouver.

## Installation

1. Installer Python 3.10 ou plus récent (https://www.python.org).
2. Ouvrir un terminal dans ce dossier, puis :

```
pip install -r requirements.txt
```

## Lancer les tests

```
pytest -v
```

## Mesurer la couverture de code

```
pytest --cov=gestnotes --cov-branch --cov-report=term-missing
pytest --cov=gestnotes --cov-branch --cov-report=html   # rapport dans htmlcov/index.html
```

## Organisation

```
gestnotes/
  notes.py      R1 à R3 : validation des notes, moyenne pondérée, mention
  etudiant.py   R4 : matricule et nom d'un étudiant
  ue.py         R5 et R6 : EC, UE et semestre
  bulletin.py   R7 et R8 : classement et publication du bulletin
tests/
  test_exemple.py   exemple fourni pour démarrer
```

Règle d'or : **ne modifiez pas le code de `gestnotes/`** pendant la phase de test.
Un test qui échoue sur un défaut du code est un bon test : signalez le défaut
dans votre rapport d'anomalies.
