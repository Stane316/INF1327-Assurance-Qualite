"""Étapes propres à la fonctionnalité « Résultats de l'UE » (règle F3).

Les étapes de connexion et d'ajout d'EC sont définies par Dylan dans
notes_steps.py et ne sont pas redéfinies ici. Aucun appel Selenium direct :
tout passe par la page objet PageNotes.
"""
from behave import when, then

from pages.page_notes import PageNotes


def _page_notes(context):
    """Renvoie la page objet des notes (créée à la connexion, sinon ici)."""
    if not hasattr(context, "page_notes"):
        context.page_notes = PageNotes(context.driver)
    return context.page_notes


@when('je supprime l\'EC "{nom}"')
def etape_supprimer_ec(context, nom):
    _page_notes(context).supprimer_ec(nom)


@then('la moyenne de l\'UE est "{attendue}"')
def etape_moyenne(context, attendue):
    obtenue = _page_notes(context).moyenne()
    assert obtenue == attendue, f"Moyenne attendue « {attendue} », obtenue « {obtenue} »"


@then('la mention de l\'UE est "{attendue}"')
def etape_mention(context, attendue):
    obtenue = _page_notes(context).mention()
    assert obtenue == attendue, f"Mention attendue « {attendue} », obtenue « {obtenue} »"


@then('la décision de l\'UE est "{attendue}"')
def etape_decision(context, attendue):
    obtenue = _page_notes(context).decision()
    assert obtenue == attendue, f"Décision attendue « {attendue} », obtenue « {obtenue} »"


@then("le tableau des EC contient exactement les lignes suivantes :")
def etape_tableau_exact(context):
    attendues = [
        {"nom": ligne["nom"], "coef": ligne["coefficient"], "note": ligne["note"]}
        for ligne in context.table
    ]
    obtenues = _page_notes(context).lignes()
    assert obtenues == attendues, f"Tableau attendu {attendues}, obtenu {obtenues}"


@then("le tableau des EC ne contient plus aucune ligne")
def etape_tableau_vide(context):
    obtenues = _page_notes(context).lignes()
    assert obtenues == [], f"Le tableau devrait être vide, obtenu {obtenues}"
