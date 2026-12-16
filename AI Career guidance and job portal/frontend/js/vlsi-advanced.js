/**
 * ============================================================================
 * VLSI & CHIP DESIGN — 3RD & 4TH YEAR ADVANCED HUB + MODULE CONTROLLER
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
    const colors = ["#22d3ee", "#a855f7", "#34d399", "#fbbf24", "#f472b6"];
    const rect = anchor ? anchor.getBoundingClientRect() : { left: window.innerWidth / 2, top: 220, width: 40, height: 20 };
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    for (let i = 0; i < 34; i++) {
      const p = document.createElement("span");
      const a = (Math.PI * 2 * i) / 34 + (Math.random() - 0.5) * 0.4;
      const d = 50 + Math.random() * 140;
      p.style.cssText = `position:fixed;left:${cx}px;top:${cy}px;width:${5 + Math.random() * 5}px;height:${4 + Math.random() * 5}px;background:${colors[i % colors.length]};border-radius:2px;pointer-events:none;z-index:99999;transition:transform .85s cubic-bezier(.16,1,.3,1),opacity .85s ease;`;
      document.body.appendChild(p);
      requestAnimationFrame(() => {
        p.style.transform = `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d + 50}px) rotate(${Math.random() * 500}deg)`;
        p.style.opacity = "0";
      });
      setTimeout(() => p.remove(), 900);
    }
  }

  function injectVlsiStyles() {
    if (document.getElementById("vlsiAdvStyles")) return;
    const st = document.createElement("style");
    st.id = "vlsiAdvStyles";
    st.textContent = `
      .vlsi-adv-grid { display:grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap:16px; margin-top:14px; }
      .vlsi-box { background: rgba(7, 13, 35, 0.84); border: 1px solid rgba(56, 189, 248, 0.25); border-radius: 16px; padding: 18px; display:flex; flex-direction:column; justify-content:space-between; gap:12px; transition: transform .22s ease, border-color .22s ease, box-shadow .22s ease; height:100%; }
      .vlsi-box:hover { transform: translateY(-4px); border-color: rgba(34,211,238,0.65); box-shadow: 0 12px 30px rgba(34,211,238,0.14); }
      .vlsi-chip-row { display:flex; flex-wrap:wrap; gap:6px; margin-top:6px; }
      .vlsi-chip { font-size:11.5px; font-weight:600; padding:3px 9px; border-radius:999px; background:rgba(34,211,238,0.14); color:#67e8f9; border:1px solid rgba(34,211,238,0.3); }
      .vlsi-chip.violet { background:rgba(168,85,247,0.16); color:#d8b4fe; border-color:rgba(168,85,247,0.35); }
      .vlsi-chip.green { background:rgba(16,185,129,0.16); color:#6ee7b7; border-color:rgba(16,185,129,0.35); }
      .vlsi-chip.amber { background:rgba(245,158,11,0.16); color:#fcd34d; border-color:rgba(245,158,11,0.35); }
      .vlsi-matrix-table { width:100%; border-collapse:collapse; margin-top:14px; font-size:13.5px; }
      .vlsi-matrix-table th, .vlsi-matrix-table td { padding:11px 14px; border-bottom:1px solid rgba(148,163,184,0.16); text-align:left; }
      .vlsi-matrix-table th { background:rgba(15,23,42,0.85); color:#38bdf8; font-weight:700; text-transform:uppercase; font-size:11.5px; letter-spacing:.05em; }
      .vlsi-matrix-table tr.active-col-3 td:nth-child(2), .vlsi-matrix-table tr.active-col-4 td:nth-child(3) { color:#6ee7b7; font-weight:600; }
    `;
    document.head.appendChild(st);
  }

  window.initAdvancedVlsiHub = function ({ yearMode = "3rd" } = {}) {
    injectVlsiStyles();
    const data = window.VLSI_ADV_DATA;
    const lab = window.VLSI_120_LAB;
    if (!data) return;

    const isFourth = yearMode === "4th";
    const yrTag = isFourth ? "4th" : "3rd";
    const modules = isFourth ? data.modules4th : data.modules3rd;
    const projects = isFourth ? data.projects4th : data.projects3rd;
    const internships = isFourth ? data.internships4th : data.internships3rd;

    const modKey = `careerGuide.vlsi.${yrTag}.modules.v1`;
    const projKey = `careerGuide.vlsi.${yrTag}.projects.v1`;
    const labKey = `careerGuide.vlsi.${yrTag}.lab122.v1`;
    const internKey = `careerGuide.vlsi.${yrTag}.internships.v1`;

    // Theme switching matching 2nd-year VLSI
    const savedTheme = localStorage.getItem("vlsiPortalTheme") || "cyber";
    document.body.dataset.theme = savedTheme;
    document.querySelectorAll("[data-theme-set]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.themeSet === savedTheme);
      btn.addEventListener("click", () => {
        const t = btn.dataset.themeSet;
        document.body.dataset.theme = t;
        localStorage.setItem("vlsiPortalTheme", t);
        document.querySelectorAll("[data-theme-set]").forEach((x) => x.classList.toggle("active", x === btn));
      });
    });

    const sidebar = document.getElementById("vlsiSidebar");
    const mobBtn = document.getElementById("mobileMenuBtn");
    if (mobBtn && sidebar) mobBtn.addEventListener("click", () => sidebar.classList.toggle("open"));

    function updateKpis() {
      const mDone = new Set(loadJson(modKey, [])).size;
      const pDone = new Set(loadJson(projKey, [])).size;
      const lDone = new Set(loadJson(labKey, [])).size;
      const pct = Math.round(((mDone + pDone) / (modules.length + projects.length)) * 100);
      const sb = document.getElementById("sideModsBadge");
      if (sb) sb.textContent = `${mDone}/${modules.length}`;
      const mount = document.getElementById("kpiStripMount");
      if (mount) {
        mount.innerHTML = `
          <div class="kpi-mini"><small>Core Modules Done</small><div class="kpi-num grad-span">${mDone} / ${modules.length}</div><small>${isFourth ? "Architecture to GDSII" : "DSD to EDA Tools"}</small></div>
          <div class="kpi-mini"><small>VLSI Practice Lab</small><div class="kpi-num grad-span">${lDone} / ${lab ? lab.problems.length : 122}</div><small>6 Interactive Tracks</small></div>
          <div class="kpi-mini"><small>Hands-On Projects</small><div class="kpi-num grad-span">${pDone} / ${projects.length}</div><small>${isFourth ? "Industry Capstones" : "RTL & PnR Builds"}</small></div>
          <div class="kpi-mini"><small>${isFourth ? "Mock Interview Bank" : "Readiness Progress"}</small><div class="kpi-num grad-span">${isFourth ? "105+ Qs" : `${pct}%`}</div><small>${isFourth ? "RTL, UVM, STA & DFT" : "Saved locally"}</small></div>
        `;
      }
    }

    // 1. Modules Grid (8 modules + Practice Lab Module Launcher card)
    let curLevel = "all";
    let curSearch = "";
    function renderModules() {
      const grid = document.getElementById("vlsiModulesGrid");
      if (!grid) return;
      const doneMods = new Set(loadJson(modKey, []));
      const q = curSearch.trim().toLowerCase();
      const filtered = modules.filter((m) =>
        (curLevel === "all" || m.level === curLevel) &&
        (!q || `${m.title} ${m.topicsLine} ${m.subtitle}`.toLowerCase().includes(q))
      );
      const labUrl = `../../../coding-practice/domain-tech-lab.html?domain=vlsi&year=${yrTag}`;
      const labDoneCount = new Set(loadJson(labKey, [])).size;

      const labCard = (curLevel === "all" && (!q || "vlsi practice lab rtl verilog sta dashboard".includes(q)) && lab) ? `
        <article class="vlsi-box" style="cursor:pointer;border-color:rgba(16,185,129,0.5);" onclick="window.location.href='${labUrl}'">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
              <span class="vlsi-chip green">MODULE 09 · PRACTICE LAB</span>
              <span class="vlsi-chip amber">${labDoneCount} / ${lab.problems.length}</span>
            </div>
            <h3 style="margin:0;font-size:1.05rem;line-height:1.35;">VLSI Coding &amp; STA Practice Dashboard</h3>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid rgba(56,189,248,0.18);">
            <span style="font-size:0.8rem;color:#34d399;font-weight:600;"><i class="fa-solid fa-terminal"></i> Open Dashboard &rarr;</span>
            <span style="font-size:0.74rem;opacity:.75;">6 Tracks</span>
          </div>
        </article>
      ` : "";

      grid.innerHTML = (filtered.map((m) => {
        const done = doneMods.has(m.id);
        return `
          <article class="vlsi-box" data-vlsi-mod="${esc(m.id)}" style="cursor:pointer;">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
                <span class="vlsi-chip ${done ? "green" : ""}">${done ? "✓ Completed" : `Module ${m.number}`}</span>
                <span class="vlsi-chip violet">${esc(m.level)}</span>
              </div>
              <h3 style="margin:0;font-size:1.05rem;line-height:1.35;">${esc(m.title)}</h3>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid rgba(56,189,248,0.18);">
              <span style="font-size:0.8rem;color:#38bdf8;font-weight:600;"><i class="fa-solid fa-book-open"></i> Open Study Page &rarr;</span>
              <span style="font-size:0.74rem;opacity:.75;">${esc(m.duration)}</span>
            </div>
          </article>
        `;
      }).join("") || `<p style="opacity:.75;">No modules match your search.</p>`) + labCard;

      grid.querySelectorAll("[data-vlsi-mod]").forEach((el) => {
        el.addEventListener("click", () => {
          window.location.href = `vlsi-module.html?id=${encodeURIComponent(el.dataset.vlsiMod)}`;
        });
      });
    }

    const lvlSel = document.getElementById("vlsiLevelFilter");
    if (lvlSel) lvlSel.addEventListener("change", () => { curLevel = lvlSel.value; renderModules(); });
    const searchEl = document.getElementById("vlsiGlobalSearch");
    if (searchEl) searchEl.addEventListener("input", () => { curSearch = searchEl.value; renderModules(); });

    // 2. Separate VLSI Practice Dashboard Section (6 Tracks + Year Comparison Matrix)
    const pracMount = document.getElementById("vlsiPracticeDashSection");
    if (pracMount && lab) {
      const solved = new Set(loadJson(labKey, []));
      const baseUrl = `../../../coding-practice/domain-tech-lab.html?domain=vlsi&year=${yrTag}`;
      const trackDescs = [
        "Half/Full Adder, Mux/Demux, 4-bit ALU, Counters, Sequence Detector, FIFO, UART, SPI, Traffic & Pipelined RISC-V",
        "4-bit ALU, 4:1 Mux, Sync FIFO, Sequence FSM, UART TX, Parameterized Counter, Full Adder TB & Memory Verify",
        "Boolean Simplification, K-Maps, Combinational/Sequential Design, FF Conversion, State Reduction & Timing Diagrams",
        "Verilog Testbench, Clock/Reset Gen, Random Scenarios, Find RTL Bugs, SVA Assertions, Coverage & UVM TB",
        "Setup/Hold Math, Critical Path, Clock Skew, SDC Constraints, Timing Reports, Floorplan, PnR & DRC/LVS Debug",
        "Digital Electronics, Verilog HDL, SystemVerilog, FSM, STA Timing, CMOS/FinFET, Physical Design & DFT"
      ];
      pracMount.innerHTML = `
        <div class="panel-header">
          <div class="panel-title-wrap">
            <div class="panel-icon"><i class="fa-solid fa-laptop-code"></i></div>
            <div>
              <h3>VLSI Coding &amp; Technical Practice Dashboard (${lab.problems.length} Challenges)</h3>
              <small style="color:var(--text-muted);">Separate line-by-line interactive coding &amp; timing dashboard across all 6 VLSI tracks (${solved.size}/${lab.problems.length} solved)</small>
            </div>
          </div>
          <a href="${baseUrl}" class="btn-glow-primary" id="openVlsiDashBtn" style="padding:9px 16px;">Open Full Practice Dashboard &rarr;</a>
        </div>
        <div class="vlsi-adv-grid" id="vlsiPracticeTrackCards">
          ${lab.tracks.map((tr, i) => {
            const trProbs = lab.problems.filter((p) => p.cat === tr);
            const trDone = trProbs.filter((p) => solved.has(p.id)).length;
            const trUrl = `${baseUrl}&track=${encodeURIComponent(tr)}`;
            return `
              <article class="vlsi-box vlsi-track-card" style="cursor:pointer;" onclick="window.location.href='${trUrl}'">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                    <span class="vlsi-chip">TRACK 0${i + 1}</span>
                    <span class="vlsi-chip ${trDone > 0 ? "green" : "amber"}">${trDone} / ${trProbs.length} Solved</span>
                  </div>
                  <h4 style="margin:0 0 6px;font-size:1rem;">${esc(tr)}</h4>
                  <p style="font-size:0.81rem;opacity:.86;margin:0;">${esc(trackDescs[i] || "")}</p>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid rgba(56,189,248,0.18);">
                  <span style="font-size:0.78rem;color:#38bdf8;font-weight:600;">${trProbs.length} Line-by-Line Problems</span>
                  <a href="${trUrl}" class="btn-glow-primary" style="padding:6px 12px;font-size:0.78rem;" onclick="event.stopPropagation()">Open &rarr;</a>
                </div>
              </article>
            `;
          }).join("")}
        </div>
        <div style="margin-top:22px;overflow-x:auto;">
          <h4 style="margin:0 0 8px;color:#67e8f9;"><i class="fa-solid fa-scale-balanced"></i> Third Year vs Final Year — Practice Progression Matrix</h4>
          <table class="vlsi-matrix-table">
            <thead><tr><th>Practice Category</th><th>Third Year Focus ${!isFourth ? "(Current)" : ""}</th><th>Final Year Focus ${isFourth ? "(Current)" : ""}</th></tr></thead>
            <tbody>
              ${data.practiceMatrix.map((row) => `
                <tr class="${isFourth ? "active-col-4" : "active-col-3"}">
                  <td><strong>${esc(row[0])}</strong></td>
                  <td>${esc(row[1])}</td>
                  <td>${esc(row[2])}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `;
    }

    // 3. Projects Grid
    const projGrid = document.getElementById("vlsiProjectsGrid");
    if (projGrid) {
      function renderProjs() {
        const done = new Set(loadJson(projKey, []));
        projGrid.innerHTML = projects.map((p, idx) => {
          const isDone = done.has(p.id);
          return `
            <article class="vlsi-box">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                  <span class="vlsi-chip">PROJECT ${String(idx + 1).padStart(2, "0")}</span>
                  <span class="vlsi-chip violet">${esc(p.level)}</span>
                </div>
                <h4 style="margin:0 0 6px;font-size:1rem;">${esc(p.title)}</h4>
                <p style="font-size:0.82rem;opacity:.86;margin:0 0 8px;">${esc(p.summary)}</p>
                <div class="vlsi-chip-row">${p.stack.map((t) => `<span class="vlsi-chip green">${esc(t)}</span>`).join("")}</div>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding-top:10px;border-top:1px solid rgba(56,189,248,0.18);">
                <a class="btn-glow-primary" style="padding:6px 12px;font-size:0.78rem;" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-github"></i> GitHub</a>
                <a class="btn-outline-cyber" style="padding:6px 12px;font-size:0.78rem;" href="${p.docUrl}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-book"></i> Docs</a>
                <button type="button" class="btn-outline-cyber" style="padding:6px 12px;font-size:0.78rem;" data-vproj="${p.id}">${isDone ? "✓ Completed" : "Mark Done"}</button>
              </div>
            </article>
          `;
        }).join("");
        projGrid.querySelectorAll("[data-vproj]").forEach((b) => {
          b.addEventListener("click", () => {
            const set = new Set(loadJson(projKey, []));
            if (set.has(b.dataset.vproj)) set.delete(b.dataset.vproj);
            else { set.add(b.dataset.vproj); burstConfetti(b); }
            saveJson(projKey, Array.from(set));
            renderProjs();
            updateKpis();
          });
        });
      }
      renderProjs();
    }

    // 4. Internships Grid
    const internGrid = document.getElementById("vlsiInternshipsGrid");
    if (internGrid) {
      function renderInterns() {
        const set = new Set(loadJson(internKey, []));
        internGrid.innerHTML = internships.map((item) => {
          const isApp = set.has(item.id);
          return `
            <article class="vlsi-box">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                  <span class="vlsi-chip green">${esc(item.track)}</span>
                  <span class="vlsi-chip">${isFourth ? "4th Yr / Graduate" : "3rd Yr Intern"}</span>
                </div>
                <h4 style="margin:0 0 4px;font-size:1.02rem;">${esc(item.company)}</h4>
                <div style="color:#67e8f9;font-size:0.84rem;font-weight:600;margin-bottom:8px;">${esc(item.role)}</div>
                <p style="font-size:0.82rem;opacity:.88;margin:0 0 8px;">${esc(item.focus)}</p>
                <div class="vlsi-chip-row">${item.tags.map((t) => `<span class="vlsi-chip amber">${esc(t)}</span>`).join("")}</div>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <a class="btn-glow-primary" style="padding:7px 14px;font-size:0.8rem;" href="${item.applyUrl}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-up-right-from-square"></i> Official Portal</a>
                <button type="button" class="btn-outline-cyber" style="padding:7px 12px;font-size:0.8rem;" data-viapp="${item.id}">${isApp ? "✓ Tracked" : "Track"}</button>
              </div>
            </article>
          `;
        }).join("");
        internGrid.querySelectorAll("[data-viapp]").forEach((b) => {
          b.addEventListener("click", () => {
            const s = new Set(loadJson(internKey, []));
            if (s.has(b.dataset.viapp)) s.delete(b.dataset.viapp);
            else { s.add(b.dataset.viapp); burstConfetti(b); }
            saveJson(internKey, Array.from(s));
            renderInterns();
          });
        });
      }
      renderInterns();
    }

    // 5. 4th Year Referrals Grid
    const refGrid = document.getElementById("vlsiReferralsGrid");
    if (isFourth && refGrid && data.referrals4th) {
      refGrid.innerHTML = data.referrals4th.map((r) => `
        <article class="vlsi-box">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
              <span class="vlsi-chip amber">${esc(r.tier)}</span>
              <span class="vlsi-chip green">Final Year Target</span>
            </div>
            <h4 style="margin:0 0 4px;font-size:1.02rem;">${esc(r.company)}</h4>
            <div style="color:#67e8f9;font-size:0.84rem;font-weight:600;margin-bottom:8px;">${esc(r.role)}</div>
            <p style="font-size:0.82rem;opacity:.88;margin:0 0 8px;"><strong>Crack Tip:</strong> ${esc(r.tip)}</p>
            <div class="vlsi-chip-row">${r.stack.map((t) => `<span class="vlsi-chip">${esc(t)}</span>`).join("")}</div>
          </div>
          <div>
            <a class="btn-glow-primary" style="padding:7px 14px;font-size:0.8rem;" href="${r.portalUrl}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-paper-plane"></i> Official Careers</a>
          </div>
        </article>
      `).join("");
    }

    renderModules();
    updateKpis();
  };

  window.initVlsiAdvModulePage = function ({ yearMode = "3rd" } = {}) {
    injectVlsiStyles();
    const data = window.VLSI_ADV_DATA;
    if (!data) return;
    const isFourth = yearMode === "4th";
    const yrTag = isFourth ? "4th" : "3rd";
    const modules = isFourth ? data.modules4th : data.modules3rd;
    const reqId = new URLSearchParams(location.search).get("id");
    const mod = modules.find((m) => m.id === reqId) || modules[0];

    const modKey = `careerGuide.vlsi.${yrTag}.modules.v1`;
    const doneSet = new Set(loadJson(modKey, []));

    const sideEl = document.getElementById("moduleSideList");
    if (sideEl) {
      sideEl.innerHTML = modules.map((m) => `
        <li>
          <a class="side-link ${m.id === mod.id ? "active" : ""}" href="vlsi-module.html?id=${encodeURIComponent(m.id)}">
            <i class="fa-solid fa-microchip"></i>
            <span>${esc(m.number)}. ${esc(m.title)}</span>
          </a>
        </li>
      `).join("");
    }

    document.title = `${mod.title} | VLSI ${isFourth ? "4th Year" : "3rd Year"}`;
    document.getElementById("vlsiModBadge").textContent = `${isFourth ? "FINAL YEAR" : "3RD YEAR"} · MODULE ${mod.number} · ${mod.level.toUpperCase()}`;
    document.getElementById("vlsiModTitle").textContent = mod.title;
    document.getElementById("vlsiModTopics").textContent = mod.topicsLine;
    document.getElementById("vlsiModDesc").textContent = mod.heroDescription;

    document.getElementById("vlsiModConcepts").innerHTML = mod.concepts.map((c, idx) => `
      <article class="vlsi-box">
        <div>
          <span class="vlsi-chip">CONCEPT 0${idx + 1}</span>
          <p style="margin:10px 0 0;font-size:0.9rem;line-height:1.55;">${esc(c)}</p>
        </div>
      </article>
    `).join("");

    document.getElementById("vlsiModLab").textContent = mod.labBrief;

    const q = mod.quiz;
    document.getElementById("vlsiQuizPrompt").textContent = q.prompt;
    const optsEl = document.getElementById("vlsiQuizOpts");
    const expEl = document.getElementById("vlsiQuizExp");
    optsEl.innerHTML = q.options.map((o, i) => `
      <button type="button" class="quiz-option" data-vq="${i}" style="text-align:left;padding:11px 14px;border-radius:10px;border:1px solid rgba(56,189,248,0.28);background:rgba(15,23,42,0.8);color:#e2e8f0;cursor:pointer;">
        ${String.fromCharCode(65 + i)}. ${esc(o)}
      </button>
    `).join("");
    optsEl.querySelectorAll("[data-vq]").forEach((b) => {
      b.addEventListener("click", () => {
        const pick = Number(b.dataset.vq);
        const ok = pick === q.answer;
        optsEl.querySelectorAll("[data-vq]").forEach((x, idx) => {
          x.disabled = true;
          if (idx === q.answer) { x.style.borderColor = "#10b981"; x.style.background = "rgba(16,185,129,0.2)"; }
          else if (idx === pick) { x.style.borderColor = "#ef4444"; x.style.background = "rgba(239,68,68,0.2)"; }
        });
        expEl.textContent = (ok ? "✓ Correct! " : "Not quite. ") + q.explanation;
        expEl.style.color = ok ? "#34d399" : "#fb7185";
        if (ok) burstConfetti(b);
      });
    });

    document.getElementById("vlsiModResources").innerHTML = mod.sources.map((s) => `
      <a class="vlsi-box" href="${s.url}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;color:inherit;">
        <div>
          <span class="vlsi-chip green"><i class="fa-solid fa-up-right-from-square"></i> Official Resource</span>
          <h4 style="margin:10px 0 4px;">${esc(s.label)}</h4>
        </div>
        <span style="color:#38bdf8;font-size:0.82rem;font-weight:600;">Open Publisher Page &rarr;</span>
      </a>
    `).join("");

    const doneBtn = document.getElementById("vlsiModDoneBtn");
    function syncDone() {
      const isDone = new Set(loadJson(modKey, [])).has(mod.id);
      doneBtn.innerHTML = isDone ? '<i class="fa-solid fa-check-double"></i> Completed' : '<i class="fa-solid fa-check"></i> Mark Module Complete';
    }
    doneBtn.addEventListener("click", () => {
      const s = new Set(loadJson(modKey, []));
      if (s.has(mod.id)) s.delete(mod.id);
      else { s.add(mod.id); burstConfetti(doneBtn); }
      saveJson(modKey, Array.from(s));
      syncDone();
    });
    syncDone();
  };
})();
