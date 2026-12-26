/* =========================================================
   ROBOTICS 100 PRACTICE LAB CONTROLLER
   Connected directly to FastAPI /api/robotics/practice/{run,submit}
   & /api/robotics/dashboard (MySQL Persistence)
   ========================================================= */

const _ROB_API_ORIGIN = window.location.port === "8000" ? window.location.origin : (["127.0.0.1", "localhost", ""].includes(window.location.hostname) ? "http://127.0.0.1:8000" : "https://ai-career-guidance-and-job-portal-1.onrender.com");
const API_BASE = `${_ROB_API_ORIGIN}/api/robotics`;
const PROBLEMS = window.ROBOTICS_CODING_100 || [];

let activeProblem = null;
let solvedSet = new Set();

document.addEventListener("DOMContentLoaded", async () => {
  setupTabSupport();
  await syncSolvedFromBackend();

  const params = new URLSearchParams(window.location.search);
  const catParam = params.get("category");
  const idParam = parseInt(params.get("id") || "1", 10);

  if (catParam && document.getElementById("probCatSelect")) {
    const opt = [...document.getElementById("probCatSelect").options].find((o) => o.value === catParam);
    if (opt) document.getElementById("probCatSelect").value = catParam;
  }

  document.getElementById("probSearchInput")?.addEventListener("input", renderProblemList);
  document.getElementById("probCatSelect")?.addEventListener("change", renderProblemList);
  document.getElementById("probDiffSelect")?.addEventListener("change", renderProblemList);
  document.getElementById("langSelect")?.addEventListener("change", () => {
    if (!activeProblem) return;
    const lang = document.getElementById("langSelect").value;
    document.getElementById("codeEditor").value = lang === "cpp" ? activeProblem.starterCpp : activeProblem.starterPython;
  });
  document.getElementById("resetCodeBtn")?.addEventListener("click", () => {
    if (!activeProblem) return;
    const lang = document.getElementById("langSelect").value;
    document.getElementById("codeEditor").value = lang === "cpp" ? activeProblem.starterCpp : activeProblem.starterPython;
  });
  document.getElementById("runCodeBtn")?.addEventListener("click", runSampleOnBackend);
  document.getElementById("submitCodeBtn")?.addEventListener("click", submitAllToBackend);

  renderProblemList();
  const initialList = getFilteredProblems();
  const initialProb = PROBLEMS.find((p) => p.id === idParam && (!catParam || p.category === catParam)) || initialList[0] || PROBLEMS[0];
  if (initialProb) selectProblem(initialProb.id);
});

