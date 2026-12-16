(async function () {
  const { request, getToken, clearSession, setSession, escapeHtml, showToast } = window.VLSI_API;
  const { refreshIcons, renderNavbar } = window.VLSI_UI;

  if (!getToken()) {
    window.location.href = "/login.html";
    return;
  }

  let currentDashboard = null;

  async function loadDashboard() {
    try {
      const data = await request("/dashboard/overview");
      currentDashboard = data;
      setSession(getToken(), data.user);
      renderNavbar();

      const u = data.user;
      const p = u.profile;
      const m = data.metrics;

      document.getElementById("dashWelcomeSub").textContent =
        `${u.full_name} • Semester ${p.semester} (${p.department}) • Goal: ${p.target_role}`;

      // Fill Edit form
      document.getElementById("profName").value = u.full_name;
      document.getElementById("profCollege").value = p.college_name;
      document.getElementById("profDept").value = p.department;
      document.getElementById("profSem").value = String(p.semester);
      document.getElementById("profRole").value = p.target_role;
      document.getElementById("profGoal").value = String(p.daily_goal_minutes);
      document.getElementById("profGithub").value = p.github_url || "";
      document.getElementById("profLinkedin").value = p.linkedin_url || "";
      document.getElementById("profBio").value = p.bio || "";

      // KPI Cards
      document.getElementById("dashKpiGrid").innerHTML = `
        <div class="glass-card">
          <small style="color:var(--text-muted);">Overall Progress</small>
          <div class="stat-value gradient-text">${m.overall_progress_percent}%</div>
          <div class="progress-track"><div class="progress-fill" style="width:${m.overall_progress_percent}%;"></div></div>
        </div>
        <div class="glass-card">
          <small style="color:var(--text-muted);">Modules &amp; Lessons</small>
          <div class="stat-value gradient-text">${m.modules_completed}/${m.total_modules}</div>
          <small style="color:var(--cyan);">${m.lessons_completed} of ${m.total_lessons} lessons completed</small>
        </div>
        <div class="glass-card">
          <small style="color:var(--text-muted);">Verilog Practice &amp; Projects</small>
          <div class="stat-value gradient-text">${m.problems_solved} / ${m.total_problems}</div>
          <small style="color:var(--emerald);">${m.projects_completed} mini projects completed</small>
        </div>
        <div class="glass-card">
          <small style="color:var(--text-muted);">Streak &amp; Avg Quiz</small>
          <div class="stat-value" style="color:var(--amber);">${m.streak_days}d | ${m.average_quiz_score}%</div>
          <small style="color:var(--text-muted);">Daily goal: ${m.daily_goal_minutes} mins</small>
        </div>
      `;

      // Profile Summary Card
      document.getElementById("dashProfileCard").innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:flex-start;">
          <h3>Student Profile</h3>
          <span class="badge badge-blue">Sem ${p.semester}</span>
        </div>
        <div style="margin-top:14px;display:flex;flex-direction:column;gap:8px;font-size:0.9rem;">
          <div><strong>Name:</strong> ${escapeHtml(u.full_name)}</div>
          <div><strong>Email:</strong> ${escapeHtml(u.email)}</div>
          <div><strong>College:</strong> ${escapeHtml(p.college_name)}</div>
          <div><strong>Department:</strong> ${escapeHtml(p.department)}</div>
          <div><strong>Target Role:</strong> <span class="badge badge-cyan">${escapeHtml(p.target_role)}</span></div>
          <div><strong>Bio:</strong> <span style="color:var(--text-muted);">${escapeHtml(p.bio || "Focused on Verilog RTL & ASIC foundations.")}</span></div>
          <div style="display:flex;gap:10px;margin-top:6px;">
            ${p.github_url ? `<a href="${escapeHtml(p.github_url)}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm">GitHub</a>` : ""}
            ${p.linkedin_url ? `<a href="${escapeHtml(p.linkedin_url)}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm">LinkedIn</a>` : ""}
          </div>
        </div>
      `;

      // Weekly Activity Stats
      const entries = Object.entries(data.weekly_stats || {});
      const maxMins = Math.max(m.daily_goal_minutes, ...entries.map(([, v]) => Number(v) || 0), 30);
      document.getElementById("dashWeeklyCard").innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <h3>Weekly Learning Activity</h3>
          <span class="badge badge-emerald">Goal: ${m.daily_goal_minutes}m/day</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(${entries.length || 7},1fr);gap:10px;align-items:end;height:165px;padding-top:16px;">
          ${entries
            .map(([dayStr, mins]) => {
              const hPct = Math.max(8, Math.round(((Number(mins) || 0) / maxMins) * 100));
              const shortDay = dayStr.slice(5);
              return `
                <div style="display:flex;flex-direction:column;align-items:center;gap:6px;height:100%;justify-content:flex-end;">
                  <small style="font-size:0.72rem;color:var(--cyan);">${mins}m</small>
                  <div style="width:100%;max-width:34px;height:${hPct}%;border-radius:8px 8px 4px 4px;background:var(--grad-primary);"></div>
                  <small style="font-size:0.7rem;color:var(--text-muted);">${escapeHtml(shortDay)}</small>
                </div>`;
            })
            .join("")}
        </div>
      `;

      // Completed vs Pending Modules
      document.getElementById("dashCompletedMods").innerHTML = `
        <h3 style="margin-bottom:12px;">Completed Modules (${data.completed_modules.length})</h3>
        ${
          data.completed_modules.length
            ? data.completed_modules
                .map(
                  (mod) => `
            <div style="padding:10px 12px;border-radius:10px;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;">
              <a href="/modules.html?module=${encodeURIComponent(mod.slug)}"><strong>Module ${mod.module_number}: ${escapeHtml(mod.title)}</strong></a>
              <span class="badge badge-emerald">100%</span>
            </div>`
                )
                .join("")
            : `<div class="state-box" style="padding:18px;">No full module completed yet. Finish all lessons inside a module to unlock your first milestone!</div>`
        }
      `;

      document.getElementById("dashPendingMods").innerHTML = `
        <h3 style="margin-bottom:12px;">Pending / In-Progress Modules (${data.pending_modules.length})</h3>
        ${data.pending_modules
          .map(
            (mod) => `
          <div style="padding:10px 12px;border-radius:10px;background:rgba(15,24,58,0.8);border:1px solid var(--border-subtle);margin-bottom:8px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <a href="/modules.html?module=${encodeURIComponent(mod.slug)}"><strong>Module ${mod.module_number}: ${escapeHtml(mod.title)}</strong></a>
              <span style="font-size:0.8rem;color:var(--cyan);">${mod.completed_lessons}/${mod.total_lessons} (${mod.progress_percent}%)</span>
            </div>
            <div class="progress-track" style="height:6px;"><div class="progress-fill" style="width:${mod.progress_percent}%;"></div></div>
          </div>`
          )
          .join("")}
      `;

      // Achievements
      const unlockedCount = data.achievements.filter((a) => a.unlocked).length;
      document.getElementById("achSummaryPill").textContent = `${unlockedCount} / ${data.achievements.length} Unlocked`;
      document.getElementById("dashAchievementsGrid").innerHTML = data.achievements
        .map(
          (a) => `
        <div class="glass-card" style="padding:14px;opacity:${a.unlocked ? "1" : "0.48"};border-color:${a.unlocked ? "var(--cyan)" : "var(--border-subtle)"};">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <span class="badge badge-${escapeHtml(a.badge_color)}"><i data-lucide="${escapeHtml(a.icon_name)}" width="13" height="13"></i> ${a.unlocked ? "Earned" : "Locked"}</span>
          </div>
          <strong style="font-size:0.95rem;">${escapeHtml(a.title)}</strong>
          <p style="font-size:0.78rem;color:var(--text-muted);margin-top:4px;">${escapeHtml(a.description)}</p>
        </div>`
        )
        .join("");

      // Coding history
      document.getElementById("dashCodingHistory").innerHTML = `
        <h3 style="margin-bottom:12px;">Coding Practice History</h3>
        ${
          data.coding_history.length
            ? data.coding_history
                .map(
                  (c) => `
            <div style="padding:8px 0;border-bottom:1px solid rgba(148,163,184,0.12);font-size:0.84rem;display:flex;justify-content:space-between;gap:8px;">
              <span>${escapeHtml(c.problem_title)}</span>
              <span class="badge ${c.status === "passed" ? "badge-emerald" : c.status === "simulator_missing" ? "badge-amber" : "badge-rose"}">${escapeHtml(c.status)}</span>
            </div>`
                )
                .join("")
            : `<p style="color:var(--text-muted);font-size:0.86rem;">No coding attempts recorded yet. Visit <a href="/coding-practice.html" style="color:var(--cyan);">Coding Practice</a>.</p>`
        }
      `;

      // Quiz Scores
      document.getElementById("dashQuizScores").innerHTML = `
        <h3 style="margin-bottom:12px;">Quiz Scores</h3>
        ${
          data.quiz_scores.length
            ? data.quiz_scores
                .map(
                  (q) => `
            <div style="padding:8px 0;border-bottom:1px solid rgba(148,163,184,0.12);font-size:0.84rem;display:flex;justify-content:space-between;gap:8px;">
              <span>${escapeHtml(q.quiz_title)}</span>
              <span class="badge badge-purple">${q.score}/${q.total_questions} (${q.percentage}%)</span>
            </div>`
                )
                .join("")
            : `<p style="color:var(--text-muted);font-size:0.86rem;">No quizzes attempted yet. Take a timed test in <a href="/quizzes.html" style="color:var(--cyan);">Quizzes</a>.</p>`
        }
      `;

      // Project Submissions
      document.getElementById("dashProjectSubs").innerHTML = `
        <h3 style="margin-bottom:12px;">Project Submissions</h3>
        ${
          data.project_submissions.length
            ? data.project_submissions
                .map(
                  (ps) => `
            <div style="padding:8px 0;border-bottom:1px solid rgba(148,163,184,0.12);font-size:0.84rem;">
              <div style="display:flex;justify-content:space-between;gap:8px;">
                <strong>${escapeHtml(ps.project_title)}</strong>
                <span class="badge badge-emerald">${escapeHtml(ps.status)}</span>
              </div>
              <a href="${escapeHtml(ps.github_url)}" target="_blank" rel="noopener" style="color:var(--cyan);font-size:0.78rem;word-break:break-all;">${escapeHtml(ps.github_url)}</a>
            </div>`
                )
                .join("")
            : `<p style="color:var(--text-muted);font-size:0.86rem;">No projects submitted yet. Explore <a href="/projects.html" style="color:var(--cyan);">Mini Projects</a>.</p>`
        }
      `;

      refreshIcons();
    } catch (err) {
      if (err.status === 401) {
        clearSession();
        window.location.href = "/login.html";
        return;
      }
      const b = document.getElementById("dashErrorBanner");
      b.style.display = "flex";
      b.className = "alert-banner alert-error";
      b.textContent = `Could not load dashboard: ${err.message}`;
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const editCard = document.getElementById("profileEditCard");
    document.getElementById("editProfileToggleBtn")?.addEventListener("click", () => {
      editCard.style.display = editCard.style.display === "none" ? "block" : "none";
    });
    document.getElementById("cancelProfileEdit")?.addEventListener("click", () => {
      editCard.style.display = "none";
    });
    document.getElementById("dashLogoutBtn")?.addEventListener("click", () => {
      clearSession();
      window.location.href = "/index.html";
    });

    document.getElementById("profileUpdateForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        await request("/auth/profile", {
          method: "PUT",
          body: JSON.stringify({
            full_name: document.getElementById("profName").value.trim(),
            college_name: document.getElementById("profCollege").value.trim(),
            department: document.getElementById("profDept").value.trim(),
            semester: Number(document.getElementById("profSem").value),
            target_role: document.getElementById("profRole").value.trim(),
            daily_goal_minutes: Number(document.getElementById("profGoal").value),
            github_url: document.getElementById("profGithub").value.trim(),
            linkedin_url: document.getElementById("profLinkedin").value.trim(),
            bio: document.getElementById("profBio").value.trim(),
          }),
        });
        editCard.style.display = "none";
        showToast("Student profile saved to MySQL!", "success");
        await loadDashboard();
      } catch (err) {
        showToast(err.message, "error");
      }
    });

    loadDashboard();
  });
})();

