/**
 * ============================================================================
 * EMBEDDED SYSTEMS — 3RD & 4TH YEAR ADVANCED INTERACTIVE CONTROLLER
 * Modules, Dedicated Module Viewer, 200-Q GCC Technical Lab, Projects,
 * Internships, 4th-Yr Company Referrals & Confetti Celebration
 * ============================================================================
 */
(function () {
  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function loadJson(key, fb) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || "null");
      return v === null ? fb : v;
    } catch { return fb; }
  }
  function saveJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }

  function burstConfetti(anchor) {
    const colors = ["#00d4ff", "#ffb93d", "#a979ff", "#28e4a5", "#ff74c8", "#38bdf8"];
    const rect = anchor ? anchor.getBoundingClientRect() : { left: window.innerWidth / 2, top: 200, width: 40, height: 20 };
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    for (let i = 0; i < 36; i++) {
      const p = document.createElement("span");
      const a = (Math.PI * 2 * i) / 36 + (Math.random() - 0.5) * 0.4;
      const d = 50 + Math.random() * 140;
      p.style.cssText = `position:fixed;left:${cx}px;top:${cy}px;width:${5 + Math.random() * 6}px;height:${4 + Math.random() * 5}px;background:${colors[i % colors.length]};border-radius:2px;pointer-events:none;z-index:99999;transition:transform .85s cubic-bezier(.16,1,.3,1),opacity .85s ease;`;
      document.body.appendChild(p);
      requestAnimationFrame(() => {
        p.style.transform = `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d + 50}px) rotate(${Math.random() * 520}deg)`;
        p.style.opacity = "0";
      });
      setTimeout(() => p.remove(), 900);
    }
  }

  function injectStyles() {
    if (document.getElementById("embAdvStyles")) return;
    const st = document.createElement("style");
    st.id = "embAdvStyles";
    st.textContent = `
      .emb-adv-card { background: rgba(13, 25, 48, 0.78); border: 1px solid rgba(56, 189, 248, 0.24); border-radius: 16px; padding: 18px; display:flex; flex-direction:column; justify-content:space-between; gap:12px; transition: transform .25s ease, border-color .25s ease, box-shadow .25s ease; }
      html[data-theme="light"] .emb-adv-card { background: rgba(255,255,255,0.92); border-color: rgba(14,116,144,0.22); }
      .emb-adv-card:hover { transform: translateY(-4px); border-color: rgba(34,211,238,0.65); box-shadow: 0 12px 30px rgba(0,212,255,0.14); }
      .emb-adv-grid { display:grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 16px; margin-top: 14px; }
      .emb-chip-row { display:flex; flex-wrap:wrap; gap:6px; margin-top:6px; }
      .emb-chip { font-size:11.5px; font-weight:600; padding:3px 9px; border-radius:999px; background:rgba(34,211,238,0.12); color:#67e8f9; border:1px solid rgba(34,211,238,0.3); }
      html[data-theme="light"] .emb-chip { color:#0e7490; background:rgba(14,116,144,0.08); }
      .emb-chip.amber { background:rgba(245,158,11,0.14); color:#fcd34d; border-color:rgba(245,158,11,0.35); }
      html[data-theme="light"] .emb-chip.amber { color:#b45309; }
      .emb-chip.green { background:rgba(16,185,129,0.14); color:#6ee7b7; border-color:rgba(16,185,129,0.35); }
      html[data-theme="light"] .emb-chip.green { color:#047857; }
      .emb-lab-shell { display:grid; grid-template-columns: 360px 1fr; gap: 18px; margin-top: 16px; }
      @media (max-width: 980px) { .emb-lab-shell { grid-template-columns: 1fr; } }
      .emb-lab-list { max-height: 540px; overflow-y: auto; display:flex; flex-direction:column; gap:8px; padding-right:4px; }
      .emb-prob-btn { text-align:left; background:rgba(15,23,42,0.75); border:1px solid rgba(148,163,184,0.2); border-radius:12px; padding:11px 13px; color:#e2e8f0; cursor:pointer; transition:.2s ease; }
      html[data-theme="light"] .emb-prob-btn { background:#f8fafc; color:#0f172a; border-color:#cbd5e1; }
      .emb-prob-btn.active { border-color:#22d3ee; background:rgba(34,211,238,0.14); }
      .emb-prob-btn.solved { border-color:rgba(16,185,129,0.6); }
      .emb-lab-workbench { background:rgba(8,15,31,0.88); border:1px solid rgba(56,189,248,0.28); border-radius:16px; padding:18px; display:flex; flex-direction:column; gap:12px; }
      html[data-theme="light"] .emb-lab-workbench { background:#ffffff; color:#0f172a; }
      .emb-code-area { width:100%; min-height:200px; font-family:'DM Mono',monospace; font-size:13px; line-height:1.5; background:#050b18; color:#e0f2fe; border:1px solid rgba(56,189,248,0.3); border-radius:12px; padding:12px; resize:vertical; }
      .emb-console { background:#020617; color:#34d399; border:1px solid rgba(52,211,153,0.28); border-radius:10px; padding:12px; font-family:'DM Mono',monospace; font-size:12.5px; min-height:66px; white-space:pre-wrap; }
      .emb-console.err { color:#fb7185; border-color:rgba(251,113,133,0.4); }
      .emb-btn-row { display:flex; flex-wrap:wrap; gap:10px; align-items:center; }
      .emb-track-tabs { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:12px; }
      .emb-track-btn { padding:7px 13px; border-radius:999px; border:1px solid rgba(56,189,248,0.3); background:rgba(15,23,42,0.7); color:#cbd5e1; font-size:12.5px; font-weight:600; cursor:pointer; }
      .emb-track-btn.active { background:linear-gradient(135deg,#06b6d4,#6366f1); color:#fff; border-color:transparent; }
    `;
    document.head.appendChild(st);
  }

  function getApiBases() {
    const host = window.location.hostname || "";
    const isLocal = host === "127.0.0.1" || host === "localhost" || host === "" || window.location.protocol === "file:";
    if (!isLocal) return ["https://ai-career-guidance-and-job-portal-1.onrender.com"];
    const bases = [];
    if (window.location.port === "8000") bases.push(window.location.origin);
    if (!bases.includes("http://127.0.0.1:8000")) bases.push("http://127.0.0.1:8000");
    if (!bases.includes("http://localhost:8000")) bases.push("http://localhost:8000");
    return bases;
  }

  async function runBackendC(code) {
    let lastErr = null;
    for (const base of getApiBases()) {
      try {
        const res = await fetch(`${base}/api/code/run`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ language: "c", code, input: "" })
        });
        if (!res.ok) throw new Error("HTTP " + res.status);
        return await res.json();
      } catch (e) { lastErr = e; }
    }
    throw lastErr || new Error("GCC backend unreachable");
  }

  window.initAdvancedEmbeddedHub = function ({ yearMode = "3rd" } = {}) {
    injectStyles();
    const data = window.EMBEDDED_ADV_DATA;
    const lab = window.EMBEDDED_200_LAB;
    if (!data) return;

    const isFourth = yearMode === "4th";
    const yrTag = isFourth ? "4th" : "3rd";
    const modules = isFourth ? data.modules4th : data.modules3rd;
    const projects = isFourth ? data.projects4th : data.projects3rd;
    const internships = isFourth ? data.internships4th : data.internships3rd;

    const modKey = `careerGuide.embedded.${yrTag}.modules.v1`;
    const projKey = `careerGuide.embedded.${yrTag}.projects.v1`;
    const labKey = `careerGuide.embedded.${yrTag}.lab200.v1`;
    const internKey = `careerGuide.embedded.${yrTag}.internships.v1`;

    // Clock & online stamp
    function tickClock() {
      const now = new Date();
      const tEl = document.getElementById("localClock");
      const sEl = document.getElementById("snapshotTime");
      const dEl = document.getElementById("snapshotDate");
      const ts = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
      if (tEl) tEl.textContent = ts;
      if (sEl) sEl.textContent = ts;
      if (dEl) dEl.textContent = now.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });
    }
    tickClock();
    setInterval(tickClock, 1000);
    document.querySelectorAll("#networkStatus").forEach((el) => {
      el.textContent = navigator.onLine ? "WORKBENCH ONLINE" : "OFFLINE CACHE";
    });
    const menuBtn = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");
    if (menuBtn && sidebar) menuBtn.addEventListener("click", () => sidebar.classList.toggle("open"));

    // Progress summary
    function updateProgress() {
      const doneMods = new Set(loadJson(modKey, []));
      const doneProjs = new Set(loadJson(projKey, []));
      const total = modules.length + projects.length;
      const pct = total ? Math.round(((doneMods.size + doneProjs.size) / total) * 100) : 0;
      const pp = document.getElementById("progressPercent");
      const pb = document.getElementById("progressBar");
      const cc = document.getElementById("completedCount");
      const pd = document.getElementById("projectDoneCount");
      const phc = document.getElementById("projectsHeadingCount");
      if (pp) pp.textContent = `${pct}%`;
      if (pb) pb.style.width = `${pct}%`;
      if (cc) cc.textContent = `${doneMods.size} / ${modules.length}`;
      if (pd) pd.textContent = `${doneProjs.size} / ${projects.length}`;
      if (phc) phc.textContent = `${doneProjs.size} / ${projects.length}`;
    }

    // 1. Modules Grid (8 for 3rd yr, 10 for 4th yr)
    let curModLevel = "all";
    let curQuery = "";
    function renderModules() {
      const root = document.getElementById("moduleGrid");
      if (!root) return;
      const doneMods = new Set(loadJson(modKey, []));
      const q = curQuery.trim().toLowerCase();
      const accents = ["#20dfff", "#ffbd42", "#a979ff", "#28e4a5", "#22dfff", "#ffb93d", "#b36cff", "#30e9a1", "#28aaff", "#ff74c8"];
      const list = modules.filter((m) =>
        (curModLevel === "all" || m.level === curModLevel) &&
        (!q || `${m.title} ${m.topicsLine} ${m.summary}`.toLowerCase().includes(q))
      );
      const labModuleCard = curModLevel === "all" && (!q || "embedded technical lab practice 200 coding dashboard".includes(q)) && lab ? `
        <button class="module-card" type="button" data-open-emb-lab="1" style="--module-accent:#00d4ff">
          <span class="module-icon"><i class="fa-solid fa-terminal"></i></span>
          <span class="module-copy">
            <span class="module-meta">MODULE ${String(modules.length + 1).padStart(2, "0")} · PRACTICE LAB DASHBOARD</span>
            <strong>Embedded Technical Lab (200 Qs)</strong>
            <span style="display:block;color:#38bdf8;font-size:12px;margin:4px 0 6px;">Embedded C, MCU, Digital, Debug, Protocols, RTOS &amp; Firmware</span>
            <span>Open the Python/SQL-style line-by-line practice dashboard and solve all 200 runnable challenges.</span>
          </span>
          <span class="module-arrow"><i class="fa-solid fa-arrow-right"></i></span>
          <span class="module-status">${new Set(loadJson(labKey, [])).size} / 200 SOLVED</span>
        </button>
      ` : "";
      root.innerHTML = (list.length ? list.map((m) => `
        <button class="module-card" type="button" data-module="${m.id}" style="--module-accent:${accents[(m.id - 1) % accents.length]}">
          <span class="module-icon"><i class="fa-solid ${m.icon}"></i></span>
          <span class="module-copy">
            <span class="module-meta">MODULE ${String(m.id).padStart(2, "0")} · ${m.level.toUpperCase()}</span>
            <strong>${esc(m.title)}</strong>
            <span style="display:block;color:#38bdf8;font-size:12px;margin:4px 0 6px;">${esc(m.topicsLine)}</span>
            <span>${esc(m.summary)}</span>
          </span>
          <span class="module-arrow"><i class="fa-solid fa-arrow-right"></i></span>
          <span class="module-status">${doneMods.has(m.id) ? "COMPLETED" : "OPEN MODULE"}</span>
        </button>
      `).join("") : `<div class="empty-state">No modules match your filter.</div>`) + labModuleCard;

      root.querySelectorAll("[data-module]").forEach((btn) => {
        btn.addEventListener("click", () => {
          window.location.href = `module.html?id=${btn.dataset.module}`;
        });
      });
      const labModBtn = root.querySelector("[data-open-emb-lab]");
      if (labModBtn) {
        labModBtn.addEventListener("click", () => {
          window.location.href = `../../../coding-practice/domain-tech-lab.html?domain=embedded&year=${yrTag}`;
        });
      }
    }
    document.querySelectorAll(".module-filter").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".module-filter").forEach((x) => x.classList.remove("active"));
        btn.classList.add("active");
        curModLevel = btn.dataset.level;
        renderModules();
      });
    });
    const gs = document.getElementById("globalSearch");
    if (gs) gs.addEventListener("input", () => { curQuery = gs.value; renderModules(); });

    // 2. Embedded Technical Lab -> Dedicated Python/SQL-Style Line-by-Line Dashboard
    const techSec = document.getElementById("embeddedTechLabSection");
    if (techSec && lab) {
      const solvedSet = new Set(loadJson(labKey, []));
      const labUrlBase = `../../../coding-practice/domain-tech-lab.html?domain=embedded&year=${yrTag}`;
      const trackIcons = [
        "fa-code",
        "fa-microchip",
        "fa-wave-square",
        "fa-bug-slash",
        "fa-network-wired",
        "fa-layer-group",
        "fa-rocket"
      ];
      const trackSubs = [
        "Pointers, bit manipulation, fixed-width math, ring buffers & state machines",
        "STM32 GPIO BSRR, NVIC priorities, Timer PSC/ARR, ADC & PWM registers",
        "Logic gates, resistive dividers, setup/hold slack & combinational alarms",
        "SCB->CFSR HardFault decoding, I2C rise-time, SWD stack canaries & reset causes",
        "UART baud error, I2C addressing, CAN arbitration & Modbus RTU CRC-16",
        "RMS schedulability, priority inheritance mutexes, queues & RTOS tick timers",
        "VTOR vector relocation, anti-rollback OTA gates, battery budgets & SRAM packing"
      ];

      techSec.innerHTML = `
        <div class="section-heading">
          <div>
            <div class="eyebrow"><span class="eyebrow-line"></span> EMBEDDED TECHNICAL PRACTICE LAB · LINE-BY-LINE DASHBOARD</div>
            <h2>200 Interactive <em>Coding &amp; Hardware Challenges</em></h2>
            <p>Click any practice track card below or open the full Python/SQL-style line-by-line problem dashboard to filter, inspect, write C code, and execute on our live GCC backend.</p>
          </div>
          <a class="button button-primary" href="${labUrlBase}" id="openEmbDashBtn">
            <i class="fa-solid fa-terminal"></i> Open 200-Q Practice Dashboard &rarr; (${solvedSet.size}/200 Solved)
          </a>
        </div>
        <div class="emb-adv-grid" id="embPracticeModuleCards">
          ${lab.tracks.map((tr, i) => {
            const trProbs = lab.problems.filter((p) => p.cat === tr);
            const trDone = trProbs.filter((p) => solvedSet.has(p.id)).length;
            const trUrl = `${labUrlBase}&track=${encodeURIComponent(tr)}`;
            return `
              <article class="emb-adv-card emb-track-card" style="cursor:pointer;" onclick="window.location.href='${trUrl}'">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                    <span class="emb-chip"><i class="fa-solid ${trackIcons[i % trackIcons.length]}"></i> TRACK 0${i + 1}</span>
                    <span class="emb-chip ${trDone > 0 ? "green" : "amber"}">${trDone} / ${trProbs.length} Solved</span>
                  </div>
                  <h3 style="margin:0 0 6px;">${esc(tr)}</h3>
                  <p style="font-size:13.5px;opacity:.86;margin:0 0 8px;">${esc(trackSubs[i] || "")}</p>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px solid rgba(56,189,248,0.18);">
                  <span style="font-size:12.5px;color:#38bdf8;font-weight:600;">${trProbs.length} Line-by-Line Problems</span>
                  <a class="button button-primary" href="${trUrl}" onclick="event.stopPropagation()">Open Track &rarr;</a>
                </div>
              </article>
            `;
          }).join("")}
        </div>
      `;
    }

    // 3. Projects Grid
    function renderProjects() {
      const root = document.getElementById("projectGrid");
      if (!root) return;
      const doneProjs = new Set(loadJson(projKey, []));
      const colors = ["#22d3ee", "#fbbf24", "#a855f7", "#34d399", "#38bdf8", "#f472b6"];
      root.innerHTML = projects.map((p, idx) => `
        <article class="project-card" style="--project-accent:${colors[idx % colors.length]}">
          <span class="project-level">PROJECT ${String(idx + 1).padStart(2, "0")} · ${esc(p.level)}</span>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.summary)}</p>
          <div class="emb-chip-row">${p.stack.map((t) => `<span class="emb-chip">${esc(t)}</span>`).join("")}</div>
          <ol class="project-steps">${p.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin:10px 0;">
            <a class="text-link" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-github"></i> Reference Repo</a>
            <a class="text-link" href="${p.docUrl}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-book"></i> Official Docs</a>
          </div>
          <label class="project-check"><input type="checkbox" data-proj="${p.id}" ${doneProjs.has(p.id) ? "checked" : ""}> Mark project completed</label>
        </article>
      `).join("");
      root.querySelectorAll("[data-proj]").forEach((cb) => {
        cb.addEventListener("change", () => {
          const set = new Set(loadJson(projKey, []));
          if (cb.checked) { set.add(cb.dataset.proj); burstConfetti(cb); }
          else set.delete(cb.dataset.proj);
          saveJson(projKey, Array.from(set));
          updateProgress();
        });
      });
    }

    // 4. Internships Section
    const internGrid = document.getElementById("embeddedInternshipsGrid");
    if (internGrid) {
      function renderInterns() {
        const applied = new Set(loadJson(internKey, []));
        internGrid.innerHTML = internships.map((item) => {
          const isApp = applied.has(item.id);
          return `
            <article class="emb-adv-card">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                  <span class="emb-chip green">${esc(item.track)}</span>
                  <span class="emb-chip">${isFourth ? "4th Yr / PPO" : "3rd Yr Intern"}</span>
                </div>
                <h3 style="margin:0 0 4px;">${esc(item.company)}</h3>
                <div style="color:#38bdf8;font-size:13px;font-weight:600;margin-bottom:8px;">${esc(item.role)}</div>
                <p style="font-size:13.5px;opacity:.88;margin:0 0 8px;">${esc(item.focus)}</p>
                <div class="emb-chip-row">${item.tags.map((t) => `<span class="emb-chip amber">${esc(t)}</span>`).join("")}</div>
              </div>
              <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px;">
                <a class="button button-primary" href="${item.applyUrl}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-up-right-from-square"></i> Official Portal</a>
                <button type="button" class="button button-outline" data-intern="${item.id}">${isApp ? "✓ Tracked" : "Track Application"}</button>
              </div>
            </article>
          `;
        }).join("");
        internGrid.querySelectorAll("[data-intern]").forEach((b) => {
          b.addEventListener("click", () => {
            const set = new Set(loadJson(internKey, []));
            if (set.has(b.dataset.intern)) set.delete(b.dataset.intern);
            else { set.add(b.dataset.intern); burstConfetti(b); }
            saveJson(internKey, Array.from(set));
            renderInterns();
          });
        });
      }
      renderInterns();
    }

    // 5. 4th Year Referrals Grid
    const refGrid = document.getElementById("embeddedReferralsGrid");
    if (isFourth && refGrid && data.referrals4th) {
      refGrid.innerHTML = data.referrals4th.map((r) => `
        <article class="emb-adv-card">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
              <span class="emb-chip amber">${esc(r.tier)}</span>
              <span class="emb-chip green">Final Year Target</span>
            </div>
            <h3 style="margin:0 0 4px;">${esc(r.company)}</h3>
            <div style="color:#38bdf8;font-size:13px;font-weight:600;margin-bottom:8px;">${esc(r.role)}</div>
            <p style="font-size:13px;opacity:.88;margin:0 0 8px;"><strong>Crack Strategy:</strong> ${esc(r.tip)}</p>
            <div class="emb-chip-row">${r.stack.map((t) => `<span class="emb-chip">${esc(t)}</span>`).join("")}</div>
          </div>
          <div style="margin-top:10px;">
            <a class="button button-primary" href="${r.portalUrl}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-paper-plane"></i> Careers &amp; Referral Prep</a>
          </div>
        </article>
      `).join("");
    }

    renderModules();
    renderProjects();
    updateProgress();
  };

  window.initEmbeddedAdvModulePage = function ({ yearMode = "3rd" } = {}) {
    const data = window.EMBEDDED_ADV_DATA;
    if (!data) return;
    const isFourth = yearMode === "4th";
    const yrTag = isFourth ? "4th" : "3rd";
    const modules = isFourth ? data.modules4th : data.modules3rd;
    const id = Number(new URLSearchParams(location.search).get("id")) || 1;
    const lesson = modules.find((m) => m.id === id) || modules[0];

    const imgs = [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1100&q=85",
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1100&q=85",
      "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1100&q=85"
    ];

    document.title = `${lesson.title} | ${isFourth ? "4th Year" : "3rd Year"} Embedded Systems`;
    document.getElementById("moduleTitle").textContent = lesson.title;
    document.getElementById("moduleCrumb").textContent = `MODULE ${String(lesson.id).padStart(2, "0")}`;
    document.getElementById("moduleLevel").textContent = `${isFourth ? "FINAL YEAR" : "3RD YEAR"} · MODULE ${String(lesson.id).padStart(2, "0")} · ${lesson.level.toUpperCase()}`;
    document.getElementById("moduleNumber").textContent = String(lesson.id).padStart(2, "0");
    document.getElementById("moduleSummary").textContent = `${lesson.topicsLine} — ${lesson.summary}`;
    document.getElementById("coverTopic").textContent = lesson.title.toUpperCase();
    document.getElementById("moduleTags").innerHTML = lesson.topicsLine.split(",").map((t, i) => `<span>0${i + 1} · ${esc(t.trim())}</span>`).join("");
    document.getElementById("moduleCover").src = imgs[(lesson.id - 1) % imgs.length];
    document.getElementById("labPhoto").src = imgs[lesson.id % imgs.length];

    document.getElementById("notesList").innerHTML = lesson.concepts.map((c, idx) => `
      <details class="note-card" ${idx === 0 ? "open" : ""}>
        <summary><span class="note-number">${String(idx + 1).padStart(2, "0")}</span><strong>${esc(c)}</strong><i class="fa-solid fa-plus"></i></summary>
        <div class="note-body">
          <p><strong>Study Milestone:</strong> ${esc(lesson.weeks[idx] || lesson.topicsLine)}</p>
          <p>Connect this engineering concept to real hardware register diagrams, failure paths, and memory/timing constraints in ${esc(lesson.title)}.</p>
        </div>
      </details>
    `).join("");

    const seqKey = `careerGuide.embedded.${yrTag}.modSteps.${lesson.id}.v1`;
    const checked = new Set(loadJson(seqKey, []));
    document.getElementById("sequenceList").innerHTML = lesson.weeks.map((w, idx) => `
      <label class="sequence-step">
        <span class="step-index">${String(idx + 1).padStart(2, "0")}</span>
        <span class="step-copy"><strong>${esc(w)}</strong><small>${esc(lesson.concepts[idx] || "")}</small></span>
        <input type="checkbox" data-step="${idx}" ${checked.has(idx) ? "checked" : ""}>
      </label>
    `).join("");

    function updateSeq() {
      const cnt = document.querySelectorAll("[data-step]:checked").length;
      document.getElementById("sequenceCount").textContent = `${cnt} / ${lesson.weeks.length} DONE`;
      document.getElementById("topProgress").textContent = `${cnt} / ${lesson.weeks.length}`;
      document.getElementById("sequenceProgressBar").style.width = `${(cnt / lesson.weeks.length) * 100}%`;
    }
    document.querySelectorAll("[data-step]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const s = new Set(loadJson(seqKey, []));
        if (cb.checked) s.add(Number(cb.dataset.step)); else s.delete(Number(cb.dataset.step));
        saveJson(seqKey, Array.from(s));
        updateSeq();
      });
    });
    updateSeq();

    document.getElementById("moduleLab").textContent = lesson.lab;
    const labKey = `careerGuide.embedded.${yrTag}.modLab.${lesson.id}.v1`;
    const labCb = document.getElementById("labCompleted");
    labCb.checked = localStorage.getItem(labKey) === "true";
    labCb.addEventListener("change", () => localStorage.setItem(labKey, String(labCb.checked)));

    // Quiz
    const q = lesson.quiz;
    document.getElementById("moduleQuestion").textContent = q.prompt;
    const optsEl = document.getElementById("moduleOptions");
    const expEl = document.getElementById("quizExplanation");
    const retryEl = document.getElementById("quizRetry");
    function renderQuiz() {
      expEl.textContent = "";
      expEl.className = "quiz-explanation";
      retryEl.hidden = true;
      optsEl.innerHTML = q.options.map((opt, idx) => `<button class="quiz-option" type="button" data-q="${idx}"><span>${String.fromCharCode(65 + idx)}</span> ${esc(opt)}</button>`).join("");
      optsEl.querySelectorAll(".quiz-option").forEach((b) => {
        b.addEventListener("click", () => {
          const pick = Number(b.dataset.q);
          optsEl.querySelectorAll(".quiz-option").forEach((x, i) => {
            x.disabled = true;
            if (i === q.answer) x.classList.add("correct");
            else if (i === pick) x.classList.add("incorrect");
          });
          expEl.textContent = (pick === q.answer ? "Correct! " : "Not quite. ") + q.explanation;
          expEl.classList.add(pick === q.answer ? "good" : "bad");
          if (pick === q.answer) burstConfetti(b);
          retryEl.hidden = false;
        });
      });
    }
    retryEl.addEventListener("click", renderQuiz);
    renderQuiz();

    // Online Resources
    document.getElementById("resourceCount").textContent = `${lesson.sources.length} VERIFIED LINKS`;
    document.getElementById("lessonResourcesGrid").innerHTML = lesson.sources.map((src, idx) => `
      <a class="lesson-resource" href="${src.url}" target="_blank" rel="noopener noreferrer">
        <span class="resource-index">${String(idx + 1).padStart(2, "0")}</span>
        <span>
          <small>${src.url.includes("youtube.com") ? "YOUTUBE TOPIC SEARCH" : "OFFICIAL DOCUMENTATION"}</small>
          <strong>${esc(src.label)}</strong>
          <em>Open publisher page <i class="fa-solid fa-arrow-up-right-from-square"></i></em>
        </span>
        <i class="fa-solid fa-arrow-right resource-arrow"></i>
      </a>
    `).join("");

    document.querySelectorAll(".lesson-section,.lesson-footer").forEach((s) => s.classList.add("is-visible"));

    // Mark Module Complete
    const modKey = `careerGuide.embedded.${yrTag}.modules.v1`;
    const doneBtn = document.getElementById("moduleDoneButton");
    function syncDoneBtn() {
      const done = new Set(loadJson(modKey, [])).has(lesson.id);
      doneBtn.classList.toggle("completed", done);
      doneBtn.innerHTML = done ? `<i class="fa-solid fa-check-double"></i> Completed (Back to Hub)` : `<i class="fa-solid fa-check"></i> Mark module complete`;
    }
    doneBtn.addEventListener("click", () => {
      const s = new Set(loadJson(modKey, []));
      if (!s.has(lesson.id)) { s.add(lesson.id); burstConfetti(doneBtn); }
      else s.delete(lesson.id);
      saveJson(modKey, Array.from(s));
      syncDoneBtn();
    });
    syncDoneBtn();
  };
})();
