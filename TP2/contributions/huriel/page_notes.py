# Page objet : représente la page de saisie des notes
# Les étapes Behave appellent ces méthodes au lieu d'utiliser Selenium directement
# By indique comment chercher un élément : par id, par sélecteur CSS, etc.
from selenium.webdriver.common.by import By


class PageNotes:
    # Localisateurs : (méthode de recherche, valeur) pour chaque élément de la page
    # Les id viennent du HTML de l'application et ne sont écrits qu'ici
    VUE = (By.ID, "vue-notes")
    UTILISATEUR = (By.ID, "utilisateur-connecte")
    BOUTON_DECONNEXION = (By.ID, "btn-deconnexion")
    CHAMP_NOM = (By.ID, "ec-nom")
    CHAMP_COEF = (By.ID, "ec-coef")
    CHAMP_NOTE = (By.ID, "ec-note")
    BOUTON_AJOUTER = (By.ID, "btn-ajouter")
    MESSAGE = (By.ID, "message-ec")
    LIGNES = (By.CSS_SELECTOR, "#table-ec tbody tr")  # toutes les lignes du tableau
    MOYENNE = (By.ID, "moyenne")
    MENTION = (By.ID, "mention")
    DECISION = (By.ID, "decision")

    def __init__(self, driver):
        # driver = le navigateur piloté par Selenium, fourni par Behave (context.driver)
        self.driver = driver

    def est_affichee(self):
        # L'étoile * sépare le tuple en deux arguments : find_element(By.ID, "vue-notes")
        # is_displayed() est vrai seulement si la section est visible à l'écran
        return self.driver.find_element(*self.VUE).is_displayed()

    def utilisateur(self):
        # Texte affiché dans l'en-tête, du type "Connecté : prof@univ.edu"
        return self.driver.find_element(*self.UTILISATEUR).text

    def ajouter_ec(self, nom, coefficient, note):
        # La même boucle remplit les trois champs : (champ à remplir, valeur à saisir)
        for locator, valeur in ((self.CHAMP_NOM, nom),
                                (self.CHAMP_COEF, coefficient),
                                (self.CHAMP_NOTE, note)):
            champ = self.driver.find_element(*locator)
            # clear() vide le champ, send_keys() tape au clavier
            # str() permet de passer aussi un nombre (ex. 2)
            champ.clear()
            champ.send_keys(str(valeur))
        # Une fois les champs remplis, on valide avec le bouton Ajouter
        self.driver.find_element(*self.BOUTON_AJOUTER).click()

    def moyenne(self):
        # Texte de la moyenne affichée, avec une virgule (ex. "12,67")
        return self.driver.find_element(*self.MOYENNE).text

    def mention(self):
        # find_element cherche l'élément par son identifiant
        # .text renvoie le texte visible à l'écran
        return self.driver.find_element(*self.MENTION).text

    def decision(self):
        # Même principe que mention() : on lit le texte de la zone Décision
        # (UE validée, UE non validée, ou "—" s'il n'y a aucun EC)
        return self.driver.find_element(*self.DECISION).text

    def message_erreur(self):
        # Lit la zone de message située sous le formulaire de saisie
        # Le texte est vide quand il n'y a pas d'erreur
        return self.driver.find_element(*self.MESSAGE).text

    def lignes(self):
        # find_elements renvoie toutes les lignes du tableau (liste vide s'il n'y en a pas)
        # Pour chaque ligne, on lit les cellules grâce à leur classe : nom, coef, note
        # Les valeurs restent du texte, exactement comme affichées (ex. "2", pas 2)
        resultat = []
        for ligne in self.driver.find_elements(*self.LIGNES):
            resultat.append({
                "nom": ligne.find_element(By.CSS_SELECTOR, ".nom").text,
                "coef": ligne.find_element(By.CSS_SELECTOR, ".coef").text,
                "note": ligne.find_element(By.CSS_SELECTOR, ".note").text,
            })
        return resultat

    def supprimer_ec(self, nom):
        # On parcourt les lignes jusqu'à trouver celle dont le nom correspond
        # Le bouton Supprimer est cherché dans cette ligne, pas dans toute la page,
        # sinon on risquerait de cliquer sur le bouton d'un autre EC
        for ligne in self.driver.find_elements(*self.LIGNES):
            if ligne.find_element(By.CSS_SELECTOR, ".nom").text == nom:
                ligne.find_element(By.CSS_SELECTOR, "button.supprimer").click()
                return
        # Aucune ligne ne correspond : on signale l'erreur au lieu d'échouer en silence
        raise ValueError(f"EC introuvable dans le tableau : {nom}")

    def se_deconnecter(self):
        # Le clic lance la déconnexion de l'application
        # Elle affiche la page de connexion et efface les EC saisis (règle F1)
        self.driver.find_element(*self.BOUTON_DECONNEXION).click()
