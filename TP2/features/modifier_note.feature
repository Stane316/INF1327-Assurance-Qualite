# language: fr
@bonus
Fonctionnalité: Modifier la note d'un EC déjà saisi
  En tant qu'enseignant
  Je veux modifier la note d'un EC déjà enregistré
  Afin que les résultats de l'UE soient mis à jour

  Contexte:
    Étant donné que je suis sur la page de connexion
    Quand je me connecte avec l'e-mail "prof@univ.edu" et le mot de passe "Prof2026!"
    Alors la page de saisie des notes est affichée

  Scénario: Modifier la note d'un EC et valider l'UE
    Quand j'ajoute l'EC "Analyse" avec le coefficient "1" et la note "8"
    Alors la moyenne avant modification est "8,00"
    Quand je remplace la note de l'EC "Analyse" par "14"
    Alors la note de l'EC "Analyse" est "14"
    Et la moyenne après modification est "14,00"
    Et la mention après modification est "Bien"
    Et la décision après modification est "UE validée"

  Scénario: Modifier une note dans une UE composée de deux EC
    Quand j'ajoute l'EC "Analyse" avec le coefficient "2" et la note "14"
    Et j'ajoute l'EC "Algèbre" avec le coefficient "1" et la note "10"
    Alors la moyenne avant modification est "12,67"
    Quand je remplace la note de l'EC "Analyse" par "11"
    Alors la note de l'EC "Analyse" est "11"
    Et la moyenne après modification est "10,67"
    Et la mention après modification est "Passable"
    Et la décision après modification est "UE validée"

  Scénario: Refuser une nouvelle note qui n'est pas numérique
    Quand j'ajoute l'EC "Analyse" avec le coefficient "1" et la note "12"
    Alors la moyenne avant modification est "12,00"
    Quand je remplace la note de l'EC "Analyse" par "abc"
    Alors un message indique que la nouvelle note est invalide
    Et la note de l'EC "Analyse" est toujours "12"
    Et la moyenne après modification est toujours "12,00"
