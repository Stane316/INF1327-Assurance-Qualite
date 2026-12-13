"""Page objet : la page de connexion de GestNotes Web.

Le modèle « Page Object » regroupe dans une classe tout ce qui concerne
une page : comment trouver ses éléments et comment interagir avec eux.
Les étapes Gherkin n'utilisent jamais Selenium directement : elles
appellent ces méthodes. Si l'interface change, on ne modifie qu'ici.
"""
from selenium.webdriver.common.by import By


class PageConnexion:
    CHAMP_EMAIL = (By.ID, "email")
    CHAMP_MOT_DE_PASSE = (By.ID, "motdepasse")
    BOUTON_CONNEXION = (By.ID, "btn-connexion")
    MESSAGE = (By.ID, "message-connexion")
    VUE = (By.ID, "vue-connexion")

    def __init__(self, driver):
        self.driver = driver

    def ouvrir(self, url):
        self.driver.get(url)

    def est_affichee(self):
        return self.driver.find_element(*self.VUE).is_displayed()

    def saisir_email(self, email):
        champ = self.driver.find_element(*self.CHAMP_EMAIL)
        champ.clear()
        champ.send_keys(email)

    def saisir_mot_de_passe(self, mot_de_passe):
        champ = self.driver.find_element(*self.CHAMP_MOT_DE_PASSE)
        champ.clear()
        champ.send_keys(mot_de_passe)

    def cliquer_connexion(self):
        self.driver.find_element(*self.BOUTON_CONNEXION).click()

    def se_connecter(self, email, mot_de_passe):
        self.saisir_email(email)
        self.saisir_mot_de_passe(mot_de_passe)
        self.cliquer_connexion()

    def message(self):
        return self.driver.find_element(*self.MESSAGE).text

    def bouton_connexion_actif(self):
        return self.driver.find_element(*self.BOUTON_CONNEXION).is_enabled()
