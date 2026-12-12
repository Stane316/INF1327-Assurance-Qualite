# Rapport d’anomalies — TP1 GestNotes

**UE :** INF1327 — Bases du génie logiciel  
**Matière :** Assurance qualité et test de logiciel  
**Responsable du rapport :** Stan  
**État :** proposition à relire et valider par l’équipe  
**Références :** sujet TP1, pages 2 à 5 et annexe page 7 ; code métier d’origine, base `main` `0b2c412` ; bonus R9 et tests de Stan à `b5f8972`.

## 1. Méthode et environnement

Les fiches ci-dessous concernent les écarts effectivement reproduits avec les contributions consolidées dans une copie de travail isolée. Les échecs de plusieurs tests causés par un même défaut sont regroupés. Les priorités et sévérités sont des propositions à valider par Stan ; elles ne constituent pas des exigences du sujet. Le code métier original n’a pas été corrigé.

**Environnement d’audit :** Linux, Python 3.13.18, pytest 9.2.0 et pytest-cov 7.1.0.

**Reproduction depuis `TP1/` :**

```bash
python -m pytest -v
```

Chaque test peut également être lancé isolément en précisant son chemin indiqué ci-dessous. Dans la copie consolidée examinée : **109 cas réussis et 18 échoués**. Les échecs sont répartis dans les neuf fiches ; ils ne représentent pas 18 défauts distincts.

## ANO-01 — La note maximale 20 est refusée

- **Module / fonction :** `gestnotes/notes.py` — `valider_note`.
- **Règle non respectée :** R1, la note 20 est valide, borne supérieure incluse ; impact observable également en R2.
- **Test révélateur :** `tests/test_notes.py::test_note_valide_est_renvoyee[20]` ; les cas avec `20.0` et certaines moyennes révèlent la même cause.
- **Données d’entrée :** `20` ou `20.0`.
- **Résultat attendu :** la note est renvoyée.
- **Résultat obtenu :** `ValueError: Note hors limites : 20` ou `20.0`.
- **Sévérité proposée :** majeure : une note valide est rejetée et la règle de base est violée.
- **Priorité proposée :** haute : ce contrôle est appelé par d’autres calculs ; à traiter hors du périmètre de correction du TP.
- **Cause observée :** la comparaison `note < NOTE_MAX` exclut la borne maximale.

## ANO-02 — Des listes vides provoquent une division par zéro

- **Module / fonction :** `gestnotes/notes.py` — `moyenne_ponderee`.
- **Règle non respectée :** R2, les deux listes doivent être non vides ; une entrée invalide provoque `ValueError`.
- **Test révélateur :** `tests/test_notes.py::test_listes_vides_levent_valueerror` ; les cas où une seule liste est vide sont également concernés.
- **Données d’entrée :** `notes=[]`, `coefficients=[]`.
- **Résultat attendu :** `ValueError`.
- **Résultat obtenu :** `ZeroDivisionError: division by zero`.
- **Sévérité proposée :** majeure : une entrée invalide produit une exception différente du contrat.
- **Priorité proposée :** moyenne : à traiter lors de la validation des entrées ; aucun arrêt global n’a été démontré.

## ANO-03 — Des listes de longueurs différentes sont acceptées

- **Module / fonction :** `gestnotes/notes.py` — `moyenne_ponderee`.
- **Règle non respectée :** R2, les listes doivent être de même longueur.
- **Test révélateur :** `tests/test_notes.py::test_longueurs_differentes_levent_valueerror`.
- **Données d’entrée :** `notes=[10, 12]`, `coefficients=[1]` ; le cas inverse est aussi testé.
- **Résultat attendu :** `ValueError`.
- **Résultat obtenu :** `10.0` ; le dernier élément non apparié est ignoré.
- **Sévérité proposée :** majeure : un calcul peut être renvoyé à partir de données incomplètes.
- **Priorité proposée :** haute : le résultat numérique erroné peut être utilisé sans signalement.
- **Cause observée :** utilisation de `zip` sans vérification préalable des longueurs.

## ANO-04 — Des coefficients non numériques provoquent une exception incorrecte

- **Module / fonction :** `gestnotes/notes.py` — `moyenne_ponderee`.
- **Règle non respectée :** R2, les coefficients doivent être strictement positifs et les données invalides donnent `ValueError`.
- **Test révélateur :** `tests/test_notes.py::test_coefficient_non_numerique_leve_valueerror`.
- **Données d’entrée :** `notes=[10, 12]`, `coefficients=[1, "2"]` ; le cas `None` est aussi testé.
- **Résultat attendu :** `ValueError`.
- **Résultat obtenu :** `TypeError` lors de la comparaison du coefficient à zéro.
- **Sévérité proposée :** majeure : l’exception renvoyée ne respecte pas le contrat d’erreur.
- **Priorité proposée :** moyenne : le comportement observé concerne des données invalides, sans autre impact démontré.

