# Signalement d'anomalies — R4 (Étudiant)

Auteur : Mike — contribution `contributions/mike/test_etudiant_r4.py`
Destinataire : Stan (rapport d'anomalies, exercice 8)
Commande de reproduction (depuis `TP1/`) :

```bash
python -m pytest -v contributions/mike/test_etudiant_r4.py
```

Résultat obtenu : `3 failed, 15 passed` — les 3 échecs correspondent aux 2 anomalies ci-dessous (un défaut, deux jeux de données).

---

## ANO-01 — Un matricule de 7 chiffres est accepté

| Champ | Contenu |
|---|---|
| Identifiant | ANO-01 |
| Titre | Un matricule « ETU » suivi de 7 chiffres est accepté par `Etudiant` |
| Module / fonction | `gestnotes/etudiant.py` — `Etudiant.__init__` |
| Règle non respectée | R4 : le matricule est « ETU » suivi d'**exactement** 6 chiffres ; donnée invalide → `ValueError` |
| Test qui révèle le défaut | `test_matricule_invalide_leve_une_value_error[trop_long]` |
| Données d'entrée | `Etudiant("ETU1234567", "Awa Diallo")` |
| Résultat attendu | `ValueError` |
| Résultat obtenu | Objet créé sans erreur, `matricule == "ETU1234567"` |
| Sortie pytest | `FAILED ...test_etudiant_r4.py::test_matricule_invalide_leve_une_value_error[trop_long] — Failed: DID NOT RAISE ValueError` |
| Cause probable | `re.match(r"ETU\d{6}", matricule)` n'ancre pas la fin de chaîne (pas de `$` ni `fullmatch`) |
| Sévérité (justifiée) | **Majeure** : violation directe de R4 sur l'identifiant de l'étudiant ; des matricules inexistants sont acceptés, ce qui peut produire des doublons/collisions d'identifiants dans les classements et bulletins. N'empêche pas l'application de fonctionner → ni bloquante ni critique. |
| Priorité proposée | Haute |

---

## ANO-02 — Un nom composé uniquement d'espaces est accepté

| Champ | Contenu |
|---|---|
| Identifiant | ANO-02 |
| Titre | Un nom composé uniquement d'espaces est accepté et enregistré vide par `Etudiant` |
| Module / fonction | `gestnotes/etudiant.py` — `Etudiant.__init__` |
| Règle non respectée | R4 : le nom ne peut être ni vide ni composé uniquement d'espaces ; il est enregistré sans les espaces de début et de fin ; donnée invalide → `ValueError` |
| Tests qui révèlent le défaut | `test_nom_invalide_leve_une_value_error[espaces_seulement]`, `test_nom_invalide_leve_une_value_error[espaces_blancs]` |
| Données d'entrée | `Etudiant("ETU123456", "   ")` et `Etudiant("ETU123456", "\t\n")` |
| Résultat attendu | `ValueError` |
| Résultat obtenu | Objet créé sans erreur ; `nom == ""` après `.strip()` |
| Sortie pytest | `FAILED ...test_nom_invalide_leve_une_value_error[espaces_seulement] — Failed: DID NOT RAISE ValueError`<br>`FAILED ...test_nom_invalide_leve_une_value_error[espaces_blancs] — Failed: DID NOT RAISE ValueError` |
| Cause probable | Le contrôle teste `nom == ""` **avant** d'appliquer `.strip()` (`nom.strip() == ""` corrigerait le contrôle) |
| Sévérité (justifiée) | **Majeure** : un étudiant peut exister sans nom ; les bulletins et listes afficheront un nom vide. Violation directe de R4, mais l'application reste utilisable → ni bloquante ni critique. |
| Priorité proposée | Haute |

---

Remarque : les tests sont conformes au cahier des charges R4 ; ils ne doivent pas être modifiés pour devenir verts et le code de `gestnotes/` ne doit pas être corrigé (règle 4.1 du CONTRIBUTING). La correction relèvera d'un ticket de développement séparé.