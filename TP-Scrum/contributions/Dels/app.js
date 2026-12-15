/* BiblioCampus - Incrément US09 (Enregistrer un prêt étudiant de 14 jours)
 * Prototype front-end sans back-end (données locales CSV/JSON + localStorage).
 * Hypothèse provisoire Q5 : +14 jours calendaires (mode exact à confirmer avec le client).
 */

const STORAGE_KEY = "bibliocampus_us09_state_v1";
const LOAN_DURATION_DAYS = 14;
const PROVISIONAL_RULE_LABEL = "+14 jours calendaires (hypothèse provisoire Q5)";

// Copies de secours pour un fonctionnement hors-ligne ou en ouverture directe (file://)
const FALLBACK_CSV = `id_livre;titre;auteur;matiere;annee;exemplaires_total;exemplaires_disponibles
LIV-001;Bases du logiciel;A. Exemple;Informatique;2023;3;2
LIV-002;Le Petit Prince;Antoine de Saint-Exupéry;Littérature;1943;2;2
LIV-003;L'Étranger;Albert Camus;Littérature;1942;2;1
LIV-004;Les Misérables;Victor Hugo;Littérature;1862;3;3
LIV-005;Une si longue lettre;Mariama Bâ;Littérature;1979;2;2
LIV-006;Le Monde s'effondre;Chinua Achebe;Littérature;1958;2;1
LIV-007;Germinal;Émile Zola;Littérature;1885;2;2
LIV-008;Candide;Voltaire;Littérature;1759;2;2
LIV-009;Madame Bovary;Gustave Flaubert;Littérature;1857;1;1
LIV-010;Le Comte de Monte-Cristo;Alexandre Dumas;Littérature;1844;2;2
LIV-011;L'Enfant noir;Camara Laye;Littérature;1953;2;2
LIV-012;Le Vieux Nègre et la médaille;Ferdinand Oyono;Littérature;1956;1;1
LIV-013;Introduction à l'algorithmique;Thomas H. Cormen;Informatique;1990;3;2
LIV-014;Clean Code;Robert C. Martin;Informatique;2008;2;1
LIV-015;Apprendre à programmer avec Python 3;Gérard Swinnen;Informatique;2012;3;3
LIV-016;Design Patterns;Erich Gamma et al.;Informatique;1994;2;0`;

const FALLBACK_JSON = {
  meta: {
    projet: "BiblioCampus",
    user_story: "US09",
    regle_provisoire: "+14 jours calendaires (mode exact à confirmer avec le client - Q5)",
    prototype: true,
  },
  etudiants: [
    { id: "ETU-2026-001", nom: "Amina Diallo", filiere: "Informatique" },
    { id: "ETU-2026-002", nom: "Kofi Mensah", filiere: "Lettres modernes" },
    { id: "ETU-2026-003", nom: "Chloé Martin", filiere: "Mathématiques" },
    { id: "ETU-2026-004", nom: "Youssef Benali", filiere: "Génie logiciel" },
  ],
  prets: [
    {
      id: "PRET-0001",
      etudiant_id: "ETU-2026-001",
      etudiant_nom: "Amina Diallo",
      livre_id: "LIV-001",
      titre: "Bases du logiciel",
      auteur: "A. Exemple",
      code_exemplaire: "LIV-001-EX1",
      date_pret: "2026-12-10",
      date_echeance: "2026-12-24",
      regle_calcul: PROVISIONAL_RULE_LABEL,
      statut: "actif",
    },
  ],
};

// --- 1. Utilitaires de dates calendaires (sans dérive de fuseau horaire) ---

function getTodayISO() {
  if (typeof Temporal !== "undefined" && Temporal.Now) {
    return Temporal.Now.plainDateISO().toString();
  }
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * Calcule la date d'échéance à partir d'une date de prêt ISO (AAAA-MM-JJ).
 * Utilise Temporal.PlainDate si disponible (sans dérive de fuseau), sinon un calcul UTC sûr.
 */
function calculateDueDateISO(loanDateISO, days = LOAN_DURATION_DAYS) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(loanDateISO)) return "";

  if (typeof Temporal !== "undefined" && Temporal.PlainDate) {
    return Temporal.PlainDate.from(loanDateISO).add({ days }).toString();
  }

  const [y, m, d] = loanDateISO.split("-").map(Number);
  const utcDate = new Date(Date.UTC(y, m - 1, d + days));
  const outY = utcDate.getUTCFullYear();
  const outM = String(utcDate.getUTCMonth() + 1).padStart(2, "0");
  const outD = String(utcDate.getUTCDate()).padStart(2, "0");
  return `${outY}-${outM}-${outD}`;
}

