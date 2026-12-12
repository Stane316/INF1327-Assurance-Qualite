"""Tests de la règle R1 : validation d'une note entre 0 et 20 inclus."""

import pytest

from gestnotes.notes import valider_note


# Chaque valeur valide doit être renvoyée, y compris les bornes 0 et 20.
@pytest.mark.parametrize("note", [0, 0.01, 10, 12.5, 19.99, 20, 20.0])
def test_note_valide_est_renvoyee(note):
    assert valider_note(note) == note


# Les valeurs numériques en dehors de l'intervalle doivent être refusées.
@pytest.mark.parametrize("note", [-1, -0.01, 20.01, 21])
def test_note_numerique_hors_intervalle_leve_value_error(note):
    with pytest.raises(ValueError):
        valider_note(note)


# Les booléens sont invalides, même si bool est une sous-classe de int.
@pytest.mark.parametrize(
    "note",
    ["12", "texte", None, True, False, [], [12], {}],
    ids=[
        "chaine-numerique",
        "texte",
        "none",
        "true",
        "false",
        "liste-vide",
        "liste",
        "dictionnaire",
    ],
)
def test_type_non_valide_leve_value_error(note):
    with pytest.raises(ValueError):
        valider_note(note)
