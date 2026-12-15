/**
 * ============================================================================
 * BiblioCampus — Logique applicative du prototype MVP (6 User Stories Must)
 * ============================================================================
 * Intègre notamment les apports de Dylan (US01) :
 *   - Détection automatique du séparateur CSV (';' ou ',').
 *   - Support de l'import d'un CSV de livres simple (type livres.csv de Dylan).
 *   - Recherche multi-mots tolérante aux accents et à la casse.
 *   - Notification claire de repli hors-ligne (#fallback-notice).
 *
 * Couvre les 6 stories Must :
 *   - US01 : Recherche d'un livre par titre.
 *   - US04 : Affichage de la disponibilité (Disponible / Indisponible).
 *   - US05 : Affichage du nombre exact d'exemplaires disponibles.
 *   - US09 : Enregistrement d'un prêt étudiant avec échéance à +14 jours.
 *   - US10 : Blocage d'un 4e prêt actif (plafond de 3 livres par étudiant).
 *   - US11 : Enregistrement du retour d'un exemplaire et mise à jour du stock.
 */
(() => {
  "use strict";

  /* --------------------------------------------------------------------------
     1. Constantes métier et jeu de données CSV par défaut
     -------------------------------------------------------------------------- */
  const STORAGE_KEY = "bibliocampus_csv_mvp_v2";
  const MAX_ACTIVE_LOANS = 3;      // Règle US10 : maximum 3 prêts actifs par étudiant
  const LOAN_DURATION_DAYS = 14;   // Règle US09 : durée de prêt étudiant de 14 jours

  /**
   * Copie de secours du fichier bdd.csv (incluant les livres de Dylan).
   * Utilisée automatiquement si fetch('bdd.csv') échoue en ouverture file://.
   */
  const DEFAULT_CSV = [
    "type;id;col1;col2;col3;col4;col5;col6;col7;col8",
    "LIVRE;BK-001;Bases du logiciel;A. Exemple;Informatique;INF-101;3;2;2024;Ouvrage de référence sur les bases du génie logiciel",
    "LIVRE;BK-002;Méthode agile Scrum en pratique;C. Aubry;Génie logiciel;INF-204;2;1;2019;Guide pratique du cadre Scrum pour les équipes agiles",
    "LIVRE;BK-003;Algorithmique et structures de données;T. Cormen;Informatique;INF-112;2;0;2009;Référence sur les algorithmes et les structures de données",
    "LIVRE;BK-004;Architecture des systèmes d'information;M. Fowler;Génie logiciel;INF-305;4;3;2018;Patrons d'architecture logicielle et conception modulaire",
    "LIVRE;BK-005;Réseaux et protocoles TCP/IP;A. Tanenbaum;Réseaux;RES-108;1;0;2011;Principes fondamentaux des réseaux informatiques",
    "LIVRE;BK-006;Bases de données relationnelles et SQL;C. Date;Informatique;BDD-201;2;2;2015;Modèle relationnel, normalisation et requêtes SQL",
    "LIVRE;BK-007;Le Petit Prince;Antoine de Saint-Exupéry;Littérature;LIT-001;3;2;1943;Conte philosophique sur l'amitié et l'enfance",
    "LIVRE;BK-008;L'Étranger;Albert Camus;Littérature;LIT-002;2;1;1942;Roman sur Meursault et l'absurde",
    "LIVRE;BK-009;Les Misérables;Victor Hugo;Littérature;LIT-003;2;2;1862;Grand roman social autour de Jean Valjean",
    "LIVRE;BK-010;Une si longue lettre;Mariama Bâ;Littérature;LIT-004;2;1;1979;Roman épistolaire sénégalais sur la condition des femmes",
    "LIVRE;BK-011;Le Monde s'effondre;Chinua Achebe;Littérature;LIT-005;1;1;1958;Roman sur la société igbo et la colonisation",
    "LIVRE;BK-012;Germinal;Émile Zola;Littérature;LIT-006;2;0;1885;Roman sur la vie des mineurs dans le nord de la France",
    "LIVRE;BK-013;Candide;Voltaire;Littérature;LIT-007;2;2;1759;Conte philosophique satirique sur l'optimisme",
    "LIVRE;BK-014;Clean Code;Robert C. Martin;Informatique;INF-210;3;2;2008;Bonnes pratiques pour écrire du code propre",
    "LIVRE;BK-015;Apprendre à programmer avec Python 3;Gérard Swinnen;Informatique;INF-105;2;1;2012;Initiation à la programmation avec Python",
    "LIVRE;BK-016;Design Patterns;Erich Gamma et al.;Informatique;INF-310;2;2;1994;Modèles de conception pour la programmation orientée objet",
    "ETUDIANT;ETU-101;Koffi Mensah;2026-0142;L2 Informatique;;;;;",
    "ETUDIANT;ETU-102;Awa Diallo;2026-0218;L2 Informatique;;;;;",
    "ETUDIANT;ETU-103;Marc Houndjo;2026-0305;L3 Génie logiciel;;;;;",
    "PRET;PRET-001;BK-003;ETU-101;2026-12-05;2026-12-19;;actif;;",
    "PRET;PRET-002;BK-003;ETU-101;2026-12-06;2026-12-20;;actif;;",
    "PRET;PRET-003;BK-005;ETU-101;2026-12-08;2026-12-22;;actif;;",
    "PRET;PRET-004;BK-001;ETU-102;2026-12-10;2026-12-24;;actif;;",
    "PRET;PRET-005;BK-002;ETU-103;2026-12-11;2026-12-25;;actif;;"
  ].join("\n");

  /* --------------------------------------------------------------------------
     2. Parseur et sérialiseur CSV (inspiré de la contribution de Dylan)
     -------------------------------------------------------------------------- */

  /**
   * Découpe une ligne CSV en tenant compte du séparateur détecté (';' ou ',')
   * et des guillemets échappés.
   * @param {string} line
   * @param {string} sep
   * @returns {string[]}
   */
  function splitCSVLine(line, sep) {
    const result = [];
    let current = "";
    let inQuotes = false;

    for (let i = 0; i < line.length; i += 1) {
      const char = line[i];
      if (char === '"') {
        if (inQuotes && line[i + 1] === '"') {
          current += '"';
          i += 1;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (char === sep && !inQuotes) {
        result.push(current);
        current = "";
      } else {
        current += char;
      }
    }
    result.push(current);
    return result;
  }

  /** Échappe un champ pour l'écriture CSV (séparateur ';'). */
  function escapeCSV(value) {
    const str = value === null || value === undefined ? "" : String(value);
    if (str.includes(";") || str.includes('"') || str.includes("\n")) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  }

  /**
   * Convertit un texte CSV en base structurée { books, students, loans }.
   * Supporte deux formats :
   *   1) Le format unifié bdd.csv (lignes préfixées LIVRE / ETUDIANT / PRET).
   *   2) Le format livres.csv de Dylan (titre;auteur;matiere;annee;description).
   * @param {string} csvText
   */
  function parseCSV(csvText) {
    const cleanText = csvText.replace(/^\uFEFF/, "");
    const lines = cleanText.split(/\r?\n/).filter((l) => l.trim().length > 0);
    if (lines.length === 0) {
      return { books: [], students: [], loans: [] };
    }

    // Détection automatique du séparateur ';' ou ',' (apport de Dylan)
    const firstLine = lines[0];
    const sep = (firstLine.match(/;/g) || []).length >= (firstLine.match(/,/g) || []).length ? ";" : ",";
    const headerCols = splitCSVLine(firstLine, sep).map((h) => h.trim().toLowerCase());

    const db = { books: [], students: [], loans: [] };

    // Cas 2 : CSV simple de livres type Dylan (titre;auteur;matiere;annee;description)
    if (headerCols[0] === "titre") {
      for (let i = 1; i < lines.length; i += 1) {
        const cols = splitCSVLine(lines[i], sep);
        db.books.push({
          id: `BK-${String(i).padStart(3, "0")}`,
          titre: (cols[0] || "").trim(),
          auteur: (cols[1] || "").trim(),
          matiere: (cols[2] || "").trim(),
          cote: `COT-${String(i).padStart(3, "0")}`,
          exemplairesTotal: 1,
          exemplairesDisponibles: 1,
          annee: (cols[3] || "").trim(),
          description: (cols[4] || "").trim()
        });
      }
      return db;
    }

    // Cas 1 : Format unifié bdd.csv
    const startIndex = headerCols[0] === "type" ? 1 : 0;
    for (let i = startIndex; i < lines.length; i += 1) {
      const cols = splitCSVLine(lines[i], sep);
      const type = (cols[0] || "").trim().toUpperCase();
      const id = (cols[1] || "").trim();

      if (type === "LIVRE") {
        db.books.push({
          id,
          titre: (cols[2] || "").trim(),
          auteur: (cols[3] || "").trim(),
          matiere: (cols[4] || "").trim(),
          cote: (cols[5] || "").trim(),
          exemplairesTotal: Number.parseInt(cols[6], 10) || 0,
          exemplairesDisponibles: Number.parseInt(cols[7], 10) || 0,
          annee: (cols[8] || "").trim(),
          description: (cols[9] || "").trim()
        });
      } else if (type === "ETUDIANT") {
        db.students.push({
          id,
          nom: (cols[2] || "").trim(),
          numeroEtudiant: (cols[3] || "").trim(),
          filiere: (cols[4] || "").trim()
        });
      } else if (type === "PRET") {
        db.loans.push({
          id,
          bookId: (cols[2] || "").trim(),
          studentId: (cols[3] || "").trim(),
          datePret: (cols[4] || "").trim(),
          dateEcheance: (cols[5] || "").trim(),
          dateRetour: (cols[6] || "").trim(),
          statut: (cols[7] || "actif").trim()
        });
      }
    }

    return db;
  }

  /** Sérialise la base en mémoire vers le format texte bdd.csv. */
  function serializeCSV(db) {
    const lines = ["type;id;col1;col2;col3;col4;col5;col6;col7;col8"];

    for (const b of db.books) {
      lines.push(
        [
          "LIVRE",
          b.id,
          b.titre,
          b.auteur,
          b.matiere,
          b.cote,
          b.exemplairesTotal,
          b.exemplairesDisponibles,
          b.annee || "",
          b.description || ""
        ]
          .map(escapeCSV)
          .join(";")
      );
    }

    for (const s of db.students) {
      lines.push(
        ["ETUDIANT", s.id, s.nom, s.numeroEtudiant, s.filiere, "", "", "", "", ""]
          .map(escapeCSV)
          .join(";")
      );
    }

    for (const l of db.loans) {
      lines.push(
        ["PRET", l.id, l.bookId, l.studentId, l.datePret, l.dateEcheance, l.dateRetour || "", l.statut, "", ""]
          .map(escapeCSV)
          .join(";")
      );
    }

    return lines.join("\n");
  }

  /* --------------------------------------------------------------------------
     3. Persistance locale et chargement initial
     -------------------------------------------------------------------------- */

  function saveDatabase(db) {
    try {
      localStorage.setItem(STORAGE_KEY, serializeCSV(db));
    } catch (_) {
      // Si localStorage est bloqué, l'application continue en mémoire vive.
    }
  }

  async function initDatabase() {
    try {
      const savedCSV = localStorage.getItem(STORAGE_KEY);
      if (savedCSV) {
        const parsed = parseCSV(savedCSV);
        if (parsed.books.length > 0) {
          return parsed;
        }
      }
    } catch (_) {
      // Passer au chargement du fichier CSV
    }

    try {
      const response = await fetch("bdd.csv", { cache: "no-store" });
      if (response.ok) {
        const csvText = await response.text();
        const parsed = parseCSV(csvText);
        if (parsed.books.length > 0) {
          saveDatabase(parsed);
          return parsed;
        }
      }
    } catch (_) {
      // Échec attendu en file:// : on affiche la notice de repli (apport de Dylan)
      fallbackNotice.hidden = false;
    }

    const fallbackDb = parseCSV(DEFAULT_CSV);
    saveDatabase(fallbackDb);
    return fallbackDb;
  }

  /* --------------------------------------------------------------------------
     4. État de l'application et références DOM
     -------------------------------------------------------------------------- */
  let db = { books: [], students: [], loans: [] };
  let currentSearchQuery = "";

  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  const statBooks = document.getElementById("stat-books");
  const statCopies = document.getElementById("stat-copies");
  const statLoans = document.getElementById("stat-loans");
  const statStudents = document.getElementById("stat-students");

  const fallbackNotice = document.getElementById("fallback-notice");
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("search-input");
  const searchResetBtn = document.getElementById("search-reset");
  const searchStatus = document.getElementById("search-status");
  const catalogTbody = document.getElementById("catalog-tbody");
  const catalogEmpty = document.getElementById("catalog-empty");

  const loanForm = document.getElementById("loan-form");
  const loanStudentSelect = document.getElementById("loan-student");
  const loanBookSelect = document.getElementById("loan-book");
  const loanDateInput = document.getElementById("loan-date");
  const studentQuotaHint = document.getElementById("student-quota-hint");
  const loanFeedback = document.getElementById("loan-feedback");
  const loansTbody = document.getElementById("loans-tbody");
  const loansEmpty = document.getElementById("loans-empty");
  const activeLoansCount = document.getElementById("active-loans-count");

  const importCsvInput = document.getElementById("import-csv");
  const exportCsvBtn = document.getElementById("export-csv");
  const resetDataBtn = document.getElementById("reset-data");

  /* --------------------------------------------------------------------------
     5. Fonctions utilitaires métier
     -------------------------------------------------------------------------- */

  /** Normalise une chaîne (minuscules, sans accents) pour la recherche US01. */
  function normalizeText(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  function todayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function addDaysISO(isoDate, days) {
    const [y, m, d] = isoDate.split("-").map(Number);
    const date = new Date(Date.UTC(y, m - 1, d));
    date.setUTCDate(date.getUTCDate() + days);
    return date.toISOString().slice(0, 10);
  }

  function getActiveLoansForStudent(studentId) {
    return db.loans.filter((loan) => loan.studentId === studentId && loan.statut === "actif");
  }

  function findBook(bookId) {
    return db.books.find((b) => b.id === bookId);
  }

  function findStudent(studentId) {
    return db.students.find((s) => s.id === studentId);
  }

  function showLoanFeedback(message, isError) {
    loanFeedback.textContent = message;
    loanFeedback.hidden = false;
    loanFeedback.classList.toggle("is-error", isError);
    loanFeedback.classList.toggle("is-ok", !isError);
  }

  function clearLoanFeedback() {
    loanFeedback.hidden = true;
    loanFeedback.textContent = "";
    loanFeedback.classList.remove("is-error", "is-ok");
  }

  /* --------------------------------------------------------------------------
     6. Fonctions de rendu de l'interface
     -------------------------------------------------------------------------- */

  function renderMetrics() {
    const availableCopies = db.books.reduce((sum, b) => sum + b.exemplairesDisponibles, 0);
    const activeLoans = db.loans.filter((l) => l.statut === "actif").length;

    statBooks.textContent = String(db.books.length);
    statCopies.textContent = String(availableCopies);
    statLoans.textContent = String(activeLoans);
    statStudents.textContent = String(db.students.length);
  }

  /**
   * US01 + US04 + US05 : Recherche multi-mots sur le titre (apport de Dylan),
   * état Disponible/Indisponible et décompte des exemplaires disponibles.
   */
  function renderCatalog() {
    const words = normalizeText(currentSearchQuery).split(/\s+/).filter(Boolean);
    const filtered = words.length > 0
      ? db.books.filter((book) => {
          const titleNorm = normalizeText(book.titre);
          return words.every((w) => titleNorm.includes(w));
        })
      : db.books;

    catalogTbody.innerHTML = "";

    if (filtered.length === 0) {
      catalogEmpty.hidden = false;
      searchStatus.textContent = `Recherche « ${currentSearchQuery.trim()} » : 0 ouvrage trouvé.`;
      return;
    }

    catalogEmpty.hidden = true;
    searchStatus.textContent = words.length > 0
      ? `Recherche « ${currentSearchQuery.trim()} » : ${filtered.length} ouvrage(s) trouvé(s).`
      : `${filtered.length} ouvrage(s) au catalogue.`;

    for (const book of filtered) {
      const tr = document.createElement("tr");
      const isAvailable = book.exemplairesDisponibles > 0;

      // Titre + année et description (issus du modèle enrichi de Dylan)
      const tdTitle = document.createElement("td");
      const titleEl = document.createElement("span");
      titleEl.className = "book-title";
      titleEl.textContent = book.titre;
      tdTitle.appendChild(titleEl);

      if (book.annee || book.description) {
        const descEl = document.createElement("span");
        descEl.className = "book-desc";
        descEl.textContent = [book.annee, book.description].filter(Boolean).join(" · ");
        tdTitle.appendChild(descEl);
      }

      const tdAuthor = document.createElement("td");
      tdAuthor.textContent = book.auteur;

      const tdSubject = document.createElement("td");
      tdSubject.textContent = book.matiere;

      const tdCode = document.createElement("td");
      tdCode.textContent = book.cote;

      // US04 : État Disponible / Indisponible
      const tdStatus = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = `availability ${isAvailable ? "is-available" : "is-unavailable"}`;
      badge.textContent = isAvailable ? "Disponible" : "Indisponible";
      tdStatus.appendChild(badge);

      // US05 : Nombre exact d'exemplaires disponibles
      const tdAvail = document.createElement("td");
      tdAvail.className = `num copies-big ${book.exemplairesDisponibles === 0 ? "copies-zero" : ""}`;
      tdAvail.textContent = String(book.exemplairesDisponibles);

      const tdTotal = document.createElement("td");
      tdTotal.className = "num";
      tdTotal.textContent = String(book.exemplairesTotal);

      tr.append(tdTitle, tdAuthor, tdSubject, tdCode, tdStatus, tdAvail, tdTotal);
      catalogTbody.appendChild(tr);
    }
  }

  function renderStudentOptions() {
    const previous = loanStudentSelect.value;
    loanStudentSelect.innerHTML = "";

    for (const student of db.students) {
      const activeCount = getActiveLoansForStudent(student.id).length;
      const option = document.createElement("option");
      option.value = student.id;
      option.textContent = `${student.nom} (${student.numeroEtudiant}) — ${activeCount}/${MAX_ACTIVE_LOANS} prêt(s)`;
      loanStudentSelect.appendChild(option);
    }

    if (previous && db.students.some((s) => s.id === previous)) {
      loanStudentSelect.value = previous;
    }
    updateStudentQuotaHint();
  }

  function updateStudentQuotaHint() {
    const count = getActiveLoansForStudent(loanStudentSelect.value).length;
    studentQuotaHint.textContent = count >= MAX_ACTIVE_LOANS
      ? `Plafond atteint : ${count} prêts actifs sur ${MAX_ACTIVE_LOANS} autorisés (un 4e prêt sera refusé).`
      : `${count} prêt(s) actif(s) sur ${MAX_ACTIVE_LOANS} autorisés.`;
  }

  function renderBookOptions() {
    const previous = loanBookSelect.value;
    loanBookSelect.innerHTML = "";

    for (const book of db.books) {
      const option = document.createElement("option");
      option.value = book.id;
      const label = book.exemplairesDisponibles > 0
        ? `${book.exemplairesDisponibles} dispo.`
        : "indisponible";
      option.textContent = `${book.titre} (${label})`;
      loanBookSelect.appendChild(option);
    }

    if (previous && db.books.some((b) => b.id === previous)) {
      loanBookSelect.value = previous;
    }
  }

  function renderActiveLoans() {
    const activeLoans = db.loans.filter((loan) => loan.statut === "actif");
    activeLoansCount.textContent = `${activeLoans.length} actif(s)`;
    loansTbody.innerHTML = "";

    if (activeLoans.length === 0) {
      loansEmpty.hidden = false;
      return;
    }

    loansEmpty.hidden = true;

    for (const loan of activeLoans) {
      const student = findStudent(loan.studentId);
      const book = findBook(loan.bookId);

      const tr = document.createElement("tr");

      const tdStudent = document.createElement("td");
      tdStudent.textContent = student ? `${student.nom} (${student.numeroEtudiant})` : loan.studentId;

      const tdBook = document.createElement("td");
      tdBook.className = "book-title";
      tdBook.textContent = book ? book.titre : loan.bookId;

      const tdStart = document.createElement("td");
      tdStart.textContent = loan.datePret;

      const tdDue = document.createElement("td");
      tdDue.textContent = loan.dateEcheance;

      const tdAction = document.createElement("td");
      const returnBtn = document.createElement("button");
      returnBtn.type = "button";
      returnBtn.className = "btn btn-secondary btn-small";
      returnBtn.textContent = "Enregistrer le retour";
      returnBtn.addEventListener("click", () => handleReturnLoan(loan.id));
      tdAction.appendChild(returnBtn);

      tr.append(tdStudent, tdBook, tdStart, tdDue, tdAction);
      loansTbody.appendChild(tr);
    }
  }

  function renderAll() {
    renderMetrics();
    renderCatalog();
    renderStudentOptions();
    renderBookOptions();
    renderActiveLoans();
  }

  /* --------------------------------------------------------------------------
     7. Gestionnaires d'événements
     -------------------------------------------------------------------------- */

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      tabButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      tabPanels.forEach((panel) => {
        const match = panel.id === `tab-${target}`;
        panel.classList.toggle("is-active", match);
        panel.hidden = !match;
      });
    });
  });

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    currentSearchQuery = searchInput.value;
    renderCatalog();
  });

  searchInput.addEventListener("input", () => {
    currentSearchQuery = searchInput.value;
    renderCatalog();
  });

  searchResetBtn.addEventListener("click", () => {
    searchInput.value = "";
    currentSearchQuery = "";
    renderCatalog();
    searchInput.focus();
  });

  loanStudentSelect.addEventListener("change", () => {
    updateStudentQuotaHint();
    clearLoanFeedback();
  });

  // US09 + US10 : Enregistrement d'un prêt avec contrôle du plafond de 3 livres
  loanForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearLoanFeedback();

    const studentId = loanStudentSelect.value;
    const bookId = loanBookSelect.value;
    const datePret = loanDateInput.value || todayISO();

    const student = findStudent(studentId);
    const book = findBook(bookId);

    if (!student || !book) {
      showLoanFeedback("Sélection invalide.", true);
      return;
    }

    const activeLoans = getActiveLoansForStudent(studentId);
    if (activeLoans.length >= MAX_ACTIVE_LOANS) {
      showLoanFeedback(
        `Prêt refusé : ${student.nom} possède déjà ${activeLoans.length} prêts actifs (limite de ${MAX_ACTIVE_LOANS} livres atteinte).`,
        true
      );
      return;
    }

    if (book.exemplairesDisponibles <= 0) {
      showLoanFeedback(
        `Prêt impossible : aucun exemplaire de « ${book.titre} » n'est actuellement disponible.`,
        true
      );
      return;
    }

    const dateEcheance = addDaysISO(datePret, LOAN_DURATION_DAYS);
    const newLoan = {
      id: `PRET-${String(db.loans.length + 1).padStart(3, "0")}`,
      bookId: book.id,
      studentId: student.id,
      datePret,
      dateEcheance,
      dateRetour: "",
      statut: "actif"
    };

    db.loans.push(newLoan);
    book.exemplairesDisponibles -= 1;

    saveDatabase(db);
    renderAll();

    showLoanFeedback(
      `Prêt enregistré pour ${student.nom} : « ${book.titre} » — échéance le ${dateEcheance}.`,
      false
    );
  });

  // US11 : Clôture d'un prêt et mise à jour de la disponibilité
  function handleReturnLoan(loanId) {
    const loan = db.loans.find((l) => l.id === loanId);
    if (!loan || loan.statut !== "actif") {
      return;
    }

    const book = findBook(loan.bookId);
    const student = findStudent(loan.studentId);

    loan.statut = "cloture";
    loan.dateRetour = todayISO();

    if (book && book.exemplairesDisponibles < book.exemplairesTotal) {
      book.exemplairesDisponibles += 1;
    }

    saveDatabase(db);
    renderAll();

    showLoanFeedback(
      `Retour enregistré pour « ${book ? book.titre : loan.bookId} » (${student ? student.nom : loan.studentId}). Disponibilité mise à jour.`,
      false
    );
  }

  // Import d'un fichier CSV (bdd.csv complet ou livres.csv type Dylan)
  importCsvInput.addEventListener("change", async (event) => {
    const file = event.target.files && event.target.files[0];
    if (!file) {
      return;
    }
    const text = await file.text();
    const parsed = parseCSV(text);
    if (parsed.books.length > 0) {
      // Si un CSV de livres uniquement (type livres.csv) est importé, on conserve les étudiants/prêts actuels
      if (parsed.students.length === 0) {
        parsed.students = db.students;
      }
      db = parsed;
      fallbackNotice.hidden = true;
      saveDatabase(db);
      clearLoanFeedback();
      renderAll();
    }
    importCsvInput.value = "";
  });

  exportCsvBtn.addEventListener("click", () => {
    const csvContent = "\uFEFF" + serializeCSV(db);
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bdd.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  resetDataBtn.addEventListener("click", () => {
    db = parseCSV(DEFAULT_CSV);
    saveDatabase(db);
    currentSearchQuery = "";
    searchInput.value = "";
    clearLoanFeedback();
    renderAll();
  });

  /* --------------------------------------------------------------------------
     8. Démarrage de l'application
     -------------------------------------------------------------------------- */
  (async () => {
    loanDateInput.value = todayISO();
    db = await initDatabase();
    renderAll();
  })();
})();