function formatCalendarDateFR(isoDate) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return "-";

  if (typeof Temporal !== "undefined" && Temporal.PlainDate) {
    const plain = Temporal.PlainDate.from(isoDate);
    return plain.toLocaleString("fr-FR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  const [y, m, d] = isoDate.split("-").map(Number);
  const utcDate = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(utcDate);
}

// --- 2. Lecture CSV (compatible séparateur ; ou ,) ---

function parseCSV(text) {
  const clean = text.replace(/^\uFEFF/, "");
  const firstLine = clean.split(/\r?\n/)[0] || "";
  const sep = (firstLine.match(/;/g) || []).length >= (firstLine.match(/,/g) || []).length ? ";" : ",";
  const rows = [];
  let row = [];
  let cell = "";
  let inQ = false;

  for (let i = 0; i < clean.length; i++) {
    const c = clean[i];
    if (inQ) {
      if (c === '"' && clean[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (c === '"') {
        inQ = false;
      } else {
        cell += c;
      }
    } else if (c === '"') {
      inQ = true;
    } else if (c === sep) {
      row.push(cell);
      cell = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && clean[i + 1] === "\n") i++;
      row.push(cell);
      cell = "";
      rows.push(row);
      row = [];
    } else {
      cell += c;
    }
  }
  if (cell !== "" || row.length) {
    row.push(cell);
    rows.push(row);
  }

  const nonEmpty = rows.filter((r) => r.some((x) => x.trim() !== ""));
  if (nonEmpty.length < 2) return [];
  const [head, ...data] = nonEmpty;
  const keys = head.map((h) => h.trim().toLowerCase());

  return data.map((r, idx) => {
    const obj = Object.fromEntries(keys.map((k, i) => [k, (r[i] || "").trim()]));
    const total = Number.parseInt(obj.exemplaires_total || obj.exemplaires || "2", 10);
    const dispo = Number.parseInt(
      obj.exemplaires_disponibles ?? obj.disponibles ?? String(Number.isNaN(total) ? 1 : total),
      10
    );
    return {
      id_livre: obj.id_livre || `LIV-${String(idx + 1).padStart(3, "0")}`,
      titre: obj.titre || "Titre inconnu",
      auteur: obj.auteur || "Auteur inconnu",
      matiere: obj.matiere || "",
      annee: obj.annee || "",
      exemplaires_total: Number.isNaN(total) ? 1 : total,
      exemplaires_disponibles: Number.isNaN(dispo) ? 1 : dispo,
    };
  });
}

// --- 3. État applicatif & persistance locale ---

let state = {
  books: [],
  students: [],
  loans: [],
};

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore les erreurs de quota/navigation privée
  }
}

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.books) && Array.isArray(parsed.loans)) {
      return parsed;
    }
  } catch {
    return null;
  }
  return null;
}

async function fetchInitialData() {
  let usedFallback = false;
  let books = [];
  let initialJson = FALLBACK_JSON;

  try {
    const [csvRes, jsonRes] = await Promise.all([fetch("livres.csv"), fetch("prets.json")]);
    if (!csvRes.ok || !jsonRes.ok) throw new Error("HTTP error");
    books = parseCSV(await csvRes.text());
    initialJson = await jsonRes.json();
  } catch {
    usedFallback = true;
    books = parseCSV(FALLBACK_CSV);
    initialJson = structuredClone(FALLBACK_JSON);
  }

  document.getElementById("fallback-banner").hidden = !usedFallback;
  return {
    books,
    students: initialJson.etudiants || [],
    loans: initialJson.prets || [],
  };
}

// --- 4. Rendu de l'interface ---

const els = {
  form: document.getElementById("loan-form"),
  studentInput: document.getElementById("student-input"),
  studentsList: document.getElementById("students-list"),
  bookSelect: document.getElementById("book-select"),
  copyCode: document.getElementById("copy-code"),
  loanDate: document.getElementById("loan-date"),
  dueDisplay: document.getElementById("due-date-display"),
  feedback: document.getElementById("form-feedback"),
  loansTbody: document.getElementById("loans-tbody"),
  loansCount: document.getElementById("loans-count"),
  emptyLoans: document.getElementById("empty-loans"),
  statLoans: document.getElementById("stat-loans"),
  statCopies: document.getElementById("stat-copies"),
  csvFile: document.getElementById("csv-file"),
  exportJson: document.getElementById("export-json"),
  exportCsv: document.getElementById("export-csv"),
  resetDemo: document.getElementById("reset-demo"),
};

