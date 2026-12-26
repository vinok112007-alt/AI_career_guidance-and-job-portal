/* =========================================================
   ROBOTICS & AUTOMATION HUB CONTROLLER (robotics.js)
   - Live FastAPI + MySQL Dashboard & Progress Sync
   - 6-Stage Roadmap, 12 Module Cards, 6 Featured + 12 Full Projects
   - True Interactive 3D Articulated Arm + PID + LiDAR + PLC Simulators
   - Live Backend-Graded Robotics Quiz + GitHub Ecosystem Modal
   ========================================================= */

const _ROB_API_ORIGIN = window.location.port === "8000" ? window.location.origin : (["127.0.0.1", "localhost", ""].includes(window.location.hostname) ? "http://127.0.0.1:8000" : "https://ai-career-guidance-and-job-portal-1.onrender.com");
const ROBOTICS_API_BASE = `${_ROB_API_ORIGIN}/api/robotics`;
const DATA = window.ROBOTICS_DOMAIN_DATA;

let dashboardState = {
  modulesCompleted: 0,
  modulesTotal: 12,
  practiceSolved: 0,
  practiceTotal: 100,
  projectsBuilt: 0,
  projectsTotal: 12,
  streakDays: 1,
  progressPercent: 0,
  completedModules: [],
  solvedPracticeIds: [],
  completedProjects: [],
  student: { name: "Second Year Student" }
};

// Interactive 3D Arm Camera & Joint State
const arm3DState = {
  camYaw: -0.62,
  camPitch: 0.42,
  dragging: false,
  lastX: 0,
  lastY: 0,
  theta1: 25,
  theta2: 48,
  theta3: -55,
  grip: 65
};

// Rover 2D LiDAR State
const roverState = {
  x: 170,
  y: 180,
  angle: 0,
  obstacles: [
    { x: 290, y: 110, r: 28 },
    { x: 430, y: 240, r: 34 },
    { x: 520, y: 120, r: 26 },
    { x: 140, y: 285, r: 24 }
  ]
};

// Active Quiz State
let activeQuizQuestions = [];
let quizAnswers = {};
let quizTimerInterval = null;
let quizSecondsLeft = 600;

document.addEventListener("DOMContentLoaded", () => {
  initThemeSwitcher();
  initFloatingParticles();
  initHeroTilt();
  initSidebarMobile();
  initModalAndNotifications();
  renderRoadmapNodes();
  renderModulesGrid("ALL", "");
  renderFeaturedProjects();
  renderTwelveWeekPlan();
  renderSkills();
  renderAllProjectsGrid("");
  renderCareersGrid();
  renderResourcesGrid();
  initSimTabs();
  initArm3dLab();
  initPidLab();
  initRoverLab();
  initPlcLab();
  initQuizControls();
  syncDashboardFromBackend();

  const levelFilter = document.getElementById("levelFilter");
  if (levelFilter) {
    levelFilter.addEventListener("change", () => {
      const q = (document.getElementById("globalSearchInput")?.value || "").trim();
      renderModulesGrid(levelFilter.value, q);
    });
  }

  const searchInp = document.getElementById("globalSearchInput");
  if (searchInp) {
    searchInp.addEventListener("input", () => {
      const lvl = document.getElementById("levelFilter")?.value || "ALL";
      renderModulesGrid(lvl, searchInp.value.trim());
      renderAllProjectsGrid(searchInp.value.trim());
    });
  }
});

/* ==================== THEME SWITCHER ==================== */
function initThemeSwitcher() {
  const saved = localStorage.getItem("roboticsDomain.theme.v1") || "cyber";
  applyHubTheme(saved);
  document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyHubTheme(btn.dataset.themeChoice);
    });
  });
}

function applyHubTheme(theme) {
  const valid = ["cyber", "emerald", "light"].includes(theme) ? theme : "cyber";
  document.body.classList.remove("theme-cyber", "theme-emerald", "theme-light");
  document.body.classList.add(`theme-${valid}`);
  localStorage.setItem("roboticsDomain.theme.v1", valid);
  document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.themeChoice === valid);
  });
}

/* ==================== BACKEND SYNC ==================== */
async function syncDashboardFromBackend() {
  try {
    const token = localStorage.getItem("token") || localStorage.getItem("access_token") || "";
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    const res = await fetch(`${ROBOTICS_API_BASE}/dashboard`, { headers });
    if (!res.ok) return;
    const payload = await res.json();
    if (payload && payload.success) {
      dashboardState = payload;
      applyDashboardUI();
    }
  } catch (err) {
    applyDashboardUI();
  }
}

