/* =====================================================================
   SHARED ACADEMIC PORTAL ENGINE (academic-portal.js)
   - Fullscreen Animated Bokeh + Academic Symbol Particle Canvas
   - Subject-Specific 3D SVG Artworks (Math, Code/DSA, Networks, Circuits, Bio/Chem/Physics, Mech/Civil)
   - Mouse-Tracking 3D Tilt Cards
   - Live Donut Progress Tracker & Light/Dark Theme Switcher
   ===================================================================== */

(function () {
  const THEME_KEY = "acadPortal.theme.v1";

  /* ==================== THEME TOGGLE ==================== */
  window.initAcadTheme = function () {
    const saved = localStorage.getItem(THEME_KEY) || "dark";
    applyAcadTheme(saved);
    const btn = document.getElementById("acadThemeBtn");
    if (btn) {
      btn.addEventListener("click", () => {
        const next = document.body.classList.contains("acad-light-mode") ? "dark" : "light";
        applyAcadTheme(next);
      });
    }
  };

  function applyAcadTheme(mode) {
    const isLight = mode === "light";
    document.body.classList.toggle("acad-light-mode", isLight);
    localStorage.setItem(THEME_KEY, mode);
    const icon = document.getElementById("acadThemeIcon");
    if (icon) {
      icon.className = isLight ? "fa-solid fa-moon" : "fa-solid fa-sun";
    }
  }

  /* ==================== FLOATING ANIMATED PARTICLES + SYMBOLS ==================== */
  window.initAcadParticles = function () {
    const canvas = document.getElementById("acadParticlesCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const symbols = ["{ }", "</>", "∑", "∫", "λ", "π", "01", "⚡", "∇", "CPU"];
    const palette = ["#38bdf8", "#a855f7", "#22d3ee", "#4ade80", "#fde047", "#f472b6"];

    let w = 0, h = 0;
    let mouse = { x: -999, y: -999 };

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });

    const particles = Array.from({ length: 68 }, (_, i) => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.55,
      vy: -0.25 - Math.random() * 0.45,
      r: 1.6 + Math.random() * 3.0,
      color: palette[i % palette.length],
      label: i % 5 === 0 ? symbols[i % symbols.length] : null,
      alpha: 0.28 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2
    }));

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const isLight = document.body.classList.contains("acad-light-mode");

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.phase += 0.025;
        p.x += p.vx + Math.sin(p.phase) * 0.18;
        p.y += p.vy;
        if (p.y < -30) { p.y = h + 20; p.x = Math.random() * w; }
        if (p.x < -30) p.x = w + 20;
        if (p.x > w + 30) p.x = -20;

        // Soft constellation line to nearby cursor or neighbor
        const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (dm < 140) {
          ctx.beginPath();
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = (1 - dm / 140) * 0.35;
          ctx.lineWidth = 1;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        for (let j = i + 1; j < i + 6 && j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 115) {
            ctx.beginPath();
            ctx.strokeStyle = isLight ? "#6366f1" : "#38bdf8";
            ctx.globalAlpha = (1 - d / 115) * (isLight ? 0.12 : 0.16);
            ctx.lineWidth = 0.8;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        ctx.globalAlpha = isLight ? p.alpha * 0.65 : p.alpha;
        if (p.label) {
          ctx.font = "700 12px 'Outfit', sans-serif";
          ctx.fillStyle = p.color;
          ctx.fillText(p.label, p.x, p.y);
        } else {
          ctx.beginPath();
          ctx.fillStyle = p.color;
          ctx.shadowBlur = 12;
          ctx.shadowColor = p.color;
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(draw);
    }
    draw();
  };

  /* ==================== SUBJECT-MATCHED 3D SVG ILLUSTRATIONS ==================== */
  window.getAcademicSubjectSvg = function (title, idx) {
    const t = String(title || "").toLowerCase();
    const uid = "ac" + idx + "_" + Math.floor(Math.random() * 999);

    // 0. Language, Heritage & Soft Skills
    if (/english|tamil|heritage|life skill|physical education|sports/.test(t)) {
      return `<svg viewBox="0 0 72 72" aria-hidden="true">
        <path d="M12 22 Q24 18 36 24 V54 Q24 48 12 52 Z" fill="#0f172a" stroke="#fff" stroke-width="2"/>
        <path d="M60 22 Q48 18 36 24 V54 Q48 48 60 52 Z" fill="#1e3a8a" stroke="#fff" stroke-width="2"/>
        <circle cx="36" cy="14" r="5" fill="#fde047"/>
      </svg>`;
    }

    // 0b. Machine Learning, Deep Learning, AI, Vision & NLP
    if (/machine learning|deep learning|artificial intelligence|neural|language model|vision|\bnlp\b/.test(t)) {
      return `<svg viewBox="0 0 72 72" aria-hidden="true">
        <circle cx="18" cy="24" r="5" fill="#fde047"/><circle cx="18" cy="48" r="5" fill="#4ade80"/>
        <circle cx="36" cy="18" r="5.5" fill="#fff"/><circle cx="36" cy="36" r="6" fill="#38bdf8"/><circle cx="36" cy="54" r="5.5" fill="#fff"/>
        <circle cx="54" cy="36" r="6" fill="#c084fc" stroke="#fff" stroke-width="1.5"/>
        <g stroke="#bae6fd" stroke-width="1.8" opacity="0.9">
          <line x1="22" y1="24" x2="31" y2="19"/><line x1="22" y1="24" x2="31" y2="36"/><line x1="22" y1="48" x2="31" y2="36"/><line x1="22" y1="48" x2="31" y2="53"/>
          <line x1="41" y1="19" x2="49" y2="33"/><line x1="42" y1="36" x2="48" y2="36"/><line x1="41" y1="53" x2="49" y2="39"/>
        </g>
      </svg>`;
    }

    // 1. Computer Networks / Cloud / Security / IoT / Communication
    if (/computer network|data communication|security|cloud|iot|internet of things|transmission|electromagnetic|signal/.test(t)) {
      return `<svg viewBox="0 0 72 72" aria-hidden="true">
        <rect x="11" y="16" width="28" height="21" rx="4" fill="#0f172a" stroke="#e0f2fe" stroke-width="2"/>
        <path d="M19 37 L15 44 H35 L31 37" fill="#bae6fd"/>
        <path d="M40 30 a9 9 0 0 1 17 -2 a7 7 0 0 1 4 13 H40 a6 6 0 0 1 0 -11 Z" fill="#38bdf8" stroke="#fff" stroke-width="1.5"/>
        <path d="M25 53 H48" stroke="#fde047" stroke-width="2.5" stroke-dasharray="4 3"/>
        <circle cx="22" cy="53" r="4" fill="#4ade80"/><circle cx="51" cy="53" r="4" fill="#fde047"/>
      </svg>`;
    }

    // 2. Database / Data Structures / Algorithms / DBMS / SQL
    if (/data structure|algorithm|dbms|database|sql|operating system|data science|analytics/.test(t)) {
      return `<svg viewBox="0 0 72 72" aria-hidden="true">
        <defs><linearGradient id="${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e0f2fe"/><stop offset="100%" stop-color="#38bdf8"/></linearGradient></defs>
        <ellipse cx="29" cy="20" rx="16" ry="6" fill="#93c5fd" stroke="#fff" stroke-width="1.4"/>
        <path d="M13 20 v12 a16 6 0 0 0 32 0 v-12" fill="url(#${uid})" stroke="#fff" stroke-width="1.2"/>
        <path d="M13 32 v12 a16 6 0 0 0 32 0 v-12" fill="#1d4ed8" stroke="#bae6fd" stroke-width="1.2"/>
        <circle cx="51" cy="46" r="11" fill="#0f172a" stroke="#fde047" stroke-width="3" stroke-dasharray="5 3"/>
        <circle cx="51" cy="46" r="4.5" fill="#fde047"/>
      </svg>`;
    }

    // 2. Programming / Java / Python / C / OOP / Computing / Web / Software
    if (/java|python|programming|object-oriented|computing|software|web|compiler|linux/.test(t)) {
      return `<svg viewBox="0 0 72 72" aria-hidden="true">
        <defs><linearGradient id="${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#c4b5fd"/><stop offset="100%" stop-color="#38bdf8"/></linearGradient></defs>
        <rect x="13" y="14" width="46" height="32" rx="6" fill="#0f172a" stroke="#e9d5ff" stroke-width="2"/>
        <rect x="17" y="18" width="38" height="24" rx="3" fill="url(#${uid})" opacity="0.25"/>
        <text x="36" y="34" text-anchor="middle" fill="#fff" font-size="14" font-weight="900" font-family="monospace">&lt;/&gt;</text>
        <path d="M7 49 H65 L60 57 H12 Z" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5" stroke-linejoin="round"/>
      </svg>`;
    }

    // 3. Mathematics / Calculus / Discrete Math / Algebra / Probability / Transform
    if (/math|calculus|algebra|discrete|probability|statistics|numerical|transforms|fourier/.test(t)) {
      return `<svg viewBox="0 0 72 72" aria-hidden="true">
        <line x1="14" y1="54" x2="14" y2="14" stroke="#e0f2fe" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="14" y1="54" x2="58" y2="54" stroke="#e0f2fe" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M18 46 Q28 16 38 36 T56 18" fill="none" stroke="#fde047" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="29" cy="27" r="4" fill="#fff"/>
        <circle cx="48" cy="28" r="4" fill="#4ade80"/>
        <text x="48" y="47" fill="#fff" font-size="14" font-weight="800" font-family="serif">∑ π</text>
      </svg>`;
    }

    // 4. Computer Networks / Cloud / Security / IoT / Communication
    if (/network|communication|security|cloud|iot|transmission|electromagnetic|signal/.test(t)) {
      return `<svg viewBox="0 0 72 72" aria-hidden="true">
        <rect x="11" y="16" width="28" height="21" rx="4" fill="#0f172a" stroke="#e0f2fe" stroke-width="2"/>
        <path d="M19 37 L15 44 H35 L31 37" fill="#bae6fd"/>
        <path d="M40 30 a9 9 0 0 1 17 -2 a7 7 0 0 1 4 13 H40 a6 6 0 0 1 0 -11 Z" fill="#38bdf8" stroke="#fff" stroke-width="1.5"/>
        <path d="M25 53 H48" stroke="#fde047" stroke-width="2.5" stroke-dasharray="4 3"/>
        <circle cx="22" cy="53" r="4" fill="#4ade80"/><circle cx="51" cy="53" r="4" fill="#fde047"/>
      </svg>`;
    }

    // 5. ECE / EEE / Digital / Circuits / Microprocessor / VLSI / COA / Architecture
    if (/circuit|electrical|electronic|digital|micro|vlsi|control|power|machines|instrumentation|organization|architecture/.test(t) && !/makerspace/.test(t)) {
      return `<svg viewBox="0 0 72 72" aria-hidden="true">
        <rect x="20" y="20" width="32" height="32" rx="6" fill="#0f172a" stroke="#67e8f9" stroke-width="2"/>
        <path d="M37 25 L29 37 H36 L33 48 L44 35 H37 Z" fill="#fde047"/>
        <g stroke="#e0f2fe" stroke-width="2.2" stroke-linecap="round">
          <line x1="27" y1="12" x2="27" y2="20"/><line x1="36" y1="12" x2="36" y2="20"/><line x1="45" y1="12" x2="45" y2="20"/>
          <line x1="27" y1="52" x2="27" y2="60"/><line x1="36" y1="52" x2="36" y2="60"/><line x1="45" y1="52" x2="45" y2="60"/>
          <line x1="12" y1="27" x2="20" y2="27"/><line x1="12" y1="36" x2="20" y2="36"/><line x1="12" y1="45" x2="20" y2="45"/>
          <line x1="52" y1="27" x2="60" y2="27"/><line x1="52" y1="36" x2="60" y2="36"/><line x1="52" y1="45" x2="60" y2="45"/>
        </g>
      </svg>`;
    }

    // 6. Physics / Atom / Quantum
    if (/physics|quantum|optics|mechanics|thermo/.test(t)) {
      return `<svg viewBox="0 0 72 72" aria-hidden="true">
        <ellipse cx="36" cy="36" rx="22" ry="9" fill="none" stroke="#a5f3fc" stroke-width="2.2" transform="rotate(35 36 36)"/>
        <ellipse cx="36" cy="36" rx="22" ry="9" fill="none" stroke="#fde047" stroke-width="2.2" transform="rotate(-35 36 36)"/>
        <ellipse cx="36" cy="36" rx="22" ry="9" fill="none" stroke="#fff" stroke-width="2" transform="rotate(90 36 36)"/>
        <circle cx="36" cy="36" r="6" fill="#fde047"/>
      </svg>`;
    }

    // 7. Chemistry / Env / Materials
    if (/chem|environment|material|metallurgy/.test(t)) {
      return `<svg viewBox="0 0 72 72" aria-hidden="true">
        <path d="M29 14 H43 M32 14 V27 L18 52 A4 4 0 0 0 22 57 H50 A4 4 0 0 0 54 52 L40 27 V14" fill="rgba(15,23,42,0.55)" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M22 45 H50 L53 53 H19 Z" fill="#4ade80" opacity="0.9"/>
        <circle cx="32" cy="37" r="2.5" fill="#fde047"/><circle cx="40" cy="32" r="2" fill="#a5f3fc"/>
      </svg>`;
    }

    // 8. Mechanical / Auto / Manufacturing / Makerspace / CAD / Civil / Structural
    if (/mech|auto|engine|cad|kinematics|makerspace|civil|structural|fluid|surveying|concrete|soil|innovation/.test(t)) {
      return `<svg viewBox="0 0 72 72" aria-hidden="true">
        <circle cx="31" cy="38" r="14" fill="#0f172a" stroke="#e0f2fe" stroke-width="4" stroke-dasharray="6 4"/>
        <circle cx="31" cy="38" r="6" fill="#38bdf8"/>
        <circle cx="51" cy="24" r="9" fill="#0f172a" stroke="#fde047" stroke-width="3.2" stroke-dasharray="4 3"/>
        <circle cx="51" cy="24" r="3.5" fill="#fde047"/>
      </svg>`;
    }

    // 9. Default: Glowing Open Book & Graduation Star (English / Tamils / Life Skills / PE)
    return `<svg viewBox="0 0 72 72" aria-hidden="true">
      <path d="M12 22 Q24 18 36 24 V54 Q24 48 12 52 Z" fill="#0f172a" stroke="#fff" stroke-width="2"/>
      <path d="M60 22 Q48 18 36 24 V54 Q48 48 60 52 Z" fill="#1e3a8a" stroke="#fff" stroke-width="2"/>
      <circle cx="36" cy="14" r="5" fill="#fde047"/>
    </svg>`;
  };

  /* ==================== CARD 3D HOVER TILT ==================== */
  window.bindAcad3DCards = function (container) {
    if (!container) return;
    container.querySelectorAll(".acad-subject-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--rx", `${((0.5 - y) * 12).toFixed(2)}deg`);
        card.style.setProperty("--ry", `${((x - 0.5) * 12).toFixed(2)}deg`);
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
  };

  /* ==================== PROGRESS DONUT & CHECKLIST CONTROLLER ==================== */
  window.updateAcadProgressWidget = function (storageKey, subjects, dept, sem, onToggle) {
    let doneMap = {};
    try { doneMap = JSON.parse(localStorage.getItem(storageKey) || "{}"); } catch {}
    const doneCount = subjects.filter((s) => doneMap[`${dept}_${sem}_${s.title}`]).length;
    const pct = subjects.length ? Math.round((doneCount / subjects.length) * 100) : 0;

    const pctEl = document.getElementById("acadDonutPct");
    const ringEl = document.getElementById("acadDonutRing");
    if (pctEl) pctEl.textContent = pct + "%";
    if (ringEl) {
      const circ = 2 * Math.PI * 38;
      ringEl.style.strokeDasharray = `${circ}`;
      ringEl.style.strokeDashoffset = `${circ - (pct / 100) * circ}`;
    }

    const listEl = document.getElementById("acadChecklist");
    if (!listEl) return;
    listEl.innerHTML = subjects.slice(0, 4).map((s) => {
      const key = `${dept}_${sem}_${s.title}`;
      const isDone = !!doneMap[key];
      const shortName = s.code || s.title.split(" ").slice(0, 2).join(" ");
      return `
        <div class="prog-check-row ${isDone ? "done" : ""}" data-prog-key="${encodeURIComponent(key)}">
          <div class="prog-check-dot">${isDone ? '<i class="fa-solid fa-check"></i>' : ""}</div>
          <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${shortName}</span>
        </div>
      `;
    }).join("");

    listEl.querySelectorAll(".prog-check-row").forEach((row) => {
      row.addEventListener("click", () => {
        const key = decodeURIComponent(row.dataset.progKey);
        doneMap[key] = !doneMap[key];
        localStorage.setItem(storageKey, JSON.stringify(doneMap));
        if (typeof onToggle === "function") onToggle();
      });
    });
  };

  window.toggleAcadSubjectDone = function (storageKey, dept, sem, title, callback) {
    let doneMap = {};
    try { doneMap = JSON.parse(localStorage.getItem(storageKey) || "{}"); } catch {}
    const key = `${dept}_${sem}_${title}`;
    doneMap[key] = !doneMap[key];
    localStorage.setItem(storageKey, JSON.stringify(doneMap));
    if (typeof callback === "function") callback();
  };

  window.isAcadSubjectDone = function (storageKey, dept, sem, title) {
    try {
      const doneMap = JSON.parse(localStorage.getItem(storageKey) || "{}");
      return !!doneMap[`${dept}_${sem}_${title}`];
    } catch { return false; }
  };
})();
