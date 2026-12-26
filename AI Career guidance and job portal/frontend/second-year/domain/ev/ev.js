/* =========================================================
   EV POWER & ELECTRONICS HUB CONTROLLER (ev.js)
   - Theme Switcher (Cyber / Eco Green / Light)
   - Floating Particles (Viewport + Hero)
   - Live FastAPI + MySQL Sync (/api/ev/dashboard)
   - 3D Rotating EV PMSM Motor Canvas + Buck Scope + BMS Balancer + EV Range
   - Server-Graded Timed EV Quiz + Verified GitHub Ecosystem Modal
   ========================================================= */

const _EV_API_ORIGIN = window.location.port === "8000" ? window.location.origin : (["127.0.0.1", "localhost", ""].includes(window.location.hostname) ? "http://127.0.0.1:8000" : "https://ai-career-guidance-and-job-portal-1.onrender.com");
const EV_API_BASE = `${_EV_API_ORIGIN}/api/ev`;
const EV_DATA = window.EV_DOMAIN_DATA;

let evDash = {
  modulesCompleted: 0,
  modulesTotal: 6,
  practiceSolved: 0,
  practiceTotal: 100,
  projectsBuilt: 0,
  projectsTotal: 12,
  progressPercent: 0,
  completedModules: [],
  student: { name: "Student" }
};

let trendingIdx = 0;
let bmsCells = [4115, 4198, 4126, 4165];
const motor3dState = { yaw: 0.45, pitch: 0.36, rotorAng: 0, drag: false, lx: 0, ly: 0 };

let evQuizQuestions = [];
let evQuizAnswers = {};
let evQuizTimer = null;
let evQuizSecs = 600;

document.addEventListener("DOMContentLoaded", () => {
  initEvTheme();
  initEvParticles();
  initSidebarMobile();
  initModalsAndPopovers();
  renderEvRoadmap();
  renderTrending(0);
  renderEvModules("ALL", "");
  renderPracticeTracks();
  renderCareerMiniGrid();
  renderFeaturedProjects();
  renderMiniResources();
  renderAllProjectsGrid("");
  initSimTabs();
  initMotor3DLab();
  initBuckLab();
  renderBmsBars();
  initRangeLab();
  initEvQuiz();
  syncEvDashboard();

  document.getElementById("evLevelFilter")?.addEventListener("change", (e) => {
    renderEvModules(e.target.value, document.getElementById("evSearchInput")?.value.trim() || "");
  });
  document.getElementById("evSearchInput")?.addEventListener("input", (e) => {
    const q = e.target.value.trim();
    const lvl = document.getElementById("evLevelFilter")?.value || "ALL";
    renderEvModules(lvl, q);
    renderAllProjectsGrid(q);
  });
});

/* ==================== THEME SWITCHER ==================== */
function initEvTheme() {
  const saved = localStorage.getItem("evDomain.theme.v1") || "cyber";
  applyEvTheme(saved);
  document.querySelectorAll("[data-theme-choice]").forEach((b) => {
    b.addEventListener("click", () => applyEvTheme(b.dataset.themeChoice));
  });
}

function applyEvTheme(t) {
  const valid = ["cyber", "eco", "light"].includes(t) ? t : "cyber";
  document.body.classList.remove("theme-cyber", "theme-eco", "theme-light");
  document.body.classList.add(`theme-${valid}`);
  localStorage.setItem("evDomain.theme.v1", valid);
  document.querySelectorAll("[data-theme-choice]").forEach((b) => b.classList.toggle("active", b.dataset.themeChoice === valid));
}

/* ==================== FLOATING PARTICLES ==================== */
function initEvParticles() {
  startParticleLoop("evParticlesCanvas", 52, ["400V", "800V", "SiC", "FOC", "BMS", "SoC", "kWh", "MPPT", "CAN"]);
  startParticleLoop("evHeroParticlesCanvas", 36, null, true);
}

function startParticleLoop(id, count, labels, heroMode) {
  const canvas = document.getElementById(id);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const colors = ["#4ade80", "#22d3ee", "#a855f7", "#38bdf8", "#facc15"];
  let w = 0, h = 0;

  function resize() {
    if (heroMode && canvas.parentElement) {
      w = canvas.width = canvas.parentElement.clientWidth || 960;
      h = canvas.height = canvas.parentElement.clientHeight || 220;
    } else {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
  }
  resize();
  window.addEventListener("resize", resize);

  const pts = Array.from({ length: count }, (_, i) => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.5,
    vy: heroMode ? (Math.random() - 0.5) * 0.42 : -0.22 - Math.random() * 0.35,
    r: 1.8 + Math.random() * 2.4,
    text: labels && i % 4 === 0 ? labels[i % labels.length] : null,
    color: colors[i % colors.length],
    a: 0.45 + Math.random() * 0.45
  }));

  function frame() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -16) p.y = h + 16;
      if (p.y > h + 16) p.y = -16;
      if (p.x < -24) p.x = w + 20;
      if (p.x > w + 24) p.x = -20;

      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j];
        if (Math.hypot(p.x - q.x, p.y - q.y) < 105) {
          ctx.strokeStyle = heroMode ? "rgba(74, 222, 128, 0.16)" : "rgba(56, 189, 248, 0.12)";
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }

      ctx.save();
      ctx.globalAlpha = p.a;
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 9;
      if (p.text) {
        ctx.font = "700 11px 'Fira Code', monospace";
        ctx.fillText(p.text, p.x, p.y);
      } else {
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
    requestAnimationFrame(frame);
  }
  frame();
}

