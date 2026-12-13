"""Page objet : la page de saisie des notes de GestNotes Web.

Certaines méthodes sont à compléter (voir le sujet du TP, exercice 2).
"""
from selenium.webdriver.common.by import By


class PageNotes:
    VUE = (By.ID, "vue-notes")
    UTILISATEUR = (By.ID, "utilisateur-connecte")
    BOUTON_DECONNEXION = (By.ID, "btn-deconnexion")
    CHAMP_NOM = (By.ID, "ec-nom")
    CHAMP_COEF = (By.ID, "ec-coef")
    CHAMP_NOTE = (By.ID, "ec-note")
    BOUTON_AJOUTER = (By.ID, "btn-ajouter")
    MESSAGE = (By.ID, "message-ec")
    LIGNES = (By.CSS_SELECTOR, "#table-ec tbody tr")
    MOYENNE = (By.ID, "moyenne")
    MENTION = (By.ID, "mention")
    DECISION = (By.ID, "decision")

    def __init__(self, driver):
        self.driver = driver

    def est_affichee(self):
        return self.driver.find_element(*self.VUE).is_displayed()

    def utilisateur(self):
        return self.driver.find_element(*self.UTILISATEUR).text

    def ajouter_ec(self, nom, coefficient, note):
        for locator, valeur in ((self.CHAMP_NOM, nom),
                                (self.CHAMP_COEF, coefficient),
                                (self.CHAMP_NOTE, note)):
            champ = self.driver.find_element(*locator)
            champ.clear()
            champ.send_keys(str(valeur))
        self.driver.find_element(*self.BOUTON_AJOUTER).click()

    def moyenne(self):
        return self.driver.find_element(*self.MOYENNE).text

    # ------------------------------------------------------------------
    # À COMPLÉTER (exercice 2)
    # ------------------------------------------------------------------
    def mention(self):
        """Renvoie le texte de la mention affichée."""
        raise NotImplementedError("À compléter")

    def decision(self):
        """Renvoie le texte de la décision (« UE validée » ou « UE non validée »)."""
        raise NotImplementedError("À compléter")

    def message_erreur(self):
        """Renvoie le message d'erreur affiché sous le formulaire de saisie."""
        raise NotImplementedError("À compléter")

    def lignes(self):
        """Renvoie la liste des EC du tableau, sous forme de dictionnaires
        {"nom": ..., "coef": ..., "note": ...} (textes affichés)."""
        raise NotImplementedError("À compléter")

    def supprimer_ec(self, nom):
        """Clique sur le bouton « Supprimer » de la ligne de l'EC `nom`."""
        raise NotImplementedError("À compléter")

    def se_deconnecter(self):
        """Clique sur « Se déconnecter »."""
        raise NotImplementedError("À compléter")
