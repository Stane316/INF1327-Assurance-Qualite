"""Tests unitaires du module gestnotes.bulletin (règles R7 et R8)."""

from unittest.mock import Mock

from gestnotes.bulletin import Bulletin, classement
from gestnotes.etudiant import Etudiant
from gestnotes.ue import EC, UE, Semestre



# Règle R7 : classement


def test_classement_simple():
    resultats = [
        ("ETU000001", 11.5),
        ("ETU000002", 16.0),
        ("ETU000003", 13.0),
    ]

    assert classement(resultats) == [
        (1, "ETU000002", 16.0),
        (2, "ETU000003", 13.0),
        (3, "ETU000001", 11.5),
    ]


def test_classement_liste_vide():
    assert classement([]) == []


def test_classement_ex_aequo():
    resultats = [
        ("ETU000001", 10),
        ("ETU000002", 15),
        ("ETU000003", 12),
        ("ETU000004", 12),
    ]

    obtenu = classement(resultats)

    assert [rang for rang, _, _ in obtenu] == [1, 2, 2, 4]
    assert [moyenne for _, _, moyenne in obtenu] == [15, 12, 12, 10]
    assert {(m, moy) for _, m, moy in obtenu} == set(resultats)


def test_classement_tous_ex_aequo():
    resultats = [
        ("ETU000001", 14.0),
        ("ETU000002", 14.0),
        ("ETU000003", 14.0),
    ]

    obtenu = classement(resultats)

    assert [rang for rang, _, _ in obtenu] == [1, 1, 1]
    assert {(m, moy) for _, m, moy in obtenu} == set(resultats)



# Règle R8 : contenu du bulletin


def test_contenu_bulletin_valide():

    etudiant = Etudiant("ETU123456", "Alice Dupont", "alice.dupont@uac.bj")

    ue1 = UE("INF101", 6, [EC("Algorithmique", 2, 15.0)])
    ue2 = UE("INF102", 6, [EC("Base de données", 1, 15.0)])

    semestre = Semestre([ue1, ue2])
    bulletin = Bulletin(etudiant, semestre)

    assert bulletin.contenu() == {
        "matricule": "ETU123456",
        "nom": "Alice Dupont",
        "moyenne": 15.0,
        "mention": "Bien",
        "decision": "Validé",
    }


def test_contenu_bulletin_non_valide():

    etudiant = Etudiant("ETU654321", "Bob Luc", "bob.martin@uac.bj")
    ue1 = UE("INF101", 6, [EC("Algorithmique", 2, 8.0)])
    ue2 = UE("INF102", 6, [EC("Base de données", 1, 9.0)])

    semestre = Semestre([ue1, ue2])
    bulletin = Bulletin(etudiant, semestre)

    assert bulletin.contenu() == {
        "matricule": "ETU654321",
        "nom": "Bob Luc",
        "moyenne": 8.5,
        "mention": "Ajourné",
        "decision": "Non validé",
    }


def test_contenu_bulletin_non_valide_avec_ue_sous_8():

    etudiant = Etudiant("ETU111222", "Chloé Lol", "chloe.durand@uac.bj")

    ue1 = UE("INF101", 6, [EC("Algorithmique", 1, 15.0)])
    ue2 = UE("INF102", 6, [EC("Base de données", 1, 7.0)])

    semestre = Semestre([ue1, ue2])
    bulletin = Bulletin(etudiant, semestre)

    assert bulletin.contenu() == {
        "matricule": "ETU111222",
        "nom": "Chloé Lol",
        "moyenne": 11.0,
        "mention": "Passable",
        "decision": "Non validé",
    }



# Règle R8 : publication par e-mail avec unittest.mock.Mock


def test_publier_envoie_email_une_seule_fois_a_la_bonne_adresse():

    etudiant = Etudiant("ETU123456", "Alice Dupont", "alice.dupont@uac.bj")
    semestre = Semestre([UE("INF101", 6, [EC("Algorithmique", 1, 15.0)])])
    bulletin = Bulletin(etudiant, semestre)
    service_mail = Mock()

    resultat = bulletin.publier(service_mail)

    assert resultat is True
    service_mail.envoyer.assert_called_once()
    adresse, sujet, contenu = service_mail.envoyer.call_args.args
    assert adresse == "alice.dupont@uac.bj"
    assert "ETU123456" in sujet
    assert "Alice Dupont" in contenu
    assert "15.0" in contenu
    assert "Bien" in contenu
    assert "Validé" in contenu


def test_publier_sans_email_n_appelle_pas_envoyer():

    etudiant = Etudiant("ETU654321", "Bob Luc")
    semestre = Semestre([UE("INF101", 6, [EC("Algorithmique", 1, 15.0)])])
    bulletin = Bulletin(etudiant, semestre)
    service_mail = Mock()

    resultat = bulletin.publier(service_mail)

    assert resultat is False
    service_mail.envoyer.assert_not_called()


def test_publier_avec_email_vide_n_appelle_pas_envoyer():

    etudiant = Etudiant("ETU654321", "Bob Luc", "")
    semestre = Semestre([UE("INF101", 6, [EC("Algorithmique", 1, 15.0)])])
    bulletin = Bulletin(etudiant, semestre)
    service_mail = Mock()

    resultat = bulletin.publier(service_mail)

    assert resultat is False
    service_mail.envoyer.assert_not_called()

