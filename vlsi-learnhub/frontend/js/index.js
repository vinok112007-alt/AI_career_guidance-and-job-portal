(async function () {
  const { request, getToken, escapeHtml } = window.VLSI_API;
  const { refreshIcons } = window.VLSI_UI;

  async function renderHomeProgress() {
    const mount = document.getElementById("homeProgressSection");
    if (!mount) return;
    if (!getToken()) {
      mount.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:18px;">
          <div>
            <span class="badge badge-cyan">Live Student Progress</span>
            <h3 style="margin:8px 0 4px;">Track Your Modules, Verilog Problems, Projects &amp; Daily Streak</h3>
            <p style="color:var(--text-muted);font-size:0.92rem;">Sign in or create a free student account to save every completed lesson, code submission, and quiz attempt directly in MySQL.</p>
          </div>
          <div style="display:flex;gap:10px;">
            <a href="/login.html" class="btn btn-outline btn-sm">Login</a>
            <a href="/register.html" class="btn btn-neon btn-sm">Create Free Account</a>
          </div>
        </div>
      `;
      return;
    }

    try {
      const data = await request("/dashboard/overview");
      const m = data.metrics;
      mount.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;margin-bottom:16px;">
          <div>
            <span class="badge badge-emerald">Logged in as ${escapeHtml(data.user.full_name)}</span>
            <h3 style="margin-top:6px;">Your Active VLSI Progress (${m.overall_progress_percent}%)</h3>
          </div>
          <a href="/dashboard.html" class="btn btn-neon btn-sm">Open Full Dashboard <i data-lucide="arrow-right" width="15" height="15"></i></a>
        </div>
        <div class="progress-track" style="margin-bottom:18px;">
          <div class="progress-fill" style="width:${m.overall_progress_percent}%;"></div>
        </div>
        <div class="grid-4">
          <div class="glass-card" style="padding:14px;">
            <small style="color:var(--text-muted);">Modules Completed</small>
            <div class="stat-value gradient-text">${m.modules_completed} / ${m.total_modules}</div>
          </div>
          <div class="glass-card" style="padding:14px;">
            <small style="color:var(--text-muted);">Coding Solved</small>
            <div class="stat-value gradient-text">${m.problems_solved} / ${m.total_problems}</div>
          </div>
          <div class="glass-card" style="padding:14px;">
            <small style="color:var(--text-muted);">Projects Submitted</small>
            <div class="stat-value gradient-text">${m.projects_completed} / ${m.total_projects}</div>
          </div>
          <div class="glass-card" style="padding:14px;">
            <small style="color:var(--text-muted);">Learning Streak</small>
            <div class="stat-value" style="color:var(--amber);">${m.streak_days} Day${m.streak_days === 1 ? "" : "s"}</div>
          </div>
        </div>
      `;
      refreshIcons();
    } catch (err) {
      mount.innerHTML = `<div class="alert-banner alert-warn">Sign in again to sync live progress from MySQL. <a href="/login.html" style="text-decoration:underline;margin-left:8px;">Login</a></div>`;
    }
  }

  async function loadHomeSections() {
    await renderHomeProgress();

    try {
      const [roadmapRes, modRes, codingRes, projRes, resRes, careerRes, statsRes] = await Promise.all([
        request("/roadmap"),
        request("/modules"),
        request("/coding/problems"),
        request("/projects"),
        request("/resources"),
        request("/career/pathways"),
        request("/stats/platform"),
      ]);

      // Roadmap preview (6 semesters)
      const rmGrid = document.getElementById("homeRoadmapGrid");
      if (rmGrid) {
        rmGrid.innerHTML = (roadmapRes.semesters || [])
          .map(
            (s) => `
          <a href="/roadmap.html" class="glass-card interactive">
            <span class="badge badge-blue">Sem ${s.semester}</span>
            <h3 style="margin:10px 0 6px;font-size:1.05rem;">${escapeHtml(s.phase)}</h3>
            <p style="color:var(--text-muted);font-size:0.86rem;">${escapeHtml(s.focus)}</p>
          </a>`
          )
          .join("");
      }

      // 9 Modules preview
      const modGrid = document.getElementById("homeModulesGrid");
      if (modGrid) {
        modGrid.innerHTML = (modRes.modules || [])
          .map(
            (m) => `
          <a href="/modules.html?module=${encodeURIComponent(m.slug)}" class="glass-card interactive">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="badge badge-cyan">Module ${m.module_number}</span>
              <span class="badge badge-purple">${escapeHtml(m.semester_tag)}</span>
            </div>
            <h3 style="margin:12px 0 6px;font-size:1.08rem;">${escapeHtml(m.title)}</h3>
            <p style="color:var(--text-muted);font-size:0.85rem;margin-bottom:12px;">${escapeHtml(m.subtitle)}</p>
            <div style="display:flex;justify-content:space-between;font-size:0.8rem;color:var(--cyan);">
              <span>${m.total_lessons} Topics</span>
              <span>${m.progress_percent}% Done →</span>
            </div>
          </a>`
          )
          .join("");
      }

      // Coding preview (top 6)
      const codeGrid = document.getElementById("homeCodingGrid");
      if (codeGrid) {
        codeGrid.innerHTML = (codingRes.problems || [])
          .slice(0, 6)
          .map(
            (p) => `
          <a href="/coding-practice.html?slug=${encodeURIComponent(p.slug)}" class="glass-card interactive">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="badge ${p.difficulty === "Easy" ? "badge-emerald" : p.difficulty === "Medium" ? "badge-amber" : "badge-rose"}">${escapeHtml(p.difficulty)}</span>
              <span class="badge badge-blue">${escapeHtml(p.topic)}</span>
            </div>
            <h3 style="margin:12px 0 6px;font-size:1.04rem;">${escapeHtml(p.title)}</h3>
            <p style="color:var(--text-muted);font-size:0.84rem;">${escapeHtml(p.description.slice(0, 110))}...</p>
          </a>`
          )
          .join("");
      }

      // Projects preview (top 6)
      const projGrid = document.getElementById("homeProjectsGrid");
      if (projGrid) {
        projGrid.innerHTML = (projRes.projects || [])
          .slice(0, 6)
          .map(
            (pr) => `
          <a href="/projects.html?slug=${encodeURIComponent(pr.slug)}" class="glass-card interactive">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="badge ${pr.difficulty === "Beginner" ? "badge-emerald" : pr.difficulty === "Intermediate" ? "badge-amber" : "badge-purple"}">${escapeHtml(pr.difficulty)}</span>
              <small style="color:var(--cyan);">${escapeHtml(pr.category)}</small>
            </div>
            <h3 style="margin:12px 0 6px;font-size:1.05rem;">${escapeHtml(pr.title)}</h3>
            <p style="color:var(--text-muted);font-size:0.85rem;">${escapeHtml(pr.description.slice(0, 115))}...</p>
          </a>`
          )
          .join("");
      }

      // Resources list
      const resList = document.getElementById("homeResourcesList");
      if (resList) {
        resList.innerHTML = (resRes.resources || [])
          .slice(0, 5)
          .map(
            (r) => `
          <div style="padding:10px 0;border-bottom:1px solid rgba(148,163,184,0.12);display:flex;justify-content:space-between;align-items:center;gap:12px;">
            <div>
              <strong style="font-size:0.92rem;">${escapeHtml(r.title)}</strong>
              <div style="font-size:0.78rem;color:var(--text-muted);">${escapeHtml(r.category)} • ${escapeHtml(r.provider)}</div>
            </div>
            <a href="${escapeHtml(r.url)}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm">Open</a>
          </div>`
          )
          .join("");
      }

      // Career list
      const carList = document.getElementById("homeCareerList");
      if (carList) {
        carList.innerHTML = (careerRes.pathways || [])
          .slice(0, 6)
          .map(
            (c) => `
          <a href="/career.html?role=${encodeURIComponent(c.slug)}" style="padding:10px 0;border-bottom:1px solid rgba(148,163,184,0.12);display:flex;justify-content:space-between;align-items:center;gap:12px;">
            <div>
              <strong style="font-size:0.92rem;">${escapeHtml(c.title)}</strong>
              <div style="font-size:0.78rem;color:var(--text-muted);">${escapeHtml(c.badge)}</div>
            </div>
            <span class="badge badge-cyan">Explore →</span>
          </a>`
          )
          .join("");
      }

      // Real DB Stats
      const statsMount = document.getElementById("homePlatformStats");
      if (statsMount) {
        const cards = [
          { label: "Core Silicon Modules", val: statsRes.total_modules, badge: "badge-cyan" },
          { label: "Detailed Topics & Diagrams", val: statsRes.total_lessons, badge: "badge-blue" },
          { label: "Verilog Labs & Mini Projects", val: statsRes.total_coding_problems + statsRes.total_projects, badge: "badge-purple" },
          { label: "Assessment MCQs & Resources", val: statsRes.total_quiz_questions + statsRes.total_resources, badge: "badge-emerald" },
        ];
        statsMount.innerHTML = cards
          .map(
            (c) => `
          <div class="glass-card" style="text-align:center;">
            <span class="badge ${c.badge}">Verified DB Count</span>
            <div class="stat-value gradient-text" style="font-size:2.3rem;">${c.val}</div>
            <div style="color:var(--text-muted);font-size:0.88rem;">${c.label}</div>
          </div>`
          )
          .join("");
      }
      refreshIcons();
    } catch (err) {
      const modGrid = document.getElementById("homeModulesGrid");
      if (modGrid) {
        modGrid.innerHTML = `<div class="alert-banner alert-error">Failed to load portal data from FastAPI: ${escapeHtml(err.message)}</div>`;
      }
    }
  }

  document.addEventListener("DOMContentLoaded", loadHomeSections);
})();

