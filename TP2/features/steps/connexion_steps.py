"""Étapes (step definitions) de la fonctionnalité « Connexion » (règle F1).

Les étapes communes (connexion de l'enseignant, ajout des EC, tableau)
sont définies dans notes_steps.py de Dylan : elles ne sont pas redéfinies ici.
"""
from behave import given, when, then

from pages.page_connexion import PageConnexion
from pages.page_notes import PageNotes


def _page_notes(context):
    if not hasattr(context, "page_notes"):
        context.page_notes = PageNotes(context.driver)
    return context.page_notes


@given("je suis sur la page de connexion")
def etape_page_connexion(context):
    context.page_connexion = PageConnexion(context.driver)
    context.page_connexion.ouvrir(context.url_app)
    assert context.page_connexion.est_affichee()


@when('je me connecte avec l\'e-mail "{email}" et le mot de passe "{mot_de_passe}"')
def etape_se_connecter(context, email, mot_de_passe):
    context.page_connexion.se_connecter(email, mot_de_passe)


@when('je me connecte avec l\'e-mail "" et le mot de passe ""')
def etape_se_connecter_deux_vides(context):
    context.page_connexion.se_connecter("", "")


@when('je me connecte avec l\'e-mail "" et le mot de passe "{mot_de_passe}"')
def etape_se_connecter_email_vide(context, mot_de_passe):
    context.page_connexion.se_connecter("", mot_de_passe)


@when('je me connecte avec l\'e-mail "{email}" et le mot de passe ""')
def etape_se_connecter_mot_de_passe_vide(context, email):
    context.page_connexion.se_connecter(email, "")


@when("je me connecte avec un mot de passe incorrect {nombre:d} fois")
def etape_echecs_consecutifs(context, nombre):
    for _ in range(nombre):
        context.page_connexion.se_connecter("prof@univ.edu", "mauvais-mot-de-passe")


@when("je me déconnecte")
def etape_deconnexion(context):
    _page_notes(context).se_deconnecter()


@then("la page de saisie des notes est affichée")
def etape_page_notes_affichee(context):
    context.page_notes = PageNotes(context.driver)
    assert context.page_notes.est_affichee(), "La page des notes n'est pas affichée"


@then("la page de connexion est affichée")
def etape_page_connexion_affichee(context):
    assert context.page_connexion.est_affichee(), "La page de connexion n'est pas affichée"


@then('le message de connexion est "{message}"')
def etape_message_connexion(context, message):
    obtenu = context.page_connexion.message()
    assert obtenu == message, f"Message attendu : {message!r} ; obtenu : {obtenu!r}"


@then("le bouton de connexion est désactivé")
def etape_bouton_desactive(context):
    assert not context.page_connexion.bouton_connexion_actif(), "Le bouton devrait être désactivé"


@then("le bouton de connexion est activé")
def etape_bouton_actif(context):
    assert context.page_connexion.bouton_connexion_actif(), "Le bouton devrait être activé"


@then('je vois "{texte}"')
def etape_je_vois(context, texte):
    utilisateur = _page_notes(context).utilisateur()
    assert texte in utilisateur, f"Texte introuvable : {texte}"
