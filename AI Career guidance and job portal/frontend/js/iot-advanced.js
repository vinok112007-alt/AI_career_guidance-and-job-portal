/**
 * ============================================================================
 * IoT & SMART SYSTEMS — 3RD & 4TH YEAR ADVANCED HUB + MODULE CONTROLLER
 * Renders 8/10 Modules, 304-Q Practice Workbench, Projects, Internships,
 * 4th-Yr Company Referrals & Dedicated Interactive Module Study Viewer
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
    const colors = ["#22d3ee", "#a855f7", "#34d399", "#fbbf24", "#f472b6", "#38bdf8"];
    const rect = anchor ? anchor.getBoundingClientRect() : { left: window.innerWidth / 2, top: 200, width: 40, height: 20 };
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    for (let i = 0; i < 36; i++) {
      const p = document.createElement("span");
      const a = (Math.PI * 2 * i) / 36 + (Math.random() - 0.5) * 0.4;
      const d = 55 + Math.random() * 140;
      p.style.cssText = `position:fixed;left:${cx}px;top:${cy}px;width:${5 + Math.random() * 6}px;height:${4 + Math.random() * 5}px;background:${colors[i % colors.length]};border-radius:2px;pointer-events:none;z-index:99999;transition:transform .85s cubic-bezier(.16,1,.3,1),opacity .85s ease;`;
      document.body.appendChild(p);
      requestAnimationFrame(() => {
        p.style.transform = `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d + 55}px) rotate(${Math.random() * 520}deg)`;
        p.style.opacity = "0";
      });
      setTimeout(() => p.remove(), 900);
    }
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

  async function runBackendCode(lang, code) {
    let lastErr = null;
    for (const base of getApiBases()) {
      try {
        const res = await fetch(`${base}/api/code/run`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ language: lang, code, input: "" })
        });
        if (!res.ok) throw new Error("HTTP " + res.status);
        return await res.json();
      } catch (e) { lastErr = e; }
    }
    throw lastErr || new Error("Execution backend unreachable");
  }

  function applyThemeBoot(storageKey) {
    function setT(name) {
      const allowed = ["cyber", "aurora", "solar", "synthwave", "prism"];
      const t = allowed.includes(name) ? name : "cyber";
      if (t === "cyber") document.documentElement.removeAttribute("data-iot-theme");
      else document.documentElement.setAttribute("data-iot-theme", t);
      document.querySelectorAll("[data-theme-btn]").forEach((b) => b.classList.toggle("active", b.dataset.themeBtn === t));
      try { localStorage.setItem(storageKey, t); } catch {}
    }
    document.querySelectorAll("[data-theme-btn]").forEach((b) => b.addEventListener("click", () => setT(b.dataset.themeBtn)));
    setT(localStorage.getItem(storageKey) || "cyber");
  }

  function injectAdvStyles() {
    if (document.getElementById("iotAdvStyles")) return;
    const st = document.createElement("style");
    st.id = "iotAdvStyles";
    st.textContent = `
      .iot-adv-grid { display:grid; grid-template-columns: repeat(auto-fill, minmax(295px, 1fr)); gap: 16px; margin-top: 14px; }
      .iot-adv-card { background: rgba(10, 18, 42, 0.78); border: 1px solid rgba(56, 189, 248, 0.25); border-radius: 16px; padding: 18px; display:flex; flex-direction:column; justify-content:space-between; gap:12px; transition: transform .25s ease, border-color .25s ease, box-shadow .25s ease; }
      .iot-adv-card:hover { transform: translateY(-4px); border-color: rgba(34,211,238,0.68); box-shadow: 0 12px 32px rgba(34,211,238,0.16); }
      .iot-chip-row { display:flex; flex-wrap:wrap; gap:6px; margin-top:6px; }
      .iot-chip { font-size:11.5px; font-weight:600; padding:3px 9px; border-radius:999px; background:rgba(34,211,238,0.14); color:#67e8f9; border:1px solid rgba(34,211,238,0.32); }
      .iot-chip.violet { background:rgba(168,85,247,0.16); color:#d8b4fe; border-color:rgba(168,85,247,0.35); }
      .iot-chip.green { background:rgba(16,185,129,0.16); color:#6ee7b7; border-color:rgba(16,185,129,0.35); }
      .iot-chip.amber { background:rgba(245,158,11,0.16); color:#fcd34d; border-color:rgba(245,158,11,0.35); }
      .iot-lab-layout { display:grid; grid-template-columns: 370px 1fr; gap: 18px; margin-top: 14px; }
      @media (max-width: 980px) { .iot-lab-layout { grid-template-columns: 1fr; } }
      .iot-lab-list { max-height: 540px; overflow-y:auto; display:flex; flex-direction:column; gap:8px; padding-right:4px; }
      .iot-prob-item { text-align:left; background:rgba(15,23,42,0.75); border:1px solid rgba(148,163,184,0.2); border-radius:12px; padding:11px 13px; color:#e2e8f0; cursor:pointer; transition:.2s ease; }
      .iot-prob-item.active { border-color:#22d3ee; background:rgba(34,211,238,0.15); }
      .iot-prob-item.solved { border-color:rgba(16,185,129,0.65); }
      .iot-workbench { background:rgba(7,12,28,0.88); border:1px solid rgba(56,189,248,0.28); border-radius:16px; padding:18px; display:flex; flex-direction:column; gap:12px; }
      .iot-code-ed { width:100%; min-height:200px; font-family:'JetBrains Mono',monospace; font-size:13px; line-height:1.5; background:#030712; color:#e0f2fe; border:1px solid rgba(56,189,248,0.32); border-radius:12px; padding:12px; resize:vertical; }
      .iot-console { background:#020617; color:#34d399; border:1px solid rgba(52,211,153,0.3); border-radius:10px; padding:12px; font-family:'JetBrains Mono',monospace; font-size:12.5px; min-height:66px; white-space:pre-wrap; }
      .iot-console.err { color:#fb7185; border-color:rgba(251,113,133,0.45); }
      .iot-track-pills { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:10px; }
      .iot-track-pill { padding:7px 12px; border-radius:999px; border:1px solid rgba(56,189,248,0.32); background:rgba(15,23,42,0.72); color:#cbd5e1; font-size:12px; font-weight:600; cursor:pointer; }
      .iot-track-pill.active { background:linear-gradient(135deg,#06b6d4,#a855f7); color:#fff; border-color:transparent; }
    `;
    document.head.appendChild(st);
  }

  window.initAdvancedIotHub = function ({ yearMode = "3rd" } = {}) {
    injectAdvStyles();
    applyThemeBoot("iotSmartSystems.theme.v1");

    const data = window.IOT_ADV_DATA;
    const lab = window.IOT_300_LAB;
    if (!data) return;

    const isFourth = yearMode === "4th";
    const yrTag = isFourth ? "4th" : "3rd";
    const modules = isFourth ? data.modules4th : data.modules3rd;
    const projects = isFourth ? data.projects4th : data.projects3rd;
    const internships = isFourth ? data.internships4th : data.internships3rd;

    const modKey = `iotSmartSystems.${yrTag}.modules.v1`;
    const projKey = `iotSmartSystems.${yrTag}.projects.v1`;
    const labKey = `iotSmartSystems.${yrTag}.lab304.v1`;
    const internKey = `iotSmartSystems.${yrTag}.internships.v1`;

    // Sidebar / dropdowns
    const sidebar = document.getElementById("sidebar");
    const mobBtn = document.getElementById("mobileMenuBtn");
    if (mobBtn && sidebar) mobBtn.addEventListener("click", () => sidebar.classList.toggle("open"));

    // Live Open-Meteo / Telemetry Strip
    async function loadLiveTelemetry() {
      const stTxt = document.getElementById("liveStatusText");
      try {
        const res = await fetch("https://api.open-meteo.com/v1/forecast?latitude=13.0827&longitude=80.2707&current=temperature_2m,relative_humidity_2m");
        const j = await res.json();
        if (j && j.current) {
          const tEl = document.getElementById("heroTemp");
          const hEl = document.getElementById("heroHumidity");
          const aEl = document.getElementById("heroAqi");
          if (tEl) tEl.innerHTML = `${j.current.temperature_2m} &deg;C`;
          if (hEl) hEl.textContent = `${j.current.relative_humidity_2m} %`;
          if (aEl) aEl.textContent = "LIVE MQTT";
          if (stTxt) stTxt.textContent = "LIVE SENSOR STREAM";
        }
      } catch {
        if (stTxt) stTxt.textContent = "LOCAL TELEMETRY READY";
      }
    }
    loadLiveTelemetry();

    // 1. Modules Grid (Crisp Aligned Box Grid — 8 for 3rd yr, 10 for 4th yr)
    let curLevel = "all";
    let curQuery = "";
    function renderModules() {
      const grid = document.getElementById("modulesGrid");
      if (!grid) return;
      grid.style.cssText = "display:grid !important; grid-template-columns:repeat(auto-fill, minmax(265px, 1fr)) !important; gap:16px !important; align-items:stretch;";
      const done = new Set(loadJson(modKey, []));
      const q = curQuery.trim().toLowerCase();
      const filtered = modules.filter((m) =>
        (curLevel === "all" || m.level === curLevel) &&
        (!q || `${m.title} ${m.topicsLine} ${m.subtitle}`.toLowerCase().includes(q))
      );
      const labModCard = curLevel === "all" && (!q || "iot technical practice lab dashboard 304 coding".includes(q)) && lab ? `
        <article class="iot-adv-card iot-module-box" data-open-iot-lab="1" style="cursor:pointer;height:100%;margin:0;border-color:rgba(16,185,129,0.45);">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
              <span class="iot-chip green">Module ${String(modules.length + 1).padStart(2, "0")} · Practice</span>
              <span class="iot-chip amber">${new Set(loadJson(labKey, [])).size} / ${lab.problems.length}</span>
            </div>
            <h3 style="margin:0 0 8px;font-size:1.03rem;line-height:1.35;color:#f8fafc;">IoT Technical Practice Lab (304+ Qs)</h3>
            <p style="font-size:0.8rem;color:#34d399;margin:0 0 8px;font-weight:500;line-height:1.4;">C/MicroPython, Sensors, MQTT, Cloud, Automation, Debug, Edge AI &amp; Security</p>
            <p style="font-size:0.82rem;opacity:0.84;margin:0;line-height:1.5;">Open the dedicated line-by-line coding &amp; hardware debugging dashboard just like Python &amp; SQL Coding Practice.</p>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid rgba(56,189,248,0.18);margin-top:4px;">
            <span style="font-size:0.8rem;color:#34d399;font-weight:600;"><i class="fa-solid fa-terminal"></i> Open Practice Dashboard &rarr;</span>
            <span style="font-size:0.74rem;opacity:.75;">8 Tracks</span>
          </div>
        </article>
      ` : "";
      grid.innerHTML = (filtered.length ? filtered.map((m) => {
        const isDone = done.has(m.id);
        return `
          <article class="iot-adv-card iot-module-box" data-open-mod="${esc(m.id)}" style="cursor:pointer;height:100%;margin:0;">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
                <span class="iot-chip ${isDone ? "green" : ""}">${isDone ? "✓ Completed" : `Module ${m.number}`}</span>
                <span class="iot-chip violet">${esc(m.level)}</span>
              </div>
              <h3 style="margin:0 0 8px;font-size:1.03rem;line-height:1.35;color:#f8fafc;">${esc(m.title)}</h3>
              <p style="font-size:0.8rem;color:#67e8f9;margin:0 0 8px;font-weight:500;line-height:1.4;">${esc(m.topicsLine)}</p>
              <p style="font-size:0.82rem;opacity:0.84;margin:0;line-height:1.5;">${esc(m.heroDescription)}</p>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid rgba(56,189,248,0.18);margin-top:4px;">
              <span style="font-size:0.8rem;color:#34d399;font-weight:600;"><i class="fa-solid fa-book-open"></i> Open Study Page &rarr;</span>
              <span style="font-size:0.74rem;opacity:.75;">${esc(m.duration)}</span>
            </div>
          </article>
        `;
      }).join("") : `<p style="opacity:.75;">No modules match your search.</p>`) + labModCard;

      grid.querySelectorAll("[data-open-mod]").forEach((card) => {
        card.addEventListener("click", () => {
          window.location.href = `iot-module.html?id=${encodeURIComponent(card.dataset.openMod)}`;
        });
      });
      const iotLabMod = grid.querySelector("[data-open-iot-lab]");
      if (iotLabMod) {
        iotLabMod.addEventListener("click", () => {
          window.location.href = `../../../coding-practice/domain-tech-lab.html?domain=iot&year=${yrTag}`;
        });
      }
    }

    const lvlSel = document.getElementById("moduleLevelFilter");
    if (lvlSel) lvlSel.addEventListener("change", () => { curLevel = lvlSel.value; renderModules(); });
    const gSearch = document.getElementById("globalSearch");
    if (gSearch) gSearch.addEventListener("input", () => { curQuery = gSearch.value; renderModules(); });

    // 2. IoT Technical Practice Modules -> Opens Dedicated Python/SQL-Style Line-by-Line Dashboard
    const labHost = document.getElementById("iotPracticeLabSection");
    if (labHost && lab) {
      const solvedSet = new Set(loadJson(labKey, []));
      const heroEl = document.getElementById("heroSolvedCount");
      if (heroEl) heroEl.textContent = `${solvedSet.size} / ${lab.problems.length}`;

      const labUrlBase = `../../../coding-practice/domain-tech-lab.html?domain=iot&year=${yrTag}`;
      const trackIcons = [
        "fa-code", "fa-microchip", "fa-wifi", "fa-cloud",
        "fa-sliders", "fa-bug-slash", "fa-brain", "fa-shield-halved"
      ];
      const trackSubs = [
        "C / C++, Arduino, ESP32, MicroPython, Sensor Data Processing & Conditional Logic",
        "Temp, Ultrasonic, IR, PIR Motion, Servo PWM, Active-Low Relay & ADC Interfacing",
        "MQTT Pub/Sub, HTTP REST APIs, CoAP Headers, UART/SPI/I2C, BLE, Wi-Fi & LoRaWAN",
        "ThingSpeak Rate Gates, Firebase, AWS IoT Core Rules, Device Shadows & Cloud Telemetry",
        "Smart Home, Lighting, Irrigation Lockout, Dry-Run Pumps, Hysteresis & Load Shedding",
        "DHT22 Checksums, ESP32 Heap Fragmentation, Keepalive Drops & Sleep Leakage Debug",
        "TinyML Int8 Quantization, 3-of-5 Anomaly Voting, RMS Vibration & Edge AI Classification",
        "Anti-Replay Guards, MQTT Thing ACLs, X.509 Cert Rotation & Hardcoded Secret Audits"
      ];

      labHost.innerHTML = `
        <div class="section-header" style="margin-bottom:14px;">
          <div class="section-title-group">
            <div class="section-icon" style="color:#34d399;background:rgba(16,185,129,0.16);border-color:rgba(16,185,129,0.35);">
              <i class="fa-solid fa-laptop-code"></i>
            </div>
            <div>
              <h2>IoT Technical Practice Modules (${lab.problems.length}+ Challenges)</h2>
              <p>Click any practice track box below to open our dedicated line-by-line coding &amp; troubleshooting dashboard (just like Python &amp; SQL Coding Practice).</p>
            </div>
          </div>
          <a class="btn-pill btn-emerald-grad" id="openIotDashBtn" href="${labUrlBase}">
            <i class="fa-solid fa-table-list"></i> Open ${lab.problems.length}-Q Practice Dashboard &rarr; (${solvedSet.size}/${lab.problems.length})
          </a>
        </div>
        <div class="iot-adv-grid" id="iotPracticeModuleCards">
          ${lab.tracks.map((tr, i) => {
            const trProbs = lab.problems.filter((p) => p.cat === tr);
            const trDone = trProbs.filter((p) => solvedSet.has(p.id)).length;
            const trUrl = `${labUrlBase}&track=${encodeURIComponent(tr)}`;
            return `
              <article class="iot-adv-card iot-track-card" style="cursor:pointer;height:100%;" onclick="window.location.href='${trUrl}'">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
                    <span class="iot-chip"><i class="fa-solid ${trackIcons[i % trackIcons.length]}"></i> LAB 0${i + 1}</span>
                    <span class="iot-chip ${trDone > 0 ? "green" : "amber"}">${trDone} / ${trProbs.length} Solved</span>
                  </div>
                  <h3 style="margin:0 0 6px;font-size:1.02rem;">${esc(tr)}</h3>
                  <p style="font-size:0.82rem;opacity:0.86;margin:0;">${esc(trackSubs[i] || "")}</p>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid rgba(56,189,248,0.18);">
                  <span style="font-size:0.8rem;color:#67e8f9;font-weight:600;">${trProbs.length} Line-by-Line Problems</span>
                  <a class="btn-pill btn-primary-grad" href="${trUrl}" onclick="event.stopPropagation()">Solve &rarr;</a>
                </div>
              </article>
            `;
          }).join("")}
        </div>
      `;
    }

    // 3. Real-Time Projects
    const projGrid = document.getElementById("projectsGrid");
    if (projGrid) {
      function renderProjs() {
        const done = new Set(loadJson(projKey, []));
        projGrid.innerHTML = projects.map((p, idx) => {
          const isDone = done.has(p.id);
          return `
            <article class="iot-adv-card">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                  <span class="iot-chip">PROJECT ${String(idx + 1).padStart(2, "0")}</span>
                  <span class="iot-chip violet">${esc(p.level)}</span>
                </div>
                <h3 style="margin:0 0 6px;font-size:1rem;">${esc(p.title)}</h3>
                <p style="font-size:0.83rem;opacity:0.86;margin:0 0 8px;">${esc(p.summary)}</p>
                <div class="iot-chip-row">${p.stack.map((t) => `<span class="iot-chip green">${esc(t)}</span>`).join("")}</div>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px;">
                <a class="btn-pill btn-primary-grad" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-github"></i> GitHub</a>
                <a class="btn-pill btn-outline-glow" href="${p.docUrl}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-book"></i> Docs</a>
                <button type="button" class="btn-pill ${isDone ? "btn-emerald-grad" : "btn-outline-glow"}" data-pcheck="${p.id}">
                  ${isDone ? "✓ Completed" : "Mark Done"}
                </button>
              </div>
            </article>
          `;
        }).join("");
        projGrid.querySelectorAll("[data-pcheck]").forEach((b) => {
          b.addEventListener("click", () => {
            const set = new Set(loadJson(projKey, []));
            if (set.has(b.dataset.pcheck)) set.delete(b.dataset.pcheck);
            else { set.add(b.dataset.pcheck); burstConfetti(b); }
            saveJson(projKey, Array.from(set));
            renderProjs();
          });
        });
      }
      renderProjs();
    }

    // 4. Internships Grid
    const internGrid = document.getElementById("iotInternshipsGrid");
    if (internGrid) {
      function renderInterns() {
        const set = new Set(loadJson(internKey, []));
        internGrid.innerHTML = internships.map((item) => {
          const isApp = set.has(item.id);
          return `
            <article class="iot-adv-card">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                  <span class="iot-chip green">${esc(item.track)}</span>
                  <span class="iot-chip">${isFourth ? "4th Yr / PPO" : "3rd Yr Intern"}</span>
                </div>
                <h3 style="margin:0 0 4px;">${esc(item.company)}</h3>
                <div style="color:#67e8f9;font-size:0.84rem;font-weight:600;margin-bottom:8px;">${esc(item.role)}</div>
                <p style="font-size:0.83rem;opacity:.88;margin:0 0 8px;">${esc(item.focus)}</p>
                <div class="iot-chip-row">${item.tags.map((t) => `<span class="iot-chip amber">${esc(t)}</span>`).join("")}</div>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
                <a class="btn-pill btn-primary-grad" href="${item.applyUrl}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-up-right-from-square"></i> Official Portal</a>
                <button type="button" class="btn-pill ${isApp ? "btn-emerald-grad" : "btn-outline-glow"}" data-iapp="${item.id}">
                  ${isApp ? "✓ Tracked" : "Track"}
                </button>
              </div>
            </article>
          `;
        }).join("");
        internGrid.querySelectorAll("[data-iapp]").forEach((b) => {
          b.addEventListener("click", () => {
            const s = new Set(loadJson(internKey, []));
            if (s.has(b.dataset.iapp)) s.delete(b.dataset.iapp);
            else { s.add(b.dataset.iapp); burstConfetti(b); }
            saveJson(internKey, Array.from(s));
            renderInterns();
          });
        });
      }
      renderInterns();
    }

    // 5. 4th Year Referrals Grid
    const refGrid = document.getElementById("iotReferralsGrid");
    if (isFourth && refGrid && data.referrals4th) {
      refGrid.innerHTML = data.referrals4th.map((r) => `
        <article class="iot-adv-card">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
              <span class="iot-chip amber">${esc(r.tier)}</span>
              <span class="iot-chip green">Final Year Target</span>
            </div>
            <h3 style="margin:0 0 4px;">${esc(r.company)}</h3>
            <div style="color:#67e8f9;font-size:0.84rem;font-weight:600;margin-bottom:8px;">${esc(r.role)}</div>
            <p style="font-size:0.83rem;opacity:.88;margin:0 0 8px;"><strong>Crack Tip:</strong> ${esc(r.tip)}</p>
            <div class="iot-chip-row">${r.stack.map((t) => `<span class="iot-chip">${esc(t)}</span>`).join("")}</div>
          </div>
          <div style="margin-top:8px;">
            <a class="btn-pill btn-primary-grad" href="${r.portalUrl}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-paper-plane"></i> Official Careers</a>
          </div>
        </article>
      `).join("");
    }

    renderModules();
  };

  window.initIotAdvModulePage = function ({ yearMode = "3rd" } = {}) {
    applyThemeBoot("iotSmartSystems.theme.v1");
    const data = window.IOT_ADV_DATA;
    if (!data) return;
    const isFourth = yearMode === "4th";
    const yrTag = isFourth ? "4th" : "3rd";
    const modules = isFourth ? data.modules4th : data.modules3rd;
    const reqId = new URLSearchParams(location.search).get("id");
    const mod = modules.find((m) => m.id === reqId) || modules[0];

    const sideMenu = document.getElementById("moduleSidebarMenu");
    const modKey = `iotSmartSystems.${yrTag}.modules.v1`;
    const completedSet = new Set(loadJson(modKey, []));

    if (sideMenu) {
      sideMenu.innerHTML = modules.map((m) => `
        <li>
          <a class="side-link ${m.id === mod.id ? "active" : ""}" href="iot-module.html?id=${encodeURIComponent(m.id)}">
            <i class="fa-solid fa-microchip"></i>
            <span>${esc(m.number)}. ${esc(m.title)}</span>
            ${completedSet.has(m.id) ? '<span class="side-badge">✓</span>' : ""}
          </a>
        </li>
      `).join("");
    }

    document.title = `${mod.title} | IoT ${isFourth ? "4th Year" : "3rd Year"}`;
    document.getElementById("moduleCrumb").textContent = `MODULE ${mod.number} · ${mod.title.toUpperCase()}`;
    document.getElementById("moduleBadge").textContent = `${isFourth ? "FINAL YEAR" : "3RD YEAR"} · MODULE ${mod.number} · ${mod.level.toUpperCase()}`;
    document.getElementById("moduleTitle").textContent = mod.title;
    document.getElementById("moduleSubtitle").textContent = mod.topicsLine;
    document.getElementById("moduleDescription").textContent = mod.heroDescription;

    document.getElementById("moduleStatsGrid").innerHTML = mod.stats.map((s) => `
      <div class="meta-stat-card"><span>${esc(s.label)}</span><strong>${esc(s.value)}</strong></div>
    `).join("");

    document.getElementById("chaptersGrid").innerHTML = mod.chapters.map((ch) => `
      <article class="chapter-card">
        <span class="chapter-num">${esc(ch.num)}</span>
        <h3>${esc(ch.title)}</h3>
        <p>${esc(ch.summary)}</p>
        <ul>${ch.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
        <div class="chapter-callout">${esc(ch.callout)}</div>
      </article>
    `).join("");

    document.getElementById("specTableTitle").textContent = mod.specsTitle;
    const specTbl = document.getElementById("specTable");
    if (specTbl) {
      specTbl.innerHTML = `<thead><tr>${mod.specsHeaders.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${mod.specsRows.map((row) => `<tr>${row.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>`;
    }

    const pitGrid = document.getElementById("pitfallsGrid");
    if (pitGrid) {
      pitGrid.innerHTML = mod.pitfalls.map((p, idx) => `<div class="pitfall-card"><strong>Pitfall 0${idx + 1}</strong><p>${esc(p)}</p></div>`).join("");
    }

    const cCodeEl = document.getElementById("moduleCInput");
    if (cCodeEl) cCodeEl.value = mod.cCode;
    const runBtn = document.getElementById("runModuleCBtn");
    const outEl = document.getElementById("moduleCOutput");
    if (runBtn && cCodeEl && outEl) {
      runBtn.addEventListener("click", async () => {
        runBtn.disabled = true;
        outEl.textContent = "Compiling & running on GCC C11 backend...";
        try {
          const r = await runBackendCode("c", cCodeEl.value);
          outEl.textContent = r.error ? `Error: ${r.error}` : (r.output || "(Done)");
        } catch (e) {
          outEl.textContent = `Backend offline: ${e.message}`;
        } finally { runBtn.disabled = false; }
      });
    }

    const pGrid = document.getElementById("practicalStepsGrid");
    const pChip = document.getElementById("labProgressChip");
    const stepKey = `iotSmartSystems.${yrTag}.modLab.${mod.id}.v1`;
    const checkedSteps = new Set(loadJson(stepKey, []));
    function syncLabSteps() {
      if (pChip) pChip.textContent = `${checkedSteps.size} / ${mod.practicalLab.steps.length} Done`;
    }
    if (pGrid) {
      pGrid.innerHTML = `
        <div class="lab-step-card" style="grid-column:1/-1;background:rgba(34,211,238,0.08);">
          <div><strong>${esc(mod.practicalLab.title)}</strong><div style="font-size:0.84rem;opacity:0.88;margin-top:4px;">Verification Gate: ${esc(mod.practicalLab.verification)}</div></div>
        </div>
        ${mod.practicalLab.steps.map((st, idx) => `
          <label class="lab-step-card" style="cursor:pointer;">
            <input type="checkbox" data-lstep="${idx}" ${checkedSteps.has(idx) ? "checked" : ""}>
            <span><strong>Step ${idx + 1}:</strong> ${esc(st)}</span>
          </label>
        `).join("")}
      `;
      pGrid.querySelectorAll("[data-lstep]").forEach((cb) => {
        cb.addEventListener("change", () => {
          const idx = Number(cb.dataset.lstep);
          if (cb.checked) checkedSteps.add(idx); else checkedSteps.delete(idx);
          saveJson(stepKey, Array.from(checkedSteps));
          syncLabSteps();
        });
      });
    }
    syncLabSteps();

    const qCont = document.getElementById("moduleQuizContainer");
    const qBtn = document.getElementById("checkModuleQuizBtn");
    if (qCont) {
      qCont.innerHTML = `
        <div class="quiz-item-card">
          <h3 style="margin:0 0 12px;font-size:1rem;">${esc(mod.quiz.question)}</h3>
          <div style="display:flex;flex-direction:column;gap:8px;" id="modQOpts">
            ${mod.quiz.options.map((o, i) => `
              <label class="quiz-option-row" style="display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:10px;border:1px solid rgba(56,189,248,0.25);cursor:pointer;">
                <input type="radio" name="modQuizPick" value="${i}">
                <span>${String.fromCharCode(65 + i)}. ${esc(o)}</span>
              </label>
            `).join("")}
          </div>
          <p id="modQFeedback" style="margin:12px 0 0;font-weight:600;"></p>
        </div>
      `;
      if (qBtn) {
        qBtn.addEventListener("click", () => {
          const sel = document.querySelector('input[name="modQuizPick"]:checked');
          const fb = document.getElementById("modQFeedback");
          if (!sel) { fb.textContent = "Please choose an answer option first."; return; }
          const ok = Number(sel.value) === mod.quiz.answer;
          fb.style.color = ok ? "#34d399" : "#fb7185";
          fb.textContent = (ok ? "✓ Correct! " : "Not quite. ") + mod.quiz.explanation;
          if (ok) burstConfetti(qBtn);
        });
      }
    }

    document.getElementById("moduleResourcesGrid").innerHTML = mod.resources.map((r) => `
      <a class="resource-item" href="${r.url}" target="_blank" rel="noopener noreferrer">
        <div class="resource-meta">
          <span class="resource-type">${esc(r.type)}</span>
          <i class="fa-solid fa-up-right-from-square"></i>
        </div>
        <h4>${esc(r.title)}</h4>
        <p>${esc(r.desc)}</p>
      </a>
    `).join("");

    const curIdx = modules.findIndex((m) => m.id === mod.id);
    const prevLink = document.getElementById("prevModuleLink");
    const nextLink = document.getElementById("nextModuleLink");
    if (prevLink) {
      if (curIdx > 0) prevLink.href = `iot-module.html?id=${encodeURIComponent(modules[curIdx - 1].id)}`;
      else { prevLink.href = "iot.html"; prevLink.textContent = "← IoT Dashboard"; }
    }
    if (nextLink) {
      if (curIdx < modules.length - 1) nextLink.href = `iot-module.html?id=${encodeURIComponent(modules[curIdx + 1].id)}`;
      else { nextLink.href = "iot.html"; nextLink.textContent = "Finish Track →"; }
    }

    const completeBtn = document.getElementById("markCompleteBtn");
    function syncComp() {
      const done = new Set(loadJson(modKey, [])).has(mod.id);
      completeBtn.innerHTML = done ? '<i class="fa-solid fa-check-double"></i> Completed' : '<i class="fa-solid fa-check"></i> Mark Module Complete';
    }
    completeBtn.addEventListener("click", () => {
      const s = new Set(loadJson(modKey, []));
      if (s.has(mod.id)) s.delete(mod.id);
      else { s.add(mod.id); burstConfetti(completeBtn); }
      saveJson(modKey, Array.from(s));
      syncComp();
    });
    syncComp();
  };
})();
