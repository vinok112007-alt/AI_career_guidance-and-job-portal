(async function () {
  const { request, escapeHtml } = window.VLSI_API;
  const { refreshIcons } = window.VLSI_UI;

  let activeCat = "All";
  let activeLevel = "All";
  let searchQuery = "";
  let categories = [];

  async function fetchAndRender() {
    const mount = document.getElementById("resourcesGridMount");
    mount.innerHTML = `<div class="state-box">Loading curated VLSI resources...</div>`;
    try {
      const qs = new URLSearchParams();
      if (activeCat !== "All") qs.set("category", activeCat);
      if (activeLevel !== "All") qs.set("level", activeLevel);
      if (searchQuery.trim()) qs.set("search", searchQuery.trim());

      const res = await request(`/resources?${qs.toString()}`);
      if (!categories.length && res.categories) {
        categories = res.categories;
        renderCategoryPills();
      }

      if (!res.resources.length) {
        mount.innerHTML = `<div class="state-box">No verified resources matched your search filter.</div>`;
        return;
      }

      mount.innerHTML = res.resources
        .map(
          (r) => `
        <article class="glass-card interactive" style="display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:10px;">
              <span class="badge badge-cyan">${escapeHtml(r.category)}</span>
              <span class="badge ${r.level === "Beginner" ? "badge-emerald" : r.level === "Intermediate" ? "badge-amber" : "badge-purple"}">${escapeHtml(r.level)}</span>
            </div>
            <h3 style="font-size:1.06rem;margin-bottom:6px;">${escapeHtml(r.title)}</h3>
            <div style="font-size:0.78rem;color:var(--purple);margin-bottom:8px;">${escapeHtml(r.provider)} • ${escapeHtml(r.resource_type)}</div>
            <p style="color:var(--text-muted);font-size:0.86rem;margin-bottom:14px;">${escapeHtml(r.description)}</p>
          </div>
          <a href="${escapeHtml(r.url)}" target="_blank" rel="noopener" class="btn btn-outline btn-sm" style="width:100%;">
            <i data-lucide="external-link" width="15" height="15"></i> Visit Official Resource
          </a>
        </article>`
        )
        .join("");
      refreshIcons();
    } catch (err) {
      mount.innerHTML = `<div class="alert-banner alert-error">Could not load resources: ${escapeHtml(err.message)}</div>`;
    }
  }

  function renderCategoryPills() {
    const bar = document.getElementById("resCategoryBar");
    const allCats = ["All", ...categories];
    bar.innerHTML = allCats
      .map((c) => `<button class="filter-pill ${c === activeCat ? "active" : ""}" data-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`)
      .join("");
    bar.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.dataset.cat;
        renderCategoryPills();
        fetchAndRender();
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("resSearchInput")?.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      fetchAndRender();
    });
    document.getElementById("resLevelSelect")?.addEventListener("change", (e) => {
      activeLevel = e.target.value;
      fetchAndRender();
    });
    fetchAndRender();
  });
})();

