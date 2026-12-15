Prototype front-end US05 (nombre d'exemplaires disponibles), sans back-end.

Contenu :
- index.html : page du prototype (ouvrir dans un navigateur) ;
- us05.js : catalogue de démonstration (16 livres repris de bdd.csv) et logique du compteur (+1, -1, prêt bloqué à 0) ;
- US05.md : fiche story (critères d'acceptation, INVEST, tâches, tests, limites).

Fonctionnement :
- « +1 exemplaire » ajoute un exemplaire disponible (et un au total) ;
- « -1 exemplaire » retire un exemplaire disponible, sans jamais descendre sous 0 (bouton désactivé à 0) ;
- « Prêt » retire un exemplaire disponible s'il en reste au moins un ; à 0, le bouton est désactivé et le message « Prêt impossible : aucun exemplaire disponible (0). » s'affiche.
