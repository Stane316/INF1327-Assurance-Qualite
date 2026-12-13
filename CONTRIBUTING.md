# Guide de contribution — INF1327

Ce guide décrit les règles communes de collaboration et les consignes connues pour chaque TP. Lire le sujet et le README du TP concerné avant de contribuer : leurs exigences spécifiques priment sur les exemples généraux ci-dessous. Un futur TP sera organisé après lecture de son propre sujet.

## 1. Principes communs

1. `main` est la seule branche principale ; elle est protégée. Ne pas y développer directement.
2. Chaque membre travaille sur sa branche et propose une Pull Request (PR) vers `main`. Aucune branche `develop` n’est utilisée.
3. Stane coordonne la revue et l’intégration ; les approbations et protections GitHub applicables doivent être respectées.
4. Ne jamais modifier les ressources originales dans [`référence/`](référence/). Travailler sur les copies prévues pour chaque TP.
5. Ne pas modifier les fichiers d’un autre membre sans coordination. Ne pas forcer un push, supprimer une branche ou contourner une protection.
6. Chaque contribution indique son objectif, ses fichiers, ses commandes de vérification, les résultats réellement observés et ses éventuelles dépendances.
7. Un test conforme peut échouer à cause d’un défaut de l’application. Ne pas le supprimer ni modifier son attendu uniquement pour obtenir une exécution verte. Distinguer anomalie métier, erreur de test et problème d’environnement.

## 2. Équipe

- ANIAMBOSSOU Stane-Junior — coordination, revue et intégration.
- DENAKPO Huriel.
- GBAGUIDI Dylan.
- FANGNIGBE Marcus.
- GOUTHON Mike.
- DINLA Marcel.

## 3. Démarrer et travailler avec Git

Cloner le dépôt une seule fois si nécessaire :

```bash
git clone https://github.com/Stane316/INF1327-Assurance-Qualite.git
cd INF1327-Assurance-Qualite
```

Avant de changer de branche, vérifier l’état du travail :

```bash
git status
```

Si des modifications ou des fichiers non suivis risquent d’être perdus ou écrasés, les examiner avant de continuer et demander de l’aide en cas de doute. Depuis un espace propre, créer une branche personnelle depuis la dernière version de `main` :

```bash
git switch main
git pull --ff-only origin main
git switch -c tp2/prenom
```

Adapter `tp2` et `prenom` au travail assigné. Créer la branche une seule fois ; si elle existe déjà, utiliser `git switch tp2/prenom`. Ne pas créer ou utiliser la branche d’un autre membre.

Exemples pour le TP2 : `tp2/stane`, `tp2/dylan`, `tp2/marcus`, `tp2/mike`, `tp2/huriel`, `tp2/marcel`. Les noms historiques du TP1, notamment `tp1/stan`, restent inchangés.

## 4. Commit, push et Pull Request

Vérifier puis ajouter seulement les fichiers de sa contribution :

```bash
git status
git add TP2/contributions/prenom/
git diff --cached --stat
git commit -m "test(tp2): implement assigned scenarios"
git push -u origin tp2/prenom
```

Adapter le chemin et le message à la contribution ; par exemple, une documentation peut utiliser `docs(tp2): ...`. Pour les envois suivants, `git push` suffit généralement. Ne pas ajouter les copies temporaires d’exécution ni les fichiers d’un autre membre.

Ouvrir une PR de sa branche vers `main`. Y préciser :

- exercice et règles concernés ;
- fichiers fournis et dépendances non encore intégrées ;
- commandes réellement exécutées, versions utiles et résultats réussis, échoués, ignorés ou non implémentés selon l’outil ;
- anomalies suspectées et preuves ;
- conformité aux restrictions du sujet et absence de modification des références.

Stane examine la PR. L’auteur ne fusionne pas lui-même sa contribution, sauf organisation explicitement décidée et protections respectées. Une PR peut demander des corrections ou être vérifiée avec des dépendances encore en attente ; une anomalie du produit n’est pas automatiquement un motif de rejet.

Pour actualiser une branche lorsque cela est nécessaire, avec un espace de travail propre :

```bash
git fetch origin
git switch tp2/prenom
git merge origin/main
```

En cas de conflit, arrêter et demander de l’aide. Ne jamais utiliser un push forcé pour le contourner.

## 5. TP1 — Tests unitaires

### Répartition

| Membre | Périmètre |
|---|---|
| Stane | R1 ; coordination du rapport d’anomalies, bonus R9 et intégration |
| Dylan | R2 : moyenne pondérée |
| Marcus | R3 : mentions et valeurs limites |
| Mike | R4 : étudiant |
| Huriel | R5–R6 : UE et semestre |
| Marcel | R7–R8 : classement et bulletin ; analyse transversale de la couverture |

La couverture est transversale : les auteurs restent responsables de leurs tests respectifs. Le dossier personnel historique de Stane pour ce TP est `TP1/contributions/stan/` ; les chemins historiques des autres contributions sont ceux réellement présents dans le dépôt.

### Règles et exécution

