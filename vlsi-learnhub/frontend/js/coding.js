(async function () {
  const { request, getToken, escapeHtml, showToast } = window.VLSI_API;
  const { refreshIcons } = window.VLSI_UI;

  let problems = [];
  let activeProblem = null;
  let activeDiff = "All";
  let activeTopic = "All";
  let simulatorAvailable = false;

  function highlightVerilog(code) {
    let html = escapeHtml(code);
    // Comments
    html = html.replace(/(\/\/[^\n]*)/g, '<span class="hl-comment">$1</span>');
    // Numbers like 4'b1010, 8'hFF, 16'd10
    html = html.replace(/\b(\d+'[bBdDhHoO][0-9a-fA-FxXzZ_]+)\b/g, '<span class="hl-num">$1</span>');
    // System tasks
    html = html.replace(/(\$[a-zA-Z_]\w*)/g, '<span class="hl-sys">$1</span>');
    // Verilog keywords
    html = html.replace(
      /\b(module|endmodule|input|output|inout|always|begin|end|assign|if|else|case|endcase|default|for|posedge|negedge|parameter|localparam)\b/g,
      '<span class="hl-kw">$1</span>'
    );
    // Data types
    html = html.replace(/\b(wire|reg|logic|integer|bit)\b/g, '<span class="hl-type">$1</span>');
    return html + "\n";
  }

  function syncEditorHighlight() {
    const textarea = document.getElementById("verilogCodeTextarea");
    const pre = document.getElementById("codeHighlightPre");
    const lineNums = document.getElementById("lineNumbersMount");
    if (!textarea || !pre || !lineNums) return;

    const val = textarea.value;
    pre.innerHTML = highlightVerilog(val);
    const lines = val.split("\n").length;
    lineNums.innerHTML = Array.from({ length: lines }, (_, i) => i + 1).join("<br/>");
  }

  function renderSimulatorBanner(sim) {
    simulatorAvailable = Boolean(sim?.simulator_available);
    const banner = document.getElementById("simulatorBannerMount");
    if (!banner) return;

    if (simulatorAvailable) {
      banner.innerHTML = `
        <div class="alert-banner alert-success">
          <i data-lucide="cpu" width="18" height="18"></i>
          <div><strong>Real HDL Simulator Active:</strong> ${escapeHtml(sim.simulator_name)} (${escapeHtml(sim.version || "ready")}). Code runs inside an isolated temp sandbox with 5s timeout.</div>
        </div>`;
    } else {
      const steps = (sim?.setup_instructions || [])
        .map((s) => `<li style="margin-top:4px;">${escapeHtml(s)}</li>`)
        .join("");
      banner.innerHTML = `
        <div class="alert-banner alert-warn">
          <i data-lucide="alert-triangle" width="20" height="20"></i>
          <div>
            <strong>Icarus Verilog Not Detected on Server:</strong> ${escapeHtml(sim?.message || "Install Icarus Verilog to execute live HDL simulations.")}
            <ul style="padding-left:18px;margin-top:6px;font-size:0.82rem;">${steps}</ul>
          </div>
        </div>`;
    }
    refreshIcons();
  }

  function renderProblemList() {
    const mount = document.getElementById("problemListMount");
    const solvedTotal = problems.filter((p) => p.solved).length;
    document.getElementById("solvedCountBadge").textContent = `${solvedTotal} / ${problems.length} Solved`;

    const filtered = problems.filter(
      (p) => (activeDiff === "All" || p.difficulty === activeDiff) && (activeTopic === "All" || p.topic === activeTopic)
    );
    if (!filtered.length) {
      mount.innerHTML = `<div class="state-box" style="padding:16px;">No coding problems match your filter.</div>`;
      return;
    }

    mount.innerHTML = filtered
      .map(
        (p) => `
      <button class="problem-item-btn ${activeProblem?.id === p.id ? "active" : ""}" data-pid="${p.id}">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
          <span class="badge ${p.difficulty === "Easy" ? "badge-emerald" : p.difficulty === "Medium" ? "badge-amber" : "badge-rose"}" style="font-size:0.68rem;">${escapeHtml(p.difficulty)}</span>
          ${p.solved ? `<span class="badge badge-cyan" style="font-size:0.68rem;">✓ Solved</span>` : ""}
        </div>
        <strong style="display:block;font-size:0.88rem;">${escapeHtml(p.title)}</strong>
        <small style="color:var(--text-muted);font-size:0.75rem;">${escapeHtml(p.topic)}</small>
      </button>`
      )
      .join("");

    mount.querySelectorAll("[data-pid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = problems.find((x) => x.id === Number(btn.dataset.pid));
        if (found) selectProblem(found);
      });
    });
  }

  function selectProblem(p) {
    activeProblem = p;
    renderProblemList();

    document.getElementById("activeFileName").textContent = `${p.slug}.v`;
    const descMount = document.getElementById("problemDescMount");
    descMount.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <span class="badge badge-blue">${escapeHtml(p.topic)}</span>
        <span class="badge ${p.difficulty === "Easy" ? "badge-emerald" : p.difficulty === "Medium" ? "badge-amber" : "badge-rose"}">${escapeHtml(p.difficulty)}</span>
      </div>
      <h2 style="font-size:1.3rem;margin-bottom:10px;">${escapeHtml(p.title)}</h2>
      <p style="color:#e2e8f0;font-size:0.92rem;margin-bottom:14px;">${escapeHtml(p.description)}</p>

      <div style="background:rgba(4,9,26,0.9);border:1px solid var(--border-subtle);border-radius:10px;padding:12px;margin-bottom:14px;">
        <small style="color:var(--cyan);display:block;margin-bottom:4px;">Module Interface</small>
        <code class="mono" style="font-size:0.8rem;color:#a5f3fc;word-break:break-word;">${escapeHtml(p.module_signature)}</code>
      </div>

      <div class="grid-2" style="gap:10px;margin-bottom:14px;">
        <div style="background:rgba(15,24,58,0.75);padding:10px;border-radius:10px;">
          <small style="color:var(--text-muted);display:block;">Sample Input</small>
          <code class="mono" style="font-size:0.78rem;">${escapeHtml(p.sample_input)}</code>
        </div>
        <div style="background:rgba(15,24,58,0.75);padding:10px;border-radius:10px;">
          <small style="color:var(--text-muted);display:block;">Expected Output</small>
          <code class="mono" style="font-size:0.78rem;color:#6ee7b7;">${escapeHtml(p.expected_output)}</code>
        </div>
      </div>

      <h4 style="color:var(--purple);margin-bottom:8px;">Verification Test Cases</h4>
      <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:14px;">
        ${(p.test_cases || [])
          .map(
            (tc, idx) => `
          <div style="padding:8px 10px;border-radius:8px;background:rgba(8,13,34,0.85);font-size:0.8rem;border:1px solid rgba(99,132,255,0.16);">
            <strong>Case ${idx + 1}:</strong> <code>${escapeHtml(tc.input)}</code> → <span style="color:#6ee7b7;"><code>${escapeHtml(tc.expected)}</code></span>
          </div>`
          )
          .join("")}
      </div>

      <details style="font-size:0.84rem;color:var(--text-muted);">
        <summary style="cursor:pointer;color:var(--amber);font-weight:600;">Show RTL Coding Hint</summary>
        <p style="margin-top:8px;">${(p.hints || []).map((h) => escapeHtml(h)).join(" ")}</p>
      </details>
    `;

    const textarea = document.getElementById("verilogCodeTextarea");
    textarea.value = p.starter_code || "";
    syncEditorHighlight();
    document.getElementById("simConsoleMount").textContent =
      simulatorAvailable
        ? `Loaded ${p.slug}.v. Ready to compile & run with Icarus Verilog.`
        : `Loaded ${p.slug}.v. Note: Icarus Verilog is currently missing on this server — clicking Run/Submit will verify backend status honestly without fake simulation results.`;
  }

  async function executeCode(mode) {
    if (!activeProblem) return;
    if (mode === "submit" && !getToken()) {
      showToast("Please log in to submit solutions and track solved status in MySQL.", "error");
      window.location.href = "/login.html";
      return;
    }

    const consoleEl = document.getElementById("simConsoleMount");
    const runBtn = document.getElementById("runCodeBtn");
    const subBtn = document.getElementById("submitCodeBtn");
    runBtn.disabled = true;
    subBtn.disabled = true;
    consoleEl.textContent = mode === "submit" ? "Submitting to backend Icarus Verilog runner..." : "Compiling & simulating with Icarus Verilog...";

    try {
      const code = document.getElementById("verilogCodeTextarea").value;
      const res = await request("/coding/execute", {
        method: "POST",
        body: JSON.stringify({
          problem_id: activeProblem.id,
          code,
          mode,
        }),
      });

      if (!res.simulator_available || res.status === "simulator_missing") {
        consoleEl.innerHTML = `<span style="color:#fbbf24;font-weight:700;">[SIMULATOR NOT INSTALLED]</span>\n${escapeHtml(res.stderr)}\n\nSetup Steps:\n${(res.setup_instructions || []).map((s) => "- " + escapeHtml(s)).join("\n")}`;
        showToast("Icarus Verilog simulator is not installed on host server.", "error");
      } else if (res.passed) {
        consoleEl.innerHTML = `<span style="color:#34d399;font-weight:700;">[PASSED in ${res.execution_ms}ms]</span>\n${escapeHtml(res.stdout)}`;
        showToast(mode === "submit" ? "All testbench assertions passed & saved!" : "Simulation passed!", "success");
        if (mode === "submit") {
          activeProblem.solved = true;
          renderProblemList();
        }
        if (res.newly_unlocked_achievements?.length) {
          showToast(`Badge Unlocked: ${res.newly_unlocked_achievements.join(", ")}!`, "success");
        }
      } else {
        consoleEl.innerHTML = `<span style="color:#fb7185;font-weight:700;">[${escapeHtml(res.status.toUpperCase())} in ${res.execution_ms}ms]</span>\n${escapeHtml(res.stderr || "")}\n${escapeHtml(res.stdout || "")}`;
        showToast("Simulation did not pass. Inspect compiler/testbench log.", "error");
      }
    } catch (err) {
      consoleEl.textContent = `Execution Error: ${err.message}`;
      showToast(err.message, "error");
    } finally {
      runBtn.disabled = false;
      subBtn.disabled = false;
    }
  }

  document.addEventListener("DOMContentLoaded", async () => {
    const textarea = document.getElementById("verilogCodeTextarea");
    const pre = document.getElementById("codeHighlightPre");
    if (textarea) {
      textarea.addEventListener("input", syncEditorHighlight);
      textarea.addEventListener("scroll", () => {
        pre.scrollTop = textarea.scrollTop;
        pre.scrollLeft = textarea.scrollLeft;
      });
      textarea.addEventListener("keydown", (e) => {
        if (e.key === "Tab") {
          e.preventDefault();
          const start = textarea.selectionStart;
          const end = textarea.selectionEnd;
          textarea.value = textarea.value.substring(0, start) + "    " + textarea.value.substring(end);
          textarea.selectionStart = textarea.selectionEnd = start + 4;
          syncEditorHighlight();
        }
      });
    }

    document.getElementById("resetCodeBtn")?.addEventListener("click", () => {
      if (activeProblem) {
        textarea.value = activeProblem.starter_code || "";
        syncEditorHighlight();
      }
    });
    document.getElementById("runCodeBtn")?.addEventListener("click", () => executeCode("run"));
    document.getElementById("submitCodeBtn")?.addEventListener("click", () => executeCode("submit"));

    try {
      const res = await request("/coding/problems");
      renderSimulatorBanner(res.simulator);
      problems = res.problems || [];

      const topicSelect = document.getElementById("codingTopicSelect");
      (res.topics || []).forEach((t) => {
        const opt = document.createElement("option");
        opt.value = t;
        opt.textContent = t;
        topicSelect.appendChild(opt);
      });
      topicSelect.addEventListener("change", () => {
        activeTopic = topicSelect.value;
        renderProblemList();
      });

      document.querySelectorAll(".filter-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
          document.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
          pill.classList.add("active");
          activeDiff = pill.dataset.diff;
          renderProblemList();
        });
      });

      const urlSlug = new URLSearchParams(window.location.search).get("slug");
      const initial = (urlSlug && problems.find((p) => p.slug === urlSlug)) || problems[0];
      if (initial) selectProblem(initial);
    } catch (err) {
      document.getElementById("problemListMount").innerHTML =
        `<div class="alert-banner alert-error">Failed to load problems: ${escapeHtml(err.message)}</div>`;
    }
  });
})();

