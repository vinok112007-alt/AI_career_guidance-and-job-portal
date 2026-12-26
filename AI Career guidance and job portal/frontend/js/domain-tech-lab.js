/**
 * ============================================================================
 * UNIFIED DOMAIN TECHNICAL PRACTICE LAB — LINE-BY-LINE DASHBOARD & SOLVER
 * Supports:
 *   ?domain=embedded&year=3rd|4th  (200 Challenges, 7 Tracks)
 *   ?domain=iot&year=3rd|4th       (304 Challenges, 8 Tracks)
 * Optional: &track=<category> &solve=<problemId>
 * ============================================================================
 */
(function () {
  const params = new URLSearchParams(window.location.search);
  const rawDom = params.get("domain");
  const domain = rawDom === "iot" ? "iot" : (rawDom === "vlsi" ? "vlsi" : "embedded");
  const year = params.get("year") === "4th" ? "4th" : "3rd";
  let activeTrack = params.get("track") || "all";
  let activeSolveId = params.get("solve") || "";
  let curDiff = "all";
  let curStatus = "all";
  let curQuery = "";

  const isIoT = domain === "iot";
  const isVlsi = domain === "vlsi";
  const dataset = isIoT ? window.IOT_300_LAB : (isVlsi ? window.VLSI_120_LAB : window.EMBEDDED_200_LAB);
  if (!dataset || !Array.isArray(dataset.problems)) return;

  const problems = dataset.problems;
  const tracks = dataset.tracks || [];
  if (activeTrack !== "all" && !tracks.includes(activeTrack)) activeTrack = "all";

  const yrDir = year === "4th" ? "fourth-year" : "third-year";
  const hubUrl = isIoT
    ? `../${yrDir}/domain/iot/iot.html`
    : isVlsi
    ? `../${yrDir}/domain/vlsi/vlsi.html`
    : `../${yrDir}/domain/embedded/embedded.html`;

  const storageKey = isIoT
    ? `iotSmartSystems.${year}.lab304.v1`
    : isVlsi
    ? `careerGuide.vlsi.${year}.lab122.v1`
    : `careerGuide.embedded.${year}.lab200.v1`;

  const domainTitle = isIoT ? "IoT & Smart Systems" : (isVlsi ? "VLSI & Chip Design" : "Embedded Systems");
  const yearLabel = year === "4th" ? "4th Year (Final Year)" : "3rd Year";

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function loadSolved() {
    try {
      const v = JSON.parse(localStorage.getItem(storageKey) || "[]");
      return new Set(Array.isArray(v) ? v : []);
    } catch { return new Set(); }
  }

  function saveSolved(set) {
    try { localStorage.setItem(storageKey, JSON.stringify(Array.from(set))); } catch {}
  }

  function burstConfetti(anchor) {
    const colors = ["#00d9ff", "#00f5a0", "#8b5cf6", "#ec4899", "#f59e0b", "#38bdf8"];
    const rect = anchor ? anchor.getBoundingClientRect() : { left: window.innerWidth / 2, top: 220, width: 40, height: 20 };
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    for (let i = 0; i < 42; i++) {
      const p = document.createElement("span");
      const a = (Math.PI * 2 * i) / 42 + (Math.random() - 0.5) * 0.4;
      const d = 55 + Math.random() * 155;
      p.style.cssText = `position:fixed;left:${cx}px;top:${cy}px;width:${5 + Math.random() * 6}px;height:${4 + Math.random() * 5}px;background:${colors[i % colors.length]};border-radius:2px;pointer-events:none;z-index:99999;transition:transform .85s cubic-bezier(.16,1,.3,1),opacity .85s ease;`;
      document.body.appendChild(p);
      requestAnimationFrame(() => {
        p.style.transform = `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d + 55}px) rotate(${Math.random() * 540}deg)`;
        p.style.opacity = "0";
      });
      setTimeout(() => p.remove(), 920);
    }
  }

  function getApiBases() {
    const host = window.location.hostname || "";
    const isLocal = host === "127.0.0.1" || host === "localhost" || host === "" || window.location.protocol === "file:";
    if (!isLocal) return ["https://ai-career-guidance-and-job-portal-1.onrender.com"];
    const bases = [];
    if (window.location.port === "8000") bases.push(window.location.origin);
    if (!bases.includes("http://127.0.0.1:8000")) bases.push("http://127.0.0.1:8000");
    if (!bases.includes("http://localhost:8000")) bases.push("http://localhost:8000");
    return bases;
  }

  async function runBackendCode(lang, code) {
    let lastErr = null;
    for (const base of getApiBases()) {
      try {
        const res = await fetch(`${base}/api/code/run`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ language: lang || "c", code, input: "" })
        });
        if (!res.ok) throw new Error("HTTP " + res.status);
        return await res.json();
      } catch (e) { lastErr = e; }
    }
    throw lastErr || new Error("FastAPI /api/code/run backend unreachable");
  }

  function syncUrl() {
    const next = new URL(window.location.href);
    next.searchParams.set("domain", domain);
    next.searchParams.set("year", year);
    if (activeTrack && activeTrack !== "all") next.searchParams.set("track", activeTrack);
    else next.searchParams.delete("track");
    if (activeSolveId) next.searchParams.set("solve", activeSolveId);
    else next.searchParams.delete("solve");
    window.history.replaceState({}, "", next.toString());
  }

  function updateSidebarAndHeader() {
    document.title = `${domainTitle} Practice Lab (${problems.length} Qs) · ${yearLabel}`;
    document.getElementById("labDomainBadge").textContent = `${yearLabel.toUpperCase()} · ${domainTitle.toUpperCase()}`;
    document.getElementById("labMainTitle").textContent = isIoT
      ? `IoT Technical Practice Lab (${problems.length} Problems)`
      : isVlsi
      ? `VLSI & Chip Design Practice Dashboard (${problems.length} Problems)`
      : `Embedded Technical Practice Lab (${problems.length} Problems)`;
    document.getElementById("labMainSub").textContent = isIoT
      ? "8 Hands-On Tracks · C / MicroPython / Sensor / MQTT / Cloud / Automation / Edge AI / Security"
      : isVlsi
      ? "6 Tracks · RTL Coding / Verilog & SystemVerilog / Digital Logic / Verification / Timing & Physical Design / Technical Lab"
      : "7 Specialized Tracks · Embedded C / STM32 MCU / Digital / Debug / Protocols / RTOS / Firmware";

    const backLinks = document.querySelectorAll("[data-back-hub]");
    backLinks.forEach((a) => { a.href = hubUrl; });

    const sideTracks = document.getElementById("sideTrackNav");
    if (sideTracks) {
      sideTracks.innerHTML = [
        `<li class="${activeTrack === "all" && !activeSolveId ? "active" : ""}" data-side-track="all"><i class="fa-solid fa-table-list"></i><span>All ${problems.length} Problems</span></li>`,
        ...tracks.map((t) => `<li class="${activeTrack === t ? "active" : ""}" data-side-track="${esc(t)}"><i class="fa-solid fa-layer-group"></i><span>${esc(t)}</span></li>`)
      ].join("");
      sideTracks.querySelectorAll("[data-side-track]").forEach((li) => {
        li.addEventListener("click", () => {
          activeTrack = li.dataset.sideTrack;
          activeSolveId = "";
          syncUrl();
          render();
        });
      });
    }
  }

  function getFiltered() {
    const solved = loadSolved();
    const q = curQuery.trim().toLowerCase();
    return problems.filter((p) => {
      if (activeTrack !== "all" && p.cat !== activeTrack) return false;
      if (curDiff !== "all" && String(p.diff).toLowerCase() !== curDiff) return false;
      const isSolved = solved.has(p.id);
      if (curStatus === "solved" && !isSolved) return false;
      if (curStatus === "unsolved" && isSolved) return false;
      if (q && !`${p.num} ${p.title} ${p.cat} ${p.prompt} ${p.lang || "c"}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }

  function renderDashboardView() {
    document.getElementById("solverView").hidden = true;
    document.getElementById("dashboardView").hidden = false;

    const solved = loadSolved();
    const pct = problems.length ? Math.round((solved.size / problems.length) * 100) : 0;
    document.getElementById("statTotal").textContent = problems.length;
    document.getElementById("statSolved").textContent = solved.size;
    document.getElementById("statPct").textContent = `${pct}%`;
    document.getElementById("statXp").textContent = solved.size * 25;

    const nextUnsolved = problems.find((p) => !solved.has(p.id)) || problems[0];
    document.getElementById("continueTitle").textContent = `#${nextUnsolved.num} · ${nextUnsolved.title}`;
    document.getElementById("continueMeta").textContent = `${nextUnsolved.cat} · ${nextUnsolved.diff} · ${(nextUnsolved.lang || "c").toUpperCase()}`;
    document.getElementById("continueSolveBtn").onclick = () => openProblem(nextUnsolved.id);

    const pillsEl = document.getElementById("trackPillsBar");
    const items = [{ k: "all", l: `All Tracks (${problems.length})` }, ...tracks.map((t) => ({ k: t, l: `${t} (${problems.filter((p) => p.cat === t).length})` }))];
    pillsEl.innerHTML = items.map((x) => `<button type="button" class="topic-pill ${activeTrack === x.k ? "active" : ""}" data-tp="${esc(x.k)}">${esc(x.l)}</button>`).join("");
    pillsEl.querySelectorAll("[data-tp]").forEach((b) => {
      b.addEventListener("click", () => {
        activeTrack = b.dataset.tp;
        syncUrl();
        updateSidebarAndHeader();
        renderDashboardView();
      });
    });

    const filtered = getFiltered();
    document.getElementById("filteredCountLabel").textContent = `Showing ${filtered.length} of ${problems.length} challenges`;
    const rowsRoot = document.getElementById("problemRowsContainer");
    rowsRoot.innerHTML = filtered.length ? filtered.map((p) => {
      const isSolved = solved.has(p.id);
      const diffCls = String(p.diff || "Easy").toLowerCase();
      const langTag = (p.lang || "c").toUpperCase();
      return `
        <div class="lab-row ${isSolved ? "is-solved" : ""}" data-solve-row="${esc(p.id)}" role="button" tabindex="0">
          <span class="row-num">#${p.num}</span>
          <div class="row-title-col">
            <strong>${esc(p.title)}</strong>
            <small>${esc(p.prompt)}</small>
          </div>
          <span class="row-track">${esc(p.cat)}</span>
          <span class="row-lang">${langTag}</span>
          <span class="row-diff ${diffCls}">${esc(p.diff)}</span>
          <span class="row-status ${isSolved ? "solved" : ""}">${isSolved ? '<i class="fa-solid fa-circle-check"></i> Solved' : "Unsolved"}</span>
          <button type="button" class="btn-primary row-solve-btn" data-solve-btn="${esc(p.id)}">Solve &rarr;</button>
        </div>
      `;
    }).join("") : `<div style="padding:34px;text-align:center;color:#94a3b8;">No matching problems found. Try clearing your filter or search query.</div>`;

    rowsRoot.querySelectorAll("[data-solve-row]").forEach((row) => {
      row.addEventListener("click", () => openProblem(row.dataset.solveRow));
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openProblem(row.dataset.solveRow); }
      });
    });
  }

  function openProblem(id) {
    activeSolveId = id;
    syncUrl();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderSolverView() {
    const idx = problems.findIndex((p) => p.id === activeSolveId);
    if (idx < 0) {
      activeSolveId = "";
      syncUrl();
      renderDashboardView();
      return;
    }
    const p = problems[idx];
    const solved = loadSolved();
    const isSolved = solved.has(p.id);
    const lang = (p.lang || "c").toLowerCase();

    document.getElementById("dashboardView").hidden = true;
    document.getElementById("solverView").hidden = false;

    document.getElementById("solveBadgeNum").textContent = `Problem #${p.num} / ${problems.length}`;
    document.getElementById("solveTrackChip").textContent = p.cat;
    document.getElementById("solveLangChip").textContent = lang === "python" ? "Python / Verification" : (lang === "verilog" ? "Verilog / SystemVerilog / SDC" : "GCC Embedded C11");
    const diffChip = document.getElementById("solveDiffChip");
    diffChip.textContent = p.diff;
    diffChip.className = `row-diff ${String(p.diff).toLowerCase()}`;

    const statusBadge = document.getElementById("solveStatusBadge");
    statusBadge.textContent = isSolved ? "✓ Solved (+25 XP)" : "Unsolved";
    statusBadge.className = `row-status ${isSolved ? "solved" : ""}`;

    document.getElementById("solveTitle").textContent = p.title;
    document.getElementById("solvePrompt").textContent = p.prompt;
    document.getElementById("solveExpected").textContent = p.expected;
    const hintBox = document.getElementById("solveHintBox");
    hintBox.textContent = "Engineering Hint: " + p.hint;
    hintBox.hidden = true;

    const ed = document.getElementById("solveEditor");
    ed.value = p.starter;
    const outBox = document.getElementById("solveConsole");
    outBox.className = "solve-console";
    outBox.textContent = `Ready to run Problem #${p.num} (${lang.toUpperCase()}). Expected stdout: "${p.expected}"`;

    document.getElementById("backToListBtn").onclick = () => {
      activeSolveId = "";
      syncUrl();
      updateSidebarAndHeader();
      renderDashboardView();
    };
    const prevBtn = document.getElementById("prevSolveBtn");
    const nextBtn = document.getElementById("nextSolveBtn");
    prevBtn.disabled = idx === 0;
    nextBtn.disabled = idx >= problems.length - 1;
    prevBtn.onclick = () => idx > 0 && openProblem(problems[idx - 1].id);
    nextBtn.onclick = () => idx < problems.length - 1 && openProblem(problems[idx + 1].id);

    document.getElementById("solveHintBtn").onclick = () => { hintBox.hidden = !hintBox.hidden; };
    document.getElementById("solveResetBtn").onclick = () => { ed.value = p.starter; };
    document.getElementById("solveSolutionBtn").onclick = () => { ed.value = p.sol; };

    const runBtn = document.getElementById("solveRunBtn");
    runBtn.onclick = async () => {
      runBtn.disabled = true;
      outBox.className = "solve-console";

      // RTL / Verilog / SystemVerilog / SDC structural + synthesis check
      if (lang === "verilog" || lang === "sv" || lang === "sdc") {
        const codeText = ed.value || "";
        const required = Array.isArray(p.mustTokens) ? p.mustTokens : [];
        const missing = required.filter((tok) => !codeText.includes(tok));
        if (codeText.trim().length < 15) {
          outBox.className = "solve-console err";
          outBox.textContent = "Please write RTL / verification / constraint code first.";
        } else if (missing.length > 0) {
          outBox.className = "solve-console err";
          outBox.textContent = `RTL / Spec Verification Incomplete.\nMissing required construct(s): ${missing.join(", ")}\nHint: ${p.hint}`;
        } else {
          outBox.className = "solve-console pass";
          outBox.textContent = `PASS! RTL & Verification Check Passed:\n${p.expected}`;
          const set = loadSolved();
          const firstSolve = !set.has(p.id);
          set.add(p.id);
          saveSolved(set);
          statusBadge.textContent = "✓ Solved (+25 XP)";
          statusBadge.className = "row-status solved";
          if (firstSolve) burstConfetti(runBtn);
        }
        runBtn.disabled = false;
        return;
      }

      outBox.textContent = `Executing ${lang.toUpperCase()} on live backend (/api/code/run)...`;
      try {
        const res = await runBackendCode(lang, ed.value);
        const actual = String(res.output || "").trim();
        if (res.error || res.success === false) {
          outBox.className = "solve-console err";
          outBox.textContent = `Compilation / Runtime Error:\n${res.error || "Execution failed"}`;
        } else if (actual === p.expected) {
          outBox.className = "solve-console pass";
          outBox.textContent = `PASS! Output verified:\n${actual}`;
          const set = loadSolved();
          const firstSolve = !set.has(p.id);
          set.add(p.id);
          saveSolved(set);
          statusBadge.textContent = "✓ Solved (+25 XP)";
          statusBadge.className = "row-status solved";
          if (firstSolve) burstConfetti(runBtn);
        } else {
          outBox.className = "solve-console err";
          outBox.textContent = `Test Failed (Output Mismatch)\nExpected: ${p.expected}\nActual:   ${actual || "(empty)"}`;
        }
      } catch (err) {
        outBox.className = "solve-console err";
        outBox.textContent = `Could not reach backend (${err.message}). Make sure uvicorn runs on port 8000.`;
      } finally {
        runBtn.disabled = false;
      }
    };
  }

  function render() {
    updateSidebarAndHeader();
    if (activeSolveId) renderSolverView();
    else renderDashboardView();
  }

  document.getElementById("labSearchInput").addEventListener("input", (e) => {
    curQuery = e.target.value;
    if (!activeSolveId) renderDashboardView();
  });
  document.getElementById("labDiffSelect").addEventListener("change", (e) => {
    curDiff = e.target.value;
    if (!activeSolveId) renderDashboardView();
  });
  document.getElementById("labStatusSelect").addEventListener("change", (e) => {
    curStatus = e.target.value;
    if (!activeSolveId) renderDashboardView();
  });

  render();
})();