function applyDashboardUI() {
  const { modulesCompleted, modulesTotal, practiceSolved, practiceTotal, projectsBuilt, projectsTotal, streakDays, progressPercent, student } = dashboardState;
  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setText("progressPctValue", `${progressPercent}%`);
  setText("statModulesText", `${modulesCompleted} / ${modulesTotal}`);
  setText("statPracticeText", `${practiceSolved} / ${practiceTotal}`);
  setText("statProjectsText", `${projectsBuilt} / ${projectsTotal}`);
  setText("statStreakText", `${streakDays} ${streakDays === 1 ? "Day" : "Days"}`);
  if (student?.name) setText("topStudentName", student.name.split(" ")[0]);

  const arc = document.getElementById("progressDonutArc");
  if (arc) {
    const circumference = 2 * Math.PI * 32; // ~201.06
    const offset = circumference * (1 - Math.min(100, Math.max(0, progressPercent)) / 100);
    arc.style.strokeDasharray = circumference.toFixed(1);
    arc.style.strokeDashoffset = offset.toFixed(1);
  }

  const lvl = document.getElementById("levelFilter")?.value || "ALL";
  const q = (document.getElementById("globalSearchInput")?.value || "").trim();
  renderModulesGrid(lvl, q);
}

/* ==================== FLOATING PARTICLES (FULL PAGE + HERO) ==================== */
function initFloatingParticles() {
  startParticleCanvas("particlesCanvas", 55, ["PID", "ROS2", "FK/IK", "PWM", "LiDAR", "SLAM", "IMU", "PLC", "24V", "SERVO"]);
  startParticleCanvas("heroParticlesCanvas", 42, null, true);
}

function startParticleCanvas(canvasId, count, labels, heroMode) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const colors = ["#38bdf8", "#a855f7", "#22d3ee", "#f472b6", "#34d399"];
  let width = 0, height = 0;

  function resize() {
    if (heroMode && canvas.parentElement) {
      width = canvas.width = canvas.parentElement.clientWidth || 960;
      height = canvas.height = canvas.parentElement.clientHeight || 260;
    } else {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
  }
  resize();
  window.addEventListener("resize", resize);

  const particles = Array.from({ length: count }, (_, idx) => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * (heroMode ? 0.55 : 0.48),
    vy: (heroMode ? (Math.random() - 0.5) * 0.45 : -0.22 - Math.random() * 0.35),
    r: heroMode ? 1.8 + Math.random() * 2.6 : 2.0 + Math.random() * 2.4,
    text: labels && idx % 4 === 0 ? labels[idx % labels.length] : null,
    color: colors[idx % colors.length],
    alpha: 0.45 + Math.random() * 0.45
  }));

  function tick() {
    ctx.clearRect(0, 0, width, height);
    // Subtle constellation links in hero
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -18) { p.y = height + 18; p.x = Math.random() * width; }
      if (p.y > height + 18) { p.y = -18; p.x = Math.random() * width; }
      if (p.x < -25) p.x = width + 20;
      if (p.x > width + 25) p.x = -20;

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < (heroMode ? 95 : 115)) {
          ctx.strokeStyle = heroMode ? "rgba(56, 189, 248, 0.16)" : "rgba(99, 102, 241, 0.12)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = heroMode ? 10 : 8;
      if (p.text) {
        ctx.font = "700 11px 'Fira Code', monospace";
        ctx.fillText(p.text, p.x, p.y);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    requestAnimationFrame(tick);
  }
  tick();
}

function initHeroTilt() {
  const wrap = document.getElementById("heroTiltWrap");
  const img = wrap?.querySelector(".hero-robots-img");
  if (!wrap || !img) return;
  wrap.addEventListener("mouseenter", () => {
    img.style.transform = "scale(1.025)";
  });
  wrap.addEventListener("mouseleave", () => {
    img.style.transform = "scale(1)";
  });
}

function initSidebarMobile() {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebarOverlay");
  const btn = document.getElementById("mobileMenuBtn");
  if (!sidebar || !btn) return;
  btn.addEventListener("click", () => {
    sidebar.classList.toggle("open");
    overlay?.classList.toggle("active");
  });
  overlay?.addEventListener("click", () => {
    sidebar.classList.remove("open");
    overlay.classList.remove("active");
  });
}

/* ==================== RENDER ROADMAP, 12 MODULES & PROJECT IDEAS ==================== */
function renderRoadmapNodes() {
  const row = document.getElementById("roadmapRow");
  if (!row || !DATA?.roadmap) return;
  row.innerHTML = DATA.roadmap.map((node) => `
    <div class="roadmap-node node-${node.color}" onclick="openRoadmapStageModal(${node.stage})">
      <span class="node-num">${node.num}</span>
      <div class="node-ring"><i class="fa-solid ${node.icon}"></i></div>
      <div class="node-title">${node.title}</div>
      <div class="node-sub">${node.subtitle}</div>
    </div>
  `).join("");
}

