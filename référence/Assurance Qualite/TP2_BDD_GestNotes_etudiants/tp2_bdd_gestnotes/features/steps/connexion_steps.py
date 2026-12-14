"""Étapes (step definitions) de la fonctionnalité « Connexion »."""
from behave import given, when, then

from pages.page_connexion import PageConnexion
from pages.page_notes import PageNotes


@given("je suis sur la page de connexion")
def etape_page_connexion(context):
    context.page_connexion = PageConnexion(context.driver)
    context.page_connexion.ouvrir(context.url_app)
    assert context.page_connexion.est_affichee()


@when('je me connecte avec l\'e-mail "{email}" et le mot de passe "{mot_de_passe}"')
def etape_se_connecter(context, email, mot_de_passe):
    context.page_connexion.se_connecter(email, mot_de_passe)


@then("la page de saisie des notes est affichée")
def etape_page_notes_affichee(context):
    context.page_notes = PageNotes(context.driver)
    assert context.page_notes.est_affichee(), "La page des notes n'est pas affichée"


@then('je vois "{texte}"')
def etape_je_vois(context, texte):
    assert texte in context.driver.page_source, f"Texte introuvable : {texte}"
