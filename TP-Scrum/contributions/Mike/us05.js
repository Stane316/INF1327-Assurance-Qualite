// US05 - BiblioCampus : nombre d'exemplaires disponibles
// Données de démonstration reprises de bdd.csv (16 livres, modèle commun proposé par Huriel).

const CATALOGUE_US05 = [
  { id: "BK-001", titre: "Bases du logiciel", auteur: "A. Exemple", matiere: "Informatique", annee: 2024, total: 3, disponibles: 2 },
  { id: "BK-002", titre: "Méthode agile Scrum en pratique", auteur: "C. Aubry", matiere: "Génie logiciel", annee: 2019, total: 2, disponibles: 1 },
  { id: "BK-003", titre: "Algorithmique et structures de données", auteur: "T. Cormen", matiere: "Informatique", annee: 2009, total: 2, disponibles: 0 },
  { id: "BK-004", titre: "Architecture des systèmes d'information", auteur: "M. Fowler", matiere: "Génie logiciel", annee: 2018, total: 4, disponibles: 3 },
  { id: "BK-005", titre: "Réseaux et protocoles TCP/IP", auteur: "A. Tanenbaum", matiere: "Réseaux", annee: 2011, total: 1, disponibles: 0 },
  { id: "BK-006", titre: "Bases de données relationnelles et SQL", auteur: "C. Date", matiere: "Informatique", annee: 2015, total: 2, disponibles: 2 },
  { id: "BK-007", titre: "Le Petit Prince", auteur: "Antoine de Saint-Exupéry", matiere: "Littérature", annee: 1943, total: 3, disponibles: 2 },
  { id: "BK-008", titre: "L'Étranger", auteur: "Albert Camus", matiere: "Littérature", annee: 1942, total: 2, disponibles: 1 },
  { id: "BK-009", titre: "Les Misérables", auteur: "Victor Hugo", matiere: "Littérature", annee: 1862, total: 2, disponibles: 2 },
  { id: "BK-010", titre: "Une si longue lettre", auteur: "Mariama Bâ", matiere: "Littérature", annee: 1979, total: 2, disponibles: 1 },
  { id: "BK-011", titre: "Le Monde s'effondre", auteur: "Chinua Achebe", matiere: "Littérature", annee: 1958, total: 1, disponibles: 1 },
  { id: "BK-012", titre: "Germinal", auteur: "Émile Zola", matiere: "Littérature", annee: 1885, total: 2, disponibles: 0 },
  { id: "BK-013", titre: "Candide", auteur: "Voltaire", matiere: "Littérature", annee: 1759, total: 2, disponibles: 2 },
  { id: "BK-014", titre: "Clean Code", auteur: "Robert C. Martin", matiere: "Informatique", annee: 2008, total: 3, disponibles: 2 },
  { id: "BK-015", titre: "Apprendre à programmer avec Python 3", auteur: "Gérard Swinnen", matiere: "Informatique", annee: 2012, total: 2, disponibles: 1 },
  { id: "BK-016", titre: "Design Patterns", auteur: "Erich Gamma et al.", matiere: "Informatique", annee: 1994, total: 2, disponibles: 2 }
];

function normaliserDisponibles(livre) {
  const n = Number(livre && livre.disponibles);
  return Number.isInteger(n) && n >= 0 ? n : 0;
}

function estDisponible(livre) {
  return normaliserDisponibles(livre) > 0;
}

function peutPreter(livre) {
  return normaliserDisponibles(livre) > 0;
}

function peutRetirer(livre) {
  return normaliserDisponibles(livre) > 0;
}

function phraseDisponibilite(livre) {
  const total = Number(livre.total) || 0;
  const dispo = normaliserDisponibles(livre);
  if (dispo === 0) {
    return `Aucun exemplaire disponible sur ${total} : ce livre ne peut pas être emprunté pour le moment.`;
  }
  const mot = dispo === 1 ? "exemplaire disponible" : "exemplaires disponibles";
  return `${dispo} ${mot} sur ${total}.`;
}

function ajouterExemplaire(livre) {
  livre.total = (Number(livre.total) || 0) + 1;
  livre.disponibles = normaliserDisponibles(livre) + 1;
  return {
    ok: true,
    message: `Exemplaire ajouté : ${livre.disponibles} exemplaire(s) disponible(s) sur ${livre.total}.`
  };
}

function retirerExemplaire(livre) {
  const dispo = normaliserDisponibles(livre);
  if (dispo <= 0) {
    return {
      ok: false,
      message: "Impossible de retirer un exemplaire : le nombre disponible est déjà à 0."
    };
  }
  livre.disponibles = dispo - 1;
  return {
    ok: true,
    message: `Exemplaire retiré : ${livre.disponibles} exemplaire(s) disponible(s) sur ${livre.total}.`
  };
}

function preterExemplaire(livre) {
  const dispo = normaliserDisponibles(livre);
  if (dispo <= 0) {
    return {
      ok: false,
      message: "Prêt impossible : aucun exemplaire disponible (0)."
    };
  }
  livre.disponibles = dispo - 1;
  const reste = livre.disponibles === 0
    ? " Plus aucun exemplaire disponible : les prêts sont désormais bloqués."
    : "";
  return {
    ok: true,
    message: `Prêt enregistré : ${livre.disponibles} exemplaire(s) disponible(s) sur ${livre.total}.${reste}`
  };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    CATALOGUE_US05,
    normaliserDisponibles,
    estDisponible,
    peutPreter,
    peutRetirer,
    phraseDisponibilite,
    ajouterExemplaire,
    retirerExemplaire,
    preterExemplaire
  };
}
