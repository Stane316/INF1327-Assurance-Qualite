"""Tests de la règle R9 : note après rattrapage."""

from gestnotes.rattrapage import note_apres_rattrapage


def test_sans_rattrapage_conserve_note_session1():
    # Une note valide inférieure à 10 est conservée sans rattrapage.
    assert note_apres_rattrapage(8) == 8
