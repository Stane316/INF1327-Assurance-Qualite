"""Tests de la règle R9 : note après rattrapage."""

import pytest

from gestnotes.rattrapage import note_apres_rattrapage


def test_sans_rattrapage_conserve_note_session1():
    # Une note valide inférieure à 10 est conservée sans rattrapage.
    assert note_apres_rattrapage(8) == 8


def test_rattrapage_superieur_remplace_note_session1():
    # La meilleure note est retenue si le rattrapage améliore le résultat.
    assert note_apres_rattrapage(8, 12) == 12


def test_rattrapage_inferieur_conserve_note_session1():
    # Une note de rattrapage inférieure ne dégrade pas la note.
    assert note_apres_rattrapage(8, 5) == 8


@pytest.mark.parametrize("note_s1", [10, 15, 20])
@pytest.mark.parametrize("note_r", [None, 12])
def test_session1_au_moins_10_interdit_rattrapage(note_s1, note_r):
    # À partir de 10, la fonction doit refuser le cas, même sans note R.
    with pytest.raises(ValueError):
        note_apres_rattrapage(note_s1, note_r)


@pytest.mark.parametrize("note_s1", [-1, -0.01, 20.01, 21, True, False, "8", None, [], float("nan"), float("inf")])
def test_note_session1_invalide_leve_value_error(note_s1):
    # R1 refuse les valeurs hors limites et les types non valides.
    with pytest.raises(ValueError):
        note_apres_rattrapage(note_s1)


@pytest.mark.parametrize("note_r", [-1, -0.01, 20.01, 21, True, False, "12", [], float("nan"), float("inf")])
def test_note_rattrapage_invalide_leve_value_error(note_r):
    # Une note fournie au rattrapage doit également respecter R1.
    with pytest.raises(ValueError):
        note_apres_rattrapage(8, note_r)