/* ==================== BACKEND DASHBOARD SYNC ==================== */
async function syncEvDashboard() {
  try {
    const token = localStorage.getItem("token") || localStorage.getItem("access_token") || "";
    const res = await fetch(`${EV_API_BASE}/dashboard`, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
    if (!res.ok) return;
    const d = await res.json();
    if (d && d.success) {
      evDash = d;
      applyEvDashUI();
    }
  } catch {
    applyEvDashUI();
  }
}

function applyEvDashUI() {
  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setTxt("evProgressPct", `${evDash.progressPercent}%`);
  setTxt("evModStat", `${evDash.modulesCompleted}/${evDash.modulesTotal}`);
  setTxt("evLabStat", `${evDash.practiceSolved}/${evDash.practiceTotal}`);
  setTxt("evProjStat", `${evDash.projectsBuilt}/${evDash.projectsTotal}`);
  if (evDash.student?.name) setTxt("topStudentName", evDash.student.name.split(" ")[0]);
  const fill = document.getElementById("evProgressFill");
  if (fill) fill.style.width = `${evDash.progressPercent}%`;
  renderEvModules(document.getElementById("evLevelFilter")?.value || "ALL", document.getElementById("evSearchInput")?.value.trim() || "");
}

/* ==================== 3D SVG ARTWORK + HOLOGRAPHIC TILT ==================== */
function getEvRoadmap3DSvg(stage) {
  const svgs = {
    1: `<svg viewBox="0 0 64 64" class="svg-3d-art" aria-hidden="true">
      <defs>
        <linearGradient id="rmG1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#1d4ed8"/></linearGradient>
        <linearGradient id="rmGold1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fde047"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient>
      </defs>
      <rect x="8" y="8" width="48" height="48" rx="14" fill="rgba(15,35,90,0.65)" stroke="#38bdf8" stroke-width="1.5"/>
      <ellipse cx="32" cy="21" rx="13" ry="5" fill="#60a5fa" opacity="0.9"/>
      <path d="M19 21 v22 a13 5 0 0 0 26 0 v-22" fill="url(#rmG1)" stroke="#93c5fd" stroke-width="1.2"/>
      <ellipse cx="32" cy="21" rx="13" ry="5" fill="#93c5fd" stroke="#e0f2fe" stroke-width="1"/>
      <rect x="27" y="13" width="10" height="6" rx="2" fill="url(#rmGold1)"/>
      <path d="M33 25 L26 35 H32 L29 44 L39 33 H33 Z" fill="url(#rmGold1)" stroke="#fff" stroke-width="0.8"/>
    </svg>`,
    2: `<svg viewBox="0 0 64 64" class="svg-3d-art" aria-hidden="true">
      <defs>
        <linearGradient id="rmG2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#60a5fa"/><stop offset="100%" stop-color="#4338ca"/></linearGradient>
      </defs>
      <rect x="8" y="8" width="48" height="48" rx="14" fill="rgba(30,27,75,0.65)" stroke="#818cf8" stroke-width="1.5"/>
      <g stroke="#22d3ee" stroke-width="2" stroke-linecap="round">
        <line x1="22" y1="13" x2="22" y2="19"/><line x1="32" y1="13" x2="32" y2="19"/><line x1="42" y1="13" x2="42" y2="19"/>
        <line x1="22" y1="45" x2="22" y2="51"/><line x1="32" y1="45" x2="32" y2="51"/><line x1="42" y1="45" x2="42" y2="51"/>
        <line x1="13" y1="24" x2="19" y2="24"/><line x1="13" y1="32" x2="19" y2="32"/><line x1="13" y1="40" x2="19" y2="40"/>
        <line x1="45" y1="24" x2="51" y2="24"/><line x1="45" y1="32" x2="51" y2="32"/><line x1="45" y1="40" x2="51" y2="40"/>
      </g>
      <rect x="19" y="19" width="26" height="26" rx="5" fill="url(#rmG2)" stroke="#a5b4fc" stroke-width="1.5"/>
      <rect x="24" y="24" width="16" height="16" rx="3" fill="#0f172a" stroke="#22d3ee" stroke-width="1.2"/>
      <path d="M27 34 L31 28 L35 34 L38 29" fill="none" stroke="#4ade80" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
    3: `<svg viewBox="0 0 64 64" class="svg-3d-art" aria-hidden="true">
      <defs>
        <linearGradient id="rmG3" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4ade80"/><stop offset="100%" stop-color="#059669"/></linearGradient>
      </defs>
      <rect x="8" y="8" width="48" height="48" rx="14" fill="rgba(6,48,38,0.65)" stroke="#34d399" stroke-width="1.5"/>
      <rect x="26" y="13" width="12" height="5" rx="2" fill="#86efac"/>
      <rect x="20" y="18" width="24" height="32" rx="5" fill="#062e24" stroke="#34d399" stroke-width="1.8"/>
      <rect x="23" y="22" width="18" height="24" rx="3" fill="url(#rmG3)" opacity="0.9"/>
      <path d="M33 24 L27 34 H32 L29 43 L38 32 H33 Z" fill="#fef08a" stroke="#064e3b" stroke-width="0.6"/>
    </svg>`,
    4: `<svg viewBox="0 0 64 64" class="svg-3d-art" aria-hidden="true">
      <defs>
        <linearGradient id="rmG4" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#22d3ee"/><stop offset="100%" stop-color="#0284c7"/></linearGradient>
      </defs>
      <rect x="8" y="8" width="48" height="48" rx="14" fill="rgba(8,40,68,0.68)" stroke="#22d3ee" stroke-width="1.5"/>
      <rect x="17" y="21" width="26" height="22" rx="6" fill="url(#rmG4)" stroke="#a5f3fc" stroke-width="1.4"/>
      <line x1="22" y1="24" x2="22" y2="40" stroke="#083344" stroke-width="2"/><line x1="27" y1="24" x2="27" y2="40" stroke="#083344" stroke-width="2"/>
      <line x1="32" y1="24" x2="32" y2="40" stroke="#083344" stroke-width="2"/><line x1="37" y1="24" x2="37" y2="40" stroke="#083344" stroke-width="2"/>
      <rect x="43" y="29" width="9" height="6" rx="2" fill="#e0f2fe"/>
      <rect x="24" y="16" width="12" height="5" rx="2" fill="#38bdf8"/>
      <rect x="19" y="43" width="22" height="4" rx="1.5" fill="#7dd3fc"/>
    </svg>`,
    5: `<svg viewBox="0 0 64 64" class="svg-3d-art" aria-hidden="true">
      <defs>
        <linearGradient id="rmG5" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#22d3ee"/></linearGradient>
      </defs>
      <rect x="8" y="8" width="48" height="48" rx="14" fill="rgba(12,35,74,0.68)" stroke="#38bdf8" stroke-width="1.5"/>
      <path d="M13 38 L16 30 L24 23 H39 L47 30 L51 34 V39 H13 Z" fill="url(#rmG5)" stroke="#e0f2fe" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M25 25 L20 30 H43 L38 25 Z" fill="#0f172a" opacity="0.85"/>
      <circle cx="22" cy="40" r="5" fill="#0f172a" stroke="#4ade80" stroke-width="2"/><circle cx="22" cy="40" r="2" fill="#22d3ee"/>
      <circle cx="43" cy="40" r="5" fill="#0f172a" stroke="#4ade80" stroke-width="2"/><circle cx="43" cy="40" r="2" fill="#22d3ee"/>
    </svg>`,
    6: `<svg viewBox="0 0 64 64" class="svg-3d-art" aria-hidden="true">
      <defs>
        <linearGradient id="rmG6" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4ade80"/><stop offset="100%" stop-color="#14b8a6"/></linearGradient>
      </defs>
      <rect x="8" y="8" width="48" height="48" rx="14" fill="rgba(6,52,40,0.68)" stroke="#4ade80" stroke-width="1.5"/>
      <path d="M14 40 L17 32 L24 26 H38 L45 32 L49 36 V40 H14 Z" fill="url(#rmG6)" stroke="#bbf7d0" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M40 14 C46 14 50 18 50 23 C45 24 40 21 40 14 Z" fill="#a3e635" stroke="#fff" stroke-width="0.8"/>
      <circle cx="22" cy="41" r="4.5" fill="#0f172a" stroke="#a3e635" stroke-width="2"/>
      <circle cx="42" cy="41" r="4.5" fill="#0f172a" stroke="#a3e635" stroke-width="2"/>
    </svg>`
  };
  return svgs[stage] || svgs[1];
}

function getEvModule3DSvg(id) {
  const svgs = {
    "circuit-analysis": `<svg viewBox="0 0 72 72" class="mod-3d-svg" aria-hidden="true">
      <defs><linearGradient id="mG1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#67e8f9"/><stop offset="100%" stop-color="#22c55e"/></linearGradient></defs>
      <rect x="10" y="14" width="52" height="44" rx="10" fill="rgba(8,28,68,0.75)" stroke="#67e8f9" stroke-width="2"/>
      <path d="M16 36 H25 L29 25 L35 45 L40 31 L44 36 H56" fill="none" stroke="url(#mG1)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="20" cy="22" r="3" fill="#4ade80"/><circle cx="52" cy="22" r="3" fill="#38bdf8"/><circle cx="20" cy="50" r="3" fill="#38bdf8"/><circle cx="52" cy="50" r="3" fill="#4ade80"/>
    </svg>`,
    "power-electronics": `<svg viewBox="0 0 72 72" class="mod-3d-svg" aria-hidden="true">
      <defs><linearGradient id="mG2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#c084fc"/><stop offset="100%" stop-color="#38bdf8"/></linearGradient></defs>
      <rect x="16" y="16" width="40" height="40" rx="10" fill="rgba(46,16,101,0.8)" stroke="#e9d5ff" stroke-width="2"/>
      <circle cx="36" cy="36" r="13" fill="none" stroke="url(#mG2)" stroke-width="4" stroke-dasharray="6 4"/>
      <circle cx="36" cy="36" r="6" fill="#38bdf8"/>
      <path d="M36 9 V16 M36 56 V63 M9 36 H16 M56 36 H63" stroke="#a5f3fc" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
    "electric-machines": `<svg viewBox="0 0 72 72" class="mod-3d-svg" aria-hidden="true">
      <defs><linearGradient id="mG3" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#bef264"/><stop offset="100%" stop-color="#10b981"/></linearGradient></defs>
      <rect x="13" y="20" width="38" height="32" rx="8" fill="url(#mG3)" stroke="#ecfccb" stroke-width="2"/>
      <rect x="51" y="30" width="11" height="12" rx="3" fill="#e2e8f0" stroke="#064e3b" stroke-width="1.5"/>
      <line x1="20" y1="24" x2="20" y2="48" stroke="#064e3b" stroke-width="2.5"/>
      <line x1="27" y1="24" x2="27" y2="48" stroke="#064e3b" stroke-width="2.5"/>
      <line x1="34" y1="24" x2="34" y2="48" stroke="#064e3b" stroke-width="2.5"/>
      <line x1="41" y1="24" x2="41" y2="48" stroke="#064e3b" stroke-width="2.5"/>
      <rect x="23" y="13" width="18" height="7" rx="3" fill="#4ade80"/>
    </svg>`,
    "battery-bms": `<svg viewBox="0 0 72 72" class="mod-3d-svg" aria-hidden="true">
      <defs><linearGradient id="mG4" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fde047"/><stop offset="100%" stop-color="#f97316"/></linearGradient></defs>
      <rect x="24" y="11" width="24" height="6" rx="2" fill="#fef08a"/>
      <rect x="16" y="17" width="40" height="44" rx="8" fill="rgba(67,20,7,0.78)" stroke="#fed7aa" stroke-width="2"/>
      <rect x="21" y="23" width="30" height="8" rx="3" fill="#4ade80"/>
      <rect x="21" y="34" width="30" height="8" rx="3" fill="url(#mG4)"/>
      <rect x="21" y="45" width="30" height="8" rx="3" fill="url(#mG4)"/>
      <path d="M38 22 L30 37 H36 L33 52 L44 35 H37 Z" fill="#fff" opacity="0.92"/>
    </svg>`,
    "ev-control-systems": `<svg viewBox="0 0 72 72" class="mod-3d-svg" aria-hidden="true">
      <defs><linearGradient id="mG5" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#a5f3fc"/><stop offset="100%" stop-color="#38bdf8"/></linearGradient></defs>
      <path d="M12 44 L16 33 L26 24 H45 L55 33 L60 39 V46 H12 Z" fill="url(#mG5)" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M27 26 L21 33 H50 L44 26 Z" fill="#082f49"/>
      <circle cx="24" cy="48" r="7" fill="#0f172a" stroke="#67e8f9" stroke-width="2.5"/><circle cx="24" cy="48" r="2.5" fill="#4ade80"/>
      <circle cx="49" cy="48" r="7" fill="#0f172a" stroke="#67e8f9" stroke-width="2.5"/><circle cx="49" cy="48" r="2.5" fill="#4ade80"/>
      <path d="M24 15 Q36 9 48 15" fill="none" stroke="#a5f3fc" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
    "hybrid-powertrains": `<svg viewBox="0 0 72 72" class="mod-3d-svg" aria-hidden="true">
      <defs><linearGradient id="mG6" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f9a8d4"/><stop offset="100%" stop-color="#c084fc"/></linearGradient></defs>
      <path d="M12 45 L16 34 L25 26 H44 L54 34 L59 40 V46 H12 Z" fill="url(#mG6)" stroke="#fdf2f8" stroke-width="1.8" stroke-linejoin="round"/>
      <circle cx="24" cy="48" r="6.5" fill="#0f172a" stroke="#f9a8d4" stroke-width="2.2"/>
      <circle cx="48" cy="48" r="6.5" fill="#0f172a" stroke="#4ade80" stroke-width="2.2"/>
      <path d="M46 14 C54 14 58 20 57 26 C50 27 45 22 46 14 Z" fill="#4ade80" stroke="#fff" stroke-width="1.2"/>
      <path d="M35 28 L31 35 H35 L33 41 L40 33 H36 Z" fill="#fef08a"/>
    </svg>`
  };
  return svgs[id] || svgs["circuit-analysis"];
}

function bind3DTiltCards(container) {
  if (!container) return;
  container.querySelectorAll(".ev-rm-card, .ev-mod-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      const rx = ((0.5 - y) * 14).toFixed(2);
      const ry = ((x - 0.5) * 14).toFixed(2);
      card.style.setProperty("--rx", `${rx}deg`);
      card.style.setProperty("--ry", `${ry}deg`);
      card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    });
    card.addEventListener("mouseleave", () => {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
      card.style.setProperty("--mx", "50%");
      card.style.setProperty("--my", "50%");
    });
  });
}

/* ==================== RENDER HUB SECTIONS ==================== */
function renderEvRoadmap() {
  const row = document.getElementById("evRoadmapRow");
  if (!row || !EV_DATA?.roadmap) return;
  row.innerHTML = EV_DATA.roadmap.map((r, idx) => `
    <div class="ev-rm-card rm-accent-${r.color}" onclick="openRoadmapModal(${r.stage})">
      <div class="card-3d-sheen"></div>
      <div class="ev-rm-num">${r.stage}</div>
      <div class="ev-rm-art-wrap">${getEvRoadmap3DSvg(r.stage)}</div>
      <h4>${esc(r.title)}</h4>
      <p>• ${esc(r.subtitle)}</p>
    </div>
    ${idx < EV_DATA.roadmap.length - 1 ? '<div class="ev-rm-arrow" aria-hidden="true"><i class="fa-solid fa-arrow-right-long"></i></div>' : ""}
  `).join("");
  bind3DTiltCards(row);
}

function renderTrending(idx) {
  const list = EV_DATA.trending || [];
  trendingIdx = ((idx % list.length) + list.length) % list.length;
  const item = list[trendingIdx];
  const box = document.getElementById("trendingBox");
  const dots = document.getElementById("trendingDots");
  if (!box || !item) return;
  box.innerHTML = `
    <img src="${item.image}" alt="${esc(item.title)}" class="trending-thumb">
    <div style="flex:1;min-width:0;">
      <strong style="font-size:14px;display:block;margin-bottom:4px;">${esc(item.title)}</strong>
      <div style="font-size:12px;color:#facc15;margin-bottom:8px;"><i class="fa-solid fa-star"></i> ${esc(item.rating)}</div>
      <a href="${item.link}" class="btn-try-pink">Try Now <i class="fa-solid fa-arrow-right"></i></a>
    </div>
  `;
  if (dots) {
    dots.innerHTML = list.map((_, i) => `<button type="button" class="${i === trendingIdx ? "active" : ""}" onclick="renderTrending(${i})" aria-label="Slide ${i+1}"></button>`).join("");
  }
}
window.renderTrending = renderTrending;

function renderEvModules(level, search) {
  const grid = document.getElementById("evModulesGrid");
  if (!grid || !EV_DATA?.modules) return;
  const q = (search || "").toLowerCase();
  const doneSet = new Set(evDash.completedModules || []);
  const items = EV_DATA.modules.filter((m) => (level === "ALL" || m.difficulty === level) && (!q || m.title.toLowerCase().includes(q) || m.summary.toLowerCase().includes(q)));
  if (!items.length) {
    grid.innerHTML = `<p class="muted-sm" style="grid-column:1/-1;">No EV modules match your search.</p>`;
    return;
  }
  grid.innerHTML = items.map((m) => `
    <a href="${m.page}" class="ev-mod-card mod-${m.themeColor}" title="Open ${esc(m.title)}">
      <div class="card-3d-sheen"></div>
      ${doneSet.has(m.id) ? '<span class="mod-done-tag">✓ Done</span>' : ""}
      <div class="ev-mod-art-3d">${getEvModule3DSvg(m.id)}</div>
      <h3>${esc(m.title)}</h3>
      <span class="ev-explore-pill">Explore <i class="fa-solid fa-arrow-right"></i></span>
    </a>
  `).join("");
  bind3DTiltCards(grid);
}

function renderPracticeTracks() {
  const ol = document.getElementById("practiceTrackList");
  if (!ol || !EV_DATA?.practiceTracks) return;
  ol.innerHTML = EV_DATA.practiceTracks.map((t) => `
    <li><a href="ev-coding-practice.html?category=${encodeURIComponent(t.category)}">${t.num} &nbsp; ${esc(t.title)}</a></li>
  `).join("");
}

function renderCareerMiniGrid() {
  const grid = document.getElementById("evCareerMiniGrid");
  if (!grid || !EV_DATA?.careers) return;
  grid.innerHTML = EV_DATA.careers.slice(0, 4).map((c) => `
    <a href="ev-career.html?role=${encodeURIComponent(c.slug)}" class="career-mini-tile">
      <i class="fa-solid ${c.icon}"></i>
      <strong>${esc(c.title)}</strong>
      <span>${esc(c.subtitle)}</span>
    </a>
  `).join("");
}

function renderFeaturedProjects() {
  const grid = document.getElementById("featuredEvProjectsGrid");
  if (!grid || !EV_DATA?.projects) return;
  grid.innerHTML = EV_DATA.projects.filter((p) => p.featured).slice(0, 3).map((p) => `
    <a href="ev-project.html?slug=${encodeURIComponent(p.slug)}" class="feat-ev-proj">
      <img src="${p.image}" alt="${esc(p.title)}">
      <span>${esc(p.title)}</span>
    </a>
  `).join("");
}

function renderMiniResources() {
  const list = document.getElementById("resMiniList");
  if (!list || !EV_DATA?.resources) return;
  list.innerHTML = EV_DATA.resources.slice(0, 5).map((r) => `
    <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="res-mini-item">
      <i class="fa-solid fa-arrow-up-right-from-square text-cyan"></i>
      <span>${esc(r.title)}</span>
    </a>
  `).join("");
}

function renderAllProjectsGrid(search) {
  const grid = document.getElementById("allEvProjectsGrid");
  if (!grid || !EV_DATA?.projects) return;
  const q = (search || "").toLowerCase();
  const list = EV_DATA.projects.filter((p) => !q || p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
  grid.innerHTML = list.map((p) => `
    <article class="full-proj-card">
      <div>
        <div class="full-proj-top">
          <img src="${p.image}" alt="${esc(p.title)}" class="full-proj-img">
          <div>
            <span class="pill-dark" style="color:#4ade80;">${esc(p.difficulty)} • ${esc(p.category)}</span>
            <h3 style="font-size:14.5px;margin-top:4px;">${esc(p.title)}</h3>
          </div>
        </div>
        <p class="muted-sm" style="margin-top:8px;">${esc(p.desc)}</p>
      </div>
      <div class="proj-links-row">
        <a href="ev-project.html?slug=${encodeURIComponent(p.slug)}" class="btn-neon-glow" style="padding:6px 12px;font-size:11px;">Open Build</a>
        <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-xs-outline"><i class="fa-brands fa-github"></i> GitHub</a>
        <a href="${p.docsUrl}" target="_blank" rel="noopener noreferrer" class="btn-xs-outline"><i class="fa-solid fa-book"></i> Docs</a>
      </div>
    </article>
  `).join("");
}

/* ==================== 3D SIMULATORS & WAVEFORM LABS ==================== */
function initSimTabs() {
  document.querySelectorAll(".sim-tab").forEach((b) => {
    b.addEventListener("click", () => {
      document.querySelectorAll(".sim-tab").forEach((x) => x.classList.remove("active"));
      document.querySelectorAll(".sim-pane").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      document.getElementById(`sim-${b.dataset.sim}`)?.classList.add("active");
    });
  });
}

function initMotor3DLab() {
  const canvas = document.getElementById("ev3dMotorCanvas");
  if (!canvas) return;
  ["evVdc", "evIq", "evRpm"].forEach((id) => document.getElementById(id)?.addEventListener("input", updateMotorMetrics));

  canvas.addEventListener("mousedown", (e) => { motor3dState.drag = true; motor3dState.lx = e.clientX; motor3dState.ly = e.clientY; });
  window.addEventListener("mouseup", () => { motor3dState.drag = false; });
  window.addEventListener("mousemove", (e) => {
    if (!motor3dState.drag) return;
    motor3dState.yaw += (e.clientX - motor3dState.lx) * 0.01;
    motor3dState.pitch = Math.max(0.1, Math.min(1.2, motor3dState.pitch + (e.clientY - motor3dState.ly) * 0.008));
    motor3dState.lx = e.clientX;
    motor3dState.ly = e.clientY;
  });

  updateMotorMetrics();
  function proj3D(x, y, z, w, h) {
    const cy = Math.cos(motor3dState.yaw), sy = Math.sin(motor3dState.yaw);
    const cp = Math.cos(motor3dState.pitch), sp = Math.sin(motor3dState.pitch);
    const rx = x * cy - y * sy;
    const ry = x * sy + y * cy;
    const rz = z * cp - ry * sp;
    const d = ry * cp + z * sp + 44;
    const s = 540 / Math.max(10, d);
    return { x: w / 2 + rx * s, y: h * 0.52 - rz * s };
  }

  function render3DLoop() {
    const ctx = canvas.getContext("2d");
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const rpm = Number(document.getElementById("evRpm")?.value || 2400);
    motor3dState.rotorAng += (rpm / 6000) * 0.14;

    // Draw outer stator rings (front & back 3D depth)
    for (let z = -10; z <= 10; z += 4) {
      ctx.strokeStyle = z === 0 ? "#22d3ee" : "rgba(56, 189, 248, 0.35)";
      ctx.lineWidth = z === 0 ? 3 : 1.5;
      ctx.beginPath();
      for (let i = 0; i <= 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        const p = proj3D(11 * Math.cos(a), 11 * Math.sin(a), z, w, h);
        if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    }

    // Draw 6 copper stator coils + rotating rotor poles
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      const p1 = proj3D(9.2 * Math.cos(a), 9.2 * Math.sin(a), -7, w, h);
      const p2 = proj3D(9.2 * Math.cos(a), 9.2 * Math.sin(a), 7, w, h);
      ctx.strokeStyle = k % 3 === 0 ? "#f59e0b" : k % 3 === 1 ? "#22c55e" : "#ec4899";
      ctx.lineWidth = 7;
      ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
    }

    // Spinning magnetic rotor poles
    for (let pIdx = 0; pIdx < 4; pIdx++) {
      const a = motor3dState.rotorAng + (pIdx * Math.PI) / 2;
      const center = proj3D(0, 0, 0, w, h);
      const tip = proj3D(6.5 * Math.cos(a), 6.5 * Math.sin(a), 0, w, h);
      ctx.strokeStyle = pIdx % 2 === 0 ? "#4ade80" : "#f43f5e";
      ctx.lineWidth = 8;
      ctx.beginPath(); ctx.moveTo(center.x, center.y); ctx.lineTo(tip.x, tip.y); ctx.stroke();
    }
    const sA = proj3D(0, 0, -14, w, h), sB = proj3D(0, 0, 14, w, h);
    ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(sA.x, sA.y); ctx.lineTo(sB.x, sB.y); ctx.stroke();

    requestAnimationFrame(render3DLoop);
  }
  render3DLoop();
}

function updateMotorMetrics() {
  const vdc = Number(document.getElementById("evVdc")?.value || 400);
  const iq = Number(document.getElementById("evIq")?.value || 120);
  const rpm = Number(document.getElementById("evRpm")?.value || 2400);
  document.getElementById("valVdc").textContent = `${vdc} V`;
  document.getElementById("valIq").textContent = `${iq} A`;
  document.getElementById("valRpm").textContent = `${rpm} RPM`;
  const torque = iq * 1.4;
  const kw = (torque * ((2 * Math.PI * rpm) / 60)) / 1000;
  const bemf = (rpm / 6000) * 380;
  document.getElementById("outTorque").textContent = `${torque.toFixed(1)} N·m`;
  document.getElementById("outKw").textContent = `${kw.toFixed(1)} kW`;
  document.getElementById("outBemf").textContent = bemf <= vdc * 0.9 ? "Optimal" : "Flux Weaken";
}

function initBuckLab() {
  ["convVin", "convDuty", "convFreq"].forEach((id) => document.getElementById(id)?.addEventListener("input", drawBuckScope));
  drawBuckScope();
}

function drawBuckScope() {
  const canvas = document.getElementById("buckScopeCanvas");
  if (!canvas) return;
  const vin = Number(document.getElementById("convVin")?.value || 48);
  const duty = Number(document.getElementById("convDuty")?.value || 25) / 100;
  const freq = Number(document.getElementById("convFreq")?.value || 100);
  document.getElementById("valVin").textContent = `${vin} V`;
  document.getElementById("valDuty").textContent = `${Math.round(duty * 100)}%`;
  document.getElementById("valFreq").textContent = `${freq} kHz`;
  document.getElementById("outVout").textContent = `${(vin * duty).toFixed(1)} V`;
  document.getElementById("outEff").textContent = `${(96.5 - (freq / 250) * 2.1).toFixed(1)}%`;
  document.getElementById("outPeriod").textContent = `${(1000 / freq).toFixed(1)} µs`;

  const ctx = canvas.getContext("2d");
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  // Draw 3 PWM Gate Cycles + Regulated Vout line
  ctx.strokeStyle = "#22d3ee";
  ctx.lineWidth = 3;
  ctx.beginPath();
  const cycles = 3, cw = (w - 60) / cycles;
  for (let c = 0; c < cycles; c++) {
    const x0 = 30 + c * cw, xHigh = x0 + cw * duty, x1 = x0 + cw;
    const yHi = 70, yLo = h - 75;
    if (c === 0) ctx.moveTo(x0, yLo);
    ctx.lineTo(x0, yHi); ctx.lineTo(xHigh, yHi); ctx.lineTo(xHigh, yLo); ctx.lineTo(x1, yLo);
  }
  ctx.stroke();

  const yAvg = (h - 75) - duty * (h - 145);
  ctx.setLineDash([6, 6]);
  ctx.strokeStyle = "#4ade80";
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(30, yAvg); ctx.lineTo(w - 30, yAvg); ctx.stroke();
  ctx.setLineDash([]);
}

function renderBmsBars() {
  const mount = document.getElementById("bmsCellBars");
  if (!mount) return;
  const vMin = Math.min(...bmsCells), vMax = Math.max(...bmsCells);
  const delta = vMax - vMin;
  mount.innerHTML = bmsCells.map((mv, i) => {
    const pct = Math.max(10, Math.min(100, ((mv - 3000) / 1250) * 100));
    const hot = mv - vMin > 20;
    return `
      <div class="bms-bar-row">
        <strong>Cell ${i + 1}</strong>
        <div class="bms-track"><div class="bms-fill" style="width:${pct.toFixed(1)}%;background:${hot ? "#f59e0b" : "#22c55e"};"></div></div>
        <span>${mv} mV</span>
      </div>
    `;
  }).join("");
  document.getElementById("bmsPackV").textContent = `${(bmsCells.reduce((a, b) => a + b, 0) / 1000).toFixed(2)} V`;
  document.getElementById("bmsDelta").textContent = `${delta} mV`;
  document.getElementById("bmsStatus").textContent = delta > 20 ? "Bleed FET ON" : "Balanced ✓";
}

function stepBmsBalance() {
  const vMin = Math.min(...bmsCells);
  bmsCells = bmsCells.map((v) => (v - vMin > 20 ? v - 18 : v));
  renderBmsBars();
}
function resetBmsCells() { bmsCells = [4115, 4198, 4126, 4165]; renderBmsBars(); }
window.stepBmsBalance = stepBmsBalance;
window.resetBmsCells = resetBmsCells;

function initRangeLab() {
  ["evKwh", "evSpeed", "evGrade"].forEach((id) => document.getElementById(id)?.addEventListener("input", updateRange));
  updateRange();
}

function updateRange() {
  const kwh = Number(document.getElementById("evKwh")?.value || 60);
  const kmh = Number(document.getElementById("evSpeed")?.value || 80);
  const grade = Number(document.getElementById("evGrade")?.value || 0);
  document.getElementById("valKwh").textContent = `${kwh} kWh`;
  document.getElementById("valSpeed").textContent = `${kmh} km/h`;
  document.getElementById("valGrade").textContent = `${grade}%`;

  const v = kmh / 3.6, m = 1650;
  const fRoll = 0.011 * m * 9.81;
  const fAero = 0.5 * 1.225 * 0.62 * v * v;
  const fGrade = m * 9.81 * (grade / 100);
  const kw = Math.max(2.5, ((fRoll + fAero + fGrade) * v) / 1000 / 0.88);
  const whPerKm = (kw * 1000) / kmh;
  const rangeKm = (kwh * 1000) / whPerKm;

  document.getElementById("outRoadKw").textContent = `${kw.toFixed(1)} kW`;
  document.getElementById("outWhKm").textContent = `${Math.round(whPerKm)} Wh/km`;
  document.getElementById("outRangeKm").textContent = `${Math.round(rangeKm)} km`;
}

/* ==================== SERVER-GRADED TIMED EV QUIZ ==================== */
function initEvQuiz() {
  document.getElementById("loadEvQuizBtn")?.addEventListener("click", loadEvQuiz);
}

async function loadEvQuiz() {
  const topic = document.getElementById("evQuizTopicSelect")?.value || "All Topics";
  const body = document.getElementById("evQuizBody");
  body.innerHTML = `<p class="muted-sm"><i class="fa-solid fa-spinner fa-spin"></i> Loading verified EV questions...</p>`;
  try {
    const res = await fetch(`${EV_API_BASE}/quiz/questions?topic=${encodeURIComponent(topic)}&limit=10`);
    const data = await res.json();
    evQuizQuestions = data.questions || [];
    evQuizAnswers = {};
    startEvTimer();
    body.innerHTML = evQuizQuestions.map((q, i) => `
      <div class="quiz-q-card">
        <h4>Q${i + 1}. ${esc(q.question)}</h4>
        ${q.options.map((opt, oi) => `
          <label class="quiz-opt-label">
            <input type="radio" name="evq_${q.id}" value="${oi}" onchange="evQuizAnswers['${q.id}']=${oi}">
            <span>${esc(opt)}</span>
          </label>
        `).join("")}
      </div>
    `).join("") + `<button type="button" class="btn-neon-glow" onclick="submitEvQuiz()">Submit &amp; Save to MySQL</button>`;
  } catch {
    body.innerHTML = `<p style="color:#f87171;">Could not connect to FastAPI backend on port 8000.</p>`;
  }
}

function startEvTimer() {
  clearInterval(evQuizTimer);
  evQuizSecs = 600;
  const el = document.getElementById("evQuizTimer");
  evQuizTimer = setInterval(() => {
    evQuizSecs = Math.max(0, evQuizSecs - 1);
    const m = String(Math.floor(evQuizSecs / 60)).padStart(2, "0");
    const s = String(evQuizSecs % 60).padStart(2, "0");
    if (el) el.textContent = `${m}:${s}`;
    if (evQuizSecs === 0) { clearInterval(evQuizTimer); submitEvQuiz(); }
  }, 1000);
}

async function submitEvQuiz() {
  clearInterval(evQuizTimer);
  const body = document.getElementById("evQuizBody");
  const topic = document.getElementById("evQuizTopicSelect")?.value || "All Topics";
  const payloadAnswers = {};
  evQuizQuestions.forEach((q) => { payloadAnswers[q.id] = evQuizAnswers[q.id] !== undefined ? evQuizAnswers[q.id] : -1; });
  try {
    const res = await fetch(`${EV_API_BASE}/quiz/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic, difficulty: "Mixed", answers: payloadAnswers, time_taken_seconds: 600 - evQuizSecs })
    });
    const r = await res.json();
    if (r.dashboard) { evDash = r.dashboard; applyEvDashUI(); }
    body.innerHTML = `
      <div class="quiz-q-card" style="border-color:${r.passed ? "#22c55e" : "#f59e0b"}">
        <h3 style="color:${r.passed ? "#4ade80" : "#fbbf24"};">Score: ${r.score} / ${r.totalQuestions} (${r.percentage}%)</h3>
        <p class="muted-sm">Saved to MySQL <code>ev_quiz_attempts</code>.</p>
      </div>
      ${r.results.map((x, idx) => `
        <div class="quiz-q-card" style="border-color:${x.isCorrect ? "rgba(34,197,94,0.45)" : "rgba(248,113,113,0.45)"}">
          <h4>Q${idx + 1}. ${x.isCorrect ? "✅" : "❌"} ${esc(x.question)}</h4>
          <p class="muted-sm"><strong>Correct Answer:</strong> ${esc(x.correctOption)}</p>
          <p style="font-size:12px;color:#a5f3fc;margin-top:4px;">${esc(x.explanation)}</p>
        </div>
      `).join("")}
    `;
  } catch (e) {
    body.innerHTML = `<p style="color:#f87171;">Quiz submit error: ${esc(e.message)}</p>`;
  }
}
window.submitEvQuiz = submitEvQuiz;

