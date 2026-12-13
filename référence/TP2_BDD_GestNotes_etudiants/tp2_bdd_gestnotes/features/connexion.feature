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

  # À vous : ajoutez ici les autres scénarios de connexion (exercice 1)
