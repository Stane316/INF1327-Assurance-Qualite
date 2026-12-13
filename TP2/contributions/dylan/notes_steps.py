from behave import given, when, then

from pages.page_connexion import PageConnexion
from pages.page_notes import PageNotes

EMAIL_ENSEIGNANT = "prof@univ.edu"
MOT_DE_PASSE_ENSEIGNANT = "Prof2026!"


@given("je suis connecté en tant qu'enseignant")
def etape_connecte_enseignant(context):
    context.page_connexion = PageConnexion(context.driver)
    context.page_connexion.ouvrir(context.url_app)
    context.page_connexion.se_connecter(EMAIL_ENSEIGNANT, MOT_DE_PASSE_ENSEIGNANT)
    context.page_notes = PageNotes(context.driver)
    assert context.page_notes.est_affichee(), \
        "La page de saisie des notes n'est pas affichée après la connexion"


@when('j\'ajoute l\'EC "{nom}" avec le coefficient "{coefficient}" et la note "{note}"')
def etape_ajouter_ec(context, nom, coefficient, note):
    context.page_notes.ajouter_ec(nom, coefficient, note)


@when('j\'ajoute un EC sans nom avec le coefficient "{coefficient}" et la note "{note}"')
def etape_ajouter_ec_sans_nom(context, coefficient, note):
    context.page_notes.ajouter_ec("", coefficient, note)


@when("j'ajoute les EC suivants :")
def etape_ajouter_plusieurs_ec(context):
    for ligne in context.table:
        context.page_notes.ajouter_ec(ligne["nom"], ligne["coefficient"], ligne["note"])


@then("le tableau des EC est vide")
@then("aucun EC n'est ajouté au tableau")
def etape_tableau_vide(context):
    lignes = context.page_notes.lignes()
    assert lignes == [], f"Le tableau devrait être vide, il contient : {lignes}"


@then("le tableau contient {nombre:d} EC")
def etape_nombre_ec(context, nombre):
    lignes = context.page_notes.lignes()
    assert len(lignes) == nombre, \
        f"{nombre} EC attendu(s), {len(lignes)} affiché(s) : {lignes}"


@then('la ligne "{nom}" affiche le coefficient "{coefficient}" et la note "{note}"')
def etape_valeurs_ligne(context, nom, coefficient, note):
    lignes = context.page_notes.lignes()
    ligne = next((l for l in lignes if l["nom"] == nom), None)
    assert ligne is not None, f"Aucune ligne pour l'EC « {nom} » dans {lignes}"
    assert ligne["coef"] == coefficient, \
        f"Coefficient attendu « {coefficient} », obtenu « {ligne['coef']} »"
    assert ligne["note"] == note, \
        f"Note attendue « {note} », obtenue « {ligne['note']} »"


@then('le message d\'erreur est "{message}"')
def etape_message_erreur(context, message):
    obtenu = context.page_notes.message_erreur()
    assert obtenu == message, f"Message attendu « {message} », obtenu « {obtenu} »"


@then('les résultats de l\'UE affichent "{symbole}"')
def etape_resultats_affichent(context, symbole):
    page = context.page_notes
    obtenus = (page.moyenne(), page.mention(), page.decision())
    assert obtenus == (symbole, symbole, symbole), \
        f"Moyenne, mention, décision attendues « {symbole} », obtenues {obtenus}"
