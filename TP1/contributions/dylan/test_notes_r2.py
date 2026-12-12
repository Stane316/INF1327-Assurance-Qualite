
import pytest
from gestnotes.notes import moyenne_ponderee


def test_moyenne_nominale_coefficients_egaux():
    assert moyenne_ponderee([10, 14], [1, 1]) == 12


def test_moyenne_avec_coefficients_differents():
    assert moyenne_ponderee([10, 16], [1, 2]) == 14


def test_moyenne_une_seule_note():
    assert moyenne_ponderee([13.5], [2]) == 13.5


def test_moyenne_avec_coefficients_decimaux():
    assert moyenne_ponderee([10, 15], [0.5, 1.5]) == 13.75


@pytest.mark.parametrize("notes, coefficients, attendu", [
    ([0, 0], [1, 3], 0),       
    ([20, 20], [2, 5], 20),   
    ([0, 20], [1, 1], 10),     
])
def test_moyenne_avec_notes_aux_bornes(notes, coefficients, attendu):
    assert moyenne_ponderee(notes, coefficients) == attendu


def test_moyenne_arrondie_a_2_decimales_vers_le_haut():
    assert moyenne_ponderee([10, 11, 11], [1, 1, 1]) == 10.67


def test_moyenne_arrondie_a_2_decimales_vers_le_bas():
    assert moyenne_ponderee([10, 10, 11], [1, 1, 1]) == 10.33


def test_listes_vides_levent_valueerror():
    with pytest.raises(ValueError):
        moyenne_ponderee([], [])


@pytest.mark.parametrize("notes, coefficients", [
    ([10, 12], [1]),       
    ([10], [1, 2]),        
])
def test_longueurs_differentes_levent_valueerror(notes, coefficients):
    with pytest.raises(ValueError):
        moyenne_ponderee(notes, coefficients)


@pytest.mark.parametrize("note_invalide", [-1, 20.01, 21, "12", None, True, [12]])
def test_note_invalide_leve_valueerror(note_invalide):
    with pytest.raises(ValueError):
        moyenne_ponderee([10, note_invalide], [1, 1])


@pytest.mark.parametrize("coefficient_invalide", [0, -1, -0.5])
def test_coefficient_non_strictement_positif_leve_valueerror(coefficient_invalide):
    with pytest.raises(ValueError):
        moyenne_ponderee([10, 12], [1, coefficient_invalide])


@pytest.mark.parametrize("coefficient_invalide", ["2", None])
def test_coefficient_non_numerique_leve_valueerror(coefficient_invalide):
    with pytest.raises(ValueError):
        moyenne_ponderee([10, 12], [1, coefficient_invalide])


@pytest.mark.parametrize("notes, coefficients", [
    ([], [1]),
    ([10], []),
])
def test_une_seule_liste_vide_leve_valueerror(notes, coefficients):
    with pytest.raises(ValueError):
        moyenne_ponderee(notes, coefficients)
