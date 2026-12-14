"""Préparation du bonus : vérification de l’état initial, sans implémenter la modification."""
from behave import then


@then('la moyenne avant modification est "{moyenne}"')
def etape_verifier_moyenne_initiale(context, moyenne):
    obtenue = context.page_notes.moyenne()
    assert obtenue == moyenne, f"Moyenne attendue : {moyenne} ; obtenue : {obtenue}"
