"""Tests de la règle R9 : note après rattrapage."""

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