function renderStudentsDatalist() {
  els.studentsList.innerHTML = "";
  state.students.forEach((st) => {
    const opt = document.createElement("option");
    opt.value = `${st.id} - ${st.nom}`;
    opt.label = st.filiere ? `${st.nom} (${st.filiere})` : st.nom;
    els.studentsList.append(opt);
  });
}

function renderBookSelect() {
  const prev = els.bookSelect.value;
  els.bookSelect.innerHTML = "";

  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "- Choisir un ouvrage -";
  els.bookSelect.append(placeholder);

  state.books.forEach((book) => {
    const opt = document.createElement("option");
    opt.value = book.id_livre;
    const dispo = book.exemplaires_disponibles;
    opt.disabled = dispo <= 0;
    opt.textContent =
      dispo > 0
        ? `${book.titre} - ${book.auteur} (${dispo} disp. / ${book.exemplaires_total})`
        : `${book.titre} - ${book.auteur} (Indisponible · 0 disp.)`;
    els.bookSelect.append(opt);
  });

  if (prev && state.books.some((b) => b.id_livre === prev && b.exemplaires_disponibles > 0)) {
    els.bookSelect.value = prev;
  }
}

function updateDuePreview() {
  const loanDateISO = els.loanDate.value;
  if (!loanDateISO) {
    els.dueDisplay.textContent = "-";
    return;
  }
  const dueISO = calculateDueDateISO(loanDateISO, LOAN_DURATION_DAYS);
  els.dueDisplay.textContent = `${formatCalendarDateFR(dueISO)} (${dueISO})`;
}

function suggestCopyCode(bookId) {
  const book = state.books.find((b) => b.id_livre === bookId);
  if (!book) return;
  const existingCount = state.loans.filter((l) => l.livre_id === bookId).length;
  els.copyCode.value = `${book.id_livre}-EX${existingCount + 1}`;
}

function renderStats() {
  if (els.statLoans) {
    els.statLoans.textContent = String(state.loans.length);
  }
  if (els.statCopies) {
    const availableCopies = state.books.reduce((sum, b) => sum + Math.max(0, b.exemplaires_disponibles), 0);
    els.statCopies.textContent = String(availableCopies);
  }
}

function renderLoansTable() {
  els.loansTbody.innerHTML = "";
  const count = state.loans.length;
  els.loansCount.textContent = count > 1 ? `${count} prêts enregistrés` : `${count} prêt enregistré`;
  els.emptyLoans.hidden = count > 0;
  renderStats();

  state.loans.forEach((loan) => {
    const tr = document.createElement("tr");

    const tdId = document.createElement("td");
    const idPill = document.createElement("span");
    idPill.className = "id-pill";
    idPill.textContent = loan.id;
    tdId.append(idPill);

    const tdStudent = document.createElement("td");
    const stName = document.createElement("strong");
    stName.textContent = loan.etudiant_nom;
    const stId = document.createElement("span");
    stId.className = "book-meta";
    stId.textContent = loan.etudiant_id;
    tdStudent.append(stName, stId);

    const tdBook = document.createElement("td");
    const title = document.createElement("strong");
    title.textContent = loan.titre;
    const meta = document.createElement("span");
    meta.className = "book-meta";
    meta.textContent = `${loan.auteur} · ${loan.code_exemplaire}`;
    tdBook.append(title, meta);

    const tdLoanDate = document.createElement("td");
    tdLoanDate.className = "date-cell";
    tdLoanDate.textContent = loan.date_pret;

    const tdDueDate = document.createElement("td");
    tdDueDate.className = "due-cell";
    tdDueDate.textContent = loan.date_echeance;
    const dueMeta = document.createElement("span");
    dueMeta.className = "book-meta";
    dueMeta.textContent = formatCalendarDateFR(loan.date_echeance);
    tdDueDate.append(dueMeta);

    const tdStatus = document.createElement("td");
    const pill = document.createElement("span");
    pill.className = "status-pill";
    pill.textContent = loan.statut === "actif" ? "Actif" : loan.statut;
    tdStatus.append(pill);

    tr.append(tdId, tdStudent, tdBook, tdLoanDate, tdDueDate, tdStatus);
    els.loansTbody.append(tr);
  });
}

function showFeedback(message, isError = false) {
  els.feedback.textContent = message;
  els.feedback.classList.toggle("is-error", isError);
  els.feedback.hidden = false;
}

// --- 5. Validation accessible (:user-invalid + synchronisation ARIA) ---