function renderModulesGrid(level, search) {
  const grid = document.getElementById("modulesGrid");
  if (!grid || !DATA?.modules) return;
  const q = (search || "").toLowerCase();
  const doneSet = new Set(dashboardState.completedModules || []);

  const filtered = DATA.modules.filter((m) => {
    const levelOk = level === "ALL" || m.difficulty === level;
    const textOk = !q || m.title.toLowerCase().includes(q) || m.summary.toLowerCase().includes(q) || m.topics.some((t) => t.toLowerCase().includes(q));
    return levelOk && textOk;
  });

  if (!filtered.length) {
    grid.innerHTML = `<p class="muted-sm" style="grid-column:1/-1;">No modules match "${escapeHtml(search)}".</p>`;
    return;
  }

  grid.innerHTML = filtered.map((m) => `
    <a href="${m.page}" class="module-box mod-theme-${m.themeColor}" title="Open ${m.title}">
      ${doneSet.has(m.id) ? '<span class="mod-done-badge"><i class="fa-solid fa-check"></i> Done</span>' : ""}
      <div class="mod-box-title">${m.title}</div>
      <div class="mod-box-icon"><i class="fa-solid ${m.icon}"></i></div>
      <div class="mod-box-foot">
        <span><i class="fa-regular fa-clock"></i> ${m.lessonsCount} Lessons</span>
        <span class="mod-arrow-circle"><i class="fa-solid fa-arrow-right"></i></span>
      </div>
    </a>
  `).join("");
}

function renderFeaturedProjects() {
  const list = document.getElementById("featuredProjectsList");
  if (!list || !DATA?.projects) return;
  const featured = DATA.projects.filter((p) => p.featuredOnHub).slice(0, 6);
  list.innerHTML = featured.map((p) => `
    <a href="robotics-project.html?slug=${encodeURIComponent(p.slug)}" class="featured-proj-row">
      <img src="${p.image}" alt="${escapeHtml(p.title)}" class="featured-proj-thumb">
      <div class="featured-proj-info">
        <strong>${escapeHtml(p.title)}</strong>
        <div class="featured-proj-tags">
          <span class="diff-pill diff-${p.difficulty.toLowerCase()}">${p.difficulty}</span>
          <span class="tech-pill">${escapeHtml(p.techTag || p.category)}</span>
        </div>
      </div>
      <i class="fa-solid fa-chevron-right muted-sm"></i>
    </a>
  `).join("");
}

function renderTwelveWeekPlan() {
  const flow = document.getElementById("weeksFlow");
  if (!flow || !DATA?.twelveWeekPlan) return;
  flow.innerHTML = DATA.twelveWeekPlan.map((w) => `
    <a href="${w.target}" class="week-pill-card mod-theme-${w.color}">
      <strong>${w.weeks}</strong>
      <span>${w.title}</span>
    </a>
  `).join("");
}

function renderSkills() {
  const row = document.getElementById("skillsRow");
  if (!row || !DATA?.skillsYouGain) return;
  row.innerHTML = DATA.skillsYouGain.map((s) => `
    <div class="skill-badge-tile">
      <div class="skill-icon-box"><i class="fa-solid ${s.icon}"></i></div>
      <span>${s.label}</span>
    </div>
  `).join("");
}

function renderAllProjectsGrid(search) {
  const grid = document.getElementById("allProjectsGrid");
  if (!grid || !DATA?.projects) return;
  const q = (search || "").toLowerCase();
  const list = DATA.projects.filter((p) => !q || p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));

  grid.innerHTML = list.map((p) => `
    <article class="full-proj-card">
      <div class="full-proj-top">
        <img src="${p.image}" alt="${escapeHtml(p.title)}" class="full-proj-img">
        <div>
          <span class="diff-pill diff-${p.difficulty.toLowerCase()}">${p.difficulty}</span>
          <h3 style="font-size:15px; margin-top:5px;">${escapeHtml(p.title)}</h3>
        </div>
      </div>
      <p>${escapeHtml(p.desc)}</p>
      <div class="proj-links-row">
        <a href="robotics-project.html?slug=${encodeURIComponent(p.slug)}" class="btn-neon-primary" style="padding:6px 12px; font-size:11.5px;">Open Full Build</a>
        <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-xs-outline"><i class="fa-brands fa-github"></i> GitHub</a>
        <a href="${p.docsUrl}" target="_blank" rel="noopener noreferrer" class="btn-xs-outline"><i class="fa-solid fa-book"></i> Docs</a>
      </div>
    </article>
  `).join("");
}

function renderCareersGrid() {
  const grid = document.getElementById("careersGrid");
  if (!grid || !DATA?.careers) return;
  grid.innerHTML = DATA.careers.map((c) => `
    <article class="career-card">
      <div>
        <span class="eyebrow-pill" style="margin-bottom:8px;">${escapeHtml(c.salaryRange)}</span>
        <h3 style="font-size:16px; margin-bottom:6px;">${escapeHtml(c.title)}</h3>
        <p>${escapeHtml(c.summary)}</p>
      </div>
      <div style="font-size:12px; color:#93c5fd;">
        <div><strong>Stack:</strong> ${escapeHtml(c.languages)}</div>
        <div><strong>Companies:</strong> ${escapeHtml(c.companies)}</div>
      </div>
      <a href="robotics-career.html?role=${encodeURIComponent(c.slug)}" class="btn-xs-outline" style="align-self:flex-start;">Explore Career &amp; Questions <i class="fa-solid fa-arrow-right"></i></a>
    </article>
  `).join("");
}