Voir le [README TP1](TP1/README.md) et le [sujet TP1](référence/TP1_Tests_unitaires_sujet.pdf). Ne pas corriger le code métier original de `TP1/gestnotes/` pour faire passer les tests ; l’ajout de `rattrapage.py` relève du bonus explicitement autorisé. Les contributions provisoires doivent être consolidées dans les fichiers finaux avant livraison ; les tests de `contributions/` ne sont pas collectés par défaut par la configuration `pytest.ini`.

Depuis `TP1/` :

```bash
python -m pip install -r requirements.txt
python -m pytest -v
python -m pytest --cov=gestnotes --cov-branch --cov-report=term-missing
```

Le sujet fixe un objectif de couverture des branches. Préciser la version et les chemins de tests utilisés ; distinguer le taux des branches, celui des instructions et la mesure combinée. Les résultats et anomalies doivent être vérifiables.

## 6. TP2 — BDD avec GestNotes Web

Voir le [README TP2](TP2/README.md), le [sujet TP2](référence/TP2_BDD_sujet.pdf) et le projet fourni dans [`référence/`](référence/). Le sujet prévoit Gherkin français, Behave, Selenium et Page Object.

### Répartition validée

| Membre | Périmètre |
|---|---|
| Mike | Exercice 1 : scénarios et étapes de connexion F1 |
| Huriel | Exercice 2 : compléter la page objet des notes |
| Dylan | Exercice 3 : saisie F2 et étapes communes de saisie |
| Marcus | Exercice 4 : résultats F3 et étapes spécifiques |
| Marcel | Exercice 5 : coordination des anomalies, captures et rapport |
| Stane | Coordination, revue, intégration, vérification globale et bonus BDD |

### Contributions et intégration

Chaque membre prépare son travail dans `TP2/contributions/<prenom>/` : `mike`, `huriel`, `dylan`, `marcus`, `marcel` ou `stane`. Ces dossiers sont destinés aux contributions et brouillons ; Behave ne charge pas automatiquement leurs scénarios ou leurs définitions d’étapes.

Après revue, les fichiers exécutables seront intégrés dans `TP2/features/`, `TP2/features/steps/` et `TP2/pages/`, conformément au sujet. Les copies temporaires permettant de tester une contribution avant intégration ne doivent pas être ajoutées par inadvertance à la PR. Ne pas modifier `TP2/app/index.html`.

Dylan définit les étapes communes de connexion en tant qu’enseignant et d’ajout des EC ; Marcus les réutilise sans les redéfinir. Ils coordonnent les phrases Gherkin et les étapes supplémentaires. Mike utilise la méthode `PageNotes.se_deconnecter()` complétée par Huriel pour le scénario de déconnexion. Les autres dépendances et interfaces sont communiquées avant modification des fichiers communs.

Les étapes Gherkin doivent appeler des pages objets, sans accès Selenium direct. Le fichier d’exemple initial contient un accès direct à `context.driver.page_source` : cette vérification est à déplacer derrière une méthode de page objet lors de la contribution de connexion.

### Installation et vérification

Prérequis : Python 3.10 ou supérieur et Google Chrome. Depuis `TP2/` :

```bash
python -m pip install -r requirements.txt
python -m behave -D headless=oui
```

Le pilote peut nécessiter un téléchargement au premier lancement. L’exemple initial validé ne couvre pas l’ensemble des exercices. Lors d’une revue, préciser la version, les fonctionnalités exécutées et le nombre réel de scénarios réussis, échoués, ignorés ou non définis. Une définition manquante ou une erreur Selenium ne prouve pas à elle seule une anomalie de l’application.

Pour le bonus BDD, le sujet demande de rédiger au moins trois scénarios de modification d’une note, dont un cas d’erreur, avant tout développement ; leur exécution doit illustrer une étape rouge ou non implémentée. Ne pas inventer de comportement supplémentaire ni modifier l’application pour produire un résultat artificiel.

### Anomalies et livraison

Chaque anomalie suspectée est transmise avec la règle, le scénario, les étapes de reproduction, les données, le résultat attendu, le résultat obtenu et une capture. Marcel coordonne le rapport, avec l’aide des auteurs et de Stane. Les fiches sont confirmées après reproduction.

Le sujet demande une archive contenant `features/`, `pages/`, `captures/` et le rapport. Il précise une modalité en binômes et un nom d’archive `TP2_NOM1_NOM2.zip` ; vérifier toute adaptation éventuelle pour le groupe et le nom du fichier avant la remise.

## 7. Autres travaux pratiques

Lorsque de nouvelles références seront fournies, lire leur sujet en entier et examiner leur code avant de définir branches, outils, répartition, exceptions de modification et livrables. Ne pas supposer que les règles techniques des TP1 ou TP2 s’appliquent automatiquement.

## 8. Signalement d’un blocage

Contacter Stane et indiquer :

1. la branche, le TP et l’exercice ;
2. le fichier et la commande exécutée ;
3. le message complet et le résultat attendu ;
4. les essais déjà effectués et les éventuelles dépendances manquantes.

GitHub sert à conserver l’historique des fichiers, des commits et des PR ; WhatsApp sert aux échanges rapides et à la coordination. Toute décision qui modifie les interfaces communes doit être partagée à l’équipe.
