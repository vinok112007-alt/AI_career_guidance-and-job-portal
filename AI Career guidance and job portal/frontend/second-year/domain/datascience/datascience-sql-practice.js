/**
 * =========================================================
 * DATA SCIENCE LIVE SQL QUERY SOLVER & SANDBOX
 * In-browser interactive SQL practice engine
 * =========================================================
 */

let currentProblemIndex = 0;
let currentFilter = 'all';

document.addEventListener("DOMContentLoaded", () => {
    initProblemsList();
    loadProblem(0);
    updateSolvedCounters();
});

function initProblemsList() {
    const container = document.getElementById("problemListContainer");
    if (!container || !window.DATA_SCIENCE_MASTER || !window.DATA_SCIENCE_MASTER.sqlProblems) return;

    const problems = window.DATA_SCIENCE_MASTER.sqlProblems;
    const solved = JSON.parse(localStorage.getItem("datascience_solved_sql") || "[]");

    container.innerHTML = problems.map((p, idx) => {
        const isSolved = solved.includes(p.id);
        const badgeClass = p.difficulty === 'Easy' ? 'badge-beginner' : (p.difficulty === 'Medium' ? 'badge-intermediate' : 'badge-advanced');
        
        return `
            <div class="problem-item-card ${idx === 0 ? 'active' : ''}" id="probCard_${idx}" onclick="loadProblem(${idx})">
                <h4>
                    <span>${idx + 1}. ${p.title}</span>
                    ${isSolved ? '<i class="fa-solid fa-circle-check" style="color: var(--emerald); font-size: 14px;"></i>' : ''}
                </h4>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 4px;">
                    <small>${p.category}</small>
                    <span class="level-badge ${badgeClass}" style="font-size: 9px; padding: 2px 7px;">${p.difficulty}</span>
                </div>
            </div>
        `;
    }).join('');
}

