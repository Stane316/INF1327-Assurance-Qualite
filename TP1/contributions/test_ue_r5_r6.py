#Exercice 5 : tests de R5 (UE) et R6 (Semestre).

#Table de décision de la règle R5

#                        R1   R2   R3   R4
#   C1 : moyenne >= 10   V    V    F    F
#   C2 : note < 5        F    V    F    V
#   A1 : UE validée      X


import pytest
from gestnotes.ue import Semestre
# Q2 - Table de décision de R5
@pytest.mark.parametrize("couples, attendu", [
    pytest.param([(12, 1), (14, 1)], True,  id="regle1-moy13-sans-note-eliminatoire"),
    pytest.param([(3, 1), (19, 1)],  False, id="regle2-moy11-avec-note-3"),
    pytest.param([(8, 1), (9, 1)],   False, id="regle3-moy8.5-sans-note-eliminatoire"),
    pytest.param([(3, 1), (10, 1)],  False, id="regle4-moy6.5-avec-note-3"),
])
def test_validation_ue_table_de_decision(faire_ue, couples, attendu):
    assert faire_ue("X", 3, *couples).est_validee() is attendu
# Q3 - Valeurs limites de R5
def test_ue_validee_si_moyenne_exactement_10(faire_ue):
    # (8 + 12) / 2 = 10 pile : "supérieure ou égale à 10"
    assert faire_ue("X", 3, (8, 1), (12, 1)).est_validee() is True
def test_note_ec_exactement_5_nest_pas_eliminatoire(faire_ue):
    # moyenne (5 + 19) / 2 = 12 ; 5 n'est pas "strictement inférieure à 5"
    assert faire_ue("X", 3, (5, 1), (19, 1)).est_validee() is True
def test_note_ec_4_99_est_eliminatoire(faire_ue):
    # moyenne (4,99 + 19,01) / 2 = 12 ; 4,99 < 5 -> éliminatoire
    assert faire_ue("X", 3, (4.99, 1), (19.01, 1)).est_validee() is False
# Q4 - Semestre (R6) : décision et crédits obtenus
def test_semestre_valide(ue_maths, ue_info):
    # moyenne (12,67*6 + 12*4) / 10 = 12,4 ; les deux UE sont validées
    sem = Semestre([ue_maths, ue_info])
    assert sem.est_valide() is True
    assert sem.credits_obtenus() == 10
def test_semestre_valide_par_compensation(ue_maths, faire_ue):
    ue_b = faire_ue("B", 4, (8.5, 1))
    sem = Semestre([ue_maths, ue_b])
    assert sem.est_valide() is True
    assert sem.credits_obtenus() == 10
def test_semestre_refuse_car_une_ue_sous_8(ue_maths, faire_ue):
    ue_b = faire_ue("B", 4, (7, 1))
    sem = Semestre([ue_maths, ue_b])
    assert sem.est_valide() is False
    assert sem.credits_obtenus() == 6
def test_semestre_refuse_pour_moyenne_insuffisante(ue_info, faire_ue):
    ue_a = faire_ue("A", 6, (8.5, 1))
    sem = Semestre([ue_a, ue_info])
    assert sem.est_valide() is False
    assert sem.credits_obtenus() == 4