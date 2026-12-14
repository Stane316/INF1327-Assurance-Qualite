# Rapport d’anomalies — TP2 GestNotes Web (BDD)

**UE :** INF1327 — Bases du génie logiciel  
**Matière :** Assurance qualité et test de logiciel  
**Groupe :** OG  
**Responsable de l’exercice 5 :** DINLA Marcel  
**État :** rapport corrigé après audit et validé par Stane pour le groupe OG.  
**Origine :** contribution de DINLA Marcel, PR #13, commit `8324688` ; adaptations d’intégration documentées ci-dessous.
**Références :** sujet TP2 (`référence/TP2_BDD_sujet.pdf`, pages 3 à 5), modèle de fiche d’anomalie du TP1 (`référence/TP1_Tests_unitaires_sujet.pdf`, annexe page 7)



## Membres et contributions du groupe OG

- **ANIAMBOSSOU Stane-Junior** : coordination, intégration et bonus BDD.
- **DENAKPO Huriel** : page objet (exercice 2).
- **GBAGUIDI Dylan** : saisie des notes et étapes communes (exercice 3).
- **FANGNIGBE Marcus** : résultats de l’UE (exercice 4).
- **GOUTHON Mike** : connexion (exercice 1).
- **DINLA Marcel** : rapport d’anomalies et preuves (exercice 5).

## Contrôle indépendant de l’intégration simulée

Une exécution distincte a été réalisée sous Linux sur une **fusion simulée dans une copie isolée**, associant la branche de Stane `b58b384` et la contribution de Marcel `8324688` (arbre Git simulé `6c25b21f77f4c457367a7f1c31341b1ba6297f5f`). L’application était identique à celle de `main`. Commande depuis `TP2/` : `python -m behave -D headless=oui`.

**Résultats mesurés :** 40 scénarios réussis, 7 échoués et 3 en erreur ; 206 étapes réussies, 7 échouées, 8 ignorées et 14 non définies ; code de sortie 1. Les trois scénarios en erreur sont ceux du bonus non implémenté ; les sept scénarios échoués correspondent aux anomalies documentées. [Journal de cette exécution](preuves/resultat-integration-simulee.txt).

Ce contrôle est distinct de l’exécution du commit `main` après fusion présentée ci-dessous. Les données historiques de l’essai croisé ci-dessous restent distinctes.

## Audit indépendant de la version fusionnée

La suite complète a été exécutée sous Linux, en copie isolée, à partir de `main` commit `0624ef01fe2b6c3e8f88fba9469e046faed4abb6` (fusion de la PR #14). La commande depuis `TP2/` est `python -m behave -D headless=oui`. L’application correspond à celle de `main` avant consolidation.

Résultat réellement mesuré : **40 scénarios réussis, 7 échoués, 3 en erreur** ; **206 étapes réussies, 7 échouées, 8 ignorées, 14 non définies** ; code de sortie 1. Les sept échecs correspondent aux quatre fiches ; les trois erreurs concernent les scénarios bonus non implémentés. [Journal d'audit du commit fusionné](preuves/resultat-audit-main-0624ef0.txt).

Cet audit porte sur le commit indiqué ; ce document de rapport a été corrigé après ce test. Une éventuelle modification du code ou des tests nécessiterait une nouvelle exécution. Les deux exécutions Windows ci-dessous restent conservées avec leurs limites.

## 1. Contexte, environnement et synthèse de l’essai croisé

### Versions examinées

L’essai croisé a été exécuté dans une copie isolée assemblée contenant les contributions suivantes placées temporairement dans les chemins exécutables (`features/`, `features/steps/`, `pages/`), sans aucune modification de `TP2/app/index.html` :

- Base `main` : `4837b94`
- Page objet `PageNotes` (Huriel — Exercice 2) : `a4cdb04`
- Scénarios et étapes F1 Connexion (Mike — Exercice 1) : `6460ec3`
- Scénarios et étapes F2 Saisie d’un EC (Dylan — Exercice 3) : `8addca9`
- Scénarios et étapes F3 Résultats de l’UE (Marcus — Exercice 4) : `0e4075e`

> **Remarque de périmètre :** ces résultats proviennent de cet assemblage provisoire et non d’une exécution de `main` seul. Ils n’incluent pas l’exercice bonus BDD de Stane (`modifier_note.feature`), dont les scénarios volontairement non implémentés relèvent de l’étape « rouge » du BDD et ne constituent pas des anomalies ordinaires de l’application.

### Environnement et commande d’exécution

- **Système et outils :** Linux, Python `3.13.18`, Behave `1.3.3`, Selenium `4.55.0`, Chrome for Testing `160.0.8195.19`
- **Commande exécutée depuis la copie `TP2/` :**

```bash
python -m behave -D headless=oui
```

### Résultat global

- **Fonctionnalités :** 3 exécutées, 0 réussie, 3 échouées (`connexion.feature`, `saisie_notes.feature`, `resultats.feature`)
- **Scénarios :** 47 au total — **40 réussis, 7 échoués, 0 ignoré**
- **Étapes :** 203 au total — **188 réussies, 7 échouées, 8 ignorées**

> **Précision méthodologique sur les étapes ignorées :** dans Behave, dès qu’une étape `Alors` échoue, les étapes suivantes du même scénario sont ignorées (`# None`) et ne sont donc pas validées par l’exécution automatisée. Dans les fiches ci-dessous, ce qui a été vérifié par assertion Behave est systématiquement distingué de ce qui est observé visuellement sur la capture ou confirmé par une vérification complémentaire distincte.

### Tableau récapitulatif (7 scénarios échoués regroupés en 4 fiches)

Les 7 scénarios échoués correspondent à **4 défauts distincts** dans `TP2/app/index.html`. Ils sont regroupés provisoirement en 4 fiches par cause commune, tout en conservant chaque scénario et chaque capture comme preuve individuelle :

| Identifiant | Règle | Titre | Scénarios échoués | Sévérité | Priorité | Captures jointes |
|---|---|---|---|---|---|---|
| **ANO-01** | F1 | Le blocage après 3 échecs consécutifs ne se déclenche qu’au 4e échec | 1 | Majeure | Haute | `captures/01_F1_blocage_3_echecs.png` |
| **ANO-02** | F2 | La lecture des notes tronque la virgule décimale et accepte les mélanges chiffres-lettres | 3 | Critique | Haute | `captures/02_F2_note_virgule_12-5.png`, `captures/03_F2_note_12abc.png`, `captures/04_F2_note_1a2.png` |
| **ANO-03** | F3 | Une moyenne exactement égale à 14,00 reçoit la mention « Assez bien » au lieu de « Bien » | 1 | Majeure | Haute | `captures/05_F3_mention_moyenne_14.png` |
| **ANO-04** | F3 | Les résultats de l’UE ne sont pas mis à jour après la suppression d’un EC | 2 | Critique | Haute | `captures/06_F3_suppression_un_ec.png`, `captures/07_F3_suppression_dernier_ec.png` |



## ANO-01 — Le blocage après 3 échecs consécutifs ne se déclenche qu’au 4e échec

| Champ | Détail |
|---|---|
| **Identifiant** | `ANO-01` |
| **Titre** | Le blocage du compte après 3 échecs consécutifs de connexion ne se déclenche qu’au 4e échec |
| **Module / fonction** | `TP2/app/index.html` — vue `#vue-connexion`, fonction `seConnecter()` (ligne 118) |
| **Règle non respectée** | **F1 — Connexion :** « Après **3 échecs consécutifs**, le compte est bloqué : message « Compte bloqué pendant 15 minutes » et bouton « Se connecter » **désactivé**. » |
| **Scénario Gherkin qui échoue** | `features/connexion.feature:29` — `Scénario: Blocage après trois échecs consécutifs` |
| **Version testée** | `main` `4837b94` + Mike `6460ec3` + Huriel `a4cdb04` |
| **Sévérité (justifiée)** | **Majeure** — Une règle de sécurité explicite du cahier des charges (verrouillage au 3e échec) n’est pas respectée : une tentative supplémentaire non autorisée reste possible et le message retourné au 3e échec est erroné. Le blocage finit toutefois par s’activer au 4e essai (non bloquant pour le reste de l’application). |
| **Priorité proposée (justifiée)** | **Haute** — Défaut de contrôle d’accès/sécurité simple et localisé à corriger avant toute mise en ligne. |

### Étapes de reproduction

1. Ouvrir `TP2/app/index.html` dans le navigateur (page de connexion enseignant).
2. Saisir l’adresse e-mail `prof@univ.edu` et un mot de passe incorrect, puis cliquer sur **Se connecter** (1er échec).
3. Répéter l’opération une 2e fois avec un mot de passe incorrect.
4. Répéter l’opération une 3e fois avec un mot de passe incorrect.
5. Observer le message affiché sous le bouton et l’état du bouton **Se connecter** (puis, pour vérifier le seuil réel, effectuer une 4e tentative échouée).

### Données d’entrée

- E-mail : `prof@univ.edu`
- Mot de passe : mot de passe incorrect soumis **3 fois consécutives** (plus une 4e tentative lors de la vérification complémentaire du seuil).

### Résultat attendu

À l’issue du **3e échec consécutif** :
- Le message affiché est : `Compte bloqué pendant 15 minutes`.
- Le bouton **Se connecter** est désactivé (`disabled`).

### Résultat obtenu

- **Constat Behave (`features/connexion.feature:29`) :** échec sur l’étape `Alors le message de connexion est "Compte bloqué pendant 15 minutes"` (`ASSERT FAILED`). Le message affiché reste `Identifiants incorrects`. L’étape suivante `Et le bouton de connexion est désactivé` a été **ignorée** par Behave (`# None`) suite à ce premier échec.
- **Vérification complémentaire du seuil ([`preuves/verification-seuil-F1.txt`](preuves/verification-seuil-F1.txt)) :**
  - Tentative 1 : `message='Identifiants incorrects'`, `bouton_actif=True`
  - Tentative 2 : `message='Identifiants incorrects'`, `bouton_actif=True`
  - Tentative 3 : `message='Identifiants incorrects'`, `bouton_actif=True`
  - Tentative 4 : `message='Compte bloqué pendant 15 minutes'`, `bouton_actif=False`
- **Cause identifiée dans `TP2/app/index.html` :** à la ligne 118, la condition `if (echecs > ESSAIS_MAX)` avec `ESSAIS_MAX = 3` déclenche le blocage lorsque `echecs === 4` au lieu de `echecs >= ESSAIS_MAX`.

### Preuve visuelle

- **Capture :** [`captures/01_F1_blocage_3_echecs.png`](captures/01_F1_blocage_3_echecs.png) — affiche `Identifiants incorrects` et le bouton **Se connecter** encore actif (orange) après la 3e tentative erronée.

![ANO-01 — État de la page de connexion après 3 échecs consécutifs](captures/01_F1_blocage_3_echecs.png)



## ANO-02 — La lecture des notes tronque la virgule décimale et accepte les mélanges chiffres-lettres

| Champ | Détail |
|---|---|
| **Identifiant** | `ANO-02` |
| **Titre** | La saisie d’une note avec virgule est tronquée à sa partie entière et les saisies mélangeant chiffres et lettres sont acceptées au lieu d’être refusées |
| **Module / fonction** | `TP2/app/index.html` — vue `#vue-notes`, fonction `lireNote(texte)` (lignes 139–143) appelée par `ajouterEC()` |
| **Règle non respectée** | **F2 — Saisie d’un EC :** « La note est un nombre de 0 à 20, bornes incluses. **La virgule et le point sont acceptés comme séparateur décimal (« 12,5 » ou « 12.5 ») ; tout autre texte est refusé : « Note invalide ».** Les notes sont affichées avec une virgule (« 12,5 »). Un EC refusé n’est pas ajouté au tableau. » |
| **Scénarios Gherkin qui échouent (3 scénarios distincts)** | 1. `features/saisie_notes.feature:28` — `Scénario: Note décimale saisie avec une virgule`<br>2. `features/saisie_notes.feature:62` — `Plan du scénario: Notes refusées -- @2.3 Texte et mélanges de chiffres et de lettres` (`12abc`)<br>3. `features/saisie_notes.feature:63` — `Plan du scénario: Notes refusées -- @2.4 Texte et mélanges de chiffres et de lettres` (`1a2`) |
| **Version testée** | `main` `4837b94` + Dylan `8addca9` + Huriel `a4cdb04` |
| **Sévérité (justifiée)** | **Critique** — Corruption silencieuse de données métier centrales : une saisie légitime au format décimal français (`12,5`) est tronquée sans avertissement en `12`, ce qui fausse la note enregistrée, la moyenne, la mention et potentiellement la décision d’UE. En parallèle, des saisies invalides (`12abc`, `1a2`) sont acceptées silencieusement comme `12` ou `1` au lieu d’être rejetées. |
| **Priorité proposée (justifiée)** | **Haute** — La saisie de notes décimales avec virgule est un cas d’usage quotidien en français et l’absence de contrôle strict compromet directement l’intégrité des résultats calculés en F3. |

> **Justification du regroupement :** les 3 scénarios échoués proviennent tous de la même cause dans `lireNote(texte)` (`parseFloat(texte)` sans normalisation de la virgule ni validation complète de la chaîne). Les trois cas et leurs captures sont toutefois conservés séparément ci-dessous comme preuves distinctes. Note : les champs de saisie étant effacés par `ajouterEC()` après ajout, chaque capture est à associer au scénario et à la sortie Behave correspondants.

### Étapes de reproduction (communes)

1. Ouvrir `TP2/app/index.html` et se connecter avec `prof@univ.edu` / `Prof2026!`.
2. Renseigner les champs **Élément constitutif (EC)**, **Coefficient** et **Note /20** selon l’un des 3 cas ci-dessous.
3. Cliquer sur **Ajouter l’EC**.
4. Observer le message d’erreur éventuel, la ligne ajoutée au tableau des EC et les résultats de l’UE.

### Détail des 3 preuves distinctes (données, attendu, obtenu et captures)

#### Preuve 2A — Note décimale saisie avec une virgule (`features/saisie_notes.feature:28`)

- **Données d’entrée :** EC = `Algèbre`, Coefficient = `1`, Note = `12,5`.
- **Résultat attendu :** 1 EC ajouté au tableau ; la ligne `Algèbre` affiche le coefficient `1` et la note `12,5`.
- **Résultat obtenu (Behave) :** l’étape `Alors le tableau contient 1 EC` réussit, mais `Et la ligne "Algèbre" affiche le coefficient "1" et la note "12,5"` échoue : `ASSERT FAILED: Note attendue « 12,5 », obtenue « 12 »`.
- **Constat visuel sur capture :** la ligne `Algèbre | 1 | 12` est affichée et la moyenne calculée est `12,00` (au lieu de `12,50`).
- **Capture :** [`captures/02_F2_note_virgule_12-5.png`](captures/02_F2_note_virgule_12-5.png)

![ANO-02 (Preuve 2A) — Saisie de la note 12,5 tronquée en 12](captures/02_F2_note_virgule_12-5.png)

#### Preuve 2B — Note mélangeant chiffres puis lettres (`features/saisie_notes.feature:62`, `@2.3`)

- **Données d’entrée :** EC = `Analyse`, Coefficient = `2`, Note = `12abc`.
- **Résultat attendu :** message d’erreur `Note invalide` et aucun EC ajouté au tableau.
- **Résultat obtenu (Behave) :** échec sur `Alors le message d'erreur est "Note invalide"` : `ASSERT FAILED: Message attendu « Note invalide », obtenu «  »`. L’étape suivante `Et aucun EC n'est ajouté au tableau` a été **ignorée** par Behave (`# None`).
- **Constat visuel sur capture :** aucun message d’erreur n’apparaît et l’EC `Analyse` a bien été ajouté au tableau avec le coefficient `2` et la note tronquée `12` (moyenne `12,00`, `Assez bien`, `UE validée`).
- **Capture :** [`captures/03_F2_note_12abc.png`](captures/03_F2_note_12abc.png)

![ANO-02 (Preuve 2B) — Saisie de la note 12abc acceptée comme 12](captures/03_F2_note_12abc.png)

#### Preuve 2C — Note mélangeant chiffres et lettre au milieu (`features/saisie_notes.feature:63`, `@2.4`)

- **Données d’entrée :** EC = `Analyse`, Coefficient = `2`, Note = `1a2`.
- **Résultat attendu :** message d’erreur `Note invalide` et aucun EC ajouté au tableau.
- **Résultat obtenu (Behave) :** échec sur `Alors le message d'erreur est "Note invalide"` : `ASSERT FAILED: Message attendu « Note invalide », obtenu «  »`. L’étape suivante `Et aucun EC n'est ajouté au tableau` a été **ignorée** par Behave (`# None`).
- **Constat visuel sur capture :** aucun message d’erreur n’apparaît et l’EC `Analyse` a bien été ajouté au tableau avec le coefficient `2` et la note tronquée `1` (moyenne `1,00`, `Ajourné`, `UE non validée`).
- **Capture :** [`captures/04_F2_note_1a2.png`](captures/04_F2_note_1a2.png)

![ANO-02 (Preuve 2C) — Saisie de la note 1a2 acceptée comme 1](captures/04_F2_note_1a2.png)

### Cause identifiée dans `TP2/app/index.html`

À la ligne 140, `lireNote(texte)` utilise directement `parseFloat(texte)`. En JavaScript, `parseFloat` s’arrête au premier caractère non numérique : `"12,5"` est interprété comme `12`, `"12abc"` comme `12` et `"1a2"` comme `1`. À titre de contraste, la saisie avec un point (`"12.5"`, scénario `features/saisie_notes.feature:33`) et les textes sans préfixe numérique (`"abc"`, `"douze"`, `@2.1` et `@2.2`) réussissent.

---

## ANO-03 — Une moyenne exactement égale à 14,00 reçoit la mention « Assez bien » au lieu de « Bien »

| Champ | Détail |
|---|---|
| **Identifiant** | `ANO-03` |
| **Titre** | La moyenne exacte de 14,00 reçoit la mention « Assez bien » au lieu de « Bien » |
| **Module / fonction** | `TP2/app/index.html` — vue `#vue-notes`, fonction `mention(moyenne)` (ligne 190) |
| **Règle non respectée** | **F3 — Résultats de l’UE :** « Mention : moins de 10 « Ajourné » ; de 10 à moins de 12 « Passable » ; **de 12 à moins de 14 « Assez bien » ; de 14 à moins de 16 « Bien »** ; 16 et plus « Très bien ». » |
| **Scénario Gherkin qui échoue** | `features/resultats.feature:38` — `Plan du scénario: Mention et décision selon la moyenne -- @1.6` |
| **Version testée** | `main` `4837b94` + Marcus `0e4075e` + Dylan `8addca9` + Huriel `a4cdb04` |
| **Sévérité (justifiée)** | **Majeure** — Une règle métier officielle de calcul de mention est violée à une borne valide (`14,00`), attribuant une mention inférieure à celle due. Dans le cas `14,00`, la moyenne est vérifiée par Behave ; la décision est ignorée par Behave après l’échec sur la mention et apparaît conforme sur la capture. Les conclusions sur les autres valeurs sont limitées aux étapes effectivement exécutées. |
| **Priorité proposée (justifiée)** | **Haute** — Une mention erronée sur un résultat officiel d’UE porte directement préjudice aux étudiants obtenant exactement 14,00 ; la correction est immédiate (`moyenne < 14`). |

### Étapes de reproduction

1. Ouvrir `TP2/app/index.html` et se connecter avec `prof@univ.edu` / `Prof2026!`.
2. Ajouter l’EC `Analyse` avec le coefficient `1` et la note `14`.
3. Observer la zone des résultats de l’UE (**Moyenne de l’UE**, **Mention**, **Décision**).

### Données d’entrée

- EC : `Analyse`, Coefficient : `1`, Note : `14` (produisant une moyenne exacte de `14,00`).

### Résultat attendu

- Moyenne de l’UE : `14,00`
- Mention : `Bien`
- Décision : `UE validée`

### Résultat obtenu

- **Constat Behave (`features/resultats.feature:38`) :**
  - `Alors la moyenne de l'UE est "14,00"` : réussie.
  - `Et la mention de l'UE est "Bien"` : échec — `ASSERT FAILED: Mention attendue « Bien », obtenue « Assez bien »`.
  - `Et la décision de l'UE est "UE validée"` : **ignorée** par Behave (`# None`).
- **Constat visuel sur capture :** la moyenne affichée est `14,00`, la mention est `Assez bien` (erronée) et la décision affichée est `UE validée`.
- **Cause identifiée dans `TP2/app/index.html` :** à la ligne 190, `if (moyenne <= 14) return "Assez bien";` inclut à tort la borne `14` au lieu d’utiliser une inégalité stricte (`moyenne < 14`).

### Preuve visuelle

- **Capture :** [`captures/05_F3_mention_moyenne_14.png`](captures/05_F3_mention_moyenne_14.png)

![ANO-03 — Mention Assez bien affichée pour une moyenne de 14,00](captures/05_F3_mention_moyenne_14.png)



## ANO-04 — Les résultats de l’UE ne sont pas mis à jour après la suppression d’un EC

| Champ | Détail |
|---|---|
| **Identifiant** | `ANO-04` |
| **Titre** | La suppression d’un EC retire la ligne du tableau mais ne met pas à jour la moyenne, la mention et la décision de l’UE |
| **Module / fonction** | `TP2/app/index.html` — vue `#vue-notes`, fonction `supprimerEC(index)` (lignes 166–169) |
| **Règle non respectée** | **F3 — Résultats de l’UE :** « Sans aucun EC, la moyenne, la mention et la décision affichent « — ». (…) Les résultats sont **mis à jour après chaque ajout et chaque suppression** d’un EC. » |
| **Scénarios Gherkin qui échouent (2 scénarios distincts)** | 1. `features/resultats.feature:54` — `Scénario: Suppression d'un EC met à jour le tableau et les résultats`<br>2. `features/resultats.feature:69` — `Scénario: Suppression du dernier EC` |
| **Version testée** | `main` `4837b94` + Marcus `0e4075e` + Dylan `8addca9` + Huriel `a4cdb04` |
| **Sévérité (justifiée)** | **Critique** — Après suppression d’un EC, l’interface affiche des résultats incohérents et faux par rapport aux notes présentes dans le tableau (jusqu’à afficher `UE validée` avec une moyenne de `12,33` alors que la moyenne réelle est `9,67` et l’UE non validée, ou `14,00` / `UE validée` alors qu’il n’y a plus aucun EC). Aucun message n’alerte l’utilisateur. |
| **Priorité proposée (justifiée)** | **Haute** — La suppression d’un EC est une action normale de correction de saisie ; l’affichage d’une moyenne et d’une décision fausses rend le calcul d’UE non fiable en production. |

> **Justification du regroupement :** les deux scénarios échouent pour la même cause unique dans `supprimerEC(index)`, qui appelle `afficherTableau()` sans appeler `majResultats()`. Les deux scénarios et leurs captures sont conservés séparément ci-dessous pour couvrir à la fois la suppression partielle et la suppression du dernier EC.

### Détail des 2 preuves distinctes (étapes, données, attendu, obtenu et captures)

#### Preuve 4A — Suppression d’un EC parmi trois (`features/resultats.feature:54`)

- **Étapes de reproduction :**
  1. Ouvrir `TP2/app/index.html` et se connecter avec `prof@univ.edu` / `Prof2026!`.
  2. Ajouter les trois EC suivants :
     - `Analyse` — coefficient `3`, note `15`
     - `Algèbre` — coefficient `1`, note `7`
     - `Probabilités` — coefficient `2`, note `11`
  3. Cliquer sur **Supprimer** sur la ligne `Analyse`.
  4. Vérifier le tableau des EC ainsi que la moyenne, la mention et la décision de l’UE.
- **Données d’entrée :** tableau initial `{Analyse (3, 15), Algèbre (1, 7), Probabilités (2, 11)}`, puis suppression de `Analyse`.
- **Résultat attendu :**
  - Le tableau contient exactement `Algèbre (1, 7)` et `Probabilités (2, 11)`.
  - Moyenne : `(1×7 + 2×11) / (1 + 2) = 29 / 3 ≈ 9,67`.
  - Mention : `Ajourné`.
  - Décision : `UE non validée`.
- **Résultat obtenu (Behave) :**
  - `Alors le tableau des EC contient exactement les lignes suivantes` : réussie.
  - `Et la moyenne de l'UE est "9,67"` : échec — `ASSERT FAILED: Moyenne attendue « 9,67 », obtenue « 12,33 »`.
  - `Et la mention de l'UE est "Ajourné"` et `Et la décision de l'UE est "UE non validée"` : **ignorées** par Behave (`# None`).
- **Constat visuel sur capture :** le tableau ne contient plus que `Algèbre` et `Probabilités`, mais les résultats restent figés sur l’état précédent : Moyenne `12,33`, Mention `Assez bien`, Décision `UE validée`.
- **Capture :** [`captures/06_F3_suppression_un_ec.png`](captures/06_F3_suppression_un_ec.png)

![ANO-04 (Preuve 4A) — Résultats figés à 12,33 après suppression de l'EC Analyse](captures/06_F3_suppression_un_ec.png)

#### Preuve 4B — Suppression du dernier EC (`features/resultats.feature:69`)

- **Étapes de reproduction :**
  1. Ouvrir `TP2/app/index.html` et se connecter avec `prof@univ.edu` / `Prof2026!`.
  2. Ajouter l’EC `Analyse` avec le coefficient `2` et la note `14`.
  3. Cliquer sur **Supprimer** sur la ligne `Analyse`.
  4. Vérifier que le tableau est vide ainsi que la moyenne, la mention et la décision de l’UE.
- **Données d’entrée :** `Analyse` (coefficient `2`, note `14`), puis suppression de `Analyse`.
- **Résultat attendu :**
  - Le tableau ne contient plus aucune ligne.
  - Moyenne : `—`, Mention : `—`, Décision : `—`.
- **Résultat obtenu (Behave) :**
  - `Alors le tableau des EC ne contient plus aucune ligne` : réussie dans l’essai historique décrit ci-dessus. Dans la branche intégrée `b58b384`, la formulation correspondante est `Alors le tableau des EC est vide` ; ne pas confondre les deux versions.
  - `Et la moyenne de l'UE est "—"` : échec — `ASSERT FAILED: Moyenne attendue « — », obtenue « 14,00 »`.
  - `Et la mention de l'UE est "—"` et `Et la décision de l'UE est "—"` : **ignorées** par Behave (`# None`).
- **Constat visuel sur capture :** le tableau des EC est vide, mais les résultats restent figés sur Moyenne `14,00`, Mention `Assez bien` (qui reflète en outre `ANO-03`), Décision `UE validée`.
- **Capture :** [`captures/07_F3_suppression_dernier_ec.png`](captures/07_F3_suppression_dernier_ec.png)

![ANO-04 (Preuve 4B) — Résultats figés à 14,00 après suppression du dernier EC](captures/07_F3_suppression_dernier_ec.png)

### Cause identifiée dans `TP2/app/index.html`

Aux lignes 166–169, la fonction `supprimerEC(index)` retire l’élément du tableau `ecs` et met à jour l’affichage du tableau (`afficherTableau()`), mais omet d’appeler `majResultats()`.


## Exécutions d'intégration sous Windows

Les deux exécutions ci-dessous ont été réalisées après la fusion locale de
`main` dans `tp2/stane`. Elles sont distinctes du contrôle indépendant Linux
sur fusion simulée présenté plus haut.

### Première exécution Windows

- Commande : `python -m behave -D headless=oui`
- Scénarios : **40 réussis, 6 échoués, 4 en erreur**.
- Étapes : **204 réussies, 6 échouées, 1 en erreur, 10 ignorées et 14 non définies**.
- Trois erreurs de scénario concernent le bonus non implémenté.
- Le scénario `1a2` a rencontré une `InvalidSessionIdException` pendant
  la connexion : le navigateur avait fermé la connexion Selenium avant la
  saisie. Cette erreur ne constitue pas une vérification du cas `1a2`.
- Journal : [première exécution Windows](../executions/resultat-integration-windows.txt).

### Deuxième exécution Windows

- Le journal indique **ABORTED: By user** : l'exécution est incomplète.
- Résumé Behave : **37 scénarios réussis, 7 échoués, 3 en erreur,
  1 erreur de hook et 2 non exécutés**.
- Étapes : **196 réussies, 7 échouées, 1 en erreur, 11 ignorées,
  14 non définies et 6 non exécutées**.
- Le scénario `1a2` figure cette fois parmi les scénarios échoués.
  La cause de l'erreur de hook reste à examiner.
- Journal : [deuxième exécution Windows](../executions/resultat-integration-windows-2.txt).

Ces résultats ne doivent pas être additionnés : il s'agit d'exécutions
distinctes. Les journaux sont conservés sans masquer les erreurs ni les
scénarios non exécutés.