function renderResourcesGrid() {
  const grid = document.getElementById("resourcesGrid");
  if (!grid || !DATA?.resources) return;
  grid.innerHTML = DATA.resources.map((r) => `
    <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="res-card">
      <div>
        <span class="eyebrow-pill" style="margin-bottom:7px;">${escapeHtml(r.category)}</span>
        <h3 style="font-size:14.5px; margin-bottom:5px;">${escapeHtml(r.title)}</h3>
        <p>${escapeHtml(r.desc)}</p>
      </div>
      <span style="font-size:12px; color:#22d3ee; font-weight:700;">Open Verified Link <i class="fa-solid fa-arrow-up-right-from-square"></i></span>
    </a>
  `).join("");
}

/* ==================== 3D INTERACTIVE ROBOT ARM + SIMULATORS ==================== */
function initSimTabs() {
  document.querySelectorAll(".sim-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".sim-tab").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".sim-pane").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`sim-${btn.dataset.sim}`)?.classList.add("active");
    });
  });
}

function setArmPose(t1, t2, t3, grip) {
  document.getElementById("armTheta1").value = t1;
  document.getElementById("armTheta2").value = t2;
  document.getElementById("armTheta3").value = t3;
  document.getElementById("armGrip").value = grip;
  arm3DState.theta1 = t1;
  arm3DState.theta2 = t2;
  arm3DState.theta3 = t3;
  arm3DState.grip = grip;
  drawArm3D();
}
window.setArmPose = setArmPose;

function initArm3dLab() {
  const canvas = document.getElementById("arm3dCanvas");
  if (!canvas) return;
  ["armTheta1", "armTheta2", "armTheta3", "armGrip"].forEach((id) => {
    document.getElementById(id)?.addEventListener("input", () => {
      arm3DState.theta1 = Number(document.getElementById("armTheta1").value);
      arm3DState.theta2 = Number(document.getElementById("armTheta2").value);
      arm3DState.theta3 = Number(document.getElementById("armTheta3").value);
      arm3DState.grip = Number(document.getElementById("armGrip").value);
      drawArm3D();
    });
  });

  canvas.addEventListener("mousedown", (e) => {
    arm3DState.dragging = true;
    arm3DState.lastX = e.clientX;
    arm3DState.lastY = e.clientY;
  });
  window.addEventListener("mouseup", () => { arm3DState.dragging = false; });
  window.addEventListener("mousemove", (e) => {
    if (!arm3DState.dragging) return;
    arm3DState.camYaw += (e.clientX - arm3DState.lastX) * 0.01;
    arm3DState.camPitch = Math.max(0.08, Math.min(1.25, arm3DState.camPitch + (e.clientY - arm3DState.lastY) * 0.008));
    arm3DState.lastX = e.clientX;
    arm3DState.lastY = e.clientY;
    drawArm3D();
  });
  drawArm3D();
}

function project3D(x, y, z, w, h) {
  const cy = Math.cos(arm3DState.camYaw), sy = Math.sin(arm3DState.camYaw);
  const cp = Math.cos(arm3DState.camPitch), sp = Math.sin(arm3DState.camPitch);
  const rx = x * cy - y * sy;
  const ry = x * sy + y * cy;
  const rz = z * cp - ry * sp;
  const depth = ry * cp + z * sp + 48;
  const scale = 580 / Math.max(12, depth);
  return { sx: w / 2 + rx * scale, sy: h * 0.72 - rz * scale, scale };
}