function setupAccessibleValidation(form) {
  const supportsUserInvalid = CSS.supports("selector(:user-invalid)");
  const dirtyState = new WeakMap();
  const flagged = new WeakSet();
  const announced = new WeakSet();

  const announcer = document.createElement("div");
  announcer.setAttribute("aria-live", "polite");
  announcer.classList.add("visually-hidden");
  document.body.append(announcer);
  let announceTimer;
  let announcedField;

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
    else el.removeAttribute("aria-describedby");
  };

  const spokenText = (node) => {
    const copy = node.cloneNode(true);
    copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
      n.replaceWith(`${n.getAttribute("aria-label")}: `);
    });
    return copy.textContent.replace(/\s+/g, " ").trim();
  };

  const announceError = (el) => {
    const error = document.getElementById(el.dataset.error);
    if (!error) return;
    const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : "";
    clearTimeout(announceTimer);
    announcer.textContent = "";
    announcedField = el;
    announceTimer = setTimeout(() => {
      announcer.textContent = label + spokenText(error);
    }, 500);
  };

  const syncAria = (el, announce = false) => {
    if (!el.matches?.("input, select, textarea")) return;
    let invalid = false;

    if (supportsUserInvalid) {
      invalid = el.matches(":user-invalid");
    } else {
      const st = dirtyState.get(el);
      invalid = Boolean(st?.hasInteracted && st?.hasBlurred && !el.validity.valid);
      el.classList.toggle("user-invalid-fallback", invalid);
    }

    if (invalid) {
      if (announce && !announced.has(el)) {
        announceError(el);
        announced.add(el);
      }
      el.setAttribute("aria-invalid", "true");
      linkError(el, true);
      flagged.add(el);
    } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
      el.setAttribute("aria-invalid", "false");
      linkError(el, false);
      flagged.delete(el);
      announced.delete(el);
      if (announcedField === el) {
        clearTimeout(announceTimer);
        announcer.textContent = "";
      }
    }
  };

  form.querySelectorAll("input, select, textarea").forEach((el) => syncAria(el));

  form.addEventListener(
    "blur",
    (e) => {
      const el = e.target;
      if (!supportsUserInvalid && el.matches?.("input, select, textarea")) {
        const st = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
        st.hasBlurred = true;
        dirtyState.set(el, st);
      }
      syncAria(el, true);
    },
    true
  );

  form.addEventListener("input", (e) => {
    const el = e.target;
    if (!supportsUserInvalid && el.matches?.("input, select, textarea")) {
      const st = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
      st.hasInteracted = true;
      dirtyState.set(el, st);
    }
    if (el.hasAttribute?.("aria-invalid")) syncAria(el);
  });

  form.addEventListener(
    "change",
    (e) => {
      const el = e.target;
      if (!supportsUserInvalid && el.matches?.("input, select, textarea")) {
        const st = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
        st.hasInteracted = true;
        st.hasBlurred = true;
        dirtyState.set(el, st);
      }
      syncAria(el, true);
    },
    true
  );

  form.addEventListener(
    "invalid",
    (e) => {
      const el = e.target;
      if (!supportsUserInvalid) {
        dirtyState.set(el, { hasInteracted: true, hasBlurred: true });
      }
      announced.add(el);
      syncAria(el);
    },
    true
  );

  form.addEventListener(
    "reset",
    () => {
      setTimeout(() => {
        [...form.elements].forEach((el) => {
          dirtyState.delete(el);
          el.classList.remove("user-invalid-fallback");
          syncAria(el);
        });
      });
    },
    true
  );
}

// --- 6. Enregistrement du prêt (US09) ---

function parseStudentField(rawValue) {
  const trimmed = rawValue.trim();
  const matchKnown = state.students.find(
    (s) => `${s.id} - ${s.nom}`.toLowerCase() === trimmed.toLowerCase() || s.id.toLowerCase() === trimmed.toLowerCase()
  );
  if (matchKnown) {
    return { etudiant_id: matchKnown.id, etudiant_nom: matchKnown.nom };
  }
  const parts = trimmed.split(/\s+[--]\s+/);
  if (parts.length >= 2) {
    return { etudiant_id: parts[0].trim(), etudiant_nom: parts.slice(1).join(" - ").trim() };
  }
  return { etudiant_id: "ETU-SAISI", etudiant_nom: trimmed };
}

function generateNextLoanId() {
  const maxNum = state.loans.reduce((max, loan) => {
    const m = /^PRET-(\d+)$/.exec(loan.id);
    return m ? Math.max(max, Number.parseInt(m[1], 10)) : max;
  }, 0);
  return `PRET-${String(maxNum + 1).padStart(4, "0")}`;
}