## ANO-05 — La moyenne 12 reçoit la mauvaise mention

- **Module / fonction :** `gestnotes/notes.py` — `mention`.
- **Règle non respectée :** R3, de 12 inclus à moins de 14 : « Assez bien ».
- **Test révélateur :** `tests/test_notes.py::test_mention_selon_la_moyenne[12-Assez bien]`.
- **Données d’entrée :** `12`.
- **Résultat attendu :** `Assez bien`.
- **Résultat obtenu :** `Passable`.
- **Sévérité proposée :** majeure : une mention métier est incorrecte à une frontière valide.
- **Priorité proposée :** haute : une mention incorrecte peut figurer sur un résultat ; l’impact concret sur d’autres fonctions n’est pas chiffré ici.

## ANO-06 — Un matricule comportant sept chiffres est accepté

- **Module / fonction :** `gestnotes/etudiant.py` — `Etudiant.__init__`.
- **Règle non respectée :** R4, `ETU` suivi d’exactement six chiffres.
- **Test révélateur :** `tests/test_etudiant.py::test_matricule_invalide_leve_une_value_error[trop_long]`.
- **Données d’entrée :** `matricule="ETU1234567"`, nom `"Awa Diallo"`.
- **Résultat attendu :** `ValueError`.
- **Résultat obtenu :** l’étudiant est créé avec le matricule trop long.
- **Sévérité proposée :** majeure : une donnée d’identification contraire à la règle est enregistrée.
- **Priorité proposée :** haute : l’identification des étudiants est une donnée structurante.
- **Cause observée :** l’expression est vérifiée avec `re.match` sans imposer la fin du matricule.

## ANO-07 — Un nom composé uniquement d’espaces est accepté

- **Module / fonction :** `gestnotes/etudiant.py` — `Etudiant.__init__`.
- **Règle non respectée :** R4, le nom ne peut être vide ou composé uniquement d’espaces.
- **Test révélateur :** `tests/test_etudiant.py::test_nom_invalide_leve_une_value_error[espaces_seulement]` ; un cas composé d’autres blancs échoue également.
- **Données d’entrée :** `matricule="ETU123456"`, `nom="   "`.
- **Résultat attendu :** `ValueError`.
- **Résultat obtenu :** l’étudiant est créé et son nom est enregistré comme chaîne vide.
- **Sévérité proposée :** majeure : une identité incomplète est acceptée malgré la règle.
- **Priorité proposée :** moyenne : la donnée est invalide ; aucun impact aval précis n’a été démontré.
- **Cause observée :** le test de chaîne vide intervient avant `strip()`.

## ANO-08 — Une note d’EC égale à 5 est traitée comme éliminatoire

- **Module / fonction :** `gestnotes/ue.py` — `UE.a_note_eliminatoire` et `UE.est_validee`.
- **Règle non respectée :** R5, seule une note strictement inférieure à 5 est éliminatoire.
- **Test révélateur :** `tests/test_ue.py::test_note_ec_exactement_5_nest_pas_eliminatoire`.
- **Données d’entrée :** deux EC de notes `5` et `19`, coefficients égaux ; moyenne `12`.
- **Résultat attendu :** UE validée (`True`).
- **Résultat obtenu :** UE non validée (`False`).
- **Sévérité proposée :** majeure : une décision de validation d’UE est incorrecte pour une note autorisée.
- **Priorité proposée :** haute : la décision de validation est une fonction métier essentielle.
- **Cause observée :** la comparaison utilise `<= 5` au lieu de la frontière stricte demandée.

## ANO-09 — Les étudiants ex æquo reçoivent des rangs différents

- **Module / fonction :** `gestnotes/bulletin.py` — `classement`.
- **Règle non respectée :** R7, les ex æquo ont le même rang et le rang suivant est sauté.
- **Test révélateur :** `tests/test_bulletin.py::test_classement_ex_aequo` ; le cas où tous sont ex æquo révèle la même cause.
- **Données d’entrée :** moyennes `15`, `12`, `12`, `10`.
- **Résultat attendu :** rangs `1, 2, 2, 4`.
- **Résultat obtenu :** rangs `1, 2, 3, 4`.
- **Sévérité proposée :** majeure : le classement est incorrect pour les égalités.
- **Priorité proposée :** haute : le rang publié peut être erroné ; aucun autre effet n’est supposé.

## 3. Limites et décision

Ces fiches correspondent aux défauts confirmés par les tests exécutés dans la copie consolidée examinée. Elles ne constituent pas une preuve d’absence d’autres défauts. Les traces détaillées et la version exacte à livrer doivent être revérifiées après l’intégration dans le dépôt. Les sévérités et priorités sont soumises à validation du chef de groupe. Conformément au sujet, le code métier d’origine n’a pas été corrigé.
