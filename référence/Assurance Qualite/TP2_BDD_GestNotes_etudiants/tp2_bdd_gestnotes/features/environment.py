"""Configuration de Behave : démarrage et arrêt du navigateur.

En cas d'échec, une capture d'écran est enregistrée dans le dossier captures/.

Options (en ligne de commande) :
  behave -D headless=oui     navigateur invisible (plus rapide)
  behave -D app=chemin.html  tester une autre version de l'application
"""
import os
import pathlib

from selenium import webdriver
from selenium.webdriver.chrome.service import Service

RACINE = pathlib.Path(__file__).resolve().parent.parent


def before_all(context):
    donnees = context.config.userdata
    app = pathlib.Path(donnees.get("app", RACINE / "app" / "index.html")).resolve()
    context.url_app = app.as_uri()
    context.headless = donnees.get("headless", "non").lower() in ("oui", "true", "1")


def before_scenario(context, scenario):
    options = webdriver.ChromeOptions()
    if context.headless:
        options.add_argument("--headless=new")
    options.add_argument("--window-size=1280,900")
    if hasattr(os, "geteuid") and os.geteuid() == 0:
        # Linux en administrateur (conteneur Docker, intégration continue)
        options.add_argument("--no-sandbox")
        options.add_argument("--disable-dev-shm-usage")
    # Facultatif : chemin d'un ChromeDriver précis (sinon Selenium le gère seul)
    chemin_driver = os.environ.get("CHROMEDRIVER")
    service = Service(chemin_driver) if chemin_driver else Service()
    context.driver = webdriver.Chrome(options=options, service=service)
    context.driver.implicitly_wait(2)


def after_scenario(context, scenario):
    if not hasattr(context, "driver"):
        return
    if scenario.status == "failed":
        # Capture d'écran de l'échec : preuve à joindre à la fiche d'anomalie
        dossier = RACINE / "captures"
        dossier.mkdir(exist_ok=True)
        nom = "".join(c if c.isalnum() else "_" for c in scenario.name)[:60]
        context.driver.save_screenshot(str(dossier / f"{nom}.png"))
    context.driver.quit()