function drawArm3D() {
  const canvas = document.getElementById("arm3dCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  // Update labels
  document.getElementById("valTheta1").textContent = `${arm3DState.theta1}°`;
  document.getElementById("valTheta2").textContent = `${arm3DState.theta2}°`;
  document.getElementById("valTheta3").textContent = `${arm3DState.theta3}°`;
  document.getElementById("valGrip").textContent = `${arm3DState.grip}%`;

  // 3D Floor Grid
  ctx.strokeStyle = "rgba(56, 189, 248, 0.16)";
  ctx.lineWidth = 1;
  for (let g = -24; g <= 24; g += 6) {
    const a = project3D(g, -24, 0, w, h), b = project3D(g, 24, 0, w, h);
    ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.stroke();
    const c = project3D(-24, g, 0, w, h), d = project3D(24, g, 0, w, h);
    ctx.beginPath(); ctx.moveTo(c.sx, c.sy); ctx.lineTo(d.sx, d.sy); ctx.stroke();
  }

  // Forward Kinematics (cm)
  const baseH = 6.0, L1 = 12.0, L2 = 10.5;
  const q1 = (arm3DState.theta1 * Math.PI) / 180;
  const q2 = (arm3DState.theta2 * Math.PI) / 180;
  const q3 = (arm3DState.theta3 * Math.PI) / 180;

  const p0 = { x: 0, y: 0, z: 0 };
  const p1 = { x: 0, y: 0, z: baseH };
  const r2 = L1 * Math.cos(q2);
  const p2 = { x: r2 * Math.cos(q1), y: r2 * Math.sin(q1), z: baseH + L1 * Math.sin(q2) };
  const r3 = r2 + L2 * Math.cos(q2 + q3);
  const p3 = { x: r3 * Math.cos(q1), y: r3 * Math.sin(q1), z: p2.z + L2 * Math.sin(q2 + q3) };

  document.getElementById("fkX").textContent = `${p3.x.toFixed(1)} cm`;
  document.getElementById("fkY").textContent = `${p3.y.toFixed(1)} cm`;
  document.getElementById("fkZ").textContent = `${p3.z.toFixed(1)} cm`;

  const s0 = project3D(p0.x, p0.y, p0.z, w, h);
  const s1 = project3D(p1.x, p1.y, p1.z, w, h);
  const s2 = project3D(p2.x, p2.y, p2.z, w, h);
  const s3 = project3D(p3.x, p3.y, p3.z, w, h);
  const sShadow = project3D(p3.x, p3.y, 0, w, h);

  // Drop shadow line to floor
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = "rgba(232, 121, 249, 0.45)";
  ctx.beginPath(); ctx.moveTo(s3.sx, s3.sy); ctx.lineTo(sShadow.sx, sShadow.sy); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = "rgba(232, 121, 249, 0.4)";
  ctx.beginPath(); ctx.arc(sShadow.sx, sShadow.sy, 6, 0, Math.PI * 2); ctx.fill();

  // Draw Metallic 3D Links
  draw3DLink(ctx, s0, s1, 18, "#6366f1", "#22d3ee");
  draw3DLink(ctx, s1, s2, 13, "#38bdf8", "#a855f7");
  draw3DLink(ctx, s2, s3, 10, "#ec4899", "#22d3ee");

  // Gripper Jaws
  const spread = (arm3DState.grip / 100) * 14 + 4;
  ctx.strokeStyle = "#67e8f9";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(s3.sx, s3.sy); ctx.lineTo(s3.sx - spread, s3.sy + 18);
  ctx.moveTo(s3.sx, s3.sy); ctx.lineTo(s3.sx + spread, s3.sy + 18);
  ctx.stroke();

  // Glowing Joints
  [s0, s1, s2, s3].forEach((pt, idx) => {
    ctx.fillStyle = idx === 3 ? "#f472b6" : "#f8fafc";
    ctx.beginPath(); ctx.arc(pt.sx, pt.sy, idx === 0 ? 11 : 8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#22d3ee";
    ctx.lineWidth = 2;
    ctx.stroke();
  });
}

function draw3DLink(ctx, a, b, width, c1, c2) {
  const grad = ctx.createLinearGradient(a.sx, a.sy, b.sx, b.sy);
  grad.addColorStop(0, c1);
  grad.addColorStop(1, c2);
  ctx.lineCap = "round";
  ctx.lineWidth = width;
  ctx.strokeStyle = grad;
  ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.stroke();
}

/* ==================== PID STEP RESPONSE ==================== */
function initPidLab() {
  ["pidKp", "pidKi", "pidKd"].forEach((id) => {
    document.getElementById(id)?.addEventListener("input", updatePidPlot);
  });
  updatePidPlot();
}

function updatePidPlot() {
  const canvas = document.getElementById("pidCanvas");
  if (!canvas) return;
  const kp = Number(document.getElementById("pidKp").value);
  const ki = Number(document.getElementById("pidKi").value);
  const kd = Number(document.getElementById("pidKd").value);

  document.getElementById("valKp").textContent = kp.toFixed(2);
  document.getElementById("valKi").textContent = ki.toFixed(2);
  document.getElementById("valKd").textContent = kd.toFixed(2);

  const ctx = canvas.getContext("2d");
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  // Simulate 2nd-order plant controlled by PID
  let y = 0, v = 0, integral = 0, prevErr = 1;
  const dt = 0.04, target = 1.0, pts = [];
  let peak = 0;
  for (let i = 0; i < 150; i++) {
    const err = target - y;
    integral += err * dt;
    const deriv = (err - prevErr) / dt;
    const u = kp * err + ki * integral + kd * deriv;
    prevErr = err;
    v += (u - 0.65 * v) * dt;
    y += v * dt;
    if (y > peak) peak = y;
    pts.push(y);
  }

  const overshoot = Math.max(0, (peak - target) * 100);
  document.getElementById("pidOvershoot").textContent = `${overshoot.toFixed(1)}%`;
  document.getElementById("pidSettle").textContent = `${(kp > 2.8 && kd < 0.2 ? 4.8 : Math.max(0.9, 2.6 - kd * 0.7)).toFixed(1)} s`;
  document.getElementById("pidVerdict").textContent = overshoot > 22 ? "Oscillating" : overshoot < 1 ? "Overdamped" : "Well Tuned";

  // Target line
  const ty = h - target * (h * 0.65) - 40;
  ctx.setLineDash([6, 6]);
  ctx.strokeStyle = "rgba(52, 211, 153, 0.7)";
  ctx.beginPath(); ctx.moveTo(30, ty); ctx.lineTo(w - 20, ty); ctx.stroke();
  ctx.setLineDash([]);

  // Response Curve
  ctx.strokeStyle = "#22d3ee";
  ctx.lineWidth = 3;
  ctx.beginPath();
  pts.forEach((val, idx) => {
    const px = 30 + (idx / (pts.length - 1)) * (w - 50);
    const py = h - val * (h * 0.65) - 40;
    if (idx === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.stroke();
}

/* ==================== LIDAR ROVER ARENA ==================== */
function initRoverLab() {
  drawRoverArena();
}

function moveRover(forward, turn) {
  roverState.angle += turn * 0.28;
  const nx = roverState.x + Math.cos(roverState.angle) * forward * 20;
  const ny = roverState.y + Math.sin(roverState.angle) * forward * 20;
  roverState.x = Math.max(30, Math.min(610, nx));
  roverState.y = Math.max(30, Math.min(330, ny));
  drawRoverArena();
}
window.moveRover = moveRover;

function drawRoverArena() {
  const canvas = document.getElementById("roverCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  // Obstacles
  for (const ob of roverState.obstacles) {
    ctx.fillStyle = "rgba(236, 72, 153, 0.35)";
    ctx.strokeStyle = "#f472b6";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(ob.x, ob.y, ob.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  // Cast 24 LiDAR Rays
  let frontClear = 200;
  for (let i = -12; i <= 12; i++) {
    const rayAng = roverState.angle + i * 0.14;
    let dist = 190;
    for (let d = 10; d <= 190; d += 4) {
      const rx = roverState.x + Math.cos(rayAng) * d;
      const ry = roverState.y + Math.sin(rayAng) * d;
      if (rx < 10 || rx > w - 10 || ry < 10 || ry > h - 10 ||
          roverState.obstacles.some((o) => Math.hypot(rx - o.x, ry - o.y) <= o.r)) {
        dist = d;
        break;
      }
    }
    if (i === 0) frontClear = dist;
    ctx.strokeStyle = dist < 60 ? "rgba(248, 113, 113, 0.7)" : "rgba(34, 211, 238, 0.4)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(roverState.x, roverState.y);
    ctx.lineTo(roverState.x + Math.cos(rayAng) * dist, roverState.y + Math.sin(rayAng) * dist);
    ctx.stroke();
  }

  // Rover chassis
  ctx.save();
  ctx.translate(roverState.x, roverState.y);
  ctx.rotate(roverState.angle);
  ctx.fillStyle = "#3b82f6";
  ctx.strokeStyle = "#67e8f9";
  ctx.lineWidth = 2;
  ctx.fillRect(-16, -12, 32, 24);
  ctx.strokeRect(-16, -12, 32, 24);
  ctx.fillStyle = "#fbbf24";
  ctx.fillRect(10, -4, 8, 8);
  ctx.restore();

  document.getElementById("roverFrontDist").textContent = `${Math.round(frontClear)} cm`;
  document.getElementById("roverPose").textContent = `${Math.round(roverState.x)}, ${Math.round(roverState.y)}`;
  document.getElementById("roverHeading").textContent = `${Math.round((roverState.angle * 180) / Math.PI)}°`;
}

/* ==================== PLC CONVEYOR LADDER ==================== */
function initPlcLab() {
  ["plcStartBtn", "plcEstopOk", "plcPartSensor", "plcTallFault"].forEach((id) => {
    document.getElementById(id)?.addEventListener("change", updatePlcCoils);
  });
  updatePlcCoils();
}

function updatePlcCoils() {
  const start = document.getElementById("plcStartBtn")?.checked;
  const estopOk = document.getElementById("plcEstopOk")?.checked;
  const part = document.getElementById("plcPartSensor")?.checked;
  const tall = document.getElementById("plcTallFault")?.checked;

  const motorOn = Boolean(start && estopOk);
  const rejectOn = Boolean(motorOn && part && tall);
  const beaconOn = Boolean(!estopOk || rejectOn);

  const setCoil = (id, on, onTxt, offTxt) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = on ? onTxt : offTxt;
    el.className = on ? "coil-on" : "coil-off";
  };

  setCoil("coilMotor", motorOn, "ENERGIZED", "STOPPED");
  setCoil("coilReject", rejectOn, "DIVERTER ACTIVE", "IDLE");
  setCoil("coilBeacon", beaconOn, "ALARM BLINKING", "OFF");
  const rungEl = document.getElementById("plcRungCode");
  if (rungEl) {
    rungEl.textContent = `Q0.0 (Motor)  := (${start ? 1 : 0} AND E_STOP_OK:${estopOk ? 1 : 0}) => ${motorOn}\nQ0.1 (Reject) := Q0.0 AND I0.2:${part ? 1 : 0} AND I0.3:${tall ? 1 : 0} => ${rejectOn}`;
  }
}

/* ==================== LIVE BACKEND TIMED QUIZ ==================== */
function initQuizControls() {
  document.getElementById("loadQuizBtn")?.addEventListener("click", loadBackendQuiz);
}

async function loadBackendQuiz() {
  const topic = document.getElementById("quizTopicSelect")?.value || "All Topics";
  const body = document.getElementById("quizBody");
  if (!body) return;
  body.innerHTML = `<p class="muted-sm"><i class="fa-solid fa-spinner fa-spin"></i> Loading verified questions from FastAPI...</p>`;

  try {
    const res = await fetch(`${ROBOTICS_API_BASE}/quiz/questions?topic=${encodeURIComponent(topic)}&limit=10`);
    const data = await res.json();
    activeQuizQuestions = data.questions || [];
    quizAnswers = {};
    startQuizTimer();
    renderActiveQuiz();
  } catch (err) {
    body.innerHTML = `<p style="color:#f87171;">Could not reach FastAPI server on port 8000.</p>`;
  }
}

function startQuizTimer() {
  clearInterval(quizTimerInterval);
  quizSecondsLeft = 600;
  const el = document.getElementById("quizTimer");
  quizTimerInterval = setInterval(() => {
    quizSecondsLeft = Math.max(0, quizSecondsLeft - 1);
    const m = String(Math.floor(quizSecondsLeft / 60)).padStart(2, "0");
    const s = String(quizSecondsLeft % 60).padStart(2, "0");
    if (el) el.textContent = `${m}:${s}`;
    if (quizSecondsLeft === 0) {
      clearInterval(quizTimerInterval);
      submitQuizToBackend();
    }
  }, 1000);
}

function renderActiveQuiz() {
  const body = document.getElementById("quizBody");
  if (!body) return;
  body.innerHTML = activeQuizQuestions.map((q, idx) => `
    <div class="quiz-q-card">
      <h4>Q${idx + 1}. ${escapeHtml(q.question)}</h4>
      ${q.options.map((opt, optIdx) => `
        <label class="quiz-opt-label">
          <input type="radio" name="q_${q.id}" value="${optIdx}" onchange="quizAnswers['${q.id}']=${optIdx}">
          <span>${escapeHtml(opt)}</span>
        </label>
      `).join("")}
    </div>
  `).join("") + `<button type="button" class="btn-neon-primary" onclick="submitQuizToBackend()">Submit &amp; Save Score to MySQL</button>`;
}

async function submitQuizToBackend() {
  clearInterval(quizTimerInterval);
  const body = document.getElementById("quizBody");
  const topic = document.getElementById("quizTopicSelect")?.value || "All Topics";
  const token = localStorage.getItem("token") || localStorage.getItem("access_token") || "";
  const headers = { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) };

  const filledAnswers = {};
  activeQuizQuestions.forEach((q) => {
    filledAnswers[q.id] = quizAnswers[q.id] !== undefined ? quizAnswers[q.id] : -1;
  });

  try {
    const res = await fetch(`${ROBOTICS_API_BASE}/quiz/submit`, {
      method: "POST",
      headers,
      body: JSON.stringify({ topic, difficulty: "Mixed", answers: filledAnswers, time_taken_seconds: 600 - quizSecondsLeft })
    });
    const result = await res.json();
    if (result.dashboard) {
      dashboardState = result.dashboard;
      applyDashboardUI();
    }
    body.innerHTML = `
      <div class="quiz-q-card" style="border-color:${result.passed ? "#10b981" : "#f59e0b"}">
        <h3 style="color:${result.passed ? "#34d399" : "#fbbf24"};">Score: ${result.score} / ${result.totalQuestions} (${result.percentage}%)</h3>
        <p class="muted-sm">Saved directly to MySQL <code>robotics_quiz_attempts</code>.</p>
      </div>
      ${result.results.map((r, i) => `
        <div class="quiz-q-card" style="border-color:${r.isCorrect ? "rgba(16,185,129,0.45)" : "rgba(248,113,113,0.45)"}">
          <h4>Q${i + 1}. ${r.isCorrect ? "✅" : "❌"} ${escapeHtml(r.question)}</h4>
          <p class="muted-sm"><strong>Correct Answer:</strong> ${escapeHtml(r.correctOption)}</p>
          <p style="font-size:12px; color:#a5f3fc; margin-top:4px;">${escapeHtml(r.explanation)}</p>
        </div>
      `).join("")}
    `;
  } catch (err) {
    body.innerHTML = `<p style="color:#f87171;">Quiz submission failed: ${escapeHtml(err.message)}</p>`;
  }
}
window.submitQuizToBackend = submitQuizToBackend;

/* ==================== MODALS & NOTIFICATIONS ==================== */
function initModalAndNotifications() {
  const notifBtn = document.getElementById("notifBtn");
  const pop = document.getElementById("notifPopover");
  const closeNotif = document.getElementById("closeNotifBtn");
  notifBtn?.addEventListener("click", () => pop?.classList.toggle("hidden"));
  closeNotif?.addEventListener("click", () => pop?.classList.add("hidden"));

  const modal = document.getElementById("cyberModal");
  document.getElementById("modalCloseBtn")?.addEventListener("click", () => modal?.classList.add("hidden"));
  modal?.addEventListener("click", (e) => { if (e.target === modal) modal.classList.add("hidden"); });

  document.getElementById("watchIntroBtn")?.addEventListener("click", () => {
    openCyberModal("2nd-Year Robotics & Automation Kickoff", `
      <p style="margin-bottom:12px; color:#cbd5e1;">Welcome to the top-to-bottom <strong>Robotics &amp; Automation Learning Hub</strong>. Start from Ohm's Law &amp; MOSFET motor switching, write Embedded C &amp; Python loops, tune closed-loop PID controllers, wire PLC Ladder safety interlocks, and build autonomous ROS 2 navigation.</p>
      <div class="res-card" style="margin-bottom:12px;">
        <strong>Recommended Starter Sequence:</strong>
        <ul style="margin-left:18px; margin-top:6px; font-size:13px; color:#a5f3fc;">
          <li>Modules 1–3: Electronics, Embedded C/Python, Arduino &amp; ESP32 PWM</li>
          <li>Modules 4–8: Sensors, H-Bridge Drives, 2-DOF/4-DOF Kinematics &amp; PID</li>
          <li>Modules 9–12: PLC Ladder, OpenCV Vision, MQTT IoT, ROS 2 &amp; Gazebo</li>
        </ul>
      </div>
      <a href="#modulesSection" onclick="document.getElementById('cyberModal').classList.add('hidden')" class="btn-neon-primary">Jump to Module 1</a>
    `);
  });

  document.getElementById("viewRoadmapBtn")?.addEventListener("click", () => openRoadmapStageModal(0));

  document.getElementById("openCommunityBtn")?.addEventListener("click", async () => {
    openCyberModal("Open-Source Robotics GitHub Ecosystem (Live)", `<p class="muted-sm">Fetching live repository stars via FastAPI...</p>`);
    try {
      const res = await fetch(`${ROBOTICS_API_BASE}/ecosystem`);
      const data = await res.json();
      const html = (data.repos || []).map((r) => `
        <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="featured-proj-row" style="margin-bottom:8px;">
          <i class="fa-brands fa-github" style="font-size:22px; color:#22d3ee;"></i>
          <div class="featured-proj-info">
            <strong>${escapeHtml(r.label)} (${escapeHtml(r.repo)})</strong>
            <div class="featured-proj-tags"><span class="tech-pill">${r.live ? `★ ${Number(r.stars).toLocaleString()} Stars` : "GitHub Verified"}</span></div>
          </div>
          <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </a>
      `).join("");
      openCyberModal("Open-Source Robotics GitHub Ecosystem (Live)", html);
    } catch (e) {
      openCyberModal("Open-Source Robotics Community", `<p class="muted-sm">Explore all 12 curated GitHub repositories in the Resources section.</p>`);
    }
  });
}

function openRoadmapStageModal(stageNum) {
  const items = stageNum ? DATA.roadmap.filter((s) => s.stage === stageNum) : DATA.roadmap;
  const html = items.map((s) => `
    <div class="res-card" style="margin-bottom:10px;">
      <h4>${s.num}. ${escapeHtml(s.title)} — <span style="color:#22d3ee;">${escapeHtml(s.subtitle)}</span></h4>
      <ul style="margin-left:18px; margin-top:6px; font-size:12.5px; color:#cbd5e1;">
        ${s.milestones.map((m) => `<li>${escapeHtml(m)}</li>`).join("")}
      </ul>
    </div>
  `).join("");
  openCyberModal(stageNum ? `Stage ${stageNum} Learning Milestones` : "Complete 6-Stage Robotics Roadmap", html);
}
window.openRoadmapStageModal = openRoadmapStageModal;

function openCyberModal(title, html) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalBody").innerHTML = html;
  document.getElementById("cyberModal").classList.remove("hidden");
}

function escapeHtml(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
