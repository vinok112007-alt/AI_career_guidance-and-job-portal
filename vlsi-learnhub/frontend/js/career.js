(async function () {
  const { request, escapeHtml } = window.VLSI_API;
  const { refreshIcons } = window.VLSI_UI;

  let pathways = [];
  let activeSlug = null;

  function renderTabs() {
    const mount = document.getElementById("careerRolesTabs");
    mount.innerHTML = pathways
      .map(
        (p) => `<button class="filter-pill ${p.slug === activeSlug ? "active" : ""}" data-role-slug="${escapeHtml(p.slug)}">${escapeHtml(p.title)}</button>`
      )
      .join("");
    mount.querySelectorAll("[data-role-slug]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSlug = btn.dataset.roleSlug;
        renderTabs();
        renderDetail();
      });
    });
  }

  function renderDetail() {
    const p = pathways.find((x) => x.slug === activeSlug) || pathways[0];
    if (!p) return;
    const mount = document.getElementById("careerRoleDetailMount");
    mount.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;">
        <div>
          <span class="badge badge-purple">${escapeHtml(p.badge)}</span>
          <h2 style="margin-top:6px;">${escapeHtml(p.title)}</h2>
        </div>
        <span class="badge badge-emerald" style="font-size:0.86rem;padding:6px 12px;">Comp Range: ${escapeHtml(p.avg_package)}</span>
      </div>
      <p style="color:#e2e8f0;font-size:0.98rem;margin-bottom:20px;">${escapeHtml(p.description)}</p>

      <div class="grid-3" style="margin-bottom:20px;">
        <div class="glass-card" style="background:rgba(7,12,33,0.85);">
          <h4 style="color:var(--cyan);margin-bottom:10px;">Required Technical Skills</h4>
          <ul style="padding-left:18px;font-size:0.86rem;color:#cbd5e1;">
            ${p.skills.map((s) => `<li style="margin-bottom:5px;">${escapeHtml(s)}</li>`).join("")}
          </ul>
        </div>
        <div class="glass-card" style="background:rgba(7,12,33,0.85);">
          <h4 style="color:var(--purple);margin-bottom:10px;">Languages &amp; EDA Tools</h4>
          <div style="margin-bottom:10px;display:flex;flex-wrap:wrap;gap:6px;">
            ${p.languages.map((l) => `<span class="badge badge-blue">${escapeHtml(l)}</span>`).join("")}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            ${p.tools.map((t) => `<span class="badge badge-amber">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>
        <div class="glass-card" style="background:rgba(7,12,33,0.85);">
          <h4 style="color:var(--emerald);margin-bottom:10px;">Semester Roadmap</h4>
          <ul style="padding-left:18px;font-size:0.84rem;color:#cbd5e1;">
            ${p.roadmap.map((r) => `<li style="margin-bottom:5px;">${escapeHtml(r)}</li>`).join("")}
          </ul>
        </div>
      </div>

      <div class="grid-2" style="gap:18px;">
        <div class="glass-card" style="background:rgba(7,12,33,0.85);">
          <h4 style="color:var(--cyan);margin-bottom:10px;">Common Interview Questions</h4>
          <ol style="padding-left:18px;font-size:0.86rem;color:#cbd5e1;">
            ${p.interview_questions.map((q) => `<li style="margin-bottom:7px;">${escapeHtml(q)}</li>`).join("")}
          </ol>
        </div>
        <div class="glass-card" style="background:rgba(7,12,33,0.85);">
          <h4 style="color:var(--amber);margin-bottom:10px;">Internship &amp; Resume Playbook</h4>
          <p style="font-size:0.86rem;color:#cbd5e1;margin-bottom:10px;"><strong>Internship Tip:</strong> ${escapeHtml(p.internship_tips)}</p>
          <p style="font-size:0.86rem;color:#cbd5e1;"><strong>Resume Strategy:</strong> ${escapeHtml(p.resume_tips)}</p>
        </div>
      </div>
    `;
  }

  document.addEventListener("DOMContentLoaded", async () => {
    try {
      const res = await request("/career/pathways");
      pathways = res.pathways || [];
      const reqRole = new URLSearchParams(window.location.search).get("role");
      activeSlug = (reqRole && pathways.find((x) => x.slug === reqRole)?.slug) || pathways[0]?.slug;
      renderTabs();
      renderDetail();

      document.getElementById("companiesGridMount").innerHTML = (res.companies || [])
        .map(
          (c) => `
        <article class="glass-card interactive" style="display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <span class="badge badge-blue">${escapeHtml(c.hq)}</span>
            <h3 style="margin:10px 0 6px;">${escapeHtml(c.name)}</h3>
            <p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:8px;"><strong>Focus:</strong> ${escapeHtml(c.focus)}</p>
            <p style="font-size:0.84rem;color:var(--cyan);margin-bottom:14px;"><strong>Hiring Roles:</strong> ${escapeHtml(c.roles)}</p>
          </div>
          <a href="${escapeHtml(c.website)}" target="_blank" rel="noopener" class="btn btn-outline btn-sm" style="width:100%;">
            <i data-lucide="external-link" width="14" height="14"></i> Official Careers Portal
          </a>
        </article>`
        )
        .join("");
      refreshIcons();
    } catch (err) {
      document.getElementById("careerRoleDetailMount").innerHTML =
        `<div class="alert-banner alert-error">Failed to load career pathways: ${escapeHtml(err.message)}</div>`;
    }
  });
})();

