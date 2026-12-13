# language: fr
Fonctionnalité: Saisie des éléments constitutifs (EC) d'une UE
  En tant qu'enseignant
  Je veux saisir les EC d'une UE avec leur coefficient et leur note
  Afin d'obtenir des données correctes pour le calcul de la moyenne

  Contexte:
    Étant donné que je suis connecté en tant qu'enseignant

  Scénario: État initial sans aucun EC
    Alors le tableau des EC est vide
    Et les résultats de l'UE affichent "—"

  Scénario: Ajout d'un EC valide
    Quand j'ajoute l'EC "Analyse" avec le coefficient "2" et la note "14"
    Alors le tableau contient 1 EC
    Et la ligne "Analyse" affiche le coefficient "2" et la note "14"

  Scénario: Ajout de plusieurs EC à partir d'un tableau de données
    Quand j'ajoute les EC suivants :
      | nom          | coefficient | note |
      | Analyse      | 2           | 14   |
      | Algèbre      | 1           | 10   |
      | Probabilités | 1           | 8    |
    Alors le tableau contient 3 EC
    Et la ligne "Algèbre" affiche le coefficient "1" et la note "10"

  Scénario: Note décimale saisie avec une virgule
    Quand j'ajoute l'EC "Algèbre" avec le coefficient "1" et la note "12,5"
    Alors le tableau contient 1 EC
    Et la ligne "Algèbre" affiche le coefficient "1" et la note "12,5"

  Scénario: Note décimale saisie avec un point
    Quand j'ajoute l'EC "Algèbre" avec le coefficient "1" et la note "12.5"
    Alors la ligne "Algèbre" affiche le coefficient "1" et la note "12,5"

  Plan du scénario: Notes aux bornes acceptées
    Quand j'ajoute l'EC "Analyse" avec le coefficient "2" et la note "<note>"
    Alors le tableau contient 1 EC
    Et la ligne "Analyse" affiche le coefficient "2" et la note "<affichage>"

    Exemples:
      | note | affichage |
      | 0    | 0         |
      | 20   | 20        |

  Plan du scénario: Notes refusées
    Quand j'ajoute l'EC "Analyse" avec le coefficient "2" et la note "<note>"
    Alors le message d'erreur est "Note invalide"
    Et aucun EC n'est ajouté au tableau

    Exemples: Valeurs hors de l'intervalle de 0 à 20
      | note  |
      | -0.1  |
      | 20.1  |
      | 21    |

    Exemples: Texte et mélanges de chiffres et de lettres
      | note   |
      | abc    |
      | douze  |
      | 12abc  |
      | 1a2    |

  Plan du scénario: Coefficients aux bornes acceptés
    Quand j'ajoute l'EC "Analyse" avec le coefficient "<coefficient>" et la note "12"
    Alors le tableau contient 1 EC
    Et la ligne "Analyse" affiche le coefficient "<coefficient>" et la note "12"

    Exemples:
      | coefficient |
      | 1           |
      | 10          |

  Plan du scénario: Coefficients refusés
    Quand j'ajoute l'EC "Analyse" avec le coefficient "<coefficient>" et la note "12"
    Alors le message d'erreur est "Coefficient invalide"
    Et aucun EC n'est ajouté au tableau

    Exemples:
      | coefficient |
      | 0           |
      | 11          |
      | -1          |
      | 2.5         |
      | abc         |

  Scénario: Le nom de l'EC est obligatoire
    Quand j'ajoute un EC sans nom avec le coefficient "2" et la note "14"
    Alors le message d'erreur est "Le nom de l'EC est obligatoire"
    Et aucun EC n'est ajouté au tableau

  Scénario: Le nom est vérifié avant le coefficient et la note
    Quand j'ajoute un EC sans nom avec le coefficient "0" et la note "abc"
    Alors le message d'erreur est "Le nom de l'EC est obligatoire"

  Scénario: Le coefficient est vérifié avant la note
    Quand j'ajoute l'EC "Analyse" avec le coefficient "0" et la note "abc"
    Alors le message d'erreur est "Coefficient invalide"