function filterProblems() {
    const search = document.getElementById("problemSearchInput").value.toLowerCase();
    const problems = window.DATA_SCIENCE_MASTER.sqlProblems;

    problems.forEach((p, idx) => {
        const card = document.getElementById(`probCard_${idx}`);
        if (!card) return;

        const matchFilter = currentFilter === 'all' || p.difficulty.toLowerCase() === currentFilter.toLowerCase();
        const matchSearch = p.title.toLowerCase().includes(search) || p.category.toLowerCase().includes(search);

        if (matchFilter && matchSearch) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

function setFilter(btn, filter) {
    document.querySelectorAll(".chip-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = filter;
    filterProblems();
}

function loadProblem(index) {
    currentProblemIndex = index;
    const problems = window.DATA_SCIENCE_MASTER.sqlProblems;
    const p = problems[index];
    if (!p) return;

    document.querySelectorAll(".problem-item-card").forEach(c => c.classList.remove("active"));
    const activeCard = document.getElementById(`probCard_${index}`);
    if (activeCard) activeCard.classList.add("active");

    // Update Titles
    document.getElementById("currentProblemTitle").textContent = `${index + 1}. ${p.title}`;
    const badge = document.getElementById("currentProblemBadge");
    badge.textContent = p.difficulty;
    badge.className = `level-badge ${p.difficulty === 'Easy' ? 'badge-beginner' : (p.difficulty === 'Medium' ? 'badge-intermediate' : 'badge-advanced')}`;

    document.getElementById("currentProblemDesc").textContent = p.description;

    // Tables
    const tablesContainer = document.getElementById("currentProblemTables");
    tablesContainer.innerHTML = p.tables.map(t => `
        <span class="schema-tag" onclick="openSchemaViewer('${t}')">
            <i class="fa-solid fa-table"></i> ${t}
        </span>
    `).join('');

    // Code Editor
    const textarea = document.getElementById("sqlQueryTextarea");
    textarea.value = p.starter_sql;

    // Reset Outputs & Hints
    document.getElementById("hintText").style.display = "none";
    document.getElementById("hintText").textContent = p.hint;
    document.getElementById("solutionBox").style.display = "none";
    document.getElementById("solutionQueryCode").textContent = p.expected_sql;
    document.getElementById("solutionExplanationText").textContent = p.explanation;

    const outputContainer = document.getElementById("queryOutputContainer");
    outputContainer.innerHTML = `
        <p style="color: var(--text-muted); font-size: 13.5px; font-style: italic;">
            Click "Run Query" to execute against the active relational dataset and validate against expected output.
        </p>
    `;

    document.getElementById("statusBadgeContainer").innerHTML = `
        <span style="font-size: 12px; color: var(--text-dim);">Ready to execute</span>
    `;
}

function resetQuery() {
    const problems = window.DATA_SCIENCE_MASTER.sqlProblems;
    const p = problems[currentProblemIndex];
    if (p) {
        document.getElementById("sqlQueryTextarea").value = p.starter_sql;
        showToast("Editor reset to starter query.");
    }
}

function toggleHint() {
    const hint = document.getElementById("hintText");
    if (hint.style.display === "none") {
        hint.style.display = "inline-block";
    } else {
        hint.style.display = "none";
    }
}

function toggleSolution() {
    const box = document.getElementById("solutionBox");
    if (box.style.display === "none") {
        box.style.display = "block";
    } else {
        box.style.display = "none";
    }
}

function applySolutionToEditor() {
    const p = window.DATA_SCIENCE_MASTER?.sqlProblems?.[currentProblemIndex];
    if (!p) return;
    document.getElementById("sqlQueryTextarea").value = p.expected_sql;
    showToast("Loaded reference SQL into editor.");
}

function buildSeedSqlFromDb() {
    const db = window.DATA_SCIENCE_MASTER?.sqlDatabase;
    if (!db) return "";
    const parts = [];
    const ddlMap = {
        departments: "CREATE TABLE departments (dept_id INTEGER PRIMARY KEY, dept_name TEXT, location TEXT);",
        employees: "CREATE TABLE employees (emp_id INTEGER PRIMARY KEY, first_name TEXT, last_name TEXT, dept_id INTEGER, salary INTEGER, hire_date TEXT, manager_id INTEGER);",
        customers: "CREATE TABLE customers (customer_id INTEGER PRIMARY KEY, customer_name TEXT, city TEXT, country TEXT, signup_date TEXT);",
        orders: "CREATE TABLE orders (order_id INTEGER PRIMARY KEY, customer_id INTEGER, order_date TEXT, total_amount INTEGER, status TEXT);",
        products: "CREATE TABLE products (product_id INTEGER PRIMARY KEY, product_name TEXT, category TEXT, price INTEGER);"
    };
    const esc = (v) => (v === null || v === undefined) ? "NULL" : (typeof v === "number" ? String(v) : "'" + String(v).replace(/'/g, "''") + "'");
    for (const [tbl, rows] of Object.entries(db)) {
        if (!Array.isArray(rows) || !rows.length) continue;
        const cols = Object.keys(rows[0]);
        parts.push(ddlMap[tbl] || `CREATE TABLE ${tbl} (${cols.map(c => `${c} TEXT`).join(", ")});`);
        for (const r of rows) {
            parts.push(`INSERT INTO ${tbl} (${cols.join(", ")}) VALUES (${cols.map(c => esc(r[c])).join(", ")});`);
        }
    }
    return parts.join("\n");
}

function inferSelectHeaders(sql, rowWidth) {
    try {
        const cleaned = sql.replace(/--[^\n]*/g, " ").replace(/\s+/g, " ");
        const m = cleaned.match(/SELECT\s+(?:DISTINCT\s+)?(.+?)\s+FROM\b/i);
        if (m && m[1].trim() !== "*") {
            const cols = [];
            let depth = 0, cur = "";
            for (const ch of m[1]) {
                if (ch === "(") depth++;
                else if (ch === ")") depth = Math.max(0, depth - 1);
                if (ch === "," && depth === 0) { cols.push(cur.trim()); cur = ""; }
                else cur += ch;
            }
            if (cur.trim()) cols.push(cur.trim());
            const names = cols.map((c, idx) => {
                const asM = c.match(/\bAS\s+([a-zA-Z0-9_]+)\s*$/i);
                if (asM) return asM[1];
                const dotM = c.match(/([a-zA-Z0-9_*]+)\s*$/);
                return dotM ? dotM[1] : `col_${idx + 1}`;
            });
            if (names.length === rowWidth) return names;
        }
    } catch (_) {}
    return Array.from({ length: Math.max(1, rowWidth) }, (_, i) => `col_${i + 1}`);
}

// Live Backend SQLite Execution & Query Validator
async function runQuery() {
    const query = document.getElementById("sqlQueryTextarea").value.trim();
    if (!query) {
        showToast("Please enter a SQL query before running.");
        return;
    }

    const p = window.DATA_SCIENCE_MASTER.sqlProblems[currentProblemIndex];
    const statusContainer = document.getElementById("statusBadgeContainer");
    const outputContainer = document.getElementById("queryOutputContainer");

    statusContainer.innerHTML = `<span style="font-size: 12px; color: var(--cyan);"><i class="fa-solid fa-spinner fa-spin"></i> Running in SQLite Backend...</span>`;

    const seedSql = buildSeedSqlFromDb();
    const isLocal = ["127.0.0.1", "localhost", ""].includes(location.hostname) || location.protocol === "file:";
    const bases = isLocal
        ? (location.port === "8000" ? [location.origin, "http://127.0.0.1:8000"] : ["http://127.0.0.1:8000", "http://localhost:8000"])
        : ["https://ai-career-guidance-and-job-portal-1.onrender.com"];

    let apiRes = null;
    for (const base of bases) {
        try {
            const resp = await fetch(`${base}/api/code/submit`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    problemId: currentProblemIndex + 1,
                    code: query,
                    language: "sql",
                    testCases: [{ input: seedSql, expected: "", referenceQuery: p.expected_sql }]
                })
            });
            if (resp.ok) {
                apiRes = await resp.json();
                break;
            }
        } catch (_) {}
    }

    if (!apiRes || !Array.isArray(apiRes.testResults) || !apiRes.testResults.length) {
        statusContainer.innerHTML = `<span style="padding: 4px 12px; border-radius: 12px; background: rgba(239, 68, 68, 0.2); color: #fca5a5; font-weight: 700;">Backend Unreachable (:8000)</span>`;
        outputContainer.innerHTML = `<p style="color:#fca5a5;font-size:13px;">Could not reach FastAPI SQLite runner on port 8000.</p>`;
        return;
    }

    const tr = apiRes.testResults[0];
    if (tr.error) {
        statusContainer.innerHTML = `<span style="padding: 4px 12px; border-radius: 12px; background: rgba(239, 68, 68, 0.2); color: #fca5a5; font-weight: 700;"><i class="fa-solid fa-circle-xmark"></i> SQL Error</span>`;
        outputContainer.innerHTML = `<pre style="color:#fca5a5;font-family:'Fira Code',monospace;font-size:13px;white-space:pre-wrap;">${tr.error}</pre>`;
        return;
    }

    let resultRows = [];
    try {
        resultRows = JSON.parse(tr.actual || "[]");
    } catch (_) {
        resultRows = [];
    }
    const rowWidth = Array.isArray(resultRows[0]) ? resultRows[0].length : 1;
    const headers = Array.isArray(p.expected_headers) && p.expected_headers.length === rowWidth
        ? p.expected_headers
        : inferSelectHeaders(query, rowWidth);
    const isCorrect = Boolean(apiRes.success && tr.passed);

    // Render Table Output
    let tableHtml = `
        <table class="data-table">
            <thead>
                <tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr>
            </thead>
            <tbody>
                ${resultRows.length > 0 ? resultRows.map(row => `
                    <tr>${row.map(val => `<td>${val}</td>`).join('')}</tr>
                `).join('') : `<tr><td colspan="${headers.length}" style="text-align: center; color: var(--text-dim);">No rows returned (0 records match condition).</td></tr>`}
            </tbody>
        </table>
    `;

    outputContainer.innerHTML = tableHtml;

    if (isCorrect) {
        statusContainer.innerHTML = `
            <span style="padding: 4px 12px; border-radius: 12px; background: rgba(0, 245, 160, 0.2); color: var(--emerald); font-weight: 700; border: 1px solid rgba(0, 245, 160, 0.4);">
                <i class="fa-solid fa-circle-check"></i> PASSED (All Test Cases Verified)
            </span>
        `;
        markProblemSolved(p.id);
        showToast("Great job! Query executed successfully and passed all test cases (+50 XP)!");
    } else {
        statusContainer.innerHTML = `
            <span style="padding: 4px 12px; border-radius: 12px; background: rgba(245, 158, 11, 0.2); color: #fbbf24; font-weight: 700; border: 1px solid rgba(245, 158, 11, 0.4);">
                <i class="fa-solid fa-triangle-exclamation"></i> Output Mismatch (Review Hint or Logic)
            </span>
        `;
    }
}

function markProblemSolved(problemId) {
    let solved = JSON.parse(localStorage.getItem("datascience_solved_sql") || "[]");
    if (!solved.includes(problemId)) {
        solved.push(problemId);
        localStorage.setItem("datascience_solved_sql", JSON.stringify(solved));

        // Add 50 XP
        let currentXP = parseInt(localStorage.getItem("datascience_xp") || "1450", 10);
        currentXP += 50;
        localStorage.setItem("datascience_xp", currentXP.toString());

        updateSolvedCounters();
        initProblemsList();
    }
}

function updateSolvedCounters() {
    const solved = JSON.parse(localStorage.getItem("datascience_solved_sql") || "[]");
    const total = window.DATA_SCIENCE_MASTER?.sqlProblems?.length || 100;
    const countEl = document.getElementById("solvedCount");
    const totalEl = document.getElementById("totalSqlCount");
    const xpEl = document.getElementById("sqlXpDisplay");

    if (countEl) countEl.textContent = solved.length.toString();
    if (totalEl) totalEl.textContent = total.toString();
    if (xpEl) xpEl.textContent = `${solved.length * 50} XP`;
}

// Schema Viewer Modal
function openSchemaViewer(selectedTable) {
    const modal = document.getElementById("schemaModalOverlay");
    const content = document.getElementById("schemaModalContent");
    const db = window.DATA_SCIENCE_MASTER.sqlDatabase;

    let html = `<div style="display: flex; flex-direction: column; gap: 24px;">`;

    for (const [tableName, rows] of Object.entries(db)) {
        if (selectedTable && selectedTable !== tableName) continue;
        const columns = Object.keys(rows[0]);
        html += `
            <div style="background: rgba(5, 10, 22, 0.6); border: 1px solid var(--border-card); border-radius: 12px; padding: 16px;">
                <h3 style="color: var(--cyan); font-family: 'Fira Code', monospace; margin-bottom: 8px;">
                    <i class="fa-solid fa-table"></i> ${tableName} (${rows.length} rows)
                </h3>
                <div style="overflow-x: auto;">
                    <table class="data-table">
                        <thead>
                            <tr>${columns.map(c => `<th>${c}</th>`).join('')}</tr>
                        </thead>
                        <tbody>
                            ${rows.map(r => `
                                <tr>${columns.map(c => `<td>${r[c] === null ? 'NULL' : r[c]}</td>`).join('')}</tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }

    html += `</div>`;
    content.innerHTML = html;
    modal.classList.add("open");
}

function closeModal(id) {
    document.getElementById(id)?.classList.remove("open");
}

function closeModalOnBackdrop(event, id) {
    if (event.target && event.target.id === id) {
        closeModal(id);
    }
}

function showToast(msg) {
    const toast = document.getElementById("toastNotice");
    const m = document.getElementById("toastNoticeMsg");
    if (!toast || !m) return;
    m.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2800);
}