/* ==================== MODALS, COMMUNITY & SIDEBAR ==================== */
function initSidebarMobile() {
  const sb = document.getElementById("sidebar");
  const ov = document.getElementById("sidebarOverlay");
  document.getElementById("mobileMenuBtn")?.addEventListener("click", () => { sb.classList.toggle("open"); ov?.classList.toggle("active"); });
  ov?.addEventListener("click", () => { sb.classList.remove("open"); ov.classList.remove("active"); });
}

function initModalsAndPopovers() {
  const pop = document.getElementById("notifPopover");
  document.getElementById("notifBtn")?.addEventListener("click", () => pop?.classList.toggle("hidden"));
  document.getElementById("closeNotifBtn")?.addEventListener("click", () => pop?.classList.add("hidden"));

  const modal = document.getElementById("cyberModal");
  document.getElementById("modalCloseBtn")?.addEventListener("click", () => modal?.classList.add("hidden"));
  modal?.addEventListener("click", (e) => { if (e.target === modal) modal.classList.add("hidden"); });

  document.getElementById("watchIntroBtn")?.addEventListener("click", () => {
    openModal("2nd-Year EV Power & Electronics Roadmap", `
      <p style="margin-bottom:12px;color:#cbd5e1;">Build complete 2nd-year engineering mastery in <strong>Electric Vehicles, Power Electronics, Smart BMS, FOC Motors, and Hybrid Powertrains</strong>.</p>
      <a href="#modulesSection" onclick="document.getElementById('cyberModal').classList.add('hidden')" class="btn-neon-glow">Start Module 1 →</a>
    `);
  });
  document.getElementById("viewRoadmapBtn")?.addEventListener("click", () => openRoadmapModal(0));
  ["openCommunityBtn", "topCommunityBtn", "joinCommunityBtn"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", openEvEcosystemModal);
  });
}

async function openEvEcosystemModal() {
  openModal("Open-Source EV & Power GitHub Ecosystem (Live)", `<p class="muted-sm">Fetching live repository stars via FastAPI...</p>`);
  try {
    const res = await fetch(`${EV_API_BASE}/ecosystem`);
    const d = await res.json();
    const html = (d.repos || []).map((r) => `
      <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="res-mini-item" style="margin-bottom:8px;padding:10px;">
        <i class="fa-brands fa-github" style="font-size:20px;color:#4ade80;"></i>
        <div style="flex:1;"><strong>${esc(r.label)}</strong><div class="muted-xs">${esc(r.repo)} ${r.live ? `• ★ ${Number(r.stars).toLocaleString()} Stars` : ""}</div></div>
        <i class="fa-solid fa-arrow-up-right-from-square"></i>
      </a>
    `).join("");
    openModal("Open-Source EV & Power GitHub Ecosystem (Live)", html);
  } catch {
    openModal("EV Community", `<p class="muted-sm">Explore all open-source EV firmware repos inside Resources.</p>`);
  }
}

function openRoadmapModal(stage) {
  const items = stage ? EV_DATA.roadmap.filter((r) => r.stage === stage) : EV_DATA.roadmap;
  openModal(stage ? `Stage ${stage} Roadmap` : "Complete 6-Stage EV Learning Roadmap", items.map((r) => `
    <div class="quiz-q-card">
      <h4>${r.stage}. ${esc(r.title)} — <span style="color:#4ade80;">${esc(r.subtitle)}</span></h4>
      <ul style="margin-left:18px;margin-top:6px;font-size:12.5px;color:#cbd5e1;">
        ${r.milestones.map((m) => `<li>${esc(m)}</li>`).join("")}
      </ul>
    </div>
  `).join(""));
}
window.openRoadmapModal = openRoadmapModal;

function openModal(t, html) {
  document.getElementById("modalTitle").textContent = t;
  document.getElementById("modalBody").innerHTML = html;
  document.getElementById("cyberModal").classList.remove("hidden");
}

function esc(v) { return String(v || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