async function syncSolvedFromBackend() {
  try {
    const token = localStorage.getItem("token") || localStorage.getItem("access_token") || "";
    const res = await fetch(`${API_BASE}/dashboard`, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
    const data = await res.json();
    if (data && Array.isArray(data.solvedPracticeIds)) {
      solvedSet = new Set(data.solvedPracticeIds.map(Number));
      updateSolvedBadge();
    }
  } catch (e) {}
}

function updateSolvedBadge() {
  const el = document.getElementById("labSolvedBadge");
  if (el) el.textContent = `Solved: ${solvedSet.size} / 100`;
}

function getFilteredProblems() {
  const cat = document.getElementById("probCatSelect")?.value || "all";
  const diff = document.getElementById("probDiffSelect")?.value || "all";
  const q = (document.getElementById("probSearchInput")?.value || "").toLowerCase().trim();
  return PROBLEMS.filter((p) => {
    const okCat = cat === "all" || p.category === cat;
    const okDiff = diff === "all" || p.difficulty === diff;
    const okQ = !q || p.title.toLowerCase().includes(q) || p.statement.toLowerCase().includes(q) || p.categoryName.toLowerCase().includes(q);
    return okCat && okDiff && okQ;
  });
}

function renderProblemList() {
  const mount = document.getElementById("probListMount");
  const filtered = getFilteredProblems();
  document.getElementById("filteredCountText").textContent = `Showing ${filtered.length} of ${PROBLEMS.length} problems`;
  if (!mount) return;
  mount.innerHTML = filtered.map((p) => `
    <button type="button" class="prob-row-btn ${activeProblem && activeProblem.id === p.id ? "active" : ""}" onclick="selectProblem(${p.id})">
      <div>
        <div style="font-size:12.5px;font-weight:700;">#${String(p.id).padStart(2, "0")} ${esc(p.title)}</div>
        <div style="font-size:10.5px;color:#94a3b8;margin-top:2px;">${esc(p.categoryName)} • ${esc(p.difficulty)}</div>
      </div>
      ${solvedSet.has(p.id) ? '<i class="fa-solid fa-circle-check" style="color:#34d399;"></i>' : '<i class="fa-regular fa-circle" style="color:#475569;"></i>'}
    </button>
  `).join("");
}

function selectProblem(id) {
  const p = PROBLEMS.find((item) => item.id === id);
  if (!p) return;
  activeProblem = p;

  document.getElementById("pNumBadge").textContent = `Problem #${String(p.id).padStart(2, "0")}`;
  document.getElementById("pCatBadge").textContent = p.categoryName;
  const diffEl = document.getElementById("pDiffBadge");
  diffEl.textContent = p.difficulty;
  diffEl.className = `diff-pill ${p.difficulty === "Easy" ? "diff-beginner" : p.difficulty === "Medium" ? "diff-intermediate" : "diff-advanced"}`;

  document.getElementById("pSolvedState").style.display = solvedSet.has(p.id) ? "inline-flex" : "none";
  document.getElementById("pTitle").textContent = p.title;
  document.getElementById("pStatement").textContent = p.statement;
  document.getElementById("pHint").textContent = p.hint;
  document.getElementById("pSampleIn").textContent = p.testCases[0]?.input || "";
  document.getElementById("pSampleOut").textContent = p.testCases[0]?.expected || "";
  document.getElementById("customStdin").value = p.testCases[0]?.input || "";

  const lang = document.getElementById("langSelect")?.value || "python";
  document.getElementById("codeEditor").value = lang === "cpp" ? p.starterCpp : p.starterPython;
  document.getElementById("consoleBox").textContent = `Loaded Problem #${p.id}. Write code and click Run Sample or Submit & Verify.`;
  document.getElementById("consoleBox").style.color = "#cbd5e1";

  renderWaitingTestCases(p.testCases);
  renderProblemList();
}
window.selectProblem = selectProblem;

function renderWaitingTestCases(cases) {
  const mount = document.getElementById("tcResultsMount");
  if (!mount) return;
  mount.innerHTML = cases.map((tc, i) => `
    <div class="tc-card">
      <strong>Test Case ${i + 1}</strong>
      <div style="color:#94a3b8;margin-top:4px;">Input: <code>${esc(tc.input.replace(/\n/g, " | "))}</code></div>
      <div style="color:#67e8f9;">Expected: <code>${esc(tc.expected)}</code></div>
      <div style="color:#94a3b8;">Status: Pending</div>
    </div>
  `).join("");
}

async function runSampleOnBackend() {
  if (!activeProblem) return;
  const code = document.getElementById("codeEditor").value;
  const language = document.getElementById("langSelect").value;
  const stdin = document.getElementById("customStdin").value;
  const box = document.getElementById("consoleBox");

  box.style.color = "#67e8f9";
  box.textContent = `Compiling & executing ${language.toUpperCase()} on FastAPI backend...`;

  try {
    const res = await fetch(`${API_BASE}/practice/run`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ problem_id: activeProblem.id, language, code, input: stdin })
    });
    const data = await res.json();
    if (data.success) {
      box.style.color = "#34d399";
      box.textContent = `✓ Execution Success (${data.runtimeMs ?? 0} ms)\nOutput:\n${data.output || "(empty)"}`;
    } else {
      box.style.color = "#f87171";
      box.textContent = `✗ Error:\n${data.error || "Execution failed"}`;
    }
  } catch (err) {
    box.style.color = "#f87171";
    box.textContent = `Backend unreachable: ${err.message}`;
  }
}

async function submitAllToBackend() {
  if (!activeProblem) return;
  const code = document.getElementById("codeEditor").value;
  const language = document.getElementById("langSelect").value;
  const box = document.getElementById("consoleBox");
  const token = localStorage.getItem("token") || localStorage.getItem("access_token") || "";

  box.style.color = "#67e8f9";
  box.textContent = `Verifying all ${activeProblem.testCases.length} test cases on FastAPI + saving to MySQL...`;

  try {
    const res = await fetch(`${API_BASE}/practice/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: JSON.stringify({
        problem_id: activeProblem.id,
        language,
        code,
        testCases: activeProblem.testCases
      })
    });
    const data = await res.json();

    const mount = document.getElementById("tcResultsMount");
    mount.innerHTML = (data.testResults || []).map((r) => `
      <div class="tc-card ${r.passed ? "pass" : "fail"}">
        <strong>Test Case ${r.testCase}: ${r.passed ? "PASSED" : "FAILED"}</strong>
        <div style="margin-top:4px;">Expected: <code style="color:#67e8f9;">${esc(r.expected)}</code></div>
        <div>Actual: <code style="color:${r.passed ? "#34d399" : "#f87171"};">${esc(r.actual || r.error || "(empty)")}</code></div>
        <div style="color:#94a3b8;font-size:11px;margin-top:3px;">Runtime: ${r.runtimeMs ?? 0} ms</div>
      </div>
    `).join("");

    if (data.success) {
      box.style.color = "#34d399";
      box.textContent = `✔ ${data.message} (${data.passed}/${data.total} Passed)`;
      solvedSet.add(activeProblem.id);
      if (data.dashboard?.solvedPracticeIds) {
        solvedSet = new Set(data.dashboard.solvedPracticeIds.map(Number));
      }
      updateSolvedBadge();
      document.getElementById("pSolvedState").style.display = "inline-flex";
      renderProblemList();
    } else {
      box.style.color = "#fbbf24";
      box.textContent = `⚠ ${data.message}`;
    }
  } catch (err) {
    box.style.color = "#f87171";
    box.textContent = `Submission failed: ${err.message}`;
  }
}

function setupTabSupport() {
  const ed = document.getElementById("codeEditor");
  if (!ed) return;
  ed.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const s = ed.selectionStart, end = ed.selectionEnd;
      ed.value = ed.value.substring(0, s) + "    " + ed.value.substring(end);
      ed.selectionStart = ed.selectionEnd = s + 4;
    }
  });
}

function esc(v) {
  return String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

