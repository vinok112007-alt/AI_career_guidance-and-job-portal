(async function () {
  const { request, getToken, escapeHtml, showToast } = window.VLSI_API;
  const { refreshIcons } = window.VLSI_UI;
  const { renderDiagramHtml } = window.VLSI_DIAGRAMS;

  let projects = [];
  let activeDiff = "All";
  let selectedProject = null;

  function renderProjectsGrid() {
    const mount = document.getElementById("projectsGridMount");
    const filtered = projects.filter((p) => activeDiff === "All" || p.difficulty === activeDiff);
    if (!filtered.length) {
      mount.innerHTML = `<div class="state-box">No projects in ${escapeHtml(activeDiff)} category.</div>`;
      return;
    }

    mount.innerHTML = filtered
      .map((p) => {
        const sub = p.submission;
        return `
        <article class="glass-card interactive" style="display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <span class="badge ${p.difficulty === "Beginner" ? "badge-emerald" : p.difficulty === "Intermediate" ? "badge-amber" : "badge-purple"}">${escapeHtml(p.difficulty)}</span>
              ${
                sub
                  ? `<span class="badge badge-cyan">✓ ${escapeHtml(sub.status)}</span>`
                  : `<span class="badge badge-blue">${escapeHtml(p.category)}</span>`
              }
            </div>
            <h3 style="font-size:1.12rem;margin-bottom:8px;">${escapeHtml(p.title)}</h3>
            <p style="color:var(--text-muted);font-size:0.86rem;margin-bottom:12px;">${escapeHtml(p.description)}</p>
          </div>
          <button class="btn btn-outline btn-sm" style="width:100%;" data-project-id="${p.id}">
            Inspect RTL, Circuit &amp; Submit →
          </button>
        </article>`;
      })
      .join("");

    mount.querySelectorAll("[data-project-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const proj = projects.find((x) => x.id === Number(btn.dataset.projectId));
        if (proj) showProjectDetail(proj);
      });
    });
  }

  function showProjectDetail(p) {
    selectedProject = p;
    const panel = document.getElementById("projectDetailMount");
    panel.style.display = "block";
    const sub = p.submission || {};

    panel.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;">
        <div>
          <span class="badge badge-cyan">${escapeHtml(p.difficulty)} • ${escapeHtml(p.category)}</span>
          <h2 style="margin-top:6px;">${escapeHtml(p.title)}</h2>
          <p style="color:var(--text-muted);margin-top:4px;"><strong>Objective:</strong> ${escapeHtml(p.objective)}</p>
        </div>
        <button id="closeProjectPanelBtn" class="btn btn-ghost btn-sm">Close Details</button>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;">
        ${(p.required_concepts || []).map((c) => `<span class="badge badge-purple">${escapeHtml(c)}</span>`).join("")}
      </div>

      ${renderDiagramHtml(p.diagram_type)}

      <div class="grid-2" style="margin-top:18px;gap:18px;">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <h4 style="color:var(--cyan);">Verilog Design Source (design.v)</h4>
            <button class="btn btn-ghost btn-sm" id="copyRtlBtn">Copy RTL</button>
          </div>
          <pre style="background:#030714;border:1px solid var(--border-subtle);padding:14px;border-radius:12px;overflow:auto;max-height:320px;font-size:0.8rem;color:#a5f3fc;">${escapeHtml(p.verilog_source)}</pre>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <h4 style="color:var(--purple);">Self-Checking Testbench (tb.v)</h4>
            <button class="btn btn-ghost btn-sm" id="copyTbBtn">Copy Testbench</button>
          </div>
          <pre style="background:#030714;border:1px solid var(--border-subtle);padding:14px;border-radius:12px;overflow:auto;max-height:320px;font-size:0.8rem;color:#e9d5ff;">${escapeHtml(p.testbench_source)}</pre>
        </div>
      </div>

      <div class="grid-2" style="margin-top:16px;gap:16px;">
        <div class="alert-banner alert-info" style="margin-bottom:0;">
          <div><strong>Simulation Instructions:</strong><br/>${escapeHtml(p.simulation_instructions)}</div>
        </div>
        <div class="alert-banner alert-success" style="margin-bottom:0;">
          <div><strong>Expected Simulation Output:</strong><br/><code class="mono">${escapeHtml(p.expected_output)}</code></div>
        </div>
      </div>

      <form id="projectSubmitForm" class="glass-card" style="margin-top:20px;background:rgba(6,11,30,0.85);">
        <h3 style="margin-bottom:10px;">Submit Your Project Repository</h3>
        <div class="grid-3" style="gap:14px;">
          <div class="form-group">
            <label for="projGithubInput">GitHub Repository URL *</label>
            <input type="url" id="projGithubInput" class="form-control" required placeholder="https://github.com/username/vlsi-project" value="${escapeHtml(sub.github_url || "")}" />
          </div>
          <div class="form-group">
            <label for="projStatusInput">Completion Status</label>
            <select id="projStatusInput" class="form-control">
              <option value="completed" ${sub.status !== "in_progress" ? "selected" : ""}>Completed &amp; Verified</option>
              <option value="in_progress" ${sub.status === "in_progress" ? "selected" : ""}>In Progress</option>
            </select>
          </div>
          <div class="form-group">
            <label for="projNotesInput">Notes / Simulation Results</label>
            <input type="text" id="projNotesInput" class="form-control" placeholder="Verified waveform & timing cleanly" value="${escapeHtml(sub.summary_notes || "")}" />
          </div>
        </div>
        <button type="submit" class="btn btn-neon btn-sm">Save Submission to MySQL Portfolio</button>
      </form>
    `;

    panel.scrollIntoView({ behavior: "smooth", block: "start" });

    document.getElementById("closeProjectPanelBtn").addEventListener("click", () => {
      panel.style.display = "none";
    });
    document.getElementById("copyRtlBtn").addEventListener("click", () => {
      navigator.clipboard?.writeText(p.verilog_source);
      showToast("Verilog RTL copied to clipboard!", "success");
    });
    document.getElementById("copyTbBtn").addEventListener("click", () => {
      navigator.clipboard?.writeText(p.testbench_source);
      showToast("Testbench copied to clipboard!", "success");
    });

    document.getElementById("projectSubmitForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!getToken()) {
        showToast("Please log in to submit projects to your MySQL portfolio.", "error");
        window.location.href = "/login.html";
        return;
      }
      try {
        const res = await request(`/projects/${p.id}/submit`, {
          method: "POST",
          body: JSON.stringify({
            github_url: document.getElementById("projGithubInput").value.trim(),
            status: document.getElementById("projStatusInput").value,
            summary_notes: document.getElementById("projNotesInput").value.trim(),
          }),
        });
        p.submission = res.submission;
        renderProjectsGrid();
        showToast("Project saved to MySQL portfolio!", "success");
        if (res.newly_unlocked_achievements?.length) {
          showToast(`Badge Unlocked: ${res.newly_unlocked_achievements.join(", ")}!`, "success");
        }
      } catch (err) {
        showToast(err.message, "error");
      }
    });
    refreshIcons();
  }

  document.addEventListener("DOMContentLoaded", async () => {
    document.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        activeDiff = pill.dataset.diff;
        renderProjectsGrid();
      });
    });

    try {
      const res = await request("/projects");
      projects = res.projects || [];
      renderProjectsGrid();

      const slug = new URLSearchParams(window.location.search).get("slug");
      if (slug) {
        const found = projects.find((x) => x.slug === slug);
        if (found) showProjectDetail(found);
      }
    } catch (err) {
      document.getElementById("projectsGridMount").innerHTML =
        `<div class="alert-banner alert-error">Failed to load projects: ${escapeHtml(err.message)}</div>`;
    }
  });
})();

