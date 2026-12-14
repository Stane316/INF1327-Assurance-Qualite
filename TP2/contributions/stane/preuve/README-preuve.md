# Bonus TP2 — preuve de l’étape rouge

**Groupe :** OG — **Auteur :** ANIAMBOSSOU Stane-Junior  
**Base contrôlée :** `origin/main` au commit `4837b94` ; essai réalisé dans une copie isolée.  
**Environnement :** Linux, Python 3.13.18, Behave 1.3.3, Selenium 4.55.0, Chrome for Testing 160.0.8195.19.

Le fichier `modifier_note.feature` contient trois scénarios, dont un cas d’erreur. Pour pouvoir exécuter les préparatifs sans attendre les autres contributions, `preparation_bonus_steps.py` définit provisoirement l’ajout d’un EC et la vérification de la moyenne initiale en appelant la page objet existante. Ce fichier **ne définit pas** la modification d’une note et n’est pas une implémentation du bonus. Il faudra le confronter aux étapes communes de Dylan avant l’intégration afin d’éviter les doublons.

Dans la copie isolée :

```text
TP2/contributions/stane/modifier_note.feature -> TP2/features/modifier_note.feature
TP2/contributions/stane/preparation_bonus_steps.py -> TP2/features/steps/preparation_bonus_steps.py
```

Depuis la racine de cette copie `TP2/` :

```bash
python -m behave -D headless=oui features/modifier_note.feature
```

## Résultat effectif

La sortie complète se trouve dans `resultat-bonus-rouge.txt`.

```text
0 features passed, 0 failed, 1 error, 0 skipped
0 scenarios passed, 0 failed, 3 error, 0 skipped
16 steps passed, 0 failed, 0 skipped, 14 undefined
Code de sortie : 1
```

Les préparatifs ont abouti jusqu’à la moyenne initiale dans les trois scénarios. Les actions de modification et les vérifications du bonus sont non définies. Les trois scénarios sont donc classés `error` par cette version de Behave : il s’agit d’une preuve d’étape rouge/non implémentée, **pas de trois défauts confirmés** et pas d’une vérification effective des résultats après modification. Une étape non définie ne prouve pas à elle seule l’absence d’une fonctionnalité ; l’inspection du code initial ne montre par ailleurs aucune fonctionnalité de modification d’un EC.

Le scénario d’erreur suppose que les règles de validité des notes de F2 s’appliquent aussi à la modification et qu’une note invalide ne doit pas écraser l’ancienne. Cette interprétation est cohérente avec F2 mais n’est pas détaillée par le texte du bonus : à confirmer si nécessaire. Aucun message exact n’est imposé par ce scénario.

Aucune capture d’anomalie n’a été produite : l’essai s’arrête sur des étapes non définies, et le hook fourni ne prend une capture que lorsque le statut du scénario est `failed`. Les captures des véritables anomalies du TP2 seront à recueillir lors de leur reproduction et à joindre au rapport.
