/* ==========================================================
   VP Career Guidance — Admin Dashboard Client Controller
   Strictly real database data — zero hardcoded metrics.
   ========================================================== */

const API_BASE = window.getVpApiBase
  ? window.getVpApiBase()
  : (window.location.port === "8000"
      ? window.location.origin
      : (["127.0.0.1", "localhost", ""].includes(window.location.hostname)
          ? "http://127.0.0.1:8000"
          : "https://ai-career-guidance-and-job-portal-1.onrender.com"));
const ADMIN_API = `${API_BASE}/admin`;

const state = {
  section: "overview",
  admin: null,
  charts: {},
  overviewData: null,
  analyticsData: null,
  contentData: null,
  perfPage: 1,
  userTab: "students",
  userPage: 1,
  recPage: 1,
  jobPage: 1,
  appPage: 1,
  logPage: 1,
  contentTab: "questions",
};

function getToken() {
  return localStorage.getItem("access_token") || "";
}

function redirectToLogin() {
  localStorage.removeItem("access_token");
  localStorage.removeItem("user_role");
  window.location.href = "login.html";
}

function esc(val) {
  if (val === null || val === undefined) return "";
  return String(val)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function fmtDate(iso) {
  if (!iso) return "Data unavailable";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return esc(iso);
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function fmtDateTime(iso) {
  if (!iso) return "Data unavailable";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return esc(iso);
  return d.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function timeAgo(iso) {
  if (!iso) return "Unknown time";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return esc(iso);
  const diffSec = Math.max(0, Math.floor((Date.now() - d.getTime()) / 1000));
  if (diffSec < 60) return "Just now";
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  return fmtDate(iso);
}

function toast(msg, isError = false) {
  const box = document.getElementById("toastBox");
  const el = document.createElement("div");
  el.className = `toast-msg${isError ? " error" : ""}`;
  el.innerHTML = `<i class="fa-solid ${isError ? "fa-circle-exclamation" : "fa-circle-check"}"></i><span>${esc(msg)}</span>`;
  box.appendChild(el);
  setTimeout(() => el.remove(), 3600);
}

async function apiFetch(path, options = {}) {
  const token = getToken();
  if (!token) {
    redirectToLogin();
    throw new Error("Missing authentication token");
  }
  const headers = {
    Authorization: `Bearer ${token}`,
    ...(options.headers || {}),
  };
  if (options.body && !(options.body instanceof FormData) && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }
  const res = await fetch(`${ADMIN_API}${path}`, { ...options, headers });
  if (res.status === 401 || res.status === 403) {
    redirectToLogin();
    throw new Error("Unauthorized Admin session");
  }
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { raw: text };
  }
  if (!res.ok) {
    throw new Error((data && data.detail) || `Request failed (${res.status})`);
  }
  return data;
}

function statusBadge(label) {
  const val = (label || "Unknown").trim();
  const l = val.toLowerCase();
  let cls = "badge-slate";
  if (["active", "verified", "approved", "completed", "selected", "passed", "resolved", "accepted", "online", "success"].includes(l)) {
    cls = "badge-green";
  } else if (["shortlisted", "in progress", "interview", "interviewing", "reviewed", "scheduled"].includes(l)) {
    cls = "badge-blue";
  } else if (["pending", "open", "rescheduled", "applied"].includes(l)) {
    cls = "badge-amber";
  } else if (["rejected", "suspended", "inactive", "closed", "failed", "not started"].includes(l)) {
    cls = "badge-red";
  } else if (["no data available"].includes(l)) {
    cls = "badge-slate";
  }
  return `<span class="badge ${cls}">${esc(val)}</span>`;
}

function emptyHtml(icon, text) {
  return `<div class="empty-state"><i class="${icon}"></i><div>${esc(text)}</div></div>`;
}

function destroyChart(key) {
  if (state.charts[key]) {
    state.charts[key].destroy();
    delete state.charts[key];
  }
}

function renderPagination(containerId, total, page, limit, onPageChange) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  if (total === 0) {
    el.innerHTML = "";
    return;
  }
  el.innerHTML = `
    <span>Showing page <strong>${page}</strong> of <strong>${totalPages}</strong> (${total} total record${total === 1 ? "" : "s"})</span>
    <div class="action-cell">
      <button class="btn btn-ghost btn-sm" ${page <= 1 ? "disabled" : ""} id="${containerId}_prev"><i class="fa-solid fa-chevron-left"></i> Prev</button>
      <button class="btn btn-ghost btn-sm" ${page >= totalPages ? "disabled" : ""} id="${containerId}_next">Next <i class="fa-solid fa-chevron-right"></i></button>
    </div>
  `;
  const prev = document.getElementById(`${containerId}_prev`);
  const next = document.getElementById(`${containerId}_next`);
  if (prev && page > 1) prev.addEventListener("click", () => onPageChange(page - 1));
  if (next && page < totalPages) next.addEventListener("click", () => onPageChange(page + 1));
}

/* ---------------- MODAL HELPERS ---------------- */

function openModal(title, bodyHtml, wide = true) {
  document.getElementById("adminModalTitle").textContent = title;
  document.getElementById("adminModalBody").innerHTML = bodyHtml;
  const card = document.getElementById("adminModalCard");
  card.classList.toggle("wide", wide);
  document.getElementById("adminModalBackdrop").classList.add("open");
}

function closeModal() {
  document.getElementById("adminModalBackdrop").classList.remove("open");
}

/* ---------------- NAVIGATION ---------------- */

function switchSection(sectionName) {
  state.section = sectionName;
  document.querySelectorAll(".view-section").forEach((el) => {
    el.classList.toggle("active", el.id === `section-${sectionName}`);
  });
  document.querySelectorAll(".sidebar-nav .nav-item[data-section]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.section === sectionName);
  });

  // Close mobile drawer
  document.getElementById("adminSidebar").classList.remove("open");
  document.getElementById("sidebarOverlay").classList.remove("open");

  if (sectionName === "overview") loadOverview();
  else if (sectionName === "student-performance") loadStudentPerformance();
  else if (sectionName === "users") loadUsersSection();
  else if (sectionName === "recruiters") loadRecruitersSection();
  else if (sectionName === "jobs") loadJobsSection();
  else if (sectionName === "applications") loadApplicationsSection();
  else if (sectionName === "ai-monitoring") loadAiMonitoring();
  else if (sectionName === "content") loadContentSection();
  else if (sectionName === "analytics") loadAnalyticsSection();
  else if (sectionName === "notifications") loadNotificationsSection();
  else if (sectionName === "activity-logs") loadActivityLogs();
  else if (sectionName === "settings") loadSettingsSection();
}

/* ---------------- OVERVIEW SECTION ---------------- */

async function loadOverview() {
  const rangeVal = document.getElementById("overviewRangeSelect")?.value || "6m";
  try {
    const data = await apiFetch(`/overview?range=${encodeURIComponent(rangeVal)}`);
    state.overviewData = data;
    state.admin = data.admin;

    document.getElementById("topbarAdminName").textContent = data.admin.full_name || "Admin";
    document.getElementById("adminDisplayRole").textContent = data.admin.full_name || "Admin";
    document.getElementById("adminAvatarInitial").textContent = (data.admin.full_name || "A").charAt(0).toUpperCase();

    const k = data.kpis;
    document.getElementById("kpiActiveUsers").textContent = k.total_active_users;
    document.getElementById("kpiActiveUsersSub").textContent = `${k.total_students} Students · ${k.total_recruiters} Recruiters`;
    document.getElementById("kpiTotalJobs").textContent = k.total_jobs;
    document.getElementById("kpiTotalJobsSub").textContent = `${k.active_jobs} Active Openings`;
    document.getElementById("kpiTotalRecruiters").textContent = k.total_recruiters;
    document.getElementById("kpiRecruitersSub").textContent = `${k.pending_recruiter_approvals} Pending Approval`;
    document.getElementById("kpiTotalApps").textContent = k.total_applications;
    document.getElementById("kpiAppsSub").textContent = `${k.pending_applications} Pending Review`;
    document.getElementById("kpiShortlisted").textContent = k.shortlisted_candidates;
    document.getElementById("kpiShortlistedSub").textContent = `${k.total_interviews} Interviews Scheduled`;

    document.getElementById("kpiTotalStudents").textContent = k.total_students;
    document.getElementById("kpiActiveJobs").textContent = k.active_jobs;
    document.getElementById("kpiPendingApps").textContent = k.pending_applications;
    document.getElementById("kpiSelected").textContent = k.selected_candidates;
    document.getElementById("kpiRejected").textContent = k.rejected_applications;
    document.getElementById("kpiInterviews").textContent = k.total_interviews;
    document.getElementById("kpiPlacements").textContent = k.successful_placements;
    document.getElementById("kpiPendingRecruiters").textContent = k.pending_recruiter_approvals;
    document.getElementById("kpiPendingJobs").textContent = k.pending_job_approvals;

    // Sidebar badges
    const recBadge = document.getElementById("navRecruiterBadge");
    recBadge.textContent = k.pending_recruiter_approvals;
    recBadge.classList.toggle("show", k.pending_recruiter_approvals > 0);

    const jobBadge = document.getElementById("navJobBadge");
    jobBadge.textContent = k.pending_job_approvals;
    jobBadge.classList.toggle("show", k.pending_job_approvals > 0);

    const supBadge = document.getElementById("navSupportBadge");
    supBadge.textContent = k.open_support_tickets;
    supBadge.classList.toggle("show", k.open_support_tickets > 0);

    const topBadge = document.getElementById("topbarBadge");
    const notifSum = k.pending_recruiter_approvals + k.pending_job_approvals + k.open_support_tickets;
    topBadge.textContent = notifSum;
    topBadge.classList.toggle("show", notifSum > 0);

    // System status hero widget
    const sys = data.system_overview;
    document.getElementById("liveSystemStatus").innerHTML = `<span class="pulse-dot"></span>MySQL Online (${sys.db_latency_ms} ms)`;

    // Platform Analytics Line Chart
    renderOverviewPlatformChart(data.platform_analytics);
    renderOverviewUserDistChart(data.user_distribution);
    renderRecentActivities(data.recent_activities);
    renderTopCompanies(data.top_companies);
    renderSystemMetrics(sys);
  } catch (err) {
    toast(err.message, true);
  }
}

