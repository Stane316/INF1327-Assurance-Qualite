# language: fr
Fonctionnalité: Connexion d'un enseignant
  En tant qu'enseignant
  Je veux me connecter à GestNotes Web
  Afin de saisir les notes de mes étudiants

  Contexte:
    Étant donné que je suis sur la page de connexion

  Scénario: Connexion réussie avec des identifiants valides
    Quand je me connecte avec l'e-mail "prof@univ.edu" et le mot de passe "Prof2026!"
    Alors la page de saisie des notes est affichée
    Et je vois "Connecté : prof@univ.edu"

  Scénario: Mot de passe incorrect
    Quand je me connecte avec l'e-mail "prof@univ.edu" et le mot de passe "faux"
    Alors le message de connexion est "Identifiants incorrects"

  Plan du scénario: Champs obligatoires
    Quand je me connecte avec l'e-mail "<email>" et le mot de passe "<mot_de_passe>"
    Alors le message de connexion est "Veuillez remplir tous les champs"

    Exemples:
      | email         | mot_de_passe |
      |               | Prof2026!    |
      | prof@univ.edu |              |
      |               |              |

  Scénario: Blocage après trois échecs consécutifs
    Quand je me connecte avec un mot de passe incorrect 3 fois
    Alors le message de connexion est "Compte bloqué pendant 15 minutes"
    Et le bouton de connexion est désactivé

  Scénario: Deux échecs suivis d'une connexion réussie, sans blocage
    Quand je me connecte avec un mot de passe incorrect 2 fois
    Et je me connecte avec l'e-mail "prof@univ.edu" et le mot de passe "Prof2026!"
    Alors la page de saisie des notes est affichée
    Et le bouton de connexion est activé

  Scénario: Le compteur d'échecs repart de zéro après une connexion réussie
    Quand je me connecte avec un mot de passe incorrect 2 fois
    Et je me connecte avec l'e-mail "prof@univ.edu" et le mot de passe "Prof2026!"
    Et je me déconnecte
    Et je me connecte avec un mot de passe incorrect 2 fois
    Alors le bouton de connexion est activé

  Scénario: Déconnexion
    Étant donné que je suis connecté en tant qu'enseignant
    Quand j'ajoute les EC suivants :
      | nom     | coefficient | note |
      | Analyse | 2           | 14   |
      | Algèbre | 1           | 10   |
    Quand je me déconnecte
    Alors la page de connexion est affichée
    Quand je me connecte avec l'e-mail "prof@univ.edu" et le mot de passe "Prof2026!"
    Alors la page de saisie des notes est affichée
    Et le tableau des EC est vide
