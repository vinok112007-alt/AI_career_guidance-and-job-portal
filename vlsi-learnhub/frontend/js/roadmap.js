(async function () {
  const { request, getToken, escapeHtml } = window.VLSI_API;
  const { refreshIcons } = window.VLSI_UI;

  document.addEventListener("DOMContentLoaded", async () => {
    const statusBanner = document.getElementById("roadmapStatusBanner");
    const grid = document.getElementById("roadmapTimelineGrid");

    if (!getToken()) {
      statusBanner.innerHTML = `<div class="alert-banner alert-info">Log in to see real-time semester progress bars calculated from your completed lessons in MySQL. <a href="/login.html" style="text-decoration:underline;margin-left:8px;">Login</a></div>`;
    }

    try {
      const res = await request("/roadmap");
      grid.innerHTML = (res.semesters || [])
        .map((sem) => {
          const links = (sem.linked_modules || [])
            .map((slug, idx) => {
              const label = sem.module_titles?.[idx] || slug;
              return `<a href="/modules.html?module=${encodeURIComponent(slug)}" class="badge badge-cyan" style="text-decoration:none;">${escapeHtml(label)} →</a>`;
            })
            .join(" ");

          return `
          <article class="glass-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <span class="badge badge-purple">Semester ${sem.semester}</span>
              <span style="font-size:0.84rem;color:var(--cyan);font-weight:600;">${sem.progress_percent}% Complete</span>
            </div>
            <h2 style="font-size:1.3rem;margin-bottom:6px;">${escapeHtml(sem.phase)}</h2>
            <p style="color:var(--text-muted);font-size:0.9rem;margin-bottom:12px;">${escapeHtml(sem.focus)}</p>
            <div class="progress-track" style="height:7px;margin-bottom:14px;">
              <div class="progress-fill" style="width:${sem.progress_percent}%;"></div>
            </div>
            <ul style="padding-left:18px;color:#cbd5e1;font-size:0.87rem;margin-bottom:14px;">
              ${(sem.milestones || []).map((m) => `<li style="margin-bottom:5px;">${escapeHtml(m)}</li>`).join("")}
            </ul>
            <div style="font-size:0.82rem;color:#6ee7b7;margin-bottom:12px;"><strong>Outcome:</strong> ${escapeHtml(sem.outcome)}</div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">${links}</div>
          </article>`;
        })
        .join("");
      refreshIcons();
    } catch (err) {
      grid.innerHTML = `<div class="alert-banner alert-error">Could not load roadmap: ${escapeHtml(err.message)}</div>`;
    }
  });
})();

