# language: fr
Fonctionnalité: Résultats de l'UE
  En tant qu'enseignant
  Je veux voir la moyenne, la mention et la décision de l'UE
  Afin de savoir si l'UE est validée

  # Règle F3 du sujet. Les étapes de connexion et d'ajout d'EC sont
  # définies par Dylan (notes_steps.py) : elles sont réutilisées ici.

  Contexte:
    Étant donné que je suis connecté en tant qu'enseignant

  Scénario: Moyenne pondérée calculée à partir de trois EC
    Quand j'ajoute les EC suivants :
      | nom          | coefficient | note |
      | Analyse      | 3           | 15   |
      | Algèbre      | 1           | 7    |
      | Probabilités | 2           | 11   |
    Alors la moyenne de l'UE est "12,33"
    Et la mention de l'UE est "Assez bien"
    Et la décision de l'UE est "UE validée"

  # Les notes sont saisies avec un point pour ne tester ici que la règle F3
  # (le séparateur décimal relève de la règle F2, scénarios de Dylan).
  Plan du scénario: Mention et décision selon la moyenne
    Quand j'ajoute l'EC "Analyse" avec le coefficient "1" et la note "<note>"
    Alors la moyenne de l'UE est "<moyenne>"
    Et la mention de l'UE est "<mention>"
    Et la décision de l'UE est "<decision>"

    Exemples:
      | note  | moyenne | mention    | decision       |
      | 9.99  | 9,99    | Ajourné    | UE non validée |
      | 10    | 10,00   | Passable   | UE validée     |
      | 11.99 | 11,99   | Passable   | UE validée     |
      | 12    | 12,00   | Assez bien | UE validée     |
      | 13.99 | 13,99   | Assez bien | UE validée     |
      | 14    | 14,00   | Bien       | UE validée     |
      | 15.99 | 15,99   | Bien       | UE validée     |
      | 16    | 16,00   | Très bien  | UE validée     |

  Plan du scénario: Note éliminatoire et cas limite d'une note de 5
    Quand j'ajoute l'EC "Analyse" avec le coefficient "1" et la note "<note_basse>"
    Et j'ajoute l'EC "Algèbre" avec le coefficient "1" et la note "<note_haute>"
    Alors la moyenne de l'UE est "<moyenne>"
    Et la décision de l'UE est "<decision>"

    Exemples:
      | note_basse | note_haute | moyenne | decision       |
      | 4          | 18         | 11,00   | UE non validée |
      | 4.99       | 17.01      | 11,00   | UE non validée |
      | 5          | 17         | 11,00   | UE validée     |

  Scénario: Suppression d'un EC met à jour le tableau et les résultats
    Quand j'ajoute les EC suivants :
      | nom          | coefficient | note |
      | Analyse      | 3           | 15   |
      | Algèbre      | 1           | 7    |
      | Probabilités | 2           | 11   |
    Et je supprime l'EC "Analyse"
    Alors le tableau des EC contient exactement les lignes suivantes :
      | nom          | coefficient | note |
      | Algèbre      | 1           | 7    |
      | Probabilités | 2           | 11   |
    Et la moyenne de l'UE est "9,67"
    Et la mention de l'UE est "Ajourné"
    Et la décision de l'UE est "UE non validée"

  Scénario: Suppression du dernier EC
    Quand j'ajoute l'EC "Analyse" avec le coefficient "2" et la note "14"
    Et je supprime l'EC "Analyse"
    Alors le tableau des EC ne contient plus aucune ligne
    Et la moyenne de l'UE est "—"
    Et la mention de l'UE est "—"
    Et la décision de l'UE est "—"