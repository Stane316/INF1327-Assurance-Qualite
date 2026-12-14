"""Étapes provisoires pour préparer l'exécution rouge du bonus.

À copier uniquement dans features/steps/ d'une copie de test isolée.
Ces étapes utilisent les pages objets existantes et ne développent pas
la modification d'une note. Après intégration des étapes communes de Dylan,
les comparer et réutiliser celles du groupe pour éviter les doublons.
"""
from behave import then, when


@when('j\'ajoute l\'EC "{nom}" avec le coefficient "{coefficient}" et la note "{note}"')
def etape_ajouter_ec_pour_bonus(context, nom, coefficient, note):
    context.page_notes.ajouter_ec(nom, coefficient, note)


@then('la moyenne avant modification est "{moyenne}"')
def etape_verifier_moyenne_initiale(context, moyenne):
    obtenue = context.page_notes.moyenne()
    assert obtenue == moyenne, f"Moyenne attendue : {moyenne} ; obtenue : {obtenue}"