function handleSubmit(event) {
  event.preventDefault();
  els.feedback.hidden = true;

  if (!els.form.checkValidity()) {
    const firstInvalid = els.form.querySelector(":invalid");
    if (firstInvalid) firstInvalid.focus();
    showFeedback("Veuillez corriger les champs signalés avant d'enregistrer le prêt.", true);
    return;
  }

  const book = state.books.find((b) => b.id_livre === els.bookSelect.value);
  if (!book || book.exemplaires_disponibles <= 0) {
    showFeedback("Aucun exemplaire disponible pour cet ouvrage.", true);
    return;
  }

  const datePret = els.loanDate.value;
  const dateEcheance = calculateDueDateISO(datePret, LOAN_DURATION_DAYS);
  const { etudiant_id, etudiant_nom } = parseStudentField(els.studentInput.value);

  const newLoan = {
    id: generateNextLoanId(),
    etudiant_id,
    etudiant_nom,
    livre_id: book.id_livre,
    titre: book.titre,
    auteur: book.auteur,
    code_exemplaire: els.copyCode.value.trim(),
    date_pret: datePret,
    date_echeance: dateEcheance,
    regle_calcul: PROVISIONAL_RULE_LABEL,
    statut: "actif",
  };

  book.exemplaires_disponibles -= 1;
  state.loans.unshift(newLoan);
  saveState();

  renderBookSelect();
  renderLoansTable();

  showFeedback(
    `Prêt ${newLoan.id} enregistré pour ${newLoan.etudiant_nom} (« ${newLoan.titre} »). ` +
      `Date d'échéance associée (+14 jours) : ${formatCalendarDateFR(dateEcheance)} (${dateEcheance}).`
  );

  els.form.reset();
  els.loanDate.value = getTodayISO();
  updateDuePreview();
}

// --- 7. Export JSON / CSV ---

function triggerDownload(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function exportLoansJSON() {
  const payload = {
    meta: {
      projet: "BiblioCampus",
      user_story: "US09",
      regle_provisoire: PROVISIONAL_RULE_LABEL,
      date_export: getTodayISO(),
    },
    prets: state.loans,
  };
  triggerDownload("prets_bibliocampus_us09.json", JSON.stringify(payload, null, 2), "application/json;charset=utf-8");
}

function escapeCSVCell(value) {
  const str = String(value ?? "");
  return /[;"\r\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
}

function exportLoansCSV() {
  const headers = [
    "id",
    "etudiant_id",
    "etudiant_nom",
    "livre_id",
    "titre",
    "auteur",
    "code_exemplaire",
    "date_pret",
    "date_echeance",
    "regle_calcul",
    "statut",
  ];
  const lines = [
    headers.join(";"),
    ...state.loans.map((loan) => headers.map((h) => escapeCSVCell(loan[h])).join(";")),
  ];
  triggerDownload("prets_bibliocampus_us09.csv", "\uFEFF" + lines.join("\r\n"), "text/csv;charset=utf-8");
}

// --- 8. Initialisation ---

async function init() {
  const saved = loadSavedState();
  if (saved) {
    state = saved;
  } else {
    state = await fetchInitialData();
    saveState();
  }

  renderStudentsDatalist();
  renderBookSelect();
  renderLoansTable();

  els.loanDate.value = getTodayISO();
  updateDuePreview();

  setupAccessibleValidation(els.form);

  els.loanDate.addEventListener("input", updateDuePreview);
  els.loanDate.addEventListener("change", updateDuePreview);
  els.bookSelect.addEventListener("change", () => {
    if (els.bookSelect.value) suggestCopyCode(els.bookSelect.value);
  });

  els.form.addEventListener("submit", handleSubmit);
  els.form.addEventListener("reset", () => {
    setTimeout(() => {
      els.loanDate.value = getTodayISO();
      updateDuePreview();
      els.feedback.hidden = true;
    });
  });

  els.csvFile.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = parseCSV(String(reader.result || ""));
      if (parsed.length > 0) {
        state.books = parsed;
        saveState();
        renderBookSelect();
        renderStats();
        document.getElementById("fallback-banner").hidden = true;
        showFeedback(`Catalogue CSV chargé (${parsed.length} ouvrages).`);
      }
    };
    reader.readAsText(file, "utf-8");
  });

  els.exportJson.addEventListener("click", exportLoansJSON);
  els.exportCsv.addEventListener("click", exportLoansCSV);

  els.resetDemo.addEventListener("click", async () => {
    localStorage.removeItem(STORAGE_KEY);
    state = await fetchInitialData();
    saveState();
    renderStudentsDatalist();
    renderBookSelect();
    renderLoansTable();
    els.form.reset();
    els.loanDate.value = getTodayISO();
    updateDuePreview();
    showFeedback("Données de démonstration réinitialisées.");
  });
}

init();