function renderOverviewPlatformChart(series) {
  destroyChart("overviewPlatform");
  const canvas = document.getElementById("overviewPlatformChart");
  if (!canvas || typeof Chart === "undefined") return;

  const labels = series.map((s) => s.label);
  state.charts.overviewPlatform = new Chart(canvas, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: "Users",
          data: series.map((s) => s.users),
          borderColor: "#3b82f6",
          backgroundColor: "rgba(59,130,246,0.16)",
          tension: 0.35,
          fill: true,
        },
        {
          label: "Jobs",
          data: series.map((s) => s.jobs),
          borderColor: "#a855f7",
          backgroundColor: "rgba(168,85,247,0.12)",
          tension: 0.35,
          fill: true,
        },
        {
          label: "Applications",
          data: series.map((s) => s.applications),
          borderColor: "#22d3ee",
          backgroundColor: "rgba(34,211,238,0.12)",
          tension: 0.35,
          fill: true,
        },
      ],
    },
    options: baseChartOptions(),
  });
}

function renderOverviewUserDistChart(dist) {
  destroyChart("overviewUserDist");
  const canvas = document.getElementById("overviewUserDistChart");
  if (!canvas || typeof Chart === "undefined") return;
  state.charts.overviewUserDist = new Chart(canvas, {
    type: "doughnut",
    data: {
      labels: ["Students", "Recruiters", "Admins"],
      datasets: [
        {
          data: [dist.students, dist.recruiters, dist.admins],
          backgroundColor: ["#6366f1", "#22d3ee", "#ec4899"],
          borderColor: "#0b1026",
          borderWidth: 3,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "66%",
      plugins: {
        legend: { position: "bottom", labels: { color: "#cbd5e1", boxWidth: 12 } },
      },
    },
  });
}

function renderRecentActivities(items) {
  const el = document.getElementById("overviewRecentActivities");
  if (!items || items.length === 0) {
    el.innerHTML = emptyHtml("fa-regular fa-clock", "No activity recorded yet.");
    return;
  }
  el.innerHTML = items
    .map(
      (a) => `
      <div class="activity-row">
        <div class="activity-row-main">
          <div class="activity-dot"><i class="fa-solid fa-bolt"></i></div>
          <div>
            <div class="activity-desc">${esc(a.description)}</div>
            <div style="font-size:0.72rem;color:#94a3b8;margin-top:2px;">${esc(a.actor_role.toUpperCase())} · ${esc(a.actor_name)}</div>
          </div>
        </div>
        <span class="activity-time">${timeAgo(a.created_at)}</span>
      </div>`
    )
    .join("");
}

function renderTopCompanies(items) {
  const el = document.getElementById("overviewTopCompanies");
  if (!items || items.length === 0) {
    el.innerHTML = emptyHtml("fa-regular fa-building", "No job postings available.");
    return;
  }
  const maxVal = Math.max(1, ...items.map((c) => c.jobs_count));
  el.innerHTML = items
    .map((c) => {
      const pct = Math.round((c.jobs_count / maxVal) * 100);
      return `
        <div class="company-bar-row">
          <div class="company-bar-head">
            <span><strong>${esc(c.company_name)}</strong></span>
            <span style="color:#38bdf8;font-weight:600;">${c.jobs_count} Job${c.jobs_count === 1 ? "" : "s"}</span>
          </div>
          <div class="company-bar-track"><div class="company-bar-fill" style="width:${pct}%;"></div></div>
        </div>`;
    })
    .join("");
}

function renderSystemMetrics(sys) {
  const el = document.getElementById("overviewSystemMetrics");
  el.innerHTML = `
    <div class="sys-metric-tile">
      <span>MySQL Connection</span>
      <strong style="color:#34d399;">${sys.database_connected ? "Connected" : "Offline"}</strong>
    </div>
    <div class="sys-metric-tile">
      <span>Query Latency</span>
      <strong>${esc(sys.db_latency_ms)} ms</strong>
    </div>
    <div class="sys-metric-tile">
      <span>Core DB Records</span>
      <strong>${esc(sys.total_core_records)}</strong>
    </div>
    <div class="sys-metric-tile">
      <span>AI Service Mode</span>
      <strong style="font-size:0.84rem;">${esc(sys.ai_engine_status)}</strong>
    </div>
    <div class="sys-metric-tile" style="grid-column:span 2;">
      <span>Open Support / Complaint Tickets</span>
      <strong>${esc(sys.open_support_tickets)} Open</strong>
    </div>
  `;
}

/* ---------------- STUDENT PERFORMANCE MONITORING ---------------- */

async function loadStudentPerformance(page = 1) {
  state.perfPage = page;
  const search = document.getElementById("perfSearch").value.trim();
  const dept = document.getElementById("perfDept").value.trim();
  const gy = document.getElementById("perfGradYear").value.trim();

  const qs = new URLSearchParams({ page, limit: 12 });
  if (search) qs.set("search", search);
  if (dept) qs.set("department", dept);
  if (gy) qs.set("graduation_year", gy);

  try {
    const data = await apiFetch(`/student-performance?${qs.toString()}`);
    const container = document.getElementById("studentPerformanceContainer");
    if (!data.students || data.students.length === 0) {
      container.innerHTML = `<div style="grid-column:1/-1;">${emptyHtml("fa-solid fa-user-graduate", "No students registered yet or matching current filters.")}</div>`;
      renderPagination("perfPagination", 0, 1, 12, loadStudentPerformance);
      return;
    }

    container.innerHTML = data.students
      .map((s) => {
        const lp = s.learning_performance;
        const cr = s.career_readiness;
        const avgScore = lp.avg_assessment_score !== null ? `${lp.avg_assessment_score}%` : "No Data Available";
        const progPct = lp.learning_progress_pct !== null ? `${lp.learning_progress_pct}%` : "No Data Available";
        const initials = (s.full_name || "S").charAt(0).toUpperCase();
        const avatarHtml = s.avatar_url ? `<img src="${esc(s.avatar_url)}" alt="${esc(s.full_name)}" />` : esc(initials);
        return `
          <div class="perf-card">
            <div class="perf-card-head">
              <div class="stu-ident">
                <div class="stu-avatar">${avatarHtml}</div>
                <div>
                  <strong style="display:block;font-size:0.96rem;">${esc(s.full_name)}</strong>
                  <span style="font-size:0.76rem;color:#94a3b8;">${esc(s.department)} · ${esc(s.year)}</span>
                </div>
              </div>
              ${statusBadge(cr.placement_status)}
            </div>

            <div style="font-size:0.78rem;color:#cbd5e1;">
              <div><i class="fa-regular fa-envelope" style="color:#38bdf8;width:16px;"></i> ${esc(s.email)}</div>
              <div style="margin-top:3px;"><i class="fa-solid fa-building-columns" style="color:#a855f7;width:16px;"></i> ${esc(s.college)} · CGPA: ${s.cgpa !== null && s.cgpa !== undefined ? esc(s.cgpa) : "Data unavailable"}</div>
            </div>

            <div class="perf-stat-grid">
              <div class="perf-stat-pill"><span>Modules Completed</span><strong>${lp.completed_modules}</strong></div>
              <div class="perf-stat-pill"><span>Test Attempts</span><strong>${lp.total_test_attempts} (${esc(avgScore)})</strong></div>
              <div class="perf-stat-pill"><span>Coding Solved</span><strong>${lp.coding_problems_solved}</strong></div>
              <div class="perf-stat-pill"><span>Learning Progress</span><strong>${esc(progPct)}</strong></div>
              <div class="perf-stat-pill"><span>Resume Status</span><strong>${esc(cr.resume_status)}</strong></div>
              <div class="perf-stat-pill"><span>Applications / Interviews</span><strong>${cr.applications_count} / ${cr.interviews_count}</strong></div>
            </div>

            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:auto;padding-top:4px;">
              ${statusBadge(lp.status_label)}
              <button class="btn btn-primary btn-sm" onclick="viewStudentPerformance(${s.id})">
                <i class="fa-solid fa-chart-simple"></i> Full Performance Report
              </button>
            </div>
          </div>`;
      })
      .join("");

    renderPagination("perfPagination", data.total, data.page, data.limit, loadStudentPerformance);
  } catch (err) {
    toast(err.message, true);
  }
}

window.viewStudentPerformance = async function (studentId) {
  try {
    const s = await apiFetch(`/student-performance/${studentId}`);
    const lp = s.learning_performance;
    const cr = s.career_readiness;

    const skillsHtml = s.skills && s.skills.length
      ? s.skills.map((sk) => `<span class="badge badge-purple" style="margin:2px;">${esc(sk)}</span>`).join("")
      : `<span style="color:#94a3b8;font-size:0.82rem;">Data unavailable</span>`;

    const testsHtml = s.test_attempts && s.test_attempts.length
      ? `<table class="data-table"><thead><tr><th>Assessment</th><th>Score</th><th>%</th><th>Result</th><th>Date</th></tr></thead><tbody>
          ${s.test_attempts.map((t) => `<tr>
            <td>${esc(t.test_title)}</td>
            <td>${t.score}/${t.total_marks}</td>
            <td>${t.percentage !== null ? `${t.percentage}%` : "Data unavailable"}</td>
            <td>${t.passed ? statusBadge("Passed") : statusBadge("Failed")}</td>
            <td>${fmtDateTime(t.attempted_at)}</td>
          </tr>`).join("")}
        </tbody></table>`
      : emptyHtml("fa-regular fa-clipboard", "No assessment attempts recorded yet.");

    const historyHtml = s.activity_history && s.activity_history.length
      ? `<div class="activity-feed">${s.activity_history.map((h) => `
          <div class="activity-row">
            <div class="activity-row-main">
              <div class="activity-dot"><i class="fa-solid fa-clock"></i></div>
              <div>
                <div class="activity-desc"><strong>[${esc(h.type)}]</strong> ${esc(h.title)}</div>
                <div style="font-size:0.75rem;color:#94a3b8;">${esc(h.detail)}</div>
              </div>
            </div>
            <span class="activity-time">${fmtDateTime(h.timestamp)}</span>
          </div>`).join("")}</div>`
      : emptyHtml("fa-regular fa-clock", "No performance data available.");

    const html = `
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="glass-card" style="padding:14px;">
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;">
            <div>
              <h3 style="font-size:1.15rem;">${esc(s.full_name)}</h3>
              <p style="font-size:0.82rem;color:#94a3b8;">${esc(s.email)} · ${esc(s.phone || "No phone")}</p>
              <p style="font-size:0.82rem;color:#cbd5e1;margin-top:4px;">
                College: <strong>${esc(s.college)}</strong> · Dept: <strong>${esc(s.department)}</strong> · Grad/Year: <strong>${esc(s.graduation_year)} (${esc(s.year)})</strong> · CGPA: <strong>${s.cgpa !== null && s.cgpa !== undefined ? esc(s.cgpa) : "Data unavailable"}</strong>
              </p>
            </div>
            <div>${statusBadge(s.account_status)} ${statusBadge(cr.placement_status)}</div>
          </div>
          <div style="margin-top:10px;">${skillsHtml}</div>
        </div>

        <div class="split-2">
          <div class="glass-card" style="padding:14px;">
            <h4 style="margin-bottom:10px;color:#38bdf8;"><i class="fa-solid fa-book"></i> Learning Performance (Recorded)</h4>
            <div class="perf-stat-grid">
              <div class="perf-stat-pill"><span>Modules Completed</span><strong>${lp.completed_modules}</strong></div>
              <div class="perf-stat-pill"><span>Aptitude Attempts</span><strong>${lp.aptitude_tests_count} (${lp.aptitude_avg_score !== null ? lp.aptitude_avg_score + "%" : "No Data Available"})</strong></div>
              <div class="perf-stat-pill"><span>Technical Assessments</span><strong>${lp.technical_assessments_count} (${lp.technical_avg_score !== null ? lp.technical_avg_score + "%" : "No Data Available"})</strong></div>
              <div class="perf-stat-pill"><span>Coding Problems Solved</span><strong>${lp.coding_problems_solved} (${lp.coding_submissions_total} submits)</strong></div>
              <div class="perf-stat-pill"><span>Mock Interviews</span><strong>${lp.mock_interview_sessions}</strong></div>
              <div class="perf-stat-pill"><span>AI Guidance Usage</span><strong>${lp.ai_guidance_usage}</strong></div>
              <div class="perf-stat-pill"><span>Achievements / Certs</span><strong>${lp.achievements_count} / ${lp.certificates_count}</strong></div>
              <div class="perf-stat-pill"><span>Overall Learning Status</span><strong>${esc(lp.status_label)}</strong></div>
            </div>
          </div>

          <div class="glass-card" style="padding:14px;">
            <h4 style="margin-bottom:10px;color:#c4b5fd;"><i class="fa-solid fa-compass"></i> Career Readiness (From DB)</h4>
            <div class="perf-stat-grid">
              <div class="perf-stat-pill"><span>Resume Status</span><strong>${statusBadge(cr.resume_status)}</strong></div>
              <div class="perf-stat-pill"><span>Technical Skills</span><strong>${statusBadge(cr.technical_skill_status)}</strong></div>
              <div class="perf-stat-pill"><span>Aptitude Prep</span><strong>${statusBadge(cr.aptitude_status)}</strong></div>
              <div class="perf-stat-pill"><span>Interview Prep</span><strong>${statusBadge(cr.interview_prep_status)}</strong></div>
              <div class="perf-stat-pill"><span>Job Applications</span><strong>${cr.applications_count}</strong></div>
              <div class="perf-stat-pill"><span>Shortlisted</span><strong>${cr.shortlisted_count}</strong></div>
              <div class="perf-stat-pill"><span>Interviews Scheduled</span><strong>${cr.interviews_count}</strong></div>
              <div class="perf-stat-pill"><span>Placement Status</span><strong>${statusBadge(cr.placement_status)}</strong></div>
            </div>
          </div>
        </div>

        <div class="glass-card" style="padding:14px;">
          <h4 style="margin-bottom:10px;"><i class="fa-solid fa-list-check"></i> Recorded Assessment Attempts</h4>
          <div class="table-wrap">${testsHtml}</div>
        </div>

        <div class="glass-card" style="padding:14px;">
          <h4 style="margin-bottom:10px;"><i class="fa-solid fa-timeline"></i> Student Activity History (Real Timestamps)</h4>
          ${historyHtml}
        </div>
      </div>
    `;
    openModal(`Student Performance — ${s.full_name}`, html, true);
  } catch (err) {
    toast(err.message, true);
  }
};

/* ---------------- USER MANAGEMENT ---------------- */

async function loadUsersSection(page = 1) {
  state.userPage = page;
  const search = document.getElementById("userSearch").value.trim();
  const dept = document.getElementById("userDept").value.trim();
  const gy = document.getElementById("userGradYear").value.trim();
  const st = document.getElementById("userStatusFilter").value;

  const isStudents = state.userTab === "students";
  document.getElementById("userDept").style.display = isStudents ? "" : "none";
  document.getElementById("userGradYear").style.display = isStudents ? "" : "none";
  document.getElementById("userStatusFilter").style.display = isStudents ? "" : "none";

  try {
    if (isStudents) {
      const qs = new URLSearchParams({ page, limit: 15 });
      if (search) qs.set("search", search);
      if (dept) qs.set("department", dept);
      if (gy) qs.set("graduation_year", gy);
      if (st) qs.set("status", st);
      const data = await apiFetch(`/users/students?${qs.toString()}`);
      const box = document.getElementById("usersTableContainer");
      if (!data.students.length) {
        box.innerHTML = emptyHtml("fa-solid fa-users-slash", "No students registered yet.");
        renderPagination("usersPagination", 0, 1, 15, loadUsersSection);
        return;
      }
      box.innerHTML = `
        <table class="data-table">
          <thead><tr><th>Student</th><th>Department / Year</th><th>CGPA</th><th>Apps / Tests</th><th>Status</th><th>Last Login / Registered</th><th>Actions</th></tr></thead>
          <tbody>
            ${data.students.map((s) => `
              <tr>
                <td><strong>${esc(s.full_name)}</strong><div style="font-size:0.75rem;color:#94a3b8;">${esc(s.email)}</div></td>
                <td>${esc(s.department || "Data unavailable")} · ${esc(s.graduation_year || s.year || "Data unavailable")}</td>
                <td>${s.cgpa !== null && s.cgpa !== undefined ? esc(s.cgpa) : "Data unavailable"}</td>
                <td>${s.applications_count} / ${s.test_attempts_count}</td>
                <td>${statusBadge(s.account_status)}</td>
                <td>
                  <div style="font-size:0.75rem;">Login: ${s.last_login_at ? fmtDateTime(s.last_login_at) : "Never recorded"}</div>
                  <div style="font-size:0.72rem;color:#94a3b8;">Joined: ${fmtDate(s.created_at)}</div>
                </td>
                <td class="action-cell">
                  <button class="btn btn-cyan btn-sm" onclick="viewStudentPerformance(${s.id})" title="View Performance"><i class="fa-solid fa-chart-line"></i></button>
                  <button class="btn ${s.account_status === "Active" ? "btn-warning" : "btn-success"} btn-sm" onclick="toggleStudentStatus(${s.id}, '${s.account_status === "Active" ? "Suspended" : "Active"}')">
                    ${s.account_status === "Active" ? "Suspend" : "Activate"}
                  </button>
                  <button class="btn btn-danger btn-sm" onclick="deleteStudentAccount(${s.id}, '${esc(s.full_name)}')"><i class="fa-solid fa-trash"></i></button>
                </td>
              </tr>`).join("")}
          </tbody>
        </table>`;
      renderPagination("usersPagination", data.total, data.page, data.limit, loadUsersSection);
    } else {
      const qs = new URLSearchParams({ page, limit: 15 });
      if (search) qs.set("search", search);
      const data = await apiFetch(`/recruiters-list?${qs.toString()}`);
      const box = document.getElementById("usersTableContainer");
      if (!data.recruiters.length) {
        box.innerHTML = emptyHtml("fa-regular fa-building", "No recruiters registered yet.");
        renderPagination("usersPagination", 0, 1, 15, loadUsersSection);
        return;
      }
      box.innerHTML = `
        <table class="data-table">
          <thead><tr><th>Recruiter / Company</th><th>Email / Location</th><th>Verification</th><th>Account</th><th>Registered</th><th>Actions</th></tr></thead>
          <tbody>
            ${data.recruiters.map((r) => `
              <tr>
                <td><strong>${esc(r.company_name)}</strong><div style="font-size:0.75rem;color:#94a3b8;">${esc(r.recruiter_name)}</div></td>
                <td><div>${esc(r.email)}</div><div style="font-size:0.75rem;color:#94a3b8;">${esc(r.company_location || "Data unavailable")}</div></td>
                <td>${statusBadge(r.verification_status)}</td>
                <td>${statusBadge(r.account_status)}</td>
                <td>${fmtDate(r.created_at)}</td>
                <td class="action-cell">
                  <button class="btn btn-success btn-sm" onclick="verifyRecruiterAction(${r.id}, 'Verified')">Verify</button>
                  <button class="btn ${r.account_status === "Active" ? "btn-warning" : "btn-success"} btn-sm" onclick="toggleRecruiterStatus(${r.id}, '${r.account_status === "Active" ? "Suspended" : "Active"}')">
                    ${r.account_status === "Active" ? "Suspend" : "Activate"}
                  </button>
                  <button class="btn btn-danger btn-sm" onclick="deleteRecruiterAccount(${r.id}, '${esc(r.company_name)}')"><i class="fa-solid fa-trash"></i></button>
                </td>
              </tr>`).join("")}
          </tbody>
        </table>`;
      renderPagination("usersPagination", data.total, data.page, data.limit, loadUsersSection);
    }
  } catch (err) {
    toast(err.message, true);
  }
}

window.toggleStudentStatus = async function (id, status) {
  try {
    await apiFetch(`/students/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) });
    toast(`Student account set to ${status}`);
    loadUsersSection(state.userPage);
    loadOverview();
  } catch (err) {
    toast(err.message, true);
  }
};

window.deleteStudentAccount = async function (id, name) {
  if (!confirm(`Delete student "${name}" permanently?`)) return;
  try {
    await apiFetch(`/student/${id}`, { method: "DELETE" });
    toast("Student deleted");
    loadUsersSection(state.userPage);
    loadOverview();
  } catch (err) {
    toast(err.message, true);
  }
};

/* ---------------- RECRUITER MANAGEMENT ---------------- */

async function loadRecruitersSection(page = 1) {
  state.recPage = page;
  const search = document.getElementById("recSearch").value.trim();
  const vs = document.getElementById("recVerifyFilter").value;
  const qs = new URLSearchParams({ page, limit: 15 });
  if (search) qs.set("search", search);
  if (vs) qs.set("verification_status", vs);

  try {
    const data = await apiFetch(`/recruiters-list?${qs.toString()}`);
    const box = document.getElementById("recruitersTableContainer");
    if (!data.recruiters.length) {
      box.innerHTML = emptyHtml("fa-regular fa-building", "No recruiters registered yet.");
      renderPagination("recruitersPagination", 0, 1, 15, loadRecruitersSection);
      return;
    }

    box.innerHTML = `
      <table class="data-table">
        <thead><tr><th>Company &amp; Recruiter</th><th>Contact &amp; Website</th><th>Registered</th><th>Verification</th><th>Jobs / Apps / Hired</th><th>Actions</th></tr></thead>
        <tbody>
          ${data.recruiters.map((r) => `
            <tr>
              <td>
                <strong>${esc(r.company_name)}</strong>
                <div style="font-size:0.75rem;color:#94a3b8;">${esc(r.recruiter_name)} · ${esc(r.company_location || "Location unavailable")}</div>
              </td>
              <td>
                <div>${esc(r.company_email || r.email)}</div>
                <div style="font-size:0.75rem;color:#38bdf8;">${r.website ? `<a href="${esc(r.website)}" target="_blank" rel="noopener" style="color:#38bdf8;">${esc(r.website)}</a>` : "No website"}</div>
              </td>
              <td>${fmtDate(r.created_at)}</td>
              <td>${statusBadge(r.verification_status)} ${statusBadge(r.account_status)}</td>
              <td><strong>${r.jobs_posted}</strong> jobs · <strong>${r.applications_received}</strong> apps · <strong>${r.hired_count}</strong> hired</td>
              <td class="action-cell">
                <button class="btn btn-success btn-sm" onclick="verifyRecruiterAction(${r.id}, 'Verified')">Approve</button>
                <button class="btn btn-warning btn-sm" onclick="verifyRecruiterAction(${r.id}, 'Rejected')">Reject</button>
                <button class="btn btn-ghost btn-sm" onclick="toggleRecruiterStatus(${r.id}, '${r.account_status === "Active" ? "Suspended" : "Active"}')">
                  ${r.account_status === "Active" ? "Suspend" : "Activate"}
                </button>
                <button class="btn btn-danger btn-sm" onclick="deleteRecruiterAccount(${r.id}, '${esc(r.company_name)}')"><i class="fa-solid fa-trash"></i></button>
              </td>
            </tr>`).join("")}
        </tbody>
      </table>`;
    renderPagination("recruitersPagination", data.total, data.page, data.limit, loadRecruitersSection);
  } catch (err) {
    toast(err.message, true);
  }
}

window.verifyRecruiterAction = async function (id, verification_status) {
  try {
    await apiFetch(`/recruiters/${id}/verify`, {
      method: "PATCH",
      body: JSON.stringify({ verification_status }),
    });
    toast(`Recruiter status set to ${verification_status}`);
    if (state.section === "recruiters") loadRecruitersSection(state.recPage);
    if (state.section === "users") loadUsersSection(state.userPage);
    loadOverview();
  } catch (err) {
    toast(err.message, true);
  }
};

window.toggleRecruiterStatus = async function (id, status) {
  try {
    await apiFetch(`/recruiters/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) });
    toast(`Recruiter account set to ${status}`);
    if (state.section === "recruiters") loadRecruitersSection(state.recPage);
    if (state.section === "users") loadUsersSection(state.userPage);
    loadOverview();
  } catch (err) {
    toast(err.message, true);
  }
};

window.deleteRecruiterAccount = async function (id, name) {
  if (!confirm(`Delete recruiter "${name}" permanently?`)) return;
  try {
    await apiFetch(`/recruiter/${id}`, { method: "DELETE" });
    toast("Recruiter deleted");
    if (state.section === "recruiters") loadRecruitersSection(state.recPage);
    if (state.section === "users") loadUsersSection(state.userPage);
    loadOverview();
  } catch (err) {
    toast(err.message, true);
  }
};

/* ---------------- JOB MANAGEMENT ---------------- */

async function loadJobsSection(page = 1) {
  state.jobPage = page;
  const search = document.getElementById("jobSearch").value.trim();
  const appSt = document.getElementById("jobApprovalFilter").value;
  const actSt = document.getElementById("jobActiveFilter").value;

  const qs = new URLSearchParams({ page, limit: 15 });
  if (search) qs.set("search", search);
  if (appSt) qs.set("approval_status", appSt);
  if (actSt) qs.set("job_status", actSt);

  try {
    const data = await apiFetch(`/jobs?${qs.toString()}`);
    const box = document.getElementById("jobsTableContainer");
    if (!data.jobs.length) {
      box.innerHTML = emptyHtml("fa-solid fa-briefcase", "No job postings available.");
      renderPagination("jobsPagination", 0, 1, 15, loadJobsSection);
      return;
    }

    box.innerHTML = `
      <table class="data-table">
        <thead><tr><th>Job Title &amp; Company</th><th>Type &amp; Location</th><th>Salary / Skills</th><th>Dates</th><th>Apps</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          ${data.jobs.map((j) => {
            const activeLbl = j.is_active ? "Active" : "Closed";
            const skillsStr = (j.required_skills || []).slice(0, 4).join(", ") || "Data unavailable";
            return `
              <tr>
                <td><strong>${esc(j.title)}</strong><div style="font-size:0.75rem;color:#94a3b8;">${esc(j.company_name)}</div></td>
                <td>${esc(j.job_type || "Full-time")} · ${esc(j.work_mode || "On-site")}<div style="font-size:0.75rem;color:#94a3b8;">${esc(j.location)}</div></td>
                <td><div>${esc(j.salary_package || "Not specified")}</div><div style="font-size:0.74rem;color:#a5b4fc;">${esc(skillsStr)}</div></td>
                <td><div>Posted: ${fmtDate(j.created_at)}</div><div style="font-size:0.74rem;color:#94a3b8;">Deadline: ${esc(j.deadline || "Open")}</div></td>
                <td><strong>${j.applications_count}</strong></td>
                <td>${statusBadge(j.approval_status)} ${statusBadge(activeLbl)}</td>
                <td class="action-cell">
                  <button class="btn btn-ghost btn-sm" onclick='viewJobDetailModal(${JSON.stringify(j).replace(/'/g, "&#39;")})' title="View"><i class="fa-solid fa-eye"></i></button>
                  <button class="btn btn-success btn-sm" onclick="jobAction(${j.id}, 'approve')">Approve</button>
                  <button class="btn btn-warning btn-sm" onclick="jobAction(${j.id}, 'reject')">Reject</button>
                  <button class="btn btn-cyan btn-sm" onclick='openEditJobModal(${JSON.stringify(j).replace(/'/g, "&#39;")})'><i class="fa-solid fa-pen"></i></button>
                  <button class="btn btn-ghost btn-sm" onclick="jobAction(${j.id}, '${j.is_active ? "close" : "reopen"}')">${j.is_active ? "Close" : "Reopen"}</button>
                  <button class="btn btn-danger btn-sm" onclick="deleteJobAdmin(${j.id}, '${esc(j.title)}')"><i class="fa-solid fa-trash"></i></button>
                </td>
              </tr>`;
          }).join("")}
        </tbody>
      </table>`;
    renderPagination("jobsPagination", data.total, data.page, data.limit, loadJobsSection);
  } catch (err) {
    toast(err.message, true);
  }
}

window.viewJobDetailModal = function (j) {
  openModal(
    j.title,
    `<div style="display:flex;flex-direction:column;gap:10px;font-size:0.88rem;">
      <div><strong>Company:</strong> ${esc(j.company_name)} · <strong>Location:</strong> ${esc(j.location)}</div>
      <div><strong>Type:</strong> ${esc(j.job_type)} · <strong>Mode:</strong> ${esc(j.work_mode)} · <strong>Vacancies:</strong> ${j.vacancies}</div>
      <div><strong>Salary:</strong> ${esc(j.salary_package || "Not specified")} · <strong>Experience:</strong> ${esc(j.experience_level || "Not specified")}</div>
      <div><strong>Required Skills:</strong> ${(j.required_skills || []).map((s) => `<span class="badge badge-purple">${esc(s)}</span>`).join(" ") || "Data unavailable"}</div>
      <div><strong>Status:</strong> ${statusBadge(j.approval_status)} ${statusBadge(j.is_active ? "Active" : "Closed")} · <strong>Applications:</strong> ${j.applications_count}</div>
      <div class="glass-card" style="padding:12px;"><strong>Description:</strong><p style="margin-top:6px;white-space:pre-wrap;color:#cbd5e1;">${esc(j.description)}</p></div>
    </div>`,
    false
  );
};

window.openEditJobModal = function (j) {
  openModal(
    `Edit Job — ${j.title}`,
    `<form id="adminEditJobForm">
      <div class="form-grid-2">
        <div class="form-field"><label>Title</label><input class="input-dark" id="ejTitle" value="${esc(j.title)}" required /></div>
        <div class="form-field"><label>Company</label><input class="input-dark" id="ejCompany" value="${esc(j.company_name)}" required /></div>
        <div class="form-field"><label>Location</label><input class="input-dark" id="ejLocation" value="${esc(j.location)}" required /></div>
        <div class="form-field"><label>Salary Package</label><input class="input-dark" id="ejSalary" value="${esc(j.salary_package)}" /></div>
        <div class="form-field"><label>Job Type</label><input class="input-dark" id="ejType" value="${esc(j.job_type)}" /></div>
        <div class="form-field"><label>Vacancies</label><input class="input-dark" type="number" min="1" id="ejVac" value="${j.vacancies}" /></div>
      </div>
      <div class="form-field"><label>Required Skills (comma separated)</label><input class="input-dark" id="ejSkills" value="${esc((j.required_skills || []).join(", "))}" /></div>
      <div class="form-field"><label>Description</label><textarea class="textarea-dark" id="ejDesc">${esc(j.description)}</textarea></div>
      <button type="submit" class="btn btn-primary">Save Job Changes</button>
    </form>`,
    false
  );
  document.getElementById("adminEditJobForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      await apiFetch(`/jobs/${j.id}`, {
        method: "PUT",
        body: JSON.stringify({
          title: document.getElementById("ejTitle").value,
          company_name: document.getElementById("ejCompany").value,
          location: document.getElementById("ejLocation").value,
          salary_package: document.getElementById("ejSalary").value,
          job_type: document.getElementById("ejType").value,
          vacancies: Number(document.getElementById("ejVac").value || 1),
          required_skills: document.getElementById("ejSkills").value,
          description: document.getElementById("ejDesc").value,
        }),
      });
      toast("Job updated");
      closeModal();
      loadJobsSection(state.jobPage);
    } catch (err) {
      toast(err.message, true);
    }
  });
};

window.jobAction = async function (jobId, action) {
  try {
    const res = await apiFetch(`/jobs/${jobId}/action`, {
      method: "PATCH",
      body: JSON.stringify({ action }),
    });
    toast(res.message);
    loadJobsSection(state.jobPage);
    loadOverview();
  } catch (err) {
    toast(err.message, true);
  }
};

window.deleteJobAdmin = async function (jobId, title) {
  if (!confirm(`Delete job "${title}" permanently?`)) return;
  try {
    await apiFetch(`/jobs/${jobId}`, { method: "DELETE" });
    toast("Job deleted");
    loadJobsSection(state.jobPage);
    loadOverview();
  } catch (err) {
    toast(err.message, true);
  }
};

/* ---------------- APPLICATION MANAGEMENT ---------------- */

async function loadApplicationsSection(page = 1) {
  state.appPage = page;
  const search = document.getElementById("appSearch").value.trim();
  const jobId = document.getElementById("appJobFilter").value;
  const company = document.getElementById("appCompanyFilter").value;
  const dept = document.getElementById("appDeptFilter").value;
  const status = document.getElementById("appStatusFilter").value;
  const df = document.getElementById("appDateFrom").value;
  const dt = document.getElementById("appDateTo").value;

  const qs = new URLSearchParams({ page, limit: 20 });
  if (search) qs.set("search", search);
  if (jobId) qs.set("job_id", jobId);
  if (company) qs.set("company", company);
  if (dept) qs.set("department", dept);
  if (status) qs.set("status", status);
  if (df) qs.set("date_from", df);
  if (dt) qs.set("date_to", dt);

  try {
    const data = await apiFetch(`/applications?${qs.toString()}`);

    // Populate real dropdown filters preserving selection
    if (data.filters) {
      const jf = document.getElementById("appJobFilter");
      const cf = document.getElementById("appCompanyFilter");
      const dpf = document.getElementById("appDeptFilter");
      if (jf.options.length <= 1) {
        data.filters.jobs.forEach((jb) => {
          const opt = document.createElement("option");
          opt.value = jb.id;
          opt.textContent = `${jb.title} (${jb.company_name})`;
          jf.appendChild(opt);
        });
      }
      if (cf.options.length <= 1) {
        data.filters.companies.forEach((cn) => {
          const opt = document.createElement("option");
          opt.value = cn;
          opt.textContent = cn;
          cf.appendChild(opt);
        });
      }
      if (dpf.options.length <= 1) {
        data.filters.departments.forEach((dp) => {
          const opt = document.createElement("option");
          opt.value = dp;
          opt.textContent = dp;
          dpf.appendChild(opt);
        });
      }
    }

    const box = document.getElementById("applicationsTableContainer");
    if (!data.applications.length) {
      box.innerHTML = emptyHtml("fa-regular fa-folder-open", "No applications received yet.");
      renderPagination("applicationsPagination", 0, 1, 20, loadApplicationsSection);
      return;
    }

    box.innerHTML = `
      <table class="data-table">
        <thead><tr><th>Student</th><th>Applied Job</th><th>Company</th><th>Applied Date</th><th>Resume</th><th>App Status</th><th>Interview Status</th></tr></thead>
        <tbody>
          ${data.applications.map((a) => `
            <tr>
              <td><strong>${esc(a.student_name)}</strong><div style="font-size:0.74rem;color:#94a3b8;">${esc(a.department || "No dept")} · ${esc(a.student_email)}</div></td>
              <td>${esc(a.job_title)}</td>
              <td>${esc(a.company_name)}</td>
              <td>${fmtDateTime(a.applied_at)}</td>
              <td>${a.has_resume ? `<button class="btn btn-cyan btn-sm" onclick="viewAdminResume(${a.student_id})"><i class="fa-solid fa-file-lines"></i> View Resume</button>` : `<span style="color:#94a3b8;">No resume</span>`}</td>
              <td>${statusBadge(a.status)}</td>
              <td>${statusBadge(a.interview_status)} ${a.interview_date ? `<div style="font-size:0.72rem;color:#94a3b8;">${esc(a.interview_date)}</div>` : ""}</td>
            </tr>`).join("")}
        </tbody>
      </table>`;
    renderPagination("applicationsPagination", data.total, data.page, data.limit, loadApplicationsSection);
  } catch (err) {
    toast(err.message, true);
  }
}

window.viewAdminResume = async function (studentId) {
  try {
    const res = await apiFetch(`/applications/resumes/${studentId}`);
    openModal(
      `Student Resume — ${res.full_name}`,
      `<pre style="white-space:pre-wrap;font-size:0.83rem;color:#e2e8f0;background:rgba(15,23,42,0.7);padding:14px;border-radius:12px;">${esc(JSON.stringify(res.resume, null, 2))}</pre>`,
      false
    );
  } catch (err) {
    toast(err.message, true);
  }
};

/* ---------------- AI CAREER MONITORING ---------------- */

async function loadAiMonitoring() {
  try {
    const data = await apiFetch("/ai-monitoring");
    const st = data.service_status;
    document.getElementById("aiMonitoringStatusBanner").innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
        <div>
          <h3 style="font-size:1rem;"><i class="fa-solid fa-microchip" style="color:#38bdf8;"></i> AI Service Status: ${esc(st.provider_status)}</h3>
          <p style="font-size:0.8rem;color:#94a3b8;margin-top:4px;">Keys &amp; secrets remain protected server-side. Reporting genuine configuration &amp; recorded database sessions only.</p>
        </div>
        <div>
          ${st.external_llm_configured ? statusBadge("Online") : statusBadge("Local Engine")}
        </div>
      </div>`;

    const m = data.metrics;
    const cards = [
      ["Career Guidance Sessions", m.career_guidance_sessions, "fa-compass"],
      ["Resume Analysis Sessions", m.resume_analysis_sessions, "fa-file-waveform"],
      ["Mock Interview Sessions", m.mock_interview_sessions, "fa-microphone"],
      ["Skill Recommendations", m.skill_recommendation_sessions, "fa-wand-magic-sparkles"],
      ["AI Chatbot Sessions", m.chatbot_sessions, "fa-comments"],
      ["AI Study Planner Tasks", m.planner_ai_tasks, "fa-calendar-day"],
    ];
    document.getElementById("aiMonitoringKpis").innerHTML = cards
      .map(
        ([lbl, val, ic]) => `
        <div class="kpi-mini-card">
          <div class="kpi-mini-head"><span>${esc(lbl)}</span><i class="fa-solid ${ic}"></i></div>
          <div class="kpi-mini-val">${val}</div>
        </div>`
      )
      .join("");

    const hBox = document.getElementById("aiHistoryContainer");
    if (!data.history.length) {
      hBox.innerHTML = emptyHtml("fa-solid fa-robot", "No AI usage sessions recorded yet.");
    } else {
      hBox.innerHTML = `
        <table class="data-table">
          <thead><tr><th>Student</th><th>Feature</th><th>Engine</th><th>Status</th><th>Time</th></tr></thead>
          <tbody>${data.history.map((h) => `
            <tr>
              <td>${esc(h.student_name)}</td>
              <td>${esc(h.feature_type)}<div style="font-size:0.74rem;color:#94a3b8;">${esc(h.prompt_summary)}</div></td>
              <td>${esc(h.model_or_engine)}</td>
              <td>${statusBadge(h.status)}</td>
              <td>${fmtDateTime(h.created_at)}</td>
            </tr>`).join("")}</tbody>
        </table>`;
    }

    const mBox = document.getElementById("aiMockInterviewsContainer");
    if (!data.mock_interviews.length) {
      mBox.innerHTML = emptyHtml("fa-solid fa-microphone-slash", "No mock interview sessions recorded yet.");
    } else {
      mBox.innerHTML = `
        <table class="data-table">
          <thead><tr><th>Student</th><th>Category</th><th>Questions</th><th>Score</th><th>Completed</th></tr></thead>
          <tbody>${data.mock_interviews.map((mi) => `
            <tr>
              <td>${esc(mi.student_name)}</td>
              <td>${esc(mi.category)}</td>
              <td>${mi.questions_count}</td>
              <td>${mi.overall_score}</td>
              <td>${fmtDateTime(mi.completed_at)}</td>
            </tr>`).join("")}</tbody>
        </table>`;
    }
  } catch (err) {
    toast(err.message, true);
  }
}

/* ---------------- CONTENT MANAGEMENT ---------------- */

async function loadContentSection() {
  try {
    const data = await apiFetch("/content/overview");
    state.contentData = data;
    renderContentTab();
  } catch (err) {
    toast(err.message, true);
  }
}

function renderContentTab() {
  const data = state.contentData;
  if (!data) return;
  const box = document.getElementById("contentTabContainer");
  const tab = state.contentTab;

  if (tab === "questions") {
    box.innerHTML = `
      <div class="card-header">
        <div class="card-title"><i class="fa-solid fa-circle-question"></i> Aptitude &amp; Technical Question Bank (${data.questions.length})</div>
        <button class="btn btn-primary btn-sm" onclick="openQuestionModal()"><i class="fa-solid fa-plus"></i> Add Question</button>
      </div>
      ${data.questions.length ? `<div class="table-wrap"><table class="data-table">
        <thead><tr><th>Category / Topic</th><th>Question</th><th>Answer</th><th>Actions</th></tr></thead>
        <tbody>${data.questions.map((q) => `
          <tr>
            <td><strong>${esc(q.category)}</strong><div style="font-size:0.74rem;color:#94a3b8;">${esc(q.topic)}</div></td>
            <td>${esc(q.question_text)}</td>
            <td><span class="badge badge-green">${esc(q.correct_option)}</span></td>
            <td class="action-cell">
              <button class="btn btn-cyan btn-sm" onclick='openQuestionModal(${JSON.stringify(q).replace(/'/g, "&#39;")})'><i class="fa-solid fa-pen"></i></button>
              <button class="btn btn-danger btn-sm" onclick="deleteContentItem('questions', ${q.id})"><i class="fa-solid fa-trash"></i></button>
            </td>
          </tr>`).join("")}</tbody></table></div>` : emptyHtml("fa-regular fa-circle-question", "No questions found in database.")}
    `;
  } else if (tab === "coding") {
    box.innerHTML = `
      <div class="card-header">
        <div class="card-title"><i class="fa-solid fa-code"></i> Coding Problems (${data.coding_problems.length})</div>
        <button class="btn btn-primary btn-sm" onclick="openCodingModal()"><i class="fa-solid fa-plus"></i> Add Coding Problem</button>
      </div>
      ${data.coding_problems.length ? `<div class="table-wrap"><table class="data-table">
        <thead><tr><th>Title</th><th>Category</th><th>Difficulty</th><th>XP</th><th>Actions</th></tr></thead>
        <tbody>${data.coding_problems.map((c) => `
          <tr>
            <td><strong>${esc(c.title)}</strong></td>
            <td>${esc(c.category)}</td>
            <td>${statusBadge(c.difficulty)}</td>
            <td>${c.xp_reward} XP</td>
            <td class="action-cell">
              <button class="btn btn-cyan btn-sm" onclick='openCodingModal(${JSON.stringify(c).replace(/'/g, "&#39;")})'><i class="fa-solid fa-pen"></i></button>
              <button class="btn btn-danger btn-sm" onclick="deleteContentItem('coding', ${c.id})"><i class="fa-solid fa-trash"></i></button>
            </td>
          </tr>`).join("")}</tbody></table></div>` : emptyHtml("fa-solid fa-code", "No coding problems in database.")}
    `;
  } else {
    box.innerHTML = `
      <div class="card-header">
        <div class="card-title"><i class="fa-solid fa-book"></i> Roadmaps, HR Questions &amp; Skill Materials (${data.resources.length})</div>
        <button class="btn btn-primary btn-sm" onclick="openResourceModal()"><i class="fa-solid fa-plus"></i> Add Resource</button>
      </div>
      ${data.resources.length ? `<div class="table-wrap"><table class="data-table">
        <thead><tr><th>Title</th><th>Type</th><th>Domain</th><th>Difficulty</th><th>Actions</th></tr></thead>
        <tbody>${data.resources.map((r) => `
          <tr>
            <td><strong>${esc(r.title)}</strong><div style="font-size:0.74rem;color:#94a3b8;">${esc(r.description)}</div></td>
            <td><span class="badge badge-purple">${esc(r.resource_type)}</span></td>
            <td>${esc(r.domain)}</td>
            <td>${esc(r.difficulty)}</td>
            <td class="action-cell">
              <button class="btn btn-cyan btn-sm" onclick='openResourceModal(${JSON.stringify(r).replace(/'/g, "&#39;")})'><i class="fa-solid fa-pen"></i></button>
              <button class="btn btn-danger btn-sm" onclick="deleteContentItem('resources', ${r.id})"><i class="fa-solid fa-trash"></i></button>
            </td>
          </tr>`).join("")}</tbody></table></div>` : emptyHtml("fa-solid fa-folder-open", "No custom roadmaps, HR questions, or materials added yet.")}
    `;
  }
}

window.openQuestionModal = function (q = null) {
  openModal(
    q ? "Edit Assessment Question" : "Add Aptitude / Technical Question",
    `<form id="questionCrudForm">
      <div class="form-grid-2">
        <div class="form-field"><label>Category</label><select class="select-dark" id="qCat"><option ${q && q.category === "Aptitude" ? "selected" : ""}>Aptitude</option><option ${q && q.category === "Technical" ? "selected" : ""}>Technical</option></select></div>
        <div class="form-field"><label>Topic</label><input class="input-dark" id="qTopic" value="${esc(q ? q.topic : "")}" placeholder="e.g. Quantitative, DSA" /></div>
      </div>
      <div class="form-field"><label>Question Text</label><textarea class="textarea-dark" id="qText" required>${esc(q ? q.question_text : "")}</textarea></div>
      <div class="form-grid-2">
        <div class="form-field"><label>Option A</label><input class="input-dark" id="qA" value="${esc(q ? q.option_a : "")}" required /></div>
        <div class="form-field"><label>Option B</label><input class="input-dark" id="qB" value="${esc(q ? q.option_b : "")}" required /></div>
        <div class="form-field"><label>Option C</label><input class="input-dark" id="qC" value="${esc(q ? q.option_c : "")}" required /></div>
        <div class="form-field"><label>Option D</label><input class="input-dark" id="qD" value="${esc(q ? q.option_d : "")}" required /></div>
      </div>
      <div class="form-field"><label>Correct Option (A, B, C, or D)</label><input class="input-dark" id="qAns" value="${esc(q ? q.correct_option : "A")}" required /></div>
      <div class="form-field"><label>Explanation</label><textarea class="textarea-dark" id="qExp">${esc(q ? q.explanation : "")}</textarea></div>
      <button type="submit" class="btn btn-primary">${q ? "Update Question" : "Create Question"}</button>
    </form>`,
    false
  );
  document.getElementById("questionCrudForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {
      category: document.getElementById("qCat").value,
      topic: document.getElementById("qTopic").value,
      question_text: document.getElementById("qText").value,
      option_a: document.getElementById("qA").value,
      option_b: document.getElementById("qB").value,
      option_c: document.getElementById("qC").value,
      option_d: document.getElementById("qD").value,
      correct_option: document.getElementById("qAns").value,
      explanation: document.getElementById("qExp").value,
    };
    try {
      await apiFetch(q ? `/content/questions/${q.id}` : "/content/questions", {
        method: q ? "PUT" : "POST",
        body: JSON.stringify(payload),
      });
      toast(q ? "Question updated" : "Question created");
      closeModal();
      loadContentSection();
    } catch (err) {
      toast(err.message, true);
    }
  });
};

window.openCodingModal = function (c = null) {
  openModal(
    c ? "Edit Coding Problem" : "Add Coding Question",
    `<form id="codingCrudForm">
      <div class="form-grid-2">
        <div class="form-field"><label>Title</label><input class="input-dark" id="cpTitle" value="${esc(c ? c.title : "")}" required /></div>
        <div class="form-field"><label>Category</label><input class="input-dark" id="cpCat" value="${esc(c ? c.category : "Arrays")}" required /></div>
        <div class="form-field"><label>Difficulty</label><select class="select-dark" id="cpDiff"><option ${c && c.difficulty === "Easy" ? "selected" : ""}>Easy</option><option ${c && c.difficulty === "Medium" ? "selected" : ""}>Medium</option><option ${c && c.difficulty === "Hard" ? "selected" : ""}>Hard</option></select></div>
        <div class="form-field"><label>XP Reward</label><input class="input-dark" type="number" id="cpXp" value="${c ? c.xp_reward : 30}" /></div>
      </div>
      <div class="form-field"><label>Problem Description</label><textarea class="textarea-dark" id="cpDesc" required>${esc(c ? c.description : "")}</textarea></div>
      <div class="form-grid-2">
        <div class="form-field"><label>Sample Input</label><input class="input-dark" id="cpIn" value="${esc(c ? c.sample_input : "")}" /></div>
        <div class="form-field"><label>Sample Output</label><input class="input-dark" id="cpOut" value="${esc(c ? c.sample_output : "")}" /></div>
      </div>
      <button type="submit" class="btn btn-primary">${c ? "Update Problem" : "Create Problem"}</button>
    </form>`,
    false
  );
  document.getElementById("codingCrudForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {
      title: document.getElementById("cpTitle").value,
      category: document.getElementById("cpCat").value,
      difficulty: document.getElementById("cpDiff").value,
      xp_reward: Number(document.getElementById("cpXp").value || 30),
      description: document.getElementById("cpDesc").value,
      sample_input: document.getElementById("cpIn").value,
      sample_output: document.getElementById("cpOut").value,
    };
    try {
      await apiFetch(c ? `/content/coding/${c.id}` : "/content/coding", {
        method: c ? "PUT" : "POST",
        body: JSON.stringify(payload),
      });
      toast(c ? "Problem updated" : "Coding problem added");
      closeModal();
      loadContentSection();
    } catch (err) {
      toast(err.message, true);
    }
  });
};

window.openResourceModal = function (r = null) {
  openModal(
    r ? "Edit Learning Resource" : "Add Learning Resource / Roadmap / HR Question",
    `<form id="resCrudForm">
      <div class="form-grid-2">
        <div class="form-field"><label>Title</label><input class="input-dark" id="rTitle" value="${esc(r ? r.title : "")}" required /></div>
        <div class="form-field"><label>Type</label><select class="select-dark" id="rType"><option>Learning Resource</option><option>Career Roadmap</option><option>HR Question</option><option>Skill Material</option></select></div>
        <div class="form-field"><label>Domain</label><input class="input-dark" id="rDomain" value="${esc(r ? r.domain : "General")}" required /></div>
        <div class="form-field"><label>Difficulty</label><select class="select-dark" id="rDiff"><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></div>
      </div>
      <div class="form-field"><label>URL (optional)</label><input class="input-dark" id="rUrl" value="${esc(r ? r.content_url : "")}" /></div>
      <div class="form-field"><label>Description / Notes</label><textarea class="textarea-dark" id="rDesc">${esc(r ? r.description : "")}</textarea></div>
      <div class="form-field"><label>Body Content / Answer Guide</label><textarea class="textarea-dark" id="rBody">${esc(r ? r.content_body : "")}</textarea></div>
      <button type="submit" class="btn btn-primary">${r ? "Update Resource" : "Save Resource"}</button>
    </form>`,
    false
  );
  if (r) {
    document.getElementById("rType").value = r.resource_type;
    document.getElementById("rDiff").value = r.difficulty || "Beginner";
  }
  document.getElementById("resCrudForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {
      title: document.getElementById("rTitle").value,
      resource_type: document.getElementById("rType").value,
      domain: document.getElementById("rDomain").value,
      difficulty: document.getElementById("rDiff").value,
      content_url: document.getElementById("rUrl").value,
      description: document.getElementById("rDesc").value,
      content_body: document.getElementById("rBody").value,
    };
    try {
      await apiFetch(r ? `/content/resources/${r.id}` : "/content/resources", {
        method: r ? "PUT" : "POST",
        body: JSON.stringify(payload),
      });
      toast(r ? "Resource updated" : "Resource added");
      closeModal();
      loadContentSection();
    } catch (err) {
      toast(err.message, true);
    }
  });
};

window.deleteContentItem = async function (kind, id) {
  if (!confirm("Delete this content item?")) return;
  try {
    await apiFetch(`/content/${kind}/${id}`, { method: "DELETE" });
    toast("Item deleted");
    loadContentSection();
  } catch (err) {
    toast(err.message, true);
  }
};

/* ---------------- ANALYTICS & REPORTS (12 CHARTS) ---------------- */

function baseChartOptions() {
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: "#cbd5e1", boxWidth: 12 } },
    },
    scales: {
      x: { ticks: { color: "#94a3b8" }, grid: { color: "rgba(148,163,184,0.08)" } },
      y: { beginAtZero: true, ticks: { color: "#94a3b8", precision: 0 }, grid: { color: "rgba(148,163,184,0.08)" } },
    },
  };
}

function makeChart(key, canvasId, type, labels, datasets, customOptions = null) {
  destroyChart(key);
  const canvas = document.getElementById(canvasId);
  if (!canvas || typeof Chart === "undefined") return;
  state.charts[key] = new Chart(canvas, {
    type,
    data: { labels, datasets },
    options: customOptions || baseChartOptions(),
  });
}

async function loadAnalyticsSection() {
  const rng = document.getElementById("analyticsRangeSelect").value;
  const s = document.getElementById("analyticsStart").value;
  const e = document.getElementById("analyticsEnd").value;
  const qs = new URLSearchParams({ range: rng });
  if (rng === "custom" && s && e) {
    qs.set("start_date", s);
    qs.set("end_date", e);
  }

  try {
    const a = await apiFetch(`/analytics?${qs.toString()}`);
    state.analyticsData = a;

    makeChart("ch1", "chStudentReg", "line", a.labels, [
      { label: "Students", data: a.monthly_student_registration, borderColor: "#38bdf8", backgroundColor: "rgba(56,189,248,0.16)", fill: true, tension: 0.35 },
    ]);
    makeChart("ch2", "chRecruiterReg", "line", a.labels, [
      { label: "Recruiters", data: a.monthly_recruiter_registration, borderColor: "#a855f7", backgroundColor: "rgba(168,85,247,0.16)", fill: true, tension: 0.35 },
    ]);
    makeChart("ch3", "chJobTrends", "bar", a.labels, [
      { label: "Jobs Posted", data: a.monthly_job_postings, backgroundColor: "#6366f1", borderRadius: 6 },
    ]);
    makeChart("ch4", "chAppTrends", "line", a.labels, [
      { label: "Applications", data: a.monthly_applications, borderColor: "#22d3ee", backgroundColor: "rgba(34,211,238,0.15)", fill: true, tension: 0.35 },
    ]);

    const ud = a.user_distribution;
    makeChart(
      "ch5",
      "chUserDist",
      "doughnut",
      ["Students", "Recruiters", "Admins"],
      [{ data: [ud.students, ud.recruiters, ud.admins], backgroundColor: ["#6366f1", "#22d3ee", "#ec4899"], borderColor: "#0b1026", borderWidth: 3 }],
      { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: "bottom", labels: { color: "#cbd5e1" } } } }
    );

    makeChart("ch6", "chDeptStats", "bar", a.department_stats.map((d) => d.department), [
      { label: "Students", data: a.department_stats.map((d) => d.count), backgroundColor: "#3b82f6", borderRadius: 6 },
    ]);

    const ps = a.placement_statistics;
    makeChart(
      "ch7",
      "chPlacementStats",
      "bar",
      ["Applied", "Shortlisted", "Interview", "Selected", "Rejected"],
      [{ label: "Count", data: [ps.total_applications, ps.shortlisted, ps.interview_stage, ps.selected, ps.rejected], backgroundColor: ["#6366f1", "#38bdf8", "#a855f7", "#10b981", "#f43f5e"], borderRadius: 6 }]
    );

    const asEntries = Object.entries(a.application_status_distribution || {});
    makeChart(
      "ch8",
      "chAppStatus",
      "pie",
      asEntries.length ? asEntries.map((x) => x[0]) : ["No Applications"],
      [{ data: asEntries.length ? asEntries.map((x) => x[1]) : [0], backgroundColor: ["#f59e0b", "#38bdf8", "#8b5cf6", "#10b981", "#f43f5e"], borderColor: "#0b1026", borderWidth: 2 }],
      { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: "bottom", labels: { color: "#cbd5e1" } } } }
    );

    makeChart("ch9", "chTopSkills", "bar", a.most_demanded_skills.map((sk) => sk.skill), [
      { label: "Job Mentions", data: a.most_demanded_skills.map((sk) => sk.count), backgroundColor: "#a855f7", borderRadius: 6 },
    ]);

    const lp = a.student_learning_progress;
    makeChart(
      "ch10",
      "chLearningProg",
      "bar",
      ["Modules Done", "In Progress", "Passed Tests", "Retry Tests", "Coding Accepted"],
      [{ label: "Recorded Activity", data: [lp.completed_modules, lp.in_progress_modules, lp.passed_tests, lp.failed_or_retry_tests, lp.accepted_coding], backgroundColor: ["#10b981", "#f59e0b", "#38bdf8", "#f43f5e", "#8b5cf6"], borderRadius: 6 }]
    );

    const ivEntries = Object.entries((a.interview_statistics && a.interview_statistics.by_status) || {});
    makeChart(
      "ch11",
      "chInterviewStats",
      "doughnut",
      ivEntries.length ? ivEntries.map((x) => x[0]) : ["No Interviews"],
      [{ data: ivEntries.length ? ivEntries.map((x) => x[1]) : [0], backgroundColor: ["#38bdf8", "#10b981", "#f59e0b", "#f43f5e"], borderColor: "#0b1026", borderWidth: 2 }],
      { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: "bottom", labels: { color: "#cbd5e1" } } } }
    );

    const chComp = a.company_hiring_statistics || [];
    makeChart("ch12", "chCompanyHiring", "bar", chComp.map((c) => c.company), [
      { label: "Jobs", data: chComp.map((c) => c.jobs), backgroundColor: "#3b82f6", borderRadius: 5 },
      { label: "Applications", data: chComp.map((c) => c.applications), backgroundColor: "#22d3ee", borderRadius: 5 },
      { label: "Selected", data: chComp.map((c) => c.selected), backgroundColor: "#10b981", borderRadius: 5 },
    ]);
  } catch (err) {
    toast(err.message, true);
  }
}

/* ---------------- NOTIFICATIONS & SUPPORT ---------------- */

async function loadNotificationsSection() {
  try {
    const data = await apiFetch("/notifications");

    const tBox = document.getElementById("supportTicketsContainer");
    if (!data.support_tickets.length) {
      tBox.innerHTML = emptyHtml("fa-regular fa-life-ring", "No support requests or complaints submitted yet.");
    } else {
      tBox.innerHTML = `
        <table class="data-table">
          <thead><tr><th>User</th><th>Subject &amp; Message</th><th>Category</th><th>Status</th><th>Submitted</th><th>Actions</th></tr></thead>
          <tbody>${data.support_tickets.map((t) => `
            <tr>
              <td><strong>${esc(t.user_name)}</strong><div style="font-size:0.74rem;color:#94a3b8;">${esc(t.user_role)} · ${esc(t.user_email)}</div></td>
              <td><strong>${esc(t.subject)}</strong><div style="font-size:0.78rem;color:#cbd5e1;">${esc(t.message)}</div>${t.admin_reply ? `<div style="font-size:0.75rem;color:#38bdf8;margin-top:3px;">Reply: ${esc(t.admin_reply)}</div>` : ""}</td>
              <td>${esc(t.category)}</td>
              <td>${statusBadge(t.status)}</td>
              <td>${fmtDateTime(t.created_at)}</td>
              <td><button class="btn btn-primary btn-sm" onclick='openTicketModal(${JSON.stringify(t).replace(/'/g, "&#39;")})'>Respond</button></td>
            </tr>`).join("")}</tbody>
        </table>`;
    }

    const aBox = document.getElementById("announcementsHistoryContainer");
    if (!data.announcements.length) {
      aBox.innerHTML = emptyHtml("fa-solid fa-bullhorn", "No announcements published yet.");
    } else {
      aBox.innerHTML = `<div class="activity-feed">${data.announcements.map((a) => `
        <div class="activity-row">
          <div>
            <div class="activity-desc"><strong>${esc(a.title)}</strong> (${esc(a.target_audience)} · ${esc(a.priority)})</div>
            <div style="font-size:0.78rem;color:#94a3b8;margin-top:3px;">${esc(a.message)}</div>
          </div>
          <button class="btn btn-danger btn-sm" onclick="deleteAnnouncement(${a.id})"><i class="fa-solid fa-trash"></i></button>
        </div>`).join("")}</div>`;
    }

    const nBox = document.getElementById("notificationsHistoryContainer");
    if (!data.notifications.length) {
      nBox.innerHTML = emptyHtml("fa-regular fa-bell-slash", "No notifications sent yet.");
    } else {
      nBox.innerHTML = `
        <table class="data-table">
          <thead><tr><th>Audience</th><th>Title</th><th>Type</th><th>Sent</th></tr></thead>
          <tbody>${data.notifications.map((n) => `
            <tr>
              <td>${esc(n.recipient_role)} #${n.user_id}</td>
              <td><strong>${esc(n.title)}</strong><div style="font-size:0.74rem;color:#94a3b8;">${esc(n.message)}</div></td>
              <td>${esc(n.notification_type)}</td>
              <td>${fmtDateTime(n.created_at)}</td>
            </tr>`).join("")}</tbody>
        </table>`;
    }
  } catch (err) {
    toast(err.message, true);
  }
}

window.openTicketModal = function (t) {
  const userMail = (t.user_email || "").trim();
  const gmailBtnHtml = userMail
    ? `<a id="tkGmailLink" href="mailto:${encodeURIComponent(userMail)}?subject=${encodeURIComponent("Re: " + t.subject)}" class="btn btn-cyan" target="_blank" rel="noopener"><i class="fa-solid fa-envelope"></i> Reply via Gmail App</a>`
    : "";
  openModal(
    `Support Ticket #${t.id} — ${t.subject}`,
    `<form id="ticketReplyForm">
      <p style="font-size:0.85rem;color:#cbd5e1;margin-bottom:12px;">From: <strong>${esc(t.user_name)}</strong> (${esc(t.user_role)}${userMail ? ` · ${esc(userMail)}` : ""})</p>
      <div class="form-field"><label>Status</label>
        <select class="select-dark" id="tkStatus">
          <option ${t.status === "Open" ? "selected" : ""}>Open</option>
          <option ${t.status === "In Progress" ? "selected" : ""}>In Progress</option>
          <option ${t.status === "Resolved" ? "selected" : ""}>Resolved</option>
          <option ${t.status === "Closed" ? "selected" : ""}>Closed</option>
        </select>
      </div>
      <div class="form-field"><label>Admin Reply (automatically emails ${esc(userMail || "user")} when Gmail SMTP is configured)</label><textarea class="textarea-dark" id="tkReply">${esc(t.admin_reply)}</textarea></div>
      <div class="action-cell">
        <button type="submit" class="btn btn-primary">Save &amp; Send Reply</button>
        ${gmailBtnHtml}
      </div>
    </form>`,
    false
  );
  const tkReplyEl = document.getElementById("tkReply");
  const tkGmailEl = document.getElementById("tkGmailLink");
  if (tkReplyEl && tkGmailEl && userMail) {
    tkReplyEl.addEventListener("input", () => {
      tkGmailEl.href = `mailto:${encodeURIComponent(userMail)}?subject=${encodeURIComponent("Re: " + t.subject)}&body=${encodeURIComponent(`Hi ${t.user_name},\n\n${tkReplyEl.value}\n\nRegards,\nVP Career Guidance`)}`;
    });
  }
  document.getElementById("ticketReplyForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const res = await apiFetch(`/support/${t.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          status: document.getElementById("tkStatus").value,
          admin_reply: document.getElementById("tkReply").value,
        }),
      });
      toast(res.message || "Support ticket updated");
      closeModal();
      loadNotificationsSection();
      loadOverview();
    } catch (err) {
      toast(err.message, true);
    }
  });
};

window.deleteAnnouncement = async function (id) {
  try {
    await apiFetch(`/announcements/${id}`, { method: "DELETE" });
    toast("Announcement removed");
    loadNotificationsSection();
  } catch (err) {
    toast(err.message, true);
  }
};

/* ---------------- ACTIVITY LOGS ---------------- */

async function loadActivityLogs(page = 1) {
  state.logPage = page;
  const search = document.getElementById("logSearch").value.trim();
  const actor = document.getElementById("logActorFilter").value;
  const action = document.getElementById("logActionFilter").value;
  const qs = new URLSearchParams({ page, limit: 25 });
  if (search) qs.set("search", search);
  if (actor) qs.set("actor_role", actor);
  if (action) qs.set("action_type", action);

  try {
    const data = await apiFetch(`/activity-logs?${qs.toString()}`);
    const box = document.getElementById("activityLogsContainer");
    if (!data.logs.length) {
      box.innerHTML = emptyHtml("fa-solid fa-clipboard-list", "No activity recorded yet.");
      renderPagination("logsPagination", 0, 1, 25, loadActivityLogs);
      return;
    }
    box.innerHTML = `
      <table class="data-table">
        <thead><tr><th>Timestamp</th><th>Actor Role</th><th>Actor Name</th><th>Action Type</th><th>Description</th></tr></thead>
        <tbody>${data.logs.map((l) => `
          <tr>
            <td>${fmtDateTime(l.created_at)}</td>
            <td><span class="badge badge-purple">${esc(l.actor_role)}</span></td>
            <td>${esc(l.actor_name || "System")}</td>
            <td><span class="badge badge-blue">${esc(l.action_type)}</span></td>
            <td>${esc(l.description)}</td>
          </tr>`).join("")}</tbody>
      </table>`;
    renderPagination("logsPagination", data.total, data.page, data.limit, loadActivityLogs);
  } catch (err) {
    toast(err.message, true);
  }
}

/* ---------------- SETTINGS & BACKUP ---------------- */

async function loadSettingsSection() {
  try {
    const me = await apiFetch("/me");
    document.getElementById("setAdminUsername").value = me.username || "";
    document.getElementById("setAdminName").value = me.full_name || "";
    document.getElementById("setAdminEmail").value = me.email || "";
  } catch (err) {
    toast(err.message, true);
  }
}

async function downloadBackupSnapshot() {
  try {
    const token = getToken();
    const res = await fetch(`${ADMIN_API}/backup/export`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Failed to export backup");
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `vp_career_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast("Real MySQL JSON snapshot downloaded");
  } catch (err) {
    toast(err.message, true);
  }
}

/* ---------------- CLOCK & INITIALIZATION ---------------- */

function updateLiveClock() {
  const now = new Date();
  document.getElementById("liveDateText").textContent = now.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  document.getElementById("liveTimeText").textContent = now.toLocaleTimeString("en-IN", {
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function wireEvents() {
  // Sidebar navigation
  document.querySelectorAll(".sidebar-nav .nav-item[data-section]").forEach((btn) => {
    btn.addEventListener("click", () => switchSection(btn.dataset.section));
  });

  // Clickable KPIs & Quick Actions
  document.addEventListener("click", (e) => {
    const jumpEl = e.target.closest("[data-jump]");
    if (jumpEl) switchSection(jumpEl.dataset.jump);
    const ddJump = e.target.closest("[data-section-jump]");
    if (ddJump) {
      document.getElementById("profileDropdown").classList.remove("open");
      switchSection(ddJump.dataset.sectionJump);
    }
  });

  // Mobile sidebar
  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    document.getElementById("adminSidebar").classList.toggle("open");
    document.getElementById("sidebarOverlay").classList.toggle("open");
  });
  document.getElementById("sidebarOverlay").addEventListener("click", () => {
    document.getElementById("adminSidebar").classList.remove("open");
    document.getElementById("sidebarOverlay").classList.remove("open");
  });

  // Topbar actions
  document.getElementById("refreshAllBtn").addEventListener("click", () => switchSection(state.section));
  document.getElementById("topbarNotifBtn").addEventListener("click", () => switchSection("notifications"));
  document.getElementById("adminProfileBtn").addEventListener("click", () => {
    document.getElementById("profileDropdown").classList.toggle("open");
  });
  document.getElementById("dropdownBackupBtn").addEventListener("click", downloadBackupSnapshot);
  document.getElementById("downloadBackupBtn").addEventListener("click", downloadBackupSnapshot);

  document.getElementById("sidebarLogoutBtn").addEventListener("click", redirectToLogin);
  document.getElementById("dropdownLogoutBtn").addEventListener("click", redirectToLogin);

  // Modal close
  document.getElementById("adminModalClose").addEventListener("click", closeModal);
  document.getElementById("adminModalBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "adminModalBackdrop") closeModal();
  });

  // Overview range
  document.getElementById("overviewRangeSelect").addEventListener("change", loadOverview);

  // Performance filters
  document.getElementById("perfFilterBtn").addEventListener("click", () => loadStudentPerformance(1));
  document.getElementById("perfResetBtn").addEventListener("click", () => {
    document.getElementById("perfSearch").value = "";
    document.getElementById("perfDept").value = "";
    document.getElementById("perfGradYear").value = "";
    loadStudentPerformance(1);
  });

  // User tabs & filter
  document.querySelectorAll("[data-user-tab]").forEach((t) => {
    t.addEventListener("click", () => {
      document.querySelectorAll("[data-user-tab]").forEach((x) => x.classList.remove("active"));
      t.classList.add("active");
      state.userTab = t.dataset.userTab;
      loadUsersSection(1);
    });
  });
  document.getElementById("userFilterBtn").addEventListener("click", () => loadUsersSection(1));

  // Recruiter, Job, Application, Log filters
  document.getElementById("recFilterBtn").addEventListener("click", () => loadRecruitersSection(1));
  document.getElementById("jobFilterBtn").addEventListener("click", () => loadJobsSection(1));
  document.getElementById("appFilterBtn").addEventListener("click", () => loadApplicationsSection(1));
  document.getElementById("logFilterBtn").addEventListener("click", () => loadActivityLogs(1));

  // Content tabs
  document.querySelectorAll("[data-content-tab]").forEach((t) => {
    t.addEventListener("click", () => {
      document.querySelectorAll("[data-content-tab]").forEach((x) => x.classList.remove("active"));
      t.classList.add("active");
      state.contentTab = t.dataset.contentTab;
      renderContentTab();
    });
  });

  // Analytics range & CSV export
  document.getElementById("analyticsRangeSelect").addEventListener("change", (e) => {
    const custom = e.target.value === "custom";
    document.getElementById("analyticsStart").style.display = custom ? "" : "none";
    document.getElementById("analyticsEnd").style.display = custom ? "" : "none";
  });
  document.getElementById("analyticsApplyBtn").addEventListener("click", loadAnalyticsSection);
  document.getElementById("exportAnalyticsCsvBtn").addEventListener("click", () => {
    const a = state.analyticsData;
    if (!a) return;
    const rows = [["Period", "Students", "Recruiters", "Jobs", "Applications"]];
    a.labels.forEach((lbl, idx) => {
      rows.push([
        lbl,
        a.monthly_student_registration[idx],
        a.monthly_recruiter_registration[idx],
        a.monthly_job_postings[idx],
        a.monthly_applications[idx],
      ]);
    });
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "vp_career_admin_analytics.csv";
    link.click();
    URL.revokeObjectURL(url);
  });

  // Notifications & Announcements forms
  document.getElementById("notifTargetRole").addEventListener("change", (e) => {
    const needId = e.target.value === "student" || e.target.value === "recruiter";
    document.getElementById("notifTargetIdWrap").style.display = needId ? "" : "none";
  });

  document.getElementById("sendNotifForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const target_role = document.getElementById("notifTargetRole").value;
      const tid = document.getElementById("notifTargetId").value;
      const res = await apiFetch("/notifications/send", {
        method: "POST",
        body: JSON.stringify({
          target_role,
          target_id: tid ? Number(tid) : null,
          title: document.getElementById("notifTitle").value,
          message: document.getElementById("notifMessage").value,
        }),
      });
      toast(res.message);
      e.target.reset();
      loadNotificationsSection();
    } catch (err) {
      toast(err.message, true);
    }
  });

  document.getElementById("publishAnnouncementForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const res = await apiFetch("/announcements", {
        method: "POST",
        body: JSON.stringify({
          target_audience: document.getElementById("annAudience").value,
          priority: document.getElementById("annPriority").value,
          title: document.getElementById("annTitle").value,
          message: document.getElementById("annMessage").value,
        }),
      });
      toast(res.message);
      e.target.reset();
      loadNotificationsSection();
    } catch (err) {
      toast(err.message, true);
    }
  });

  // Settings forms
  document.getElementById("adminProfileForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const res = await apiFetch("/settings/profile", {
        method: "PUT",
        body: JSON.stringify({
          full_name: document.getElementById("setAdminName").value,
          email: document.getElementById("setAdminEmail").value,
        }),
      });
      toast(res.message);
      loadOverview();
    } catch (err) {
      toast(err.message, true);
    }
  });

  document.getElementById("adminPasswordForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const res = await apiFetch("/settings/password", {
        method: "PUT",
        body: JSON.stringify({
          current_password: document.getElementById("setCurPwd").value,
          new_password: document.getElementById("setNewPwd").value,
        }),
      });
      toast(res.message);
      e.target.reset();
    } catch (err) {
      toast(err.message, true);
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const token = getToken();
  const role = localStorage.getItem("user_role");
  if (!token || role !== "admin") {
    redirectToLogin();
    return;
  }
  updateLiveClock();
  setInterval(updateLiveClock, 15000);
  wireEvents();
  loadOverview();
});
