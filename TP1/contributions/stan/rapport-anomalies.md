# Rapport d’anomalies — TP1 GestNotes

**UE :** INF1327 — Bases du génie logiciel  
**Matière :** Assurance qualité et test de logiciel  
**Responsable du rapport :** Stan  
**État :** brouillon évolutif — une anomalie confirmée à ce jour  
**Version du code testé :** code métier de `main` au commit `cca7b6a`, présent dans la branche `tp1/stan` au commit `867e482` ; les tests R1 figurent dans ce dernier commit.

## Périmètre et méthode

Ce rapport rassemble uniquement des anomalies confirmées par une exécution reproductible et reliées à une règle du sujet. Plusieurs échecs dus au même défaut sont regroupés dans une fiche. Le rapport sera complété au fur et à mesure des résultats vérifiés des membres de l’équipe.

## ANO-01 — La note maximale 20 est refusée par `valider_note`

| Champ | Description |
|---|---|
| **Statut** | Confirmée par test ; correction non réalisée dans le cadre du TP. |
| **Module / fonction** | `TP1/gestnotes/notes.py` — `valider_note(note)`. |
| **Règle non respectée** | R1, sujet du TP1 page 2 : une note entière ou décimale entre 0 et 20, bornes incluses, est valide et doit être renvoyée. |
| **Test révélateur** | `TP1/contributions/stan/test_notes_r1.py::test_note_valide_est_renvoyee[20]`. Le cas `[20.0]` révèle le même défaut. |
| **Données d’entrée** | `20` (entier) ; également `20.0` (décimal). |
| **Résultat attendu** | La fonction renvoie la note fournie sans lever d’exception. |
| **Résultat obtenu** | La fonction lève `ValueError: Note hors limites : 20` ; pour `20.0`, le message se termine par `20.0`. |
| **Sévérité proposée** | **Majeure.** Une valeur valide située à la borne maximale est refusée, ce qui viole R1 ; le défaut ne rend pas à lui seul toute l’application inutilisable. Des conséquences sur des fonctionnalités dépendantes sont possibles, mais ne sont pas quantifiées ici sans tests complémentaires. |
| **Priorité proposée** | **Haute, à valider par le responsable de l’équipe.** La validation des notes est une règle de base utilisée par d’autres traitements : clarifier ce défaut tôt limite le risque de bloquer leur vérification. La priorité traduit l’urgence de traitement, pas la gravité intrinsèque. Dans ce TP, « traitement » signifie documenter et communiquer le défaut, pas corriger le code audité. |

### Environnement observé

- Windows (`win32`), Python 3.11.9, pytest 8.3.4 et pytest-cov 7.1.0, d’après la sortie communiquée par Stan.
- Une exécution indépendante dans l’environnement de l’assistant, avec Python 3.13.18 et pytest 9.2.0, a montré les mêmes échecs.

### Étapes de reproduction

Depuis le dossier `TP1/`, après installation des dépendances :

```bash
python -m pytest -v contributions/stan/test_notes_r1.py
```

Repérer les deux cas `test_note_valide_est_renvoyee[20]` et `test_note_valide_est_renvoyee[20.0]`.

### Preuve d’exécution

Extrait de la sortie pytest communiquée par Stan :

```text
FAILED contributions/stan/test_notes_r1.py::test_note_valide_est_renvoyee[20]
  - ValueError: Note hors limites : 20
FAILED contributions/stan/test_notes_r1.py::test_note_valide_est_renvoyee[20.0]
  - ValueError: Note hors limites : 20.0
2 failed, 17 passed
```

### Analyse technique

La condition observée dans `valider_note` est `NOTE_MIN <= note < NOTE_MAX`. Elle inclut la borne inférieure mais exclut la borne supérieure. Les deux échecs correspondent au même défaut de frontière ; ils ne constituent pas deux anomalies distinctes.

**Décision dans le cadre du TP :** conserver les tests conformes à R1 et documenter l’écart sans modifier le code métier original.

---

## Suivi des autres anomalies

Aucune autre anomalie n’est déclarée dans cette version du rapport. Les échecs transmis ultérieurement seront examinés avant toute création de fiche.
