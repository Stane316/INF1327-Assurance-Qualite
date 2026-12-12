"""Tests de la classe Etudiant (règle R4)."""
import pytest

from gestnotes.etudiant import Etudiant


def test_creation_valide_avec_email():
    etudiant = Etudiant("ETU123456", "Awa Diallo", "awa@univ.edu")
    assert etudiant.matricule == "ETU123456"
    assert etudiant.nom == "Awa Diallo"
    assert etudiant.email == "awa@univ.edu"


def test_creation_valide_sans_email():
    etudiant = Etudiant("ETU000001", "Jean Dupont")
    assert etudiant.email is None


def test_nom_est_nettoye_des_espaces_autour():
    etudiant = Etudiant("ETU123456", "  Awa Diallo  ")
    assert etudiant.nom == "Awa Diallo"


@pytest.mark.parametrize(
    "matricule",
    [
        "ETU12345",    # trop court : 5 chiffres
        "ETU1234567",  # trop long : 7 chiffres
        "etu123456",   # minuscules
        "ABC123456",   # mauvais préfixe
        "ETU12345A",   # lettre à la place d'un chiffre
        "ETU12A456",   # lettre au milieu
        "ETU 123456",  # espace dans le matricule
        "",            # chaîne vide
        None,          # type invalide
        123456,        # type invalide
    ],
    ids=[
        "trop_court",
        "trop_long",
        "minuscules",
        "mauvais_prefixe",
        "lettre_finale",
        "lettre_au_milieu",
        "espace",
        "vide",
        "None",
        "entier",
    ],
)
def test_matricule_invalide_leve_une_value_error(matricule):
    with pytest.raises(ValueError):
        Etudiant(matricule, "Awa Diallo")


@pytest.mark.parametrize(
    "nom",
    ["", "   ", "\t\n", None, 42],
    ids=["vide", "espaces_seulement", "espaces_blancs", "None", "entier"],
)
def test_nom_invalide_leve_une_value_error(nom):
    with pytest.raises(ValueError):
        Etudiant("ETU123456", nom)
