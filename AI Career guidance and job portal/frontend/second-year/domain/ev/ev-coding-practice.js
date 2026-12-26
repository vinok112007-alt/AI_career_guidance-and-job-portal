const _EV_API_ORIGIN = window.location.port === "8000" ? window.location.origin : (["127.0.0.1", "localhost", ""].includes(window.location.hostname) ? "http://127.0.0.1:8000" : "https://ai-career-guidance-and-job-portal-1.onrender.com");
const EV_API = `${_EV_API_ORIGIN}/api/ev`;
const EV_PROBS = window.EV_CODING_100 || [];
let activeProb = null;
let evSolved = new Set();

document.addEventListener("DOMContentLoaded", async () => {
  await syncSolved();
  const params = new URLSearchParams(location.search);
  const cat = params.get("category");
  const pid = parseInt(params.get("id") || "1", 10);
  if (cat && [...document.getElementById("probCatSelect").options].some((o) => o.value === cat)) {
    document.getElementById("probCatSelect").value = cat;
  }
  ["probSearchInput", "probCatSelect", "probDiffSelect"].forEach((id) => {
    document.getElementById(id)?.addEventListener("input", renderList);
    document.getElementById(id)?.addEventListener("change", renderList);
  });
  document.getElementById("langSelect")?.addEventListener("change", resetCode);
  document.getElementById("resetCodeBtn")?.addEventListener("click", resetCode);
  document.getElementById("runCodeBtn")?.addEventListener("click", runSample);
  document.getElementById("submitCodeBtn")?.addEventListener("click", submitAll);

  renderList();
  const filtered = getFiltered();
  selectProblem(EV_PROBS.find((p) => p.id === pid && (!cat || p.category === cat))?.id || filtered[0]?.id || 1);
});

async function syncSolved() {
  try {
    const res = await fetch(`${EV_API}/dashboard`);
    const d = await res.json();
    if (Array.isArray(d.solvedPracticeIds)) {
      evSolved = new Set(d.solvedPracticeIds.map(Number));
      document.getElementById("labSolvedBadge").textContent = `Solved: ${evSolved.size} / 100`;
    }
  } catch {}
}

function getFiltered() {
  const cat = document.getElementById("probCatSelect")?.value || "all";
  const diff = document.getElementById("probDiffSelect")?.value || "all";
  const q = (document.getElementById("probSearchInput")?.value || "").toLowerCase().trim();
  return EV_PROBS.filter((p) => (cat === "all" || p.category === cat) && (diff === "all" || p.difficulty === diff) && (!q || p.title.toLowerCase().includes(q) || p.statement.toLowerCase().includes(q)));
}

function renderList() {
  const list = getFiltered();
  document.getElementById("filteredCountText").textContent = `Showing ${list.length} of ${EV_PROBS.length} problems`;
  document.getElementById("probListMount").innerHTML = list.map((p) => `
    <button type="button" class="prob-row-btn ${activeProb && activeProb.id === p.id ? "active" : ""}" onclick="selectProblem(${p.id})">
      <div>
        <div style="font-size:12.5px;font-weight:700;">#${String(p.id).padStart(2,"0")} ${esc(p.title)}</div>
        <div style="font-size:10.5px;color:#94a3b8;">${esc(p.categoryName)} • ${esc(p.difficulty)}</div>
      </div>
      ${evSolved.has(p.id) ? '<i class="fa-solid fa-circle-check" style="color:#4ade80;"></i>' : '<i class="fa-regular fa-circle" style="color:#475569;"></i>'}
    </button>
  `).join("");
}

window.selectProblem = function (id) {
  const p = EV_PROBS.find((x) => x.id === id);
  if (!p) return;
  activeProb = p;
  document.getElementById("pNumBadge").textContent = `Problem #${String(p.id).padStart(2, "0")}`;
  document.getElementById("pCatBadge").textContent = p.categoryName;
  document.getElementById("pDiffBadge").textContent = p.difficulty;
  document.getElementById("pSolvedState").style.display = evSolved.has(p.id) ? "inline-flex" : "none";
  document.getElementById("pTitle").textContent = p.title;
  document.getElementById("pStatement").textContent = p.statement;
  document.getElementById("pHint").textContent = p.hint;
  document.getElementById("pSampleIn").textContent = p.testCases[0]?.input || "";
  document.getElementById("pSampleOut").textContent = p.testCases[0]?.expected || "";
  document.getElementById("customStdin").value = p.testCases[0]?.input || "";
  resetCode();
  document.getElementById("tcResultsMount").innerHTML = p.testCases.map((tc, i) => `
    <div class="tc-card"><strong>Case ${i + 1}</strong><div>In: <code>${esc(tc.input.replace(/\n/g," | "))}</code></div><div>Exp: <code style="color:#4ade80;">${esc(tc.expected)}</code></div></div>
  `).join("");
  renderList();
};

function resetCode() {
  if (!activeProb) return;
  const lang = document.getElementById("langSelect").value;
  document.getElementById("codeEditor").value = lang === "cpp" ? activeProb.starterCpp : activeProb.starterPython;
}

async function runSample() {
  if (!activeProb) return;
  const box = document.getElementById("consoleBox");
  box.style.color = "#67e8f9";
  box.textContent = "Executing on FastAPI...";
  try {
    const res = await fetch(`${EV_API}/practice/run`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ problem_id: activeProb.id, language: document.getElementById("langSelect").value, code: document.getElementById("codeEditor").value, input: document.getElementById("customStdin").value })
    });
    const d = await res.json();
    box.style.color = d.success ? "#4ade80" : "#f87171";
    box.textContent = d.success ? `✓ Output (${d.runtimeMs} ms):\n${d.output}` : `✗ Error:\n${d.error}`;
  } catch (e) { box.style.color = "#f87171"; box.textContent = e.message; }
}

async function submitAll() {
  if (!activeProb) return;
  const box = document.getElementById("consoleBox");
  box.style.color = "#67e8f9";
  box.textContent = "Running all test cases & saving to MySQL...";
  try {
    const res = await fetch(`${EV_API}/practice/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ problem_id: activeProb.id, language: document.getElementById("langSelect").value, code: document.getElementById("codeEditor").value, testCases: activeProb.testCases })
    });
    const d = await res.json();
    document.getElementById("tcResultsMount").innerHTML = (d.testResults || []).map((r) => `
      <div class="tc-card ${r.passed ? "pass" : "fail"}">
        <strong>Case ${r.testCase}: ${r.passed ? "PASSED" : "FAILED"}</strong>
        <div>Exp: <code>${esc(r.expected)}</code></div>
        <div>Got: <code>${esc(r.actual || r.error)}</code></div>
      </div>
    `).join("");
    box.style.color = d.success ? "#4ade80" : "#fbbf24";
    box.textContent = d.message;
    if (d.success) {
      evSolved.add(activeProb.id);
      document.getElementById("labSolvedBadge").textContent = `Solved: ${evSolved.size} / 100`;
      document.getElementById("pSolvedState").style.display = "inline-flex";
      renderList();
    }
  } catch (e) { box.style.color = "#f87171"; box.textContent = e.message; }
}

function esc(v) { return String(v ?? "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }

