/* ==========================================================
   VP Career Guidance — Student Dashboard Controller
   ========================================================== */

const API_BASE = window.getVpApiBase
  ? window.getVpApiBase()
  : (window.location.port === "8000"
      ? window.location.origin
      : (["127.0.0.1", "localhost", ""].includes(window.location.hostname)
          ? "http://127.0.0.1:8000"
          : "https://ai-career-guidance-and-job-portal-1.onrender.com"));
const STU_API = `${API_BASE}/students`;

const state = {
  student: null,
  appliedJobIds: new Set(),
};

function getToken() {
  return localStorage.getItem("access_token") || "";
}

function logout() {
  localStorage.removeItem("access_token");
  localStorage.removeItem("user_role");
  window.location.href = "login.html";
}

function esc(v) {
  if (v === null || v === undefined) return "";
  return String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function toast(msg, err = false) {
  const box = document.getElementById("toastBox");
  const d = document.createElement("div");
  d.className = `toast-msg${err ? " err" : ""}`;
  d.textContent = msg;
  box.appendChild(d);
  setTimeout(() => d.remove(), 3500);
}

async function apiFetch(path, opts = {}) {
  const tok = getToken();
  if (!tok) {
    logout();
    throw new Error("Missing token");
  }
  const headers = { Authorization: `Bearer ${tok}`, ...(opts.headers || {}) };
  if (opts.body && !headers["Content-Type"]) headers["Content-Type"] = "application/json";
  const res = await fetch(`${STU_API}${path}`, { ...opts, headers });
  if (res.status === 401 || res.status === 403) {
    logout();
    throw new Error("Unauthorized");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.detail || `Request failed (${res.status})`);
  return data;
}

function switchSection(sec) {
  document.querySelectorAll(".section-view").forEach((el) => el.classList.toggle("active", el.id === `sec-${sec}`));
  document.querySelectorAll(".stu-nav .nav-btn[data-sec]").forEach((b) => b.classList.toggle("active", b.dataset.sec === sec));
  document.getElementById("stuSidebar").classList.remove("open");
  const ov = document.getElementById("sidebarOverlay");
  if (ov) ov.classList.remove("open");

  if (sec === "overview") loadOverview();
  else if (sec === "jobs") loadJobs();
  else if (sec === "applications") loadApplications();
  else if (sec === "interviews") loadInterviews();
  else if (sec === "messages") loadMessages();
  else if (sec === "notifications") loadNotifications();
  else if (sec === "profile") loadProfile();
}

async function loadOverview() {
  try {
    const data = await apiFetch("/dashboard-overview");
    state.student = data.student;
    const s = data.student;
    const k = data.stats;

    document.getElementById("stuWelcome").textContent = `Welcome, ${s.full_name}! 👋`;
    const metaParts = [[s.department, s.year].filter(Boolean).join(" - "), s.college].filter(Boolean);
    document.getElementById("stuSubMeta").textContent = metaParts.join(" · ") || s.email;
    document.getElementById("kpiXp").textContent = s.xp;
    document.getElementById("kpiStreak").textContent = `${s.streak} Days`;
    document.getElementById("kpiModules").textContent = k.modules_completed;
    document.getElementById("kpiTests").textContent = k.tests_attempted;
    document.getElementById("kpiCoding").textContent = k.coding_solved;
    document.getElementById("kpiApps").textContent = k.applications;
    document.getElementById("kpiShortlisted").textContent = k.shortlisted;
    document.getElementById("kpiInterviews").textContent = k.interviews;

    const nb = document.getElementById("stuNotifBadge");
    nb.textContent = k.unread_notifications;
    nb.classList.toggle("show", k.unread_notifications > 0);
  } catch (err) {
    toast(err.message, true);
  }
}

async function loadJobs() {
  try {
    const [jobsRes, appsRes] = await Promise.all([
      apiFetch(`/jobs?search=${encodeURIComponent(document.getElementById("stuJobSearch").value.trim())}`),
      apiFetch("/applications"),
    ]);
    state.appliedJobIds = new Set((appsRes.applications || []).map((a) => a.job_id));
    const grid = document.getElementById("stuJobsGrid");
    const jobs = jobsRes.jobs || [];
    if (!jobs.length) {
      grid.innerHTML = `<div class="empty-box" style="grid-column:1/-1;">No open jobs found in MySQL right now.</div>`;
      return;
    }
    grid.innerHTML = jobs
      .map((j) => {
        const applied = state.appliedJobIds.has(j.id);
        const skills = (j.required_skills || []).map((sk) => `<span class="skill-chip">${esc(sk)}</span>`).join("");
        return `
          <div class="job-item">
            <div>
              <strong style="font-size:1.05rem;">${esc(j.title)}</strong>
              <div style="color:#38bdf8;font-size:0.85rem;">${esc(j.company_name)}</div>
            </div>
            <div style="font-size:0.8rem;color:#cbd5e1;">
              📍 ${esc(j.location)} · 💼 ${esc(j.job_type || "Full-time")} (${esc(j.work_mode || "On-site")})
              ${j.salary_package ? `· 💰 ${esc(j.salary_package)}` : ""}
            </div>
            <p style="font-size:0.82rem;color:#94a3b8;line-height:1.45;">${esc((j.description || "").slice(0, 140))}</p>
            <div>${skills}</div>
            <button class="btn ${applied ? "btn-ghost" : "btn-primary"}" ${applied ? "disabled" : ""} onclick="applyToJob(${j.id})">
              ${applied ? "Already Applied ✓" : "Apply Now"}
            </button>
          </div>`;
      })
      .join("");
  } catch (err) {
    toast(err.message, true);
  }
}

window.applyToJob = async function (jobId) {
  try {
    await apiFetch(`/jobs/${jobId}/apply`, { method: "POST", body: JSON.stringify({ cover_note: "Applied from Student Dashboard" }) });
    toast("Application submitted to Recruiter & saved in MySQL!");
    loadJobs();
    loadOverview();
  } catch (err) {
    toast(err.message, true);
  }
};

async function loadApplications() {
  try {
    const res = await apiFetch("/applications");
    const apps = res.applications || [];
    const box = document.getElementById("stuAppsTable");
    if (!apps.length) {
      box.innerHTML = `<div class="empty-box">You have not applied to any jobs yet.</div>`;
      return;
    }
    box.innerHTML = `
      <table class="data-table">
        <thead><tr><th>Role</th><th>Company</th><th>Location</th><th>Status</th><th>Applied Date</th></tr></thead>
        <tbody>${apps.map((a) => `
          <tr>
            <td><strong>${esc(a.title)}</strong></td>
            <td>${esc(a.company_name)}</td>
            <td>${esc(a.location)}</td>
            <td><span class="badge ${a.status === "Selected" || a.status === "Shortlisted" ? "green" : a.status === "Rejected" ? "red" : "amber"}">${esc(a.status)}</span></td>
            <td>${a.applied_at ? new Date(a.applied_at).toLocaleString() : ""}</td>
          </tr>`).join("")}</tbody>
      </table>`;
  } catch (err) {
    toast(err.message, true);
  }
}

async function loadInterviews() {
  try {
    const res = await apiFetch("/interviews");
    const list = res.interviews || [];
    const box = document.getElementById("stuInterviewsTable");
    if (!list.length) {
      box.innerHTML = `<div class="empty-box">No interviews scheduled yet.</div>`;
      return;
    }
    box.innerHTML = `
      <table class="data-table">
        <thead><tr><th>Job &amp; Company</th><th>Date &amp; Time</th><th>Round &amp; Mode</th><th>Link / Venue</th><th>Status</th></tr></thead>
        <tbody>${list.map((iv) => `
          <tr>
            <td><strong>${esc(iv.job_title)}</strong><div style="font-size:0.76rem;color:#94a3b8;">${esc(iv.company_name)}</div></td>
            <td>${esc(iv.interview_date)} · ${esc(iv.interview_time)}</td>
            <td>${esc(iv.round_name)} (${esc(iv.mode)})</td>
            <td>${iv.meeting_link ? `<a href="${esc(iv.meeting_link)}" target="_blank" rel="noopener" style="color:#38bdf8;">Join Meeting</a>` : esc(iv.venue || "TBD")}</td>
            <td><span class="badge green">${esc(iv.status)}</span></td>
          </tr>`).join("")}</tbody>
      </table>`;
  } catch (err) {
    toast(err.message, true);
  }
}

async function loadMessages() {
  try {
    const res = await apiFetch("/messages");
    const msgs = res.messages || [];
    const box = document.getElementById("stuMessagesBox");
    if (!msgs.length) {
      box.innerHTML = `<div class="empty-box">No recruiter messages yet.</div>`;
      return;
    }
    box.innerHTML = msgs.map((m) => `
      <div class="glass-panel" style="margin-bottom:10px;padding:14px;">
        <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
          <strong>${esc(m.company_name)} (${esc(m.recruiter_name)}) · [${esc(m.sender_role)}]</strong>
          <span style="font-size:0.75rem;color:#94a3b8;">${m.created_at ? new Date(m.created_at).toLocaleString() : ""}</span>
        </div>
        <div style="color:#e2e8f0;font-size:0.88rem;margin-bottom:8px;">${esc(m.body)}</div>
        <button class="btn btn-cyan" style="padding:5px 10px;font-size:0.76rem;" onclick="replyToRecruiter(${m.recruiter_id}, '${esc(m.company_name)}')">Reply</button>
      </div>`).join("");
  } catch (err) {
    toast(err.message, true);
  }
}

window.replyToRecruiter = async function (recruiterId, companyName) {
  const txt = prompt(`Send reply to ${companyName}:`);
  if (!txt || !txt.trim()) return;
  try {
    await apiFetch("/messages", { method: "POST", body: JSON.stringify({ recruiter_id: recruiterId, body: txt.trim() }) });
    toast("Reply sent to recruiter!");
    loadMessages();
  } catch (err) {
    toast(err.message, true);
  }
};

async function loadNotifications() {
  try {
    const res = await apiFetch("/notifications");
    const list = res.notifications || [];
    const box = document.getElementById("stuNotificationsBox");
    if (!list.length) {
      box.innerHTML = `<div class="empty-box">No notifications yet.</div>`;
      return;
    }
    box.innerHTML = list.map((n) => `
      <div class="glass-panel" style="margin-bottom:10px;padding:14px;border-color:${n.is_read ? "rgba(148,163,184,0.16)" : "rgba(56,189,248,0.5)"};">
        <div style="display:flex;justify-content:space-between;">
          <strong>${esc(n.title)}</strong>
          <span style="font-size:0.75rem;color:#94a3b8;">${n.created_at ? new Date(n.created_at).toLocaleString() : ""}</span>
        </div>
        <p style="font-size:0.85rem;color:#cbd5e1;margin-top:5px;">${esc(n.message)}</p>
      </div>`).join("");
  } catch (err) {
    toast(err.message, true);
  }
}

async function loadProfile() {
  try {
    const s = await apiFetch("/me");
    document.getElementById("pfName").value = s.full_name || "";
    document.getElementById("pfPhone").value = s.phone || "";
    document.getElementById("pfCollege").value = s.college || "";
    document.getElementById("pfDept").value = s.department || "";
    document.getElementById("pfYear").value = s.year || "";
    document.getElementById("pfCgpa").value = s.cgpa ?? "";
    document.getElementById("pfGradYear").value = s.graduation_year || "";
    document.getElementById("pfSkills").value = s.skills || "";
  } catch (err) {
    toast(err.message, true);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const tok = getToken();
  const role = localStorage.getItem("user_role");
  if (!tok || (role && role !== "student")) {
    logout();
    return;
  }

  document.querySelectorAll(".stu-nav .nav-btn[data-sec]").forEach((btn) => {
    btn.addEventListener("click", () => switchSection(btn.dataset.sec));
  });
  document.addEventListener("click", (e) => {
    const j = e.target.closest("[data-jump]");
    if (j) switchSection(j.dataset.jump);
  });
  document.getElementById("mobileNavBtn").addEventListener("click", () => {
    document.getElementById("stuSidebar").classList.toggle("open");
    const ov = document.getElementById("sidebarOverlay");
    if (ov) ov.classList.toggle("open");
  });
  const ovEl = document.getElementById("sidebarOverlay");
  if (ovEl) {
    ovEl.addEventListener("click", () => {
      document.getElementById("stuSidebar").classList.remove("open");
      ovEl.classList.remove("open");
    });
  }
  document.getElementById("stuLogoutBtn").addEventListener("click", logout);
  document.getElementById("stuJobSearchBtn").addEventListener("click", loadJobs);
  document.getElementById("markAllReadBtn").addEventListener("click", async () => {
    await apiFetch("/notifications/read-all", { method: "PATCH" });
    toast("All notifications marked read");
    loadNotifications();
    loadOverview();
  });

  document.getElementById("stuQuickProfileForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const cgpaVal = document.getElementById("pfCgpa").value;
      await apiFetch("/me", {
        method: "PUT",
        body: JSON.stringify({
          full_name: document.getElementById("pfName").value.trim(),
          phone: document.getElementById("pfPhone").value.trim(),
          college: document.getElementById("pfCollege").value.trim(),
          department: document.getElementById("pfDept").value.trim(),
          year: document.getElementById("pfYear").value.trim(),
          cgpa: cgpaVal ? Number(cgpaVal) : null,
          graduation_year: document.getElementById("pfGradYear").value.trim(),
          skills: document.getElementById("pfSkills").value.trim(),
        }),
      });
      toast("Profile saved to MySQL!");
      loadOverview();
    } catch (err) {
      toast(err.message, true);
    }
  });

  document.getElementById("stuSupportForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const stu = state.student || { id: null, full_name: "Student", email: "" };
      const res = await fetch(`${API_BASE}/admin/support`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_role: "student",
          user_id: stu.id,
          user_name: stu.full_name,
          user_email: stu.email,
          subject: document.getElementById("supSubject").value.trim(),
          category: document.getElementById("supCategory").value,
          message: document.getElementById("supMsg").value.trim(),
        }),
      });
      if (!res.ok) throw new Error("Failed to submit ticket");
      toast("Support ticket sent to Admin Dashboard!");
      e.target.reset();
    } catch (err) {
      toast(err.message, true);
    }
  });

  loadOverview();
});
