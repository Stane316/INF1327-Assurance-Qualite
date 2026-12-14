# TP2 — BDD : GestNotes Web

UE INF1327 — Assurance qualité et test de logiciel
Groupe : OG

Ce projet décrit des scénarios d’acceptation en Gherkin français et les exécute avec Behave et Selenium, selon le modèle Page Object. Le [sujet TP2](../référence/TP2_BDD_sujet.pdf) est la référence pour les règles et le travail demandé.

## Organisation

```text
TP2/
├── app/                 Application originale à tester : ne pas modifier
├── features/            Scénarios intégrés, configuration et étapes Python
│   ├── connexion.feature
│   ├── saisie_notes.feature
│   ├── resultats.feature
│   ├── modifier_note.feature    Bonus BDD, étape rouge, tag @bonus
│   ├── environment.py
│   └── steps/
├── pages/               Pages objets intégrées
├── contributions/       Contributions et preuves des membres, non chargées par Behave
├── captures/            Captures d’écran des scénarios en échec
├── livrables/rapports/  Rapport d’anomalies et documents de travail
├── livrables/executions/ Résultats d’exécution joints à cette consolidation
├── behave.ini
└── requirements.txt
```

Les documents et fichiers originaux du professeur dans `référence/` restent inchangés. En particulier, ne pas modifier `app/index.html` pour faire réussir les scénarios : documenter les écarts observés. Les contributions individuelles sont conservées pour la traçabilité ; seuls les fichiers dans `features/`, `features/steps/` et `pages/` constituent la suite intégrée.

## Prérequis et installation

Python 3.10 ou supérieur, Google Chrome et les dépendances du projet. Depuis `TP2/` :

```bash
python -m pip install -r requirements.txt
```

Selenium peut nécessiter un accès Internet au premier lancement pour obtenir le pilote correspondant à Chrome.

## Exécution

Suite complète, bonus inclus :

```bash
python -m behave -D headless=oui
```

Le bonus décrit une fonctionnalité non implémentée : ses étapes de modification sont volontairement non définies pour illustrer l’étape rouge BDD. La suite complète peut donc indiquer des scénarios en erreur en plus des échecs des scénarios obligatoires.

Pour mesurer séparément les scénarios obligatoires, sans compter le bonus :

```bash
python -m behave -D headless=oui --tags="not @bonus"
```

Le résumé Behave marque alors les trois scénarios bonus `skipped` : ils sont exclus explicitement de cette mesure, pas déclarés réussis. Le bonus doit aussi être exécuté séparément pour conserver la preuve rouge :

```bash
python -m behave -D headless=oui features/modifier_note.feature
```

Un code de sortie non nul est attendu lorsque des scénarios échouent ou ont des étapes non définies. Distinguer anomalie de l’application, erreur d’automatisation et étape du bonus non implémentée. Ne pas masquer un échec conforme au sujet.

## Captures et rapport

Le hook Behave fourni crée une capture dans `captures/` quand un scénario a le statut `failed`. Les erreurs d’environnement ou les étapes non définies ne donnent pas nécessairement de capture automatique. Chaque défaut confirmé doit être décrit dans le rapport d’anomalies avec scénario, règle, reproduction, attendu, obtenu et capture. Les résultats dans `livrables/executions/` correspondent à une exécution datée de la consolidation et doivent être régénérés si les fichiers changent.

Le fichier du bonus est une proposition BDD en étape rouge. Dans son scénario d’erreur, l’application des règles de saisie F2 à la modification est une hypothèse à confirmer si nécessaire ; aucun texte exact de message d’erreur n’est imposé dans le scénario.

## Livraison

Le sujet demande les dossiers `features/`, `pages/`, `captures/` et le rapport d’anomalies. La modalité de groupe confirmée oralement est : un groupe, un livrable ; pour OG, l’archive est nommée **`TP2_OG.zip`**. Vérifier le contenu et les résultats sur la version réellement livrée.
