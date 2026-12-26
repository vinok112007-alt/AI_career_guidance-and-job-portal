(function () {
  const origin = window.location.origin || "";
  const host = window.location.hostname || "";
  const API_BASE = (origin.includes("127.0.0.1:8000") || origin.includes("localhost:8000"))
    ? ""
    : (window.getVpApiBase
        ? window.getVpApiBase()
        : ((host === "127.0.0.1" || host === "localhost" || host === "")
            ? "http://127.0.0.1:8000"
            : "https://ai-career-guidance-and-job-portal-1.onrender.com"));

  const token = localStorage.getItem("access_token");
  const role = (localStorage.getItem("user_role") || "").toLowerCase();
  if (!token || (role && role !== "recruiter")) {
    window.location.href = "login.html";
    return;
  }

  const esc = (s) => String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

  const fmtDate = (iso) => {
    if (!iso) return "—";
    try {
      const d = new Date(iso);
      return Number.isNaN(d.getTime()) ? String(iso) : d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
    } catch {
      return String(iso);
    }
  };

  const state = {
    recruiter: null,
    summary: null,
    jobs: [],
    candidates: [],
    applications: [],
    resumes: [],
    shortlisted: [],
    interviews: [],
    analytics: null,
    activeChatStudentId: null,
    charts: {},
  };

  function showToast(msg, isError = false) {
    const stack = document.getElementById("toastStack");
    if (!stack) return;
    const item = document.createElement("div");
    item.className = `toast-item ${isError ? "error" : ""}`;
    item.textContent = msg;
    stack.appendChild(item);
    setTimeout(() => item.remove(), 3600);
  }

  async function api(path, options = {}) {
    const headers = new Headers(options.headers || {});
    headers.set("Authorization", `Bearer ${token}`);
    if (options.body && !(options.body instanceof FormData) && !headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json");
    }
    const res = await fetch(`${API_BASE}/recruiter${path}`, { ...options, headers });
    if (res.status === 401 || res.status === 403) {
      localStorage.removeItem("access_token");
      localStorage.removeItem("user_role");
      window.location.href = "login.html";
      throw new Error("Session expired. Please login again.");
    }
    const text = await res.text();
    let payload = {};
    try { payload = text ? JSON.parse(text) : {}; } catch { payload = { detail: text }; }
    if (!res.ok) {
      throw new Error(payload.detail || payload.message || `Request failed (${res.status})`);
    }
    return payload;
  }

  function logout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user_role");
    window.location.href = "login.html";
  }

  // ---------------- AMBIENT PARTICLES ---------------- //
  (function initParticles() {
    const c = document.getElementById("recParticlesCanvas");
    if (!c) return;
    const ctx = c.getContext("2d");
    const resize = () => { c.width = window.innerWidth; c.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);
    const pts = Array.from({ length: 28 }, (_, i) => ({
      x: Math.random() * c.width,
      y: Math.random() * c.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -0.18 - Math.random() * 0.25,
      r: 1.4 + Math.random() * 1.8,
      color: ["#38bdf8", "#a855f7", "#6366f1"][i % 3],
    }));
    (function tick() {
      ctx.clearRect(0, 0, c.width, c.height);
      pts.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -8) { p.y = c.height + 8; p.x = Math.random() * c.width; }
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.4;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(tick);
    })();
  })();

  // ---------------- VIEW NAVIGATION ---------------- //
  function switchView(viewName, extra = {}) {
    document.querySelectorAll(".rec-view").forEach((el) => el.classList.add("hidden"));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.remove("hidden");

    document.querySelectorAll("#sidebarNavList .nav-btn[data-view]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });
    document.getElementById("recruiterSidebar")?.classList.remove("mobile-open");

    if (viewName === "overview") loadOverview();
    else if (viewName === "company") populateCompanyForm();
    else if (viewName === "post-job") preparePostJobForm();
    else if (viewName === "manage-jobs") {
      if (extra.filterStatus) document.getElementById("mjStatusFilter").value = extra.filterStatus;
      loadManageJobs();
    } else if (viewName === "candidates") loadCandidates();
    else if (viewName === "applications") {
      if (extra.filterStatus) document.getElementById("apStatusFilter").value = extra.filterStatus;
      if (extra.jobId) document.getElementById("apJobFilter").value = String(extra.jobId);
      loadApplications();
    } else if (viewName === "resumes") loadResumes();
    else if (viewName === "shortlisted") loadShortlisted();
    else if (viewName === "interviews") loadInterviews();
    else if (viewName === "messages") loadMessageThreads(extra.studentId || null);
    else if (viewName === "notifications") loadNotifications();
    else if (viewName === "analytics") loadAnalytics();
    else if (viewName === "settings") populateSettingsForm();
  }

  document.querySelectorAll("#sidebarNavList .nav-btn[data-view]").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });
  document.querySelectorAll("[data-jump-view]").forEach((el) => {
    el.addEventListener("click", () => {
      switchView(el.dataset.jumpView, { filterStatus: el.dataset.filter || "" });
    });
  });

  document.getElementById("menuToggleBtn").addEventListener("click", () => {
    document.getElementById("recruiterSidebar").classList.toggle("mobile-open");
  });
  document.getElementById("topCompanyPill").addEventListener("click", () => switchView("company"));
  document.getElementById("topBellBtn").addEventListener("click", () => switchView("notifications"));
  document.getElementById("topProfileBtn").addEventListener("click", () => switchView("settings"));
  document.getElementById("sidebarLogoutBtn").addEventListener("click", logout);
  document.getElementById("settingsLogoutBtn").addEventListener("click", logout);

  // Close modals
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById(btn.dataset.closeModal)?.classList.add("hidden");
    });
  });
  document.querySelectorAll(".modal-backdrop").forEach((bd) => {
    bd.addEventListener("click", (e) => {
      if (e.target === bd) bd.classList.add("hidden");
    });
  });

  function resolveLogoUrl(url) {
    if (!url) return "";
    if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("data:")) return url;
    return `${API_BASE ? `${API_BASE}/frontend/` : ""}${url.replace(/^\/+/, "")}`;
  }

  function applyRecruiterIdentity(rec) {
    if (!rec) return;
    state.recruiter = rec;
    document.getElementById("topCompanyGreeting").textContent = rec.company_name || rec.recruiter_name || "Recruiter";
    document.getElementById("topCompanyName").textContent = rec.company_name || "Company Profile";
    document.getElementById("topRecruiterShortName").textContent = (rec.recruiter_name || "Recruiter").split(" ")[0];

    const miniLogo = document.getElementById("topCompanyMiniLogo");
    const miniFallback = document.getElementById("topCompanyIconFallback");
    const avatar = document.getElementById("topProfileAvatar");
    const resolved = resolveLogoUrl(rec.logo_url);
    if (resolved) {
      miniLogo.src = resolved;
      miniLogo.classList.remove("hidden");
      miniFallback.classList.add("hidden");
      avatar.innerHTML = `<img src="${esc(resolved)}" alt="${esc(rec.company_name)}" />`;
    } else {
      miniLogo.classList.add("hidden");
      miniFallback.classList.remove("hidden");
      avatar.textContent = (rec.recruiter_name || rec.company_name || "R").charAt(0).toUpperCase();
    }
  }

  function statusBadgeHtml(st) {
    const clean = (st || "Pending").trim();
    const key = clean.toLowerCase().replace(/\s+/g, "");
    return `<span class="pill-badge badge-${esc(key)}">${esc(clean)}</span>`;
  }

  function placementScoreLabel(value) {
    const score = Number(value);
    return Number.isFinite(score) && score > 0
      ? `Placement score: ${Math.round(score)}%`
      : "Not scored";
  }

  function setChart(key, canvasId, config) {
    if (state.charts[key]) {
      state.charts[key].destroy();
    }
    const ctx = document.getElementById(canvasId);
    if (!ctx || typeof Chart === "undefined") return;
    state.charts[key] = new Chart(ctx, config);
  }

  function resumeDownloadHref(studentId) {
    return `${API_BASE}/recruiter/resumes/${studentId}/download?token=${encodeURIComponent(token)}`;
  }

  // ---------------- 1. OVERVIEW ---------------- //
  async function loadOverview() {
    try {
      const data = await api("/dashboard/summary");
      state.summary = data;
      applyRecruiterIdentity(data.recruiter);

      const k = data.kpis || {};
      document.getElementById("kpiTotalJobs").textContent = k.total_jobs ?? 0;
      document.getElementById("kpiActiveJobs").textContent = k.active_jobs ?? 0;
      document.getElementById("kpiTotalApps").textContent = k.total_applications ?? 0;
      document.getElementById("kpiPendingApps").textContent = k.pending_applications ?? 0;
      document.getElementById("kpiShortlisted").textContent = k.shortlisted_candidates ?? 0;
      document.getElementById("kpiInterviews").textContent = k.interviews_scheduled ?? 0;
      document.getElementById("kpiSelected").textContent = k.selected_candidates ?? 0;
      document.getElementById("kpiRejected").textContent = k.rejected_applications ?? 0;

      const msgBadge = document.getElementById("sideMsgBadge");
      const notifBadge = document.getElementById("sideNotifBadge");
      const bellBadge = document.getElementById("topBellBadge");
      if (data.unread_messages > 0) { msgBadge.textContent = data.unread_messages; msgBadge.classList.remove("hidden"); }
      else msgBadge.classList.add("hidden");
      if (data.unread_notifications > 0) {
        notifBadge.textContent = data.unread_notifications; notifBadge.classList.remove("hidden");
        bellBadge.textContent = data.unread_notifications; bellBadge.classList.remove("hidden");
      } else {
        notifBadge.classList.add("hidden");
        bellBadge.classList.add("hidden");
      }

      // Donut Chart
      const as = data.application_status || {};
      document.getElementById("ovDonutTotal").textContent = as.total ?? 0;
      const hasApps = (as.total || 0) > 0;
      setChart("ovDonut", "ovStatusDonut", {
        type: "doughnut",
        data: {
          labels: ["Shortlisted", "Rejected", "In Progress", "Selected"],
          datasets: [{
            data: hasApps ? [as.shortlisted, as.rejected, as.in_progress, as.selected] : [0, 0, 0, 0],
            backgroundColor: hasApps ? ["#38bdf8", "#a855f7", "#06b6d4", "#10b981"] : ["rgba(148,163,184,0.22)", "transparent", "transparent", "transparent"],
            borderWidth: 0,
            hoverOffset: 4,
          }],
        },
        options: {
          cutout: "68%",
          plugins: { legend: { display: false }, tooltip: { enabled: hasApps } },
        },
      });
      document.getElementById("ovDonutLegend").innerHTML = [
        { label: "Shortlisted", color: "#38bdf8", pct: as.shortlisted_pct ?? 0, val: as.shortlisted ?? 0 },
        { label: "Rejected", color: "#a855f7", pct: as.rejected_pct ?? 0, val: as.rejected ?? 0 },
        { label: "In Progress", color: "#06b6d4", pct: as.in_progress_pct ?? 0, val: as.in_progress ?? 0 },
        { label: "Selected", color: "#10b981", pct: as.selected_pct ?? 0, val: as.selected ?? 0 },
      ].map((r) => `
        <div class="legend-row">
          <span><span class="legend-dot" style="background:${r.color};"></span>${r.label} (${r.val})</span>
          <strong>${r.pct}%</strong>
        </div>
      `).join("");

      // Recent Jobs
      const rJobsEl = document.getElementById("ovRecentJobsList");
      rJobsEl.innerHTML = (data.recent_jobs || []).slice(0, 4).map((j) => `
        <div class="compact-item">
          <div class="compact-left">
            <div class="mini-icon"><i class="fa-solid fa-code"></i></div>
            <div style="min-width:0;">
              <div class="compact-title">${esc(j.title)}</div>
              <div class="compact-sub">${esc(j.company_name)} &bull; ${esc(j.location || j.work_mode)}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
            ${statusBadgeHtml(j.status_label)}
            <span style="font-size:0.7rem;color:var(--text-muted);">${j.application_count} apps</span>
          </div>
        </div>
      `).join("") || `<p style="font-size:0.82rem;color:var(--text-muted);">No jobs posted yet. Click <strong>Post a Job</strong> to create your first opening.</p>`;

      // Recent Applications
      const rAppsEl = document.getElementById("ovRecentAppsList");
      rAppsEl.innerHTML = (data.recent_applications || []).slice(0, 4).map((a) => `
        <div class="compact-item">
          <div class="compact-left">
            <div class="mini-avatar">${esc((a.student_name || "S").charAt(0).toUpperCase())}</div>
            <div style="min-width:0;">
              <div class="compact-title">${esc(a.student_name)}</div>
              <div class="compact-sub">${esc(a.department || "Not provided")}, ${esc(a.college || "Not provided")} &bull; ${esc(a.job_title)}</div>
            </div>
          </div>
          <button type="button" class="btn-cyan btn-sm" data-view-app-id="${a.id}">View</button>
        </div>
      `).join("") || `<p style="font-size:0.82rem;color:var(--text-muted);">No applications received yet. Discover candidates in <strong>Find Candidates</strong>.</p>`;

      rAppsEl.querySelectorAll("[data-view-app-id]").forEach((b) => {
        b.addEventListener("click", () => {
          const item = (data.recent_applications || []).find((x) => x.id === Number(b.dataset.viewAppId));
          if (item) openApplicationModal(item);
        });
      });

      // Monthly Line Chart
      const mData = data.monthly_analytics || [];
      setChart("ovLine", "ovMonthlyLine", {
        type: "line",
        data: {
          labels: mData.map((m) => m.label),
          datasets: [
            {
              label: "Applications",
              data: mData.map((m) => m.applications),
              borderColor: "#38bdf8",
              backgroundColor: "rgba(56, 189, 248, 0.16)",
              fill: true,
              tension: 0.4,
            },
            {
              label: "Hired",
              data: mData.map((m) => m.hired),
              borderColor: "#c084fc",
              backgroundColor: "rgba(192, 132, 252, 0.16)",
              fill: true,
              tension: 0.4,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { labels: { color: "#cbd5e1", boxWidth: 10, font: { size: 11 } } } },
          scales: {
            x: { ticks: { color: "#94a3b8" }, grid: { color: "rgba(148,163,184,0.08)" } },
            y: { beginAtZero: true, ticks: { color: "#94a3b8", precision: 0 }, grid: { color: "rgba(148,163,184,0.08)" } },
          },
        },
      });

      // Upcoming Interviews
      const ivListEl = document.getElementById("ovUpcomingInterviewsList");
      ivListEl.innerHTML = (data.upcoming_interviews || []).slice(0, 3).map((iv) => `
        <div class="compact-item">
          <div class="compact-left">
            <div class="mini-icon" style="background:${iv.mode === "Online" ? "linear-gradient(135deg,#059669,#10b981)" : "linear-gradient(135deg,#2563eb,#4f46e5)"};">
              <i class="fa-solid ${iv.mode === "Online" ? "fa-video" : "fa-building"}"></i>
            </div>
            <div style="min-width:0;">
              <div class="compact-title">${esc(iv.interview_date)} &bull; ${esc(iv.interview_time)} (${esc(iv.student_name)})</div>
              <div class="compact-sub">${esc(iv.mode)} &bull; ${esc(iv.round_name)}</div>
            </div>
          </div>
          ${iv.mode === "Online" && iv.meeting_link
            ? `<a href="${esc(iv.meeting_link)}" target="_blank" rel="noopener" class="btn-cyan btn-sm" style="text-decoration:none;">Join</a>`
            : `<button type="button" class="btn-outline btn-sm" data-jump-view="interviews">View</button>`}
        </div>
      `).join("") || `<p style="font-size:0.82rem;color:var(--text-muted);">No upcoming interviews scheduled yet.</p>`;

      ivListEl.querySelectorAll("[data-jump-view]").forEach((el) => {
        el.addEventListener("click", () => switchView(el.dataset.jumpView));
      });
    } catch (err) {
      showToast(err.message, true);
    }
  }

  // ---------------- 2. COMPANY PROFILE ---------------- //
  function populateCompanyForm() {
    const r = state.recruiter || {};
    document.getElementById("cpHeaderName").textContent = r.company_name || "Your Company";
    document.getElementById("cpCompanyName").value = r.company_name || "";
    document.getElementById("cpIndustry").value = r.industry || "";
    document.getElementById("cpWebsite").value = r.website || "";
    document.getElementById("cpLocation").value = r.company_location || "";
    document.getElementById("cpEmail").value = r.company_email || r.email || "";
    document.getElementById("cpLogoUrl").value = r.logo_url || "";
    document.getElementById("cpDescription").value = r.company_description || "";

    const prev = document.getElementById("cpLogoPreview");
    const resolved = resolveLogoUrl(r.logo_url);
    prev.innerHTML = resolved ? `<img src="${esc(resolved)}" alt="Company Logo" />` : `<i class="fa-solid fa-building"></i>`;
  }

  document.getElementById("cpUploadLogoBtn").addEventListener("click", () => {
    document.getElementById("cpLogoFileInput").click();
  });
  document.getElementById("cpLogoFileInput").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await api("/company/logo", { method: "POST", body: fd });
      applyRecruiterIdentity(res.recruiter);
      populateCompanyForm();
      showToast("Company logo uploaded!");
    } catch (err) {
      showToast(err.message, true);
    }
  });

  document.getElementById("companyProfileForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const res = await api("/company", {
        method: "PUT",
        body: JSON.stringify({
          company_name: document.getElementById("cpCompanyName").value.trim(),
          industry: document.getElementById("cpIndustry").value.trim(),
          website: document.getElementById("cpWebsite").value.trim(),
          company_location: document.getElementById("cpLocation").value.trim(),
          company_email: document.getElementById("cpEmail").value.trim(),
          logo_url: document.getElementById("cpLogoUrl").value.trim(),
          company_description: document.getElementById("cpDescription").value.trim(),
        }),
      });
      applyRecruiterIdentity(res.recruiter);
      populateCompanyForm();
      showToast("Company profile saved to MySQL!");
    } catch (err) {
      showToast(err.message, true);
    }
  });

  // ---------------- 3. POST A JOB ---------------- //
  function preparePostJobForm() {
    const cInput = document.getElementById("pjCompany");
    const lInput = document.getElementById("pjLocation");
    if (state.recruiter) {
      if (!cInput.value) cInput.value = state.recruiter.company_name || "";
      if (!lInput.value) lInput.value = state.recruiter.company_location || "";
    }
  }

  document.getElementById("postJobForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      await api("/jobs", {
        method: "POST",
        body: JSON.stringify({
          title: document.getElementById("pjTitle").value.trim(),
          company_name: document.getElementById("pjCompany").value.trim(),
          job_category: document.getElementById("pjCategory").value,
          required_skills: document.getElementById("pjSkills").value.trim(),
          qualification: document.getElementById("pjQualification").value.trim(),
          experience_level: document.getElementById("pjExperience").value.trim(),
          salary_package: document.getElementById("pjSalary").value.trim(),
          location: document.getElementById("pjLocation").value.trim(),
          job_type: document.getElementById("pjType").value,
          vacancies: Number(document.getElementById("pjVacancies").value || 1),
          deadline: document.getElementById("pjDeadline").value,
          work_mode: document.getElementById("pjWorkMode").value,
          description: document.getElementById("pjDescription").value.trim(),
        }),
      });
      e.target.reset();
      preparePostJobForm();
      showToast("Job published successfully!");
      switchView("manage-jobs");
    } catch (err) {
      showToast(err.message, true);
    }
  });

  // ---------------- 4. MANAGE JOBS ---------------- //
  async function loadManageJobs() {
    try {
      const params = new URLSearchParams({
        search: document.getElementById("mjSearch").value.trim(),
        status: document.getElementById("mjStatusFilter").value,
        work_mode: document.getElementById("mjModeFilter").value,
        job_type: document.getElementById("mjTypeFilter").value,
      });
      const res = await api(`/jobs?${params.toString()}`);
      state.jobs = res.jobs || [];
      const tbody = document.getElementById("manageJobsTbody");
      tbody.innerHTML = state.jobs.map((j) => `
        <tr>
          <td><strong>${esc(j.title)}</strong><div style="font-size:0.74rem;color:var(--text-muted);">${esc(j.job_category || "Category not provided")} &bull; ${esc(j.salary_package || "Salary not provided")}</div></td>
          <td>${esc(j.location)} <span style="color:#67e8f9;font-size:0.75rem;">(${esc(j.work_mode)})</span></td>
          <td>${esc(j.job_type)}</td>
          <td>${fmtDate(j.created_at)}</td>
          <td><strong>${j.application_count}</strong></td>
          <td>${statusBadgeHtml(j.status_label)}</td>
          <td>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn-outline btn-sm" data-edit-job="${j.id}"><i class="fa-solid fa-pen"></i> Edit</button>
              <button type="button" class="btn-cyan btn-sm" data-view-job-apps="${j.id}"><i class="fa-solid fa-users"></i> Apps</button>
              <button type="button" class="btn-outline btn-sm" data-toggle-job="${j.id}" data-next-active="${j.is_active === 1 ? 0 : 1}">
                ${j.is_active === 1 ? "Close" : "Reopen"}
              </button>
              <button type="button" class="btn-outline btn-sm btn-danger-outline" data-delete-job="${j.id}"><i class="fa-solid fa-trash"></i></button>
            </div>
          </td>
        </tr>
      `).join("") || `<tr><td colspan="7" style="text-align:center;color:var(--text-muted);padding:24px;">No matching jobs found.</td></tr>`;

      tbody.querySelectorAll("[data-edit-job]").forEach((b) => {
        b.addEventListener("click", () => openEditJobModal(Number(b.dataset.editJob)));
      });
      tbody.querySelectorAll("[data-view-job-apps]").forEach((b) => {
        b.addEventListener("click", () => switchView("applications", { jobId: b.dataset.viewJobApps }));
      });
      tbody.querySelectorAll("[data-toggle-job]").forEach((b) => {
        b.addEventListener("click", async () => {
          try {
            const resToggle = await api(`/jobs/${b.dataset.toggleJob}/status`, {
              method: "PATCH",
              body: JSON.stringify({ is_active: Number(b.dataset.nextActive) }),
            });
            showToast(resToggle.message);
            loadManageJobs();
          } catch (err) { showToast(err.message, true); }
        });
      });
      tbody.querySelectorAll("[data-delete-job]").forEach((b) => {
        b.addEventListener("click", async () => {
          if (!window.confirm("Delete this job posting and its associated links permanently?")) return;
          try {
            await api(`/jobs/${b.dataset.deleteJob}`, { method: "DELETE" });
            showToast("Job deleted.");
            loadManageJobs();
          } catch (err) { showToast(err.message, true); }
        });
      });
    } catch (err) {
      showToast(err.message, true);
    }
  }

  ["mjSearch", "mjStatusFilter", "mjModeFilter", "mjTypeFilter"].forEach((id) => {
    document.getElementById(id)?.addEventListener("input", loadManageJobs);
    document.getElementById(id)?.addEventListener("change", loadManageJobs);
  });

  function openEditJobModal(jobId) {
    const j = state.jobs.find((x) => x.id === jobId);
    if (!j) return;
    document.getElementById("ejId").value = j.id;
    document.getElementById("ejTitle").value = j.title;
    document.getElementById("ejLocation").value = j.location;
    document.getElementById("ejCategory").value = j.job_category;
    document.getElementById("ejSkills").value = (j.required_skills || []).join(", ");
    document.getElementById("ejSalary").value = j.salary_package;
    document.getElementById("ejType").value = j.job_type;
    document.getElementById("ejWorkMode").value = j.work_mode;
    document.getElementById("ejVacancies").value = j.vacancies;
    document.getElementById("ejExperience").value = j.experience_level;
    document.getElementById("ejDeadline").value = j.deadline;
    document.getElementById("ejQualification").value = j.qualification;
    document.getElementById("ejDescription").value = j.description;
    document.getElementById("editJobModal").classList.remove("hidden");
  }

  document.getElementById("editJobForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = document.getElementById("ejId").value;
    try {
      await api(`/jobs/${id}`, {
        method: "PUT",
        body: JSON.stringify({
          title: document.getElementById("ejTitle").value.trim(),
          location: document.getElementById("ejLocation").value.trim(),
          job_category: document.getElementById("ejCategory").value.trim(),
          required_skills: document.getElementById("ejSkills").value.trim(),
          salary_package: document.getElementById("ejSalary").value.trim(),
          job_type: document.getElementById("ejType").value,
          work_mode: document.getElementById("ejWorkMode").value,
          vacancies: Number(document.getElementById("ejVacancies").value || 1),
          experience_level: document.getElementById("ejExperience").value.trim(),
          deadline: document.getElementById("ejDeadline").value.trim(),
          qualification: document.getElementById("ejQualification").value.trim(),
          description: document.getElementById("ejDescription").value.trim(),
        }),
      });
      document.getElementById("editJobModal").classList.add("hidden");
      showToast("Job updated successfully!");
      loadManageJobs();
    } catch (err) {
      showToast(err.message, true);
    }
  });

  // ---------------- 5. FIND CANDIDATES ---------------- //
  async function populateJobDropdowns() {
    if (!state.jobs.length) {
      const jRes = await api("/jobs");
      state.jobs = jRes.jobs || [];
    }
    const opts = state.jobs.map((j) => `<option value="${j.id}">${esc(j.title)}</option>`).join("");
    const fcSel = document.getElementById("fcShortlistJobSelect");
    if (fcSel) fcSel.innerHTML = `<option value="">Talent Pool (No Specific Job)</option>${opts}`;

    ["apJobFilter", "rmJobFilter", "slJobFilter"].forEach((id) => {
      const sel = document.getElementById(id);
      if (!sel) return;
      const cur = sel.value;
      sel.innerHTML = `<option value="">All Jobs</option>${opts}`;
      if (cur) sel.value = cur;
    });
  }

  async function loadCandidates() {
    try {
      await populateJobDropdowns();
      const params = new URLSearchParams({
        name: document.getElementById("fcName").value.trim(),
        skills: document.getElementById("fcSkills").value.trim(),
        education: document.getElementById("fcEducation").value.trim(),
        department: document.getElementById("fcDepartment").value.trim(),
        graduation_year: document.getElementById("fcGradYear").value.trim(),
        experience: document.getElementById("fcExperience").value.trim(),
      });
      const cgpaVal = document.getElementById("fcMinCgpa").value.trim();
      if (cgpaVal) params.set("min_cgpa", cgpaVal);

      const res = await api(`/candidates?${params.toString()}`);
      state.candidates = res.candidates || [];
      const grid = document.getElementById("candidatesGrid");
      grid.innerHTML = state.candidates.map((c) => `
        <article class="cand-card">
          <div>
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
              <div class="mini-avatar" style="width:44px;height:44px;font-size:1rem;">${c.avatar_url ? `<img src="${esc(resolveLogoUrl(c.avatar_url))}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%;" />` : esc((c.full_name || "S").charAt(0).toUpperCase())}</div>
              <div style="min-width:0;flex:1;">
                <div style="font-weight:800;font-size:0.95rem;">${esc(c.full_name)}</div>
                <div style="font-size:0.74rem;color:var(--text-muted);">${esc(c.department || "Not provided")} &bull; ${esc(c.year || "Not provided")} &bull; ${esc(c.college || "Not provided")}</div>
              </div>
              <span class="pill-badge badge-shortlisted">${c.placement_score ? `Placement score: ${Math.round(c.placement_score)}%` : "Not scored"}</span>
            </div>
            <div style="font-size:0.76rem;color:#cbd5e1;margin-bottom:8px;">
              <strong>Domain:</strong> ${esc(c.preferred_domain || "Not provided")} &bull;
              <strong>CGPA:</strong> ${c.cgpa ?? "N/A"} &bull;
              <strong>Exp:</strong> ${esc(c.experience || "Not provided")}
            </div>
            <div class="skill-chips" style="margin-bottom:8px;">
              ${(c.skills || []).slice(0, 6).map((s) => `<span class="skill-chip">${esc(s)}</span>`).join("")}
            </div>
            ${c.projects && c.projects.length ? `<div style="font-size:0.74rem;color:#94a3b8;"><strong>Projects:</strong> ${esc(c.projects.slice(0, 2).join(", "))}</div>` : ""}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;padding-top:10px;border-top:1px solid rgba(148,163,184,0.12);">
            <button type="button" class="btn-outline btn-sm" data-cand-view="${c.id}"><i class="fa-solid fa-eye"></i> View Profile</button>
            <button type="button" class="btn-cyan btn-sm" data-cand-shortlist="${c.id}"><i class="fa-solid fa-star"></i> Shortlist</button>
            ${c.has_resume ? `<a href="${resumeDownloadHref(c.id)}" target="_blank" rel="noopener" class="btn-outline btn-sm" style="text-decoration:none;"><i class="fa-solid fa-download"></i> Resume</a>` : `<span class="btn-outline btn-sm" aria-label="Resume not provided">Resume not provided</span>`}
            <button type="button" class="btn-outline btn-sm" data-cand-msg="${c.id}"><i class="fa-solid fa-envelope"></i></button>
          </div>
        </article>
      `).join("") || `<div class="glass-card span-full" style="grid-column:1/-1;text-align:center;color:var(--text-muted);">No students match the selected filters.</div>`;

      grid.querySelectorAll("[data-cand-view]").forEach((b) => {
        b.addEventListener("click", () => openCandidateProfileModal(Number(b.dataset.candView)));
      });
      grid.querySelectorAll("[data-cand-shortlist]").forEach((b) => {
        b.addEventListener("click", async () => {
          const jobId = document.getElementById("fcShortlistJobSelect").value;
          try {
            const r = await api("/shortlisted", {
              method: "POST",
              body: JSON.stringify({ student_id: Number(b.dataset.candShortlist), job_id: jobId ? Number(jobId) : null }),
            });
            showToast(r.message);
          } catch (err) { showToast(err.message, true); }
        });
      });
      grid.querySelectorAll("[data-cand-msg]").forEach((b) => {
        b.addEventListener("click", () => switchView("messages", { studentId: Number(b.dataset.candMsg) }));
      });
    } catch (err) {
      showToast(err.message, true);
    }
  }

  document.getElementById("fcSearchBtn").addEventListener("click", loadCandidates);
  ["fcName", "fcSkills", "fcEducation", "fcDepartment", "fcGradYear", "fcMinCgpa", "fcExperience"].forEach((id) => {
    document.getElementById(id)?.addEventListener("keydown", (e) => { if (e.key === "Enter") loadCandidates(); });
  });

  async function openCandidateProfileModal(studentId) {
    try {
      const res = await api(`/candidates/${studentId}`);
      const c = res.candidate;
      document.getElementById("detailModalTitle").textContent = `${c.full_name} — Candidate Profile`;
      document.getElementById("detailModalBody").innerHTML = `
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:14px;">
          <div>
            <div style="font-size:1.1rem;font-weight:800;">${esc(c.full_name)}</div>
            <div style="font-size:0.82rem;color:var(--text-muted);">${esc(c.email)} &bull; ${esc(c.phone || "No phone")}</div>
            <div style="font-size:0.82rem;color:#cbd5e1;margin-top:4px;">${esc(c.college)} &bull; ${esc(c.department)} (${esc(c.year)}) &bull; CGPA: ${c.cgpa ?? "N/A"}</div>
          </div>
          <div style="text-align:right;">
            <span class="pill-badge badge-shortlisted">${esc(placementScoreLabel(c.placement_score))}</span>
            <div style="font-size:0.76rem;color:var(--text-muted);margin-top:4px;">XP: ${c.xp} &bull; Streak: ${c.streak}d</div>
          </div>
        </div>
        <p style="font-size:0.85rem;color:#e2e8f0;margin-bottom:12px;">${esc(c.bio || c.career_goal || "No bio added.")}</p>
        <div style="margin-bottom:12px;"><strong>Skills:</strong><div class="skill-chips" style="margin-top:6px;">${(c.skills || []).map((s) => `<span class="skill-chip">${esc(s)}</span>`).join("")}</div></div>
        <div style="margin-bottom:14px;font-size:0.82rem;"><strong>GitHub:</strong> ${c.github_url ? `<a href="${esc(c.github_url)}" target="_blank" style="color:#38bdf8;">${esc(c.github_url)}</a>` : "N/A"} &nbsp;|&nbsp; <strong>LinkedIn:</strong> ${c.linkedin_url ? `<a href="${esc(c.linkedin_url)}" target="_blank" style="color:#38bdf8;">${esc(c.linkedin_url)}</a>` : "N/A"}</div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;padding-top:12px;border-top:1px solid rgba(148,163,184,0.16);">
          ${c.has_resume ? `<a href="${resumeDownloadHref(c.id)}" target="_blank" rel="noopener" class="btn-grad" style="text-decoration:none;"><i class="fa-solid fa-download"></i> Download Resume</a>` : `<span class="btn-outline">Resume not provided</span>`}
          <button type="button" class="btn-cyan" id="modalShortlistBtn"><i class="fa-solid fa-star"></i> Shortlist Candidate</button>
          <button type="button" class="btn-outline" id="modalScheduleBtn"><i class="fa-solid fa-calendar-plus"></i> Schedule Interview</button>
          <button type="button" class="btn-outline" id="modalMessageBtn"><i class="fa-solid fa-envelope"></i> Send Message</button>
        </div>
      `;
      document.getElementById("modalShortlistBtn").addEventListener("click", async () => {
        try {
          const r = await api("/shortlisted", { method: "POST", body: JSON.stringify({ student_id: c.id }) });
          showToast(r.message);
        } catch (err) { showToast(err.message, true); }
      });
      document.getElementById("modalScheduleBtn").addEventListener("click", () => {
        document.getElementById("detailModal").classList.add("hidden");
        openScheduleModal({ student_id: c.id });
      });
      document.getElementById("modalMessageBtn").addEventListener("click", () => {
        document.getElementById("detailModal").classList.add("hidden");
        switchView("messages", { studentId: c.id });
      });
      document.getElementById("detailModal").classList.remove("hidden");
    } catch (err) {
      showToast(err.message, true);
    }
  }

  // ---------------- 6. STUDENT APPLICATIONS ---------------- //
  async function loadApplications() {
    try {
      await populateJobDropdowns();
      const params = new URLSearchParams({
        search: document.getElementById("apSearch").value.trim(),
        status: document.getElementById("apStatusFilter").value,
      });
      const jobVal = document.getElementById("apJobFilter").value;
      if (jobVal) params.set("job_id", jobVal);

      const res = await api(`/applications?${params.toString()}`);
      state.applications = res.applications || [];
      const tbody = document.getElementById("applicationsTbody");
      tbody.innerHTML = state.applications.map((a) => `
        <tr>
          <td><strong>${esc(a.student_name)}</strong><div style="font-size:0.72rem;color:var(--text-muted);">${esc(a.department)} &bull; ${esc(a.college)}</div></td>
          <td>${esc(a.job_title)}</td>
          <td>${esc(a.email)}</td>
          <td><div class="skill-chips">${(a.skills || []).slice(0, 3).map((s) => `<span class="skill-chip">${esc(s)}</span>`).join("")}</div></td>
          <td>${a.has_resume ? `<a href="${resumeDownloadHref(a.student_id)}" target="_blank" rel="noopener" class="btn-outline btn-sm" style="text-decoration:none;"><i class="fa-solid fa-download"></i> Resume</a>` : "Not provided"}</td>
          <td>${fmtDate(a.applied_at)}</td>
          <td>${statusBadgeHtml(a.status)}</td>
          <td>
            <div style="display:flex;gap:5px;flex-wrap:wrap;">
              <button type="button" class="btn-outline btn-sm" data-app-view="${a.id}">View</button>
              <button type="button" class="btn-cyan btn-sm" data-app-act="${a.id}" data-act="Shortlisted">Shortlist</button>
              <button type="button" class="btn-outline btn-sm" data-app-iv="${a.id}">Interview</button>
              <button type="button" class="btn-outline btn-sm btn-green-outline" data-app-act="${a.id}" data-act="Selected">Select</button>
              <button type="button" class="btn-outline btn-sm btn-danger-outline" data-app-act="${a.id}" data-act="Rejected">Reject</button>
            </div>
          </td>
        </tr>
      `).join("") || `<tr><td colspan="8" style="text-align:center;color:var(--text-muted);padding:24px;">No student applications found matching filters.</td></tr>`;

      tbody.querySelectorAll("[data-app-view]").forEach((b) => {
        b.addEventListener("click", () => {
          const item = state.applications.find((x) => x.id === Number(b.dataset.appView));
          if (item) openApplicationModal(item);
        });
      });
      tbody.querySelectorAll("[data-app-act]").forEach((b) => {
        b.addEventListener("click", () => updateAppStatus(Number(b.dataset.appAct), b.dataset.act));
      });
      tbody.querySelectorAll("[data-app-iv]").forEach((b) => {
        b.addEventListener("click", () => {
          const item = state.applications.find((x) => x.id === Number(b.dataset.appIv));
          if (item) openScheduleModal({ student_id: item.student_id, job_id: item.job_id, application_id: item.id });
        });
      });
    } catch (err) {
      showToast(err.message, true);
    }
  }

  async function updateAppStatus(appId, status) {
    try {
      const res = await api(`/applications/${appId}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      showToast(res.message);
      loadApplications();
    } catch (err) {
      showToast(err.message, true);
    }
  }

  function openApplicationModal(a) {
    document.getElementById("detailModalTitle").textContent = `Application: ${a.student_name}`;
    document.getElementById("detailModalBody").innerHTML = `
      <p style="font-size:0.86rem;margin-bottom:8px;"><strong>Applied Position:</strong> ${esc(a.job_title)} &nbsp;&bull;&nbsp; <strong>Status:</strong> ${statusBadgeHtml(a.status)}</p>
      <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:12px;">${esc(a.email)} &bull; ${esc(a.college)} &bull; ${esc(a.department)} (${esc(a.year)}) &bull; Applied: ${fmtDate(a.applied_at)}</p>
      <div style="margin-bottom:12px;"><strong>Skills:</strong><div class="skill-chips" style="margin-top:6px;">${(a.skills || []).map((s) => `<span class="skill-chip">${esc(s)}</span>`).join("")}</div></div>
      ${a.cover_note ? `<div style="margin-bottom:12px;padding:10px;border-radius:10px;background:rgba(15,23,58,0.75);font-size:0.82rem;"><strong>Cover Note:</strong> ${esc(a.cover_note)}</div>` : ""}
      <div style="display:flex;gap:8px;flex-wrap:wrap;padding-top:12px;border-top:1px solid rgba(148,163,184,0.16);">
        ${a.has_resume ? `<a href="${resumeDownloadHref(a.student_id)}" target="_blank" rel="noopener" class="btn-outline" style="text-decoration:none;"><i class="fa-solid fa-download"></i> Download Resume</a>` : `<span class="btn-outline">Resume not provided</span>`}
        <button type="button" class="btn-cyan" onclick="window.__appQuickAct(${a.id}, 'Shortlisted')">Shortlist</button>
        <button type="button" class="btn-grad" id="appModalIvBtn">Move to Interview</button>
        <button type="button" class="btn-outline btn-green-outline" onclick="window.__appQuickAct(${a.id}, 'Selected')">Select</button>
        <button type="button" class="btn-outline btn-danger-outline" onclick="window.__appQuickAct(${a.id}, 'Rejected')">Reject</button>
      </div>
    `;
    window.__appQuickAct = async (id, st) => {
      await updateAppStatus(id, st);
      document.getElementById("detailModal").classList.add("hidden");
    };
    document.getElementById("appModalIvBtn").addEventListener("click", () => {
      document.getElementById("detailModal").classList.add("hidden");
      openScheduleModal({ student_id: a.student_id, job_id: a.job_id, application_id: a.id });
    });
    document.getElementById("detailModal").classList.remove("hidden");
  }

  ["apSearch", "apJobFilter", "apStatusFilter"].forEach((id) => {
    document.getElementById(id)?.addEventListener("input", loadApplications);
    document.getElementById(id)?.addEventListener("change", loadApplications);
  });

  // ---------------- 7. RESUME MANAGEMENT ---------------- //
  async function loadResumes() {
    try {
      await populateJobDropdowns();
      const params = new URLSearchParams({ search: document.getElementById("rmSearch").value.trim() });
      const jv = document.getElementById("rmJobFilter").value;
      if (jv) params.set("job_id", jv);

      const res = await api(`/resumes?${params.toString()}`);
      state.resumes = res.resumes || [];
      const grid = document.getElementById("resumesGrid");
      grid.innerHTML = state.resumes.map((r) => `
        <article class="cand-card">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:8px;">
              <div>
                <div style="font-weight:800;font-size:0.94rem;">${esc(r.student_name)}</div>
                <div style="font-size:0.74rem;color:var(--text-muted);">${esc(r.department)} &bull; ${esc(r.college)}</div>
              </div>
              <span class="pill-badge badge-shortlisted">${esc(placementScoreLabel(r.placement_score))}</span>
            </div>
            <div class="skill-chips" style="margin-bottom:8px;">${(r.skills || []).slice(0, 5).map((s) => `<span class="skill-chip">${esc(s)}</span>`).join("")}</div>
            <div style="font-size:0.74rem;color:#94a3b8;">${r.applications.length ? `Applied to: ${esc(r.applications.map((a) => a.job_title).join(", "))}` : "Saved student resume"}</div>
          </div>
          <div style="display:flex;gap:8px;padding-top:10px;border-top:1px solid rgba(148,163,184,0.12);">
            <button type="button" class="btn-outline btn-sm" data-res-preview="${r.student_id}"><i class="fa-solid fa-eye"></i> Preview</button>
            <a href="${resumeDownloadHref(r.student_id)}" target="_blank" class="btn-cyan btn-sm" style="text-decoration:none;"><i class="fa-solid fa-download"></i> Download</a>
          </div>
        </article>
      `).join("") || `<p style="color:var(--text-muted);">No resumes found.</p>`;

      grid.querySelectorAll("[data-res-preview]").forEach((b) => {
        b.addEventListener("click", () => openCandidateProfileModal(Number(b.dataset.resPreview)));
      });
    } catch (err) {
      showToast(err.message, true);
    }
  }
  document.getElementById("rmSearch").addEventListener("input", loadResumes);
  document.getElementById("rmJobFilter").addEventListener("change", loadResumes);
  document.getElementById("rmRefreshBtn").addEventListener("click", loadResumes);

  // ---------------- 8. SHORTLISTED CANDIDATES ---------------- //
  async function loadShortlisted() {
    try {
      await populateJobDropdowns();
      const params = new URLSearchParams({ search: document.getElementById("slSearch").value.trim() });
      const jv = document.getElementById("slJobFilter").value;
      if (jv) params.set("job_id", jv);

      const res = await api(`/shortlisted?${params.toString()}`);
      state.shortlisted = res.shortlisted || [];
      const tbody = document.getElementById("shortlistedTbody");
      tbody.innerHTML = state.shortlisted.map((s) => `
        <tr>
          <td><strong>${esc(s.student_name)}</strong><div style="font-size:0.73rem;color:var(--text-muted);">${esc(s.email)} &bull; ${esc(s.department)}</div></td>
          <td>${esc(s.job_title)}</td>
          <td><div class="skill-chips">${(s.skills || []).slice(0, 3).map((sk) => `<span class="skill-chip">${esc(sk)}</span>`).join("")}</div></td>
          <td>${s.has_resume ? `<a href="${resumeDownloadHref(s.student_id)}" target="_blank" rel="noopener" class="btn-outline btn-sm" style="text-decoration:none;"><i class="fa-solid fa-download"></i> Resume</a>` : "Not provided"}</td>
          <td>${fmtDate(s.shortlisted_at)}</td>
          <td>${statusBadgeHtml(s.interview_status)}</td>
          <td>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn-grad btn-sm" data-sl-iv="${s.student_id}" data-sl-job="${s.job_id || ""}" data-sl-app="${s.application_id || ""}">Schedule Interview</button>
              <button type="button" class="btn-outline btn-sm" data-sl-msg="${s.student_id}"><i class="fa-solid fa-envelope"></i></button>
              <button type="button" class="btn-outline btn-sm btn-danger-outline" data-sl-del="${s.id}"><i class="fa-solid fa-xmark"></i></button>
            </div>
          </td>
        </tr>
      `).join("") || `<tr><td colspan="7" style="text-align:center;color:var(--text-muted);padding:24px;">No shortlisted candidates yet.</td></tr>`;

      tbody.querySelectorAll("[data-sl-iv]").forEach((b) => {
        b.addEventListener("click", () => openScheduleModal({
          student_id: Number(b.dataset.slIv),
          job_id: b.dataset.slJob ? Number(b.dataset.slJob) : null,
          application_id: b.dataset.slApp ? Number(b.dataset.slApp) : null,
        }));
      });
      tbody.querySelectorAll("[data-sl-msg]").forEach((b) => {
        b.addEventListener("click", () => switchView("messages", { studentId: Number(b.dataset.slMsg) }));
      });
      tbody.querySelectorAll("[data-sl-del]").forEach((b) => {
        b.addEventListener("click", async () => {
          try {
            await api(`/shortlisted/${b.dataset.slDel}`, { method: "DELETE" });
            showToast("Removed from shortlist.");
            loadShortlisted();
          } catch (err) { showToast(err.message, true); }
        });
      });
    } catch (err) {
      showToast(err.message, true);
    }
  }
  document.getElementById("slSearch").addEventListener("input", loadShortlisted);
  document.getElementById("slJobFilter").addEventListener("change", loadShortlisted);

  // ---------------- 9. INTERVIEW MANAGEMENT ---------------- //
  async function openScheduleModal(preset = {}) {
    try {
      if (!state.candidates.length) {
        const cRes = await api("/candidates");
        state.candidates = cRes.candidates || [];
      }
      if (!state.jobs.length) {
        const jRes = await api("/jobs");
        state.jobs = jRes.jobs || [];
      }
      const scStu = document.getElementById("scStudentSelect");
      scStu.innerHTML = state.candidates.map((c) => `<option value="${c.id}">${esc(c.full_name)} (${esc(c.email)})</option>`).join("");
      if (preset.student_id) scStu.value = String(preset.student_id);

      const scJob = document.getElementById("scJobSelect");
      scJob.innerHTML = `<option value="">General Recruitment Interview</option>` + state.jobs.map((j) => `<option value="${j.id}">${esc(j.title)}</option>`).join("");
      if (preset.job_id) scJob.value = String(preset.job_id);
      document.getElementById("scheduleInterviewForm").dataset.appId = preset.application_id ? String(preset.application_id) : "";

      document.getElementById("scheduleModal").classList.remove("hidden");
    } catch (err) {
      showToast(err.message, true);
    }
  }

  document.getElementById("scMode").addEventListener("change", (e) => {
    const isOnline = e.target.value === "Online";
    document.getElementById("scLinkWrap").classList.toggle("hidden", !isOnline);
    document.getElementById("scVenueWrap").classList.toggle("hidden", isOnline);
  });
  document.getElementById("ivOpenModalBtn").addEventListener("click", () => openScheduleModal());
  document.getElementById("qaScheduleInterviewBtn").addEventListener("click", () => openScheduleModal());

  document.getElementById("scheduleInterviewForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const appIdStr = e.target.dataset.appId;
    try {
      const res = await api("/interviews", {
        method: "POST",
        body: JSON.stringify({
          student_id: Number(document.getElementById("scStudentSelect").value),
          job_id: document.getElementById("scJobSelect").value ? Number(document.getElementById("scJobSelect").value) : null,
          application_id: appIdStr ? Number(appIdStr) : null,
          interview_date: document.getElementById("scDate").value,
          interview_time: document.getElementById("scTime").value,
          mode: document.getElementById("scMode").value,
          round_name: document.getElementById("scRound").value,
          meeting_link: document.getElementById("scLink").value.trim(),
          venue: document.getElementById("scVenue").value.trim(),
          notes: document.getElementById("scNotes").value.trim(),
          status: "Scheduled",
        }),
      });
      document.getElementById("scheduleModal").classList.add("hidden");
      e.target.reset();
      e.target.dataset.appId = "";
      document.getElementById("scLinkWrap").classList.remove("hidden");
      document.getElementById("scVenueWrap").classList.add("hidden");
      showToast(res.message);
      loadInterviews();
    } catch (err) {
      showToast(err.message, true);
    }
  });

  async function loadInterviews() {
    try {
      const params = new URLSearchParams({
        search: document.getElementById("ivSearch").value.trim(),
        status: document.getElementById("ivStatusFilter").value,
        mode: document.getElementById("ivModeFilter").value,
      });
      const res = await api(`/interviews?${params.toString()}`);
      state.interviews = res.interviews || [];
      const tbody = document.getElementById("interviewsTbody");
      tbody.innerHTML = state.interviews.map((iv) => `
        <tr>
          <td><strong>${esc(iv.student_name)}</strong><div style="font-size:0.72rem;color:var(--text-muted);">${esc(iv.student_email)}</div></td>
          <td>${esc(iv.job_title)}<div style="font-size:0.74rem;color:#c084fc;">${esc(iv.round_name)}</div></td>
          <td><strong>${esc(iv.interview_date)}</strong><div style="font-size:0.74rem;color:var(--text-muted);">${esc(iv.interview_time)}</div></td>
          <td><span class="pill-badge ${iv.mode === "Online" ? "badge-shortlisted" : "badge-pending"}">${esc(iv.mode)}</span></td>
          <td>
            ${iv.mode === "Online"
              ? (iv.meeting_link ? `<a href="${esc(iv.meeting_link)}" target="_blank" rel="noopener" style="color:#38bdf8;">Join Link</a>` : "Link not provided")
              : esc(iv.venue || "Venue not provided")}
          </td>
          <td>${statusBadgeHtml(iv.status)}</td>
          <td>
            <select class="field-ctrl" style="padding:5px 8px;width:auto;font-size:0.76rem;" data-iv-status="${iv.id}">
              ${["Scheduled", "Completed", "Rescheduled", "Selected", "Cancelled"].map((st) =>
                `<option value="${st}" ${iv.status === st ? "selected" : ""}>${st}</option>`
              ).join("")}
            </select>
          </td>
        </tr>
      `).join("") || `<tr><td colspan="7" style="text-align:center;color:var(--text-muted);padding:24px;">No interviews scheduled yet.</td></tr>`;

      tbody.querySelectorAll("[data-iv-status]").forEach((sel) => {
        sel.addEventListener("change", async () => {
          try {
            await api(`/interviews/${sel.dataset.ivStatus}`, {
              method: "PATCH",
              body: JSON.stringify({ status: sel.value }),
            });
            showToast(`Interview status updated to ${sel.value}`);
            loadInterviews();
          } catch (err) { showToast(err.message, true); }
        });
      });
    } catch (err) {
      showToast(err.message, true);
    }
  }
  ["ivSearch", "ivStatusFilter", "ivModeFilter"].forEach((id) => {
    document.getElementById(id)?.addEventListener("input", loadInterviews);
    document.getElementById(id)?.addEventListener("change", loadInterviews);
  });

  // ---------------- 10. MESSAGES ---------------- //
  async function loadMessageThreads(openStudentId = null) {
    try {
      const res = await api("/messages/threads");
      const threads = res.threads || [];
      const students = res.students || [];

      document.getElementById("msgStartStudentSelect").innerHTML = students
        .map((s) => `<option value="${s.id}">${esc(s.full_name)} (${esc(s.department || "Not provided")})</option>`)
        .join("");

      const listEl = document.getElementById("chatThreadsList");
      listEl.innerHTML = threads.map((t) => `
        <div class="thread-item ${state.activeChatStudentId === t.student_id ? "active" : ""}" data-thread-stu="${t.student_id}">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:0.86rem;">${esc(t.student_name)}</strong>
            ${t.unread_count > 0 ? `<span class="nav-badge">${t.unread_count}</span>` : ""}
          </div>
          <div style="font-size:0.74rem;color:var(--text-muted);margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
            ${esc(t.last_message)}
          </div>
        </div>
      `).join("") || `<p style="font-size:0.8rem;color:var(--text-muted);padding:10px;">No active chats yet. Pick a student above and click Open Chat.</p>`;

      listEl.querySelectorAll("[data-thread-stu]").forEach((el) => {
        el.addEventListener("click", () => openChatThread(Number(el.dataset.threadStu)));
      });

      const targetStu = openStudentId || state.activeChatStudentId || (threads[0]?.student_id ?? null);
      if (targetStu) openChatThread(targetStu);
    } catch (err) {
      showToast(err.message, true);
    }
  }

  document.getElementById("msgStartChatBtn").addEventListener("click", () => {
    const id = Number(document.getElementById("msgStartStudentSelect").value);
    if (id) openChatThread(id);
  });

  async function openChatThread(studentId) {
    try {
      state.activeChatStudentId = studentId;
      const res = await api(`/messages/${studentId}`);
      const stu = res.student;
      document.getElementById("chatActiveName").textContent = stu.full_name;
      document.getElementById("chatActiveMeta").textContent = `${stu.email} • ${stu.department || ""} (${stu.college || ""})`;
      document.getElementById("chatMessageInput").disabled = false;
      document.getElementById("chatSendBtn").disabled = false;

      const box = document.getElementById("chatMessagesContainer");
      box.innerHTML = (res.messages || []).map((m) => `
        <div class="msg-bubble ${m.sender_role === "recruiter" ? "recruiter" : "student"}">
          <div>${esc(m.body)}</div>
          <span class="msg-time">${m.sender_role === "recruiter" ? "You" : esc(stu.full_name)} &bull; ${fmtDate(m.created_at)}</span>
        </div>
      `).join("") || `<p style="color:var(--text-muted);font-size:0.83rem;text-align:center;margin:auto;">Start your conversation with ${esc(stu.full_name)} below.</p>`;
      box.scrollTop = box.scrollHeight;
    } catch (err) {
      showToast(err.message, true);
    }
  }

  document.getElementById("chatSendForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const inp = document.getElementById("chatMessageInput");
    const body = inp.value.trim();
    if (!body || !state.activeChatStudentId) return;
    try {
      await api("/messages", {
        method: "POST",
        body: JSON.stringify({ student_id: state.activeChatStudentId, body }),
      });
      inp.value = "";
      await openChatThread(state.activeChatStudentId);
      loadMessageThreads(state.activeChatStudentId);
    } catch (err) {
      showToast(err.message, true);
    }
  });

  // ---------------- 11. NOTIFICATIONS ---------------- //
  async function loadNotifications() {
    try {
      const res = await api("/notifications");
      const notifs = res.notifications || [];
      const list = document.getElementById("notificationsList");
      list.innerHTML = notifs.map((n) => `
        <div class="compact-item" style="border-color:${n.is_read ? "rgba(99,130,255,0.16)" : "rgba(56,189,248,0.55)"};">
          <div class="compact-left">
            <div class="mini-icon" style="background:${n.is_read ? "rgba(30,41,82,0.9)" : "linear-gradient(135deg,#ec4899,#8b5cf6)"};">
              <i class="fa-solid ${n.notification_type === "interview" ? "fa-calendar-check" : n.notification_type === "shortlisted" ? "fa-star" : "fa-bell"}"></i>
            </div>
            <div>
              <div class="compact-title">${esc(n.title)} ${!n.is_read ? '<span class="pill-badge badge-shortlisted" style="margin-left:6px;">New</span>' : ""}</div>
              <div class="compact-sub" style="white-space:normal;">${esc(n.message)} &bull; ${fmtDate(n.created_at)}</div>
            </div>
          </div>
          ${!n.is_read ? `<button type="button" class="btn-outline btn-sm" data-read-notif="${n.id}">Mark Read</button>` : ""}
        </div>
      `).join("") || `<p style="color:var(--text-muted);font-size:0.85rem;">All caught up! No notifications yet.</p>`;

      list.querySelectorAll("[data-read-notif]").forEach((b) => {
        b.addEventListener("click", async () => {
          await api(`/notifications/${b.dataset.readNotif}/read`, { method: "PATCH" });
          loadNotifications();
          loadOverview();
        });
      });
    } catch (err) {
      showToast(err.message, true);
    }
  }

  document.getElementById("notifMarkAllReadBtn").addEventListener("click", async () => {
    try {
      await api("/notifications/read-all", { method: "PATCH" });
      showToast("All notifications marked read.");
      loadNotifications();
      loadOverview();
    } catch (err) { showToast(err.message, true); }
  });

  // ---------------- 12. ANALYTICS & REPORTS ---------------- //
  async function loadAnalytics() {
    try {
      const a = await api("/analytics");
      state.analytics = a;
      const f = a.hiring_funnel || {};
      document.getElementById("anSuccessRate").textContent = `${f.success_rate_pct ?? 0}%`;
      document.getElementById("anFunnelSummary").textContent = `${f.selected ?? 0} Selected of ${f.applied ?? 0} Applications`;
      document.getElementById("anInterviewCount").textContent = f.interviewed ?? 0;
      const topSkills = a.most_demanded_skills || [];
      document.getElementById("anTopSkill").textContent = topSkills[0] ? topSkills[0].skill : "—";

      const perJob = a.applications_per_job || [];
      setChart("anPerJob", "anPerJobChart", {
        type: "bar",
        data: {
          labels: perJob.map((j) => j.title.slice(0, 22)),
          datasets: [{ label: "Applications", data: perJob.map((j) => j.applications), backgroundColor: "#38bdf8", borderRadius: 8 }],
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: { x: { ticks: { color: "#94a3b8" } }, y: { beginAtZero: true, ticks: { color: "#94a3b8", precision: 0 } } },
        },
      });

      const mon = a.monthly_statistics || [];
      setChart("anMonthly", "anMonthlyChart", {
        type: "line",
        data: {
          labels: mon.map((m) => m.label),
          datasets: [
            { label: "Applications", data: mon.map((m) => m.applications), borderColor: "#38bdf8", tension: 0.35 },
            { label: "Shortlisted", data: mon.map((m) => m.shortlisted), borderColor: "#a855f7", tension: 0.35 },
            { label: "Selected", data: mon.map((m) => m.selected), borderColor: "#10b981", tension: 0.35 },
          ],
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { labels: { color: "#cbd5e1" } } },
          scales: { x: { ticks: { color: "#94a3b8" } }, y: { beginAtZero: true, ticks: { color: "#94a3b8", precision: 0 } } },
        },
      });

      const sr = a.shortlisted_vs_rejected || {};
      setChart("anSR", "anShortlistRejectedChart", {
        type: "doughnut",
        data: {
          labels: ["Shortlisted", "Rejected", "Pending / Reviewed", "Selected"],
          datasets: [{
            data: [sr.shortlisted || 0, sr.rejected || 0, sr.pending || 0, sr.selected || 0],
            backgroundColor: ["#22d3ee", "#ef4444", "#f59e0b", "#10b981"],
            borderWidth: 0,
          }],
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: "#cbd5e1" } } } },
      });

      setChart("anSkills", "anSkillsChart", {
        type: "bar",
        data: {
          labels: topSkills.map((s) => s.skill),
          datasets: [{ label: "Demand Count", data: topSkills.map((s) => s.count), backgroundColor: "#a855f7", borderRadius: 8 }],
        },
        options: {
          indexAxis: "y", responsive: true, maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: { x: { beginAtZero: true, ticks: { color: "#94a3b8", precision: 0 } }, y: { ticks: { color: "#cbd5e1" } } },
        },
      });
    } catch (err) {
      showToast(err.message, true);
    }
  }

  document.getElementById("exportAnalyticsCsvBtn").addEventListener("click", () => {
    if (!state.analytics) return;
    const rows = [["Metric", "Value"]];
    const f = state.analytics.hiring_funnel || {};
    rows.push(["Total Applications", f.applied || 0]);
    rows.push(["Shortlisted", f.shortlisted || 0]);
    rows.push(["Interviewed", f.interviewed || 0]);
    rows.push(["Selected", f.selected || 0]);
    rows.push(["Success Rate %", f.success_rate_pct || 0]);
    (state.analytics.applications_per_job || []).forEach((j) => rows.push([`Job: ${j.title}`, j.applications]));
    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "recruiter_analytics_report.csv";
    a.click();
  });

  // ---------------- 13. SETTINGS ---------------- //
  function populateSettingsForm() {
    const r = state.recruiter || {};
    document.getElementById("stRecName").value = r.recruiter_name || "";
    document.getElementById("stRecEmail").value = r.email || "";
    document.getElementById("stRecPhone").value = r.phone || "";
    document.getElementById("stRecLocation").value = r.company_location || "";
    const prefs = r.notification_prefs || {};
    document.getElementById("prefNewApps").checked = prefs.new_applications !== false;
    document.getElementById("prefInterviews").checked = prefs.interview_updates !== false;
    document.getElementById("prefMessages").checked = prefs.messages !== false;
    document.getElementById("prefDigest").checked = prefs.weekly_digest !== false;
  }

  document.getElementById("settingsProfileForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const res = await api("/settings/profile", {
        method: "PUT",
        body: JSON.stringify({
          recruiter_name: document.getElementById("stRecName").value.trim(),
          email: document.getElementById("stRecEmail").value.trim(),
          phone: document.getElementById("stRecPhone").value.trim(),
          company_location: document.getElementById("stRecLocation").value.trim(),
        }),
      });
      applyRecruiterIdentity(res.recruiter);
      showToast("Recruiter profile updated!");
    } catch (err) { showToast(err.message, true); }
  });

  document.getElementById("settingsPasswordForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const np = document.getElementById("stNewPass").value;
    if (np !== document.getElementById("stConfPass").value) {
      showToast("New passwords do not match.", true);
      return;
    }
    try {
      const res = await api("/settings/password", {
        method: "PUT",
        body: JSON.stringify({
          current_password: document.getElementById("stCurPass").value,
          new_password: np,
        }),
      });
      e.target.reset();
      showToast(res.message);
    } catch (err) { showToast(err.message, true); }
  });

  document.getElementById("savePrefsBtn").addEventListener("click", async () => {
    try {
      await api("/settings/preferences", {
        method: "PUT",
        body: JSON.stringify({
          prefs: {
            new_applications: document.getElementById("prefNewApps").checked,
            interview_updates: document.getElementById("prefInterviews").checked,
            messages: document.getElementById("prefMessages").checked,
            weekly_digest: document.getElementById("prefDigest").checked,
          },
        }),
      });
      showToast("Notification preferences saved!");
    } catch (err) { showToast(err.message, true); }
  });

  document.getElementById("settingsDeleteAccountBtn").addEventListener("click", async () => {
    if (!window.confirm("Permanently delete your Recruiter account and all posted jobs?")) return;
    try {
      await api("/delete", { method: "DELETE" });
      logout();
    } catch (err) { showToast(err.message, true); }
  });

  // Boot Dashboard
  loadOverview();
})();
