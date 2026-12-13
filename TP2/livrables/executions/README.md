# Exécutions de la consolidation TP2 — groupe OG

Cette consolidation est une copie de travail préparée avant l’intégration dans le dépôt. Les résultats ne sont pas ceux d’une version déjà fusionnée ; les reproduire sur la version effectivement livrée.

- **Base Git :** `main` à `398dafc` (PR #9, #10, #11 et #12 fusionnées).
- **Bonus Stane :** `tp2/stane` à `668c4d3`, non fusionné à la base lors de l’essai.
- **Environnement :** Linux, Python 3.13.18, Behave 1.3.3, Selenium 4.55.0 et Chrome for Testing 160.0.8195.19.
- **Application :** `TP2/app/index.html` identique octet pour octet à la base `main` ci-dessus.

## Suite complète

Commande depuis `TP2/` : `python -m behave -D headless=oui`.

```text
0 features passed, 3 failed, 1 error, 0 skipped
40 scenarios passed, 7 failed, 3 error, 0 skipped
206 steps passed, 7 failed, 8 skipped, 14 undefined
```

Les 7 scénarios obligatoires échouent sur des écarts du logiciel décrit dans le sujet ; les 3 scénarios bonus se terminent en erreur parce que les étapes de modification ne sont pas définies. Leur résultat est une étape rouge BDD, pas trois anomalies confirmées.

## Scénarios obligatoires uniquement

Commande : `python -m behave -D headless=oui --tags="not @bonus"`.

```text
0 features passed, 3 failed, 1 skipped
40 scenarios passed, 7 failed, 3 skipped
190 steps passed, 7 failed, 38 skipped
```

Les 3 scénarios `skipped` sont ceux du bonus, explicitement exclus de cette mesure ; ils sont exécutés séparément et ne sont pas présentés comme réussis. Les 38 étapes `skipped` incluent 30 étapes du bonus exclu et 8 étapes non exécutées après des échecs dans les scénarios obligatoires.

## Bonus seul

Commande : `python -m behave -D headless=oui features/modifier_note.feature`.

```text
0 features passed, 0 failed, 1 error, 0 skipped
0 scenarios passed, 0 failed, 3 error, 0 skipped
16 steps passed, 0 failed, 0 skipped, 14 undefined
```

Le scénario d’erreur du bonus suppose que les règles de validité de F2 s’appliquent aussi à la modification ; le sujet ne détaille pas ce point. L’ancienne preuve rouge figure dans `contributions/stane/preuve/`.

## Captures

Sept captures ont été générées par le hook Behave pour les sept scénarios obligatoires échoués ; elles sont dans `TP2/captures/`. Les captures ne montrent pas toujours la valeur initialement saisie, d’où l’importance d’y joindre le scénario et la sortie. Une capture antérieure de Mike, nommée `ANO-TP2-F1-01_...`, est également conservée. Les résultats doivent être communiqués à Marcel et associés aux fiches après revue.
