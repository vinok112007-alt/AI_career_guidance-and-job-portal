(function () {
  const DATA = window.VLSI_DOMAIN_DATA;
  const MOD_KEY = "vlsiDomain.modules.v1";
  const PROJ_KEY = "vlsiDomain.projects.v1";
  const CODE_KEY = "vlsiDomain.coding.v1";
  const THEME_KEY = "vlsiDomain.theme.v1";

  function readSet(key) {
    try { return new Set(JSON.parse(localStorage.getItem(key) || "[]")); }
    catch { return new Set(); }
  }
  function saveSet(key, setObj) {
    localStorage.setItem(key, JSON.stringify([...setObj]));
  }
  function escapeHtml(val) {
    return String(val ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function showToast(msg) {
    const box = document.getElementById("vlsiToastBox");
    if (!box) return;
    const item = document.createElement("div");
    item.className = "toast-item";
    item.textContent = msg;
    box.appendChild(item);
    setTimeout(() => item.remove(), 3500);
  }

  let completedModules = readSet(MOD_KEY);
  let completedProjects = readSet(PROJ_KEY);
  let completedCoding = readSet(CODE_KEY);
  let spotlightIdx = 0;

  let inA = 0;
  let inB = 0;
  let kmapCells = [1, 1, 0, 1]; // m0(00), m1(01), m2(10), m3(11)
  let waveStream = [1, 0, 1, 0, 1, 1, 0, 1];

  function renderKpiAndCertificate() {
    const modDone = completedModules.size;
    const modTot = DATA.modules.length;
    const codeDone = completedCoding.size;
    const codeTot = DATA.codingProblems.length;
    const projDone = completedProjects.size;
    const projTot = DATA.projects.length;
    const overall = Math.round(((modDone / modTot) * 0.55 + (codeDone / codeTot) * 0.25 + (projDone / projTot) * 0.20) * 100);

    document.getElementById("sideModsBadge").textContent = `${modDone}/${modTot}`;
    document.getElementById("kpiStripMount").innerHTML = `
      <div class="kpi-mini">
        <small style="color:var(--text-muted);">2nd-Year Core Modules</small>
        <div class="kpi-num grad-span">${modDone} / ${modTot}</div>
        <small style="color:var(--cyan);">Step 1 to Step 9</small>
      </div>
      <div class="kpi-mini">
        <small style="color:var(--text-muted);">Verilog RTL Labs</small>
        <div class="kpi-num grad-span">${codeDone} / ${codeTot}</div>
        <small style="color:#a7f3d0;">Gates to 4-Bit ALU</small>
      </div>
      <div class="kpi-mini">
        <small style="color:var(--text-muted);">Mini Projects Built</small>
        <div class="kpi-num grad-span">${projDone} / ${projTot}</div>
        <small style="color:#fde68a;">Traffic FSM, UART &amp; ALU</small>
      </div>
      <div class="kpi-mini">
        <small style="color:var(--text-muted);">VLSI Path Progress</small>
        <div class="kpi-num" style="color:var(--amber);">${overall}%</div>
        <div style="height:6px;background:rgba(148,163,184,0.2);border-radius:999px;margin-top:6px;overflow:hidden;">
          <div style="height:100%;width:${overall}%;background:linear-gradient(90deg,var(--accent-1),var(--accent-3));"></div>
        </div>
      </div>
    `;

    const unlocked = modDone >= modTot;
    const certPct = Math.round((modDone / modTot) * 100);
    document.getElementById("vlsiCertMount").innerHTML = `
      <div style="text-align:center;">
        <span class="pill-dark" style="color:#fcd34d;border-color:rgba(245,158,11,0.45);font-size:0.7rem;margin-bottom:10px;display:inline-flex;gap:5px;align-items:center;">
          <i class="fa-solid fa-shield-halved"></i> VP CAREER GUIDANCE CERTIFICATE
        </span>
        <div style="width:54px;height:54px;border-radius:50%;margin:8px auto 10px;display:grid;place-items:center;background:${unlocked ? "rgba(16,185,129,0.22)" : "rgba(245,158,11,0.16)"};border:1px solid ${unlocked ? "var(--emerald)" : "var(--amber)"};color:${unlocked ? "#6ee7b7" : "#fcd34d"};font-size:1.35rem;">
          <i class="fa-solid ${unlocked ? "fa-trophy" : "fa-lock"}"></i>
        </div>
        <h3 style="margin-bottom:4px;">${unlocked ? "VLSI Certification Unlocked!" : "Certificate Locked"}</h3>
        <div style="font-size:0.86rem;font-weight:700;color:var(--cyan);margin-bottom:6px;">Course: VLSI Certification</div>
        <p style="font-size:0.8rem;color:var(--text-muted);margin-bottom:12px;">
          ${unlocked ? "All 9 VLSI modules completed! Open VP Career Guidance to generate & download your PDF certificate." : `Complete all ${modTot} 2nd-Year VLSI modules (${modDone}/${modTot} done) to unlock your VP Career Guidance VLSI Certification.`}
        </p>
        <div style="height:7px;background:rgba(15,23,42,0.7);border-radius:999px;overflow:hidden;margin-bottom:12px;">
          <div style="height:100%;width:${certPct}%;background:linear-gradient(90deg,#f59e0b,#22d3ee);"></div>
        </div>
        <a href="../../../roadmaps/certificates.html?course=vlsi" class="${unlocked ? "btn-glow-primary" : "btn-outline-cyber"}" style="width:100%;justify-content:center;">
          <i class="fa-solid ${unlocked ? "fa-download" : "fa-lock"}"></i>
          ${unlocked ? "Claim &amp; Download VLSI Certification" : `Locked (${certPct}%) — View VP Certificate`}
        </a>
      </div>
    `;
  }

  function renderRoadmap() {
    const mount = document.getElementById("roadmapStepsMount");
    const banner = document.getElementById("roadmapDetailBanner");
    mount.innerHTML = DATA.roadmap.map((r, i) => `
      <div class="roadmap-card ${i === 0 ? "active" : ""}" data-stage-idx="${i}">
        <span class="pill-dark" style="font-size:0.68rem;color:var(--cyan);">Stage ${r.stage}</span>
        <h4 style="font-size:0.9rem;margin:7px 0 3px;">${escapeHtml(r.title.replace(/^Stage \d+:\s*/, ""))}</h4>
        <p style="font-size:0.75rem;color:var(--text-muted);">${escapeHtml(r.subtitle)}</p>
      </div>
    `).join("");

    function showStage(idx) {
      const r = DATA.roadmap[idx];
      mount.querySelectorAll(".roadmap-card").forEach((c, ci) => c.classList.toggle("active", ci === idx));
      const linkedMods = (r.modules || []).map((id) => DATA.modules.find((m) => m.id === id)).filter(Boolean);
      banner.innerHTML = `
        <div style="padding:12px 14px;border-radius:12px;background:rgba(8,15,44,0.88);border:1px solid rgba(34,211,238,0.28);font-size:0.82rem;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
          <div>
            <strong style="color:var(--cyan);">${escapeHtml(r.title)}:</strong>
            ${r.milestones.map((m) => `<span class="pill-dark" style="margin-left:6px;font-size:0.72rem;">${escapeHtml(m)}</span>`).join("")}
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${linkedMods.map((mod) => `<a href="${escapeHtml(mod.pageUrl)}" class="btn-glow-primary" style="padding:5px 12px;font-size:0.74rem;">Open ${escapeHtml(mod.title)} →</a>`).join("")}
          </div>
        </div>
      `;
    }

    mount.querySelectorAll(".roadmap-card").forEach((card) => {
      card.addEventListener("click", () => showStage(Number(card.dataset.stageIdx)));
    });
    showStage(0);
  }

  function renderSpotlight() {
    const s = DATA.spotlight[spotlightIdx];
    document.getElementById("spotlightMount").innerHTML = `
      <div style="padding:18px;border-radius:14px;background:linear-gradient(145deg,rgba(15,28,74,0.9),rgba(38,19,82,0.88));border:1px solid rgba(168,85,247,0.35);">
        <span class="pill-dark" style="font-size:0.7rem;color:#fde68a;">${escapeHtml(s.badge)}</span>
        <h3 style="margin:10px 0 6px;font-size:1.15rem;">${escapeHtml(s.title)}</h3>
        <p style="font-size:0.85rem;color:#cbd5e1;margin-bottom:14px;">${escapeHtml(s.desc)}</p>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="mono" style="font-size:0.74rem;color:var(--cyan);">${escapeHtml(s.imageLabel)}</span>
          <a href="${escapeHtml(s.href)}" class="btn-glow-primary" style="padding:7px 14px;font-size:0.78rem;">${escapeHtml(s.cta)} →</a>
        </div>
      </div>
    `;
  }

  function renderModules(query = "") {
    const filter = document.getElementById("modLevelFilter").value;
    const grid = document.getElementById("vlsiModulesGrid");
    const q = query.trim().toLowerCase();

    const list = DATA.modules.filter((m) => {
      const levelOk = filter === "all" || m.level === filter;
      const textOk = !q || m.title.toLowerCase().includes(q) || m.subtitle.toLowerCase().includes(q) || m.stageTag.toLowerCase().includes(q);
      return levelOk && textOk;
    });

    if (!list.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:24px;color:var(--text-muted);">No 2nd-year VLSI modules matched your filter.</div>`;
      return;
    }

    grid.innerHTML = list.map((m) => {
      const done = completedModules.has(m.id);
      const topicBadges = m.topics.slice(0, 4).map((t) =>
        `<span class="pill-dark" style="font-size:0.67rem;background:rgba(4,10,30,0.58);color:#e0f2fe;">${escapeHtml(t.name)}</span>`
      ).join("");
      return `
        <article class="module-tile ${escapeHtml(m.colorClass)}" data-mod-href="${escapeHtml(m.pageUrl)}" style="cursor:pointer;">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <i class="fa-solid ${escapeHtml(m.icon)}" style="font-size:1.35rem;color:#fff;"></i>
              <span class="pill-dark" style="font-size:0.68rem;">${escapeHtml(m.stageTag)} • ${m.topics.length} Topics</span>
            </div>
            <h3 style="font-size:1.02rem;margin-bottom:5px;">${m.num}. ${escapeHtml(m.title)}</h3>
            <p style="font-size:0.78rem;color:rgba(241,245,249,0.9);margin-bottom:10px;">${escapeHtml(m.subtitle)}</p>
            <div style="display:flex;flex-wrap:wrap;gap:5px;">${topicBadges}</div>
          </div>
          <div>
            <div class="module-meta-row">
              <span class="pill-dark">${done ? "✓ Completed" : escapeHtml(m.level)}</span>
              <span class="pill-dark"><i class="fa-regular fa-clock"></i> ${escapeHtml(m.duration)}</span>
            </div>
            <a class="open-module-glow-btn" href="${escapeHtml(m.pageUrl)}">
              <span>Open Module Page</span>
              <i class="fa-solid fa-arrow-right"></i>
            </a>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("[data-mod-href]").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        window.location.href = card.dataset.modHref;
      });
    });
  }

  // Lab 1: Logic Gates Simulator
  function updateGateSimulator() {
    const gate = document.getElementById("gateSelect").value;
    const btnA = document.getElementById("toggleABtn");
    const btnB = document.getElementById("toggleBBtn");
    btnA.textContent = `A = ${inA}`;
    btnB.textContent = `B = ${inB}`;
    btnA.classList.toggle("high", inA === 1);
    btnB.classList.toggle("high", inB === 1);

    let y = 0, cout = null, eq = "";
    const rows = [[0,0], [0,1], [1,0], [1,1]].map(([a, b]) => {
      if (gate === "NAND") return { a, b, out: Number(!(a & b)), extra: null };
      if (gate === "NOR")  return { a, b, out: Number(!(a | b)), extra: null };
      if (gate === "XOR")  return { a, b, out: Number(a ^ b), extra: null };
      return { a, b, out: Number(a ^ b), extra: Number(a & b) };
    });

    if (gate === "NAND") { y = Number(!(inA & inB)); eq = `Y = ~(A · B) = ~(${inA} · ${inB}) = ${y}`; }
    else if (gate === "NOR") { y = Number(!(inA | inB)); eq = `Y = ~(A + B) = ~(${inA} + ${inB}) = ${y}`; }
    else if (gate === "XOR") { y = Number(inA ^ inB); eq = `Y = A ^ B = ${inA} ^ ${inB} = ${y}`; }
    else { y = Number(inA ^ inB); cout = Number(inA & inB); eq = `Sum = ${y}, Carry-out = ${cout}`; }

    const colA = inA ? "#22d3ee" : "#334155";
    const colB = inB ? "#22d3ee" : "#334155";
    const colY = y ? "#10b981" : "#334155";

    document.getElementById("liveGateSvgMount").innerHTML = `
      <svg viewBox="0 0 420 155" width="100%" style="max-width:420px;">
        <rect x="2" y="2" width="416" height="151" rx="12" fill="#030714" stroke="#1e3a8a"/>
        <line x1="35" y1="54" x2="145" y2="54" stroke="${colA}" stroke-width="4"/>
        <line x1="35" y1="102" x2="145" y2="102" stroke="${colB}" stroke-width="4"/>
        <text x="16" y="59" fill="${colA}" font-family="monospace" font-size="13" font-weight="700">A=${inA}</text>
        <text x="16" y="107" fill="${colB}" font-family="monospace" font-size="13" font-weight="700">B=${inB}</text>
        <rect x="145" y="34" width="130" height="88" rx="14" fill="#101c48" stroke="#8b5cf6" stroke-width="2.5"/>
        <text x="210" y="83" text-anchor="middle" fill="#fff" font-family="monospace" font-size="14" font-weight="700">${escapeHtml(gate)}</text>
        <line x1="275" y1="78" x2="360" y2="78" stroke="${colY}" stroke-width="4"/>
        <circle cx="378" cy="78" r="14" fill="${y ? "#10b981" : "#1e293b"}" stroke="#6ee7b7" stroke-width="2"/>
        <text x="378" y="83" text-anchor="middle" fill="#fff" font-family="monospace" font-size="12" font-weight="700">${y}</text>
      </svg>
    `;
    document.getElementById("gateEquationNote").innerHTML = `<strong style="color:#6ee7b7;">Live Output:</strong> <code>${escapeHtml(eq)}</code>`;
    document.getElementById("liveTruthTableMount").innerHTML = `
      <table class="tt-table">
        <thead><tr><th>A</th><th>B</th><th>${gate === "HALF_ADDER" ? "SUM" : "Y"}</th>${gate === "HALF_ADDER" ? "<th>COUT</th>" : ""}</tr></thead>
        <tbody>
          ${rows.map((r) => {
            const active = r.a === inA && r.b === inB;
            return `<tr class="${active ? "active-row" : ""}"><td>${r.a}</td><td>${r.b}</td><td>${r.out}</td>${r.extra !== null ? `<td>${r.extra}</td>` : ""}</tr>`;
          }).join("")}
        </tbody>
      </table>
    `;
  }

  // Lab 2: 8-bit 2's Complement & Interactive 2-var K-Map
  function updateTwosAndKmap() {
    let n = parseInt(document.getElementById("twosInputNum").value, 10);
    if (Number.isNaN(n)) n = 0;
    n = Math.max(-128, Math.min(127, n));
    const unsigned8 = n < 0 ? 256 + n : n;
    const binStr = unsigned8.toString(2).padStart(8, "0");
    const hexStr = "0x" + unsigned8.toString(16).toUpperCase().padStart(2, "0");
    const magStr = Math.abs(n).toString(2).padStart(8, "0");
    const onesStr = [...magStr].map((b) => (b === "1" ? "0" : "1")).join("");

    document.getElementById("twosOutputMount").innerHTML = `
      <div style="display:flex;gap:5px;margin-bottom:10px;">
        ${[...binStr].map((b, bi) => `
          <div style="flex:1;padding:8px 0;border-radius:8px;text-align:center;font-family:'JetBrains Mono',monospace;font-weight:700;background:${b === "1" ? "rgba(34,211,238,0.22)" : "rgba(15,23,42,0.8)"};border:1px solid ${bi === 0 ? "#f59e0b" : b === "1" ? "#22d3ee" : "var(--border-subtle)"};">
            ${b}<div style="font-size:0.62rem;color:var(--text-muted);">${bi === 0 ? "Sign" : "b" + (7 - bi)}</div>
          </div>
        `).join("")}
      </div>
      <div style="font-size:0.82rem;color:#cbd5e1;display:flex;flex-direction:column;gap:4px;">
        <div><strong>Decimal:</strong> <code>${n}</code> • <strong>Hex:</strong> <code style="color:var(--cyan);">${hexStr}</code></div>
        ${n < 0 ? `<div><strong>|+N| Binary:</strong> <code>${magStr}</code> → <strong>1's Comp:</strong> <code>${onesStr}</code> → <strong>+1 (2's Comp):</strong> <code style="color:#6ee7b7;">${binStr}</code></div>` : `<div><strong>Non-negative Binary:</strong> <code style="color:#6ee7b7;">${binStr}</code></div>`}
      </div>
    `;

    // Interactive 2-var K-Map SOP solver (m0=A'B', m1=A'B, m2=AB', m3=AB)
    const [m0, m1, m2, m3] = kmapCells;
    let sop = "0 (Always Low)";
    if (m0 && m1 && m2 && m3) sop = "1 (Always High)";
    else {
      const terms = [];
      let cov = [0, 0, 0, 0];
      if (m0 && m1) { terms.push("A'"); cov[0] = cov[1] = 1; }
      if (m2 && m3) { terms.push("A"); cov[2] = cov[3] = 1; }
      if (m0 && m2) { terms.push("B'"); cov[0] = cov[2] = 1; }
      if (m1 && m3) { terms.push("B"); cov[1] = cov[3] = 1; }
      const labels = ["A'B'", "A'B", "AB'", "AB"];
      kmapCells.forEach((v, idx) => { if (v && !cov[idx]) terms.push(labels[idx]); });
      if (terms.length) sop = terms.join(" + ");
    }

    document.getElementById("kmapInteractiveMount").innerHTML = `
      <table class="tt-table" style="margin-bottom:10px;">
        <thead><tr><th>A \\ B</th><th>B = 0</th><th>B = 1</th></tr></thead>
        <tbody>
          <tr>
            <th>A = 0</th>
            <td><button class="signal-toggle-btn ${m0 ? "high" : ""}" data-km="0" style="width:100%;padding:8px;">m0 = ${m0}</button></td>
            <td><button class="signal-toggle-btn ${m1 ? "high" : ""}" data-km="1" style="width:100%;padding:8px;">m1 = ${m1}</button></td>
          </tr>
          <tr>
            <th>A = 1</th>
            <td><button class="signal-toggle-btn ${m2 ? "high" : ""}" data-km="2" style="width:100%;padding:8px;">m2 = ${m2}</button></td>
            <td><button class="signal-toggle-btn ${m3 ? "high" : ""}" data-km="3" style="width:100%;padding:8px;">m3 = ${m3}</button></td>
          </tr>
        </tbody>
      </table>
      <div style="padding:10px 12px;border-radius:10px;background:rgba(16,185,129,0.14);border:1px solid rgba(16,185,129,0.35);font-size:0.86rem;">
        <strong>Simplified Equation:</strong> <code style="color:#6ee7b7;">F(A, B) = ${escapeHtml(sop)}</code>
      </div>
    `;
    document.querySelectorAll("[data-km]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.km);
        kmapCells[idx] = kmapCells[idx] ? 0 : 1;
        updateTwosAndKmap();
      });
    });
  }

  // Lab 3: Setup & Hold STA Timing Analyzer + Dynamic SVG Window
  function updateStaCalculator() {
    const Tclk = parseFloat(document.getElementById("slTclk").value);
    const Tcomb = parseFloat(document.getElementById("slTcomb").value);
    const Tcq = parseFloat(document.getElementById("slTcq").value);
    const Tsu = parseFloat(document.getElementById("slTsu").value);
    const Th = parseFloat(document.getElementById("slTh").value);
    const Skew = parseFloat(document.getElementById("slSkew").value);

    document.getElementById("valTclk").textContent = `${Tclk.toFixed(2)} ns`;
    document.getElementById("valTcomb").textContent = `${Tcomb.toFixed(2)} ns`;
    document.getElementById("valTcq").textContent = `${Tcq.toFixed(2)} ns`;
    document.getElementById("valTsu").textContent = `${Tsu.toFixed(2)} ns`;
    document.getElementById("valTh").textContent = `${Th.toFixed(2)} ns`;
    document.getElementById("valSkew").textContent = `${Skew.toFixed(2)} ns`;

    const setupSlack = (Tclk + Skew) - (Tcq + Tcomb + Tsu);
    const holdSlack = (Tcq + Tcomb) - (Th + Skew);
    const minT = Math.max(0.2, Tcq + Tcomb + Tsu - Skew);
    const fMaxMhz = (1000 / minT).toFixed(1);
    const setupPass = setupSlack >= 0;
    const holdPass = holdSlack >= 0;
    const dataRatio = Math.min(96, Math.max(10, Math.round(((Tcq + Tcomb) / Math.max(0.5, Tclk + Skew)) * 75)));

    document.getElementById("staResultsMount").innerHTML = `
      <h4 style="color:var(--cyan);margin-bottom:10px;">Live STA Timing Signoff Report</h4>
      <svg viewBox="0 0 380 78" width="100%" style="margin-bottom:12px;background:#030714;border-radius:10px;border:1px solid #1e3a8a;">
        <path d="M20 34 H55 V12 H150 V34 H285 V12 H360" stroke="#22d3ee" stroke-width="2" fill="none"/>
        <line x1="285" y1="8" x2="285" y2="68" stroke="#f59e0b" stroke-dasharray="3,3"/>
        <rect x="55" y="45" width="${Math.round(dataRatio * 2.3)}" height="16" rx="4" fill="${setupPass && holdPass ? "#10b981" : "#f43f5e"}" fill-opacity="0.75"/>
        <text x="62" y="56" fill="#fff" font-family="monospace" font-size="9">Data Arrival (${(Tcq + Tcomb).toFixed(2)}ns)</text>
      </svg>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px;">
        <div style="padding:12px;border-radius:12px;background:${setupPass ? "rgba(16,185,129,0.14)" : "rgba(244,63,94,0.16)"};border:1px solid ${setupPass ? "#10b981" : "#f43f5e"};">
          <small>Setup Slack</small>
          <div style="font-size:1.3rem;font-weight:800;color:${setupPass ? "#6ee7b7" : "#fda4af"};">${setupSlack >= 0 ? "+" : ""}${setupSlack.toFixed(2)} ns</div>
          <small>${setupPass ? "SETUP MET ✓" : "SETUP VIOLATION ✗"}</small>
        </div>
        <div style="padding:12px;border-radius:12px;background:${holdPass ? "rgba(16,185,129,0.14)" : "rgba(244,63,94,0.16)"};border:1px solid ${holdPass ? "#10b981" : "#f43f5e"};">
          <small>Hold Slack</small>
          <div style="font-size:1.3rem;font-weight:800;color:${holdPass ? "#6ee7b7" : "#fda4af"};">${holdSlack >= 0 ? "+" : ""}${holdSlack.toFixed(2)} ns</div>
          <small>${holdPass ? "HOLD MET ✓" : "HOLD VIOLATION ✗"}</small>
        </div>
      </div>
      <div style="padding:10px 12px;border-radius:10px;background:rgba(15,24,58,0.85);margin-bottom:8px;">
        <strong>Max Clock (F<sub>max</sub>):</strong> <span style="color:var(--cyan);font-weight:700;">${fMaxMhz} MHz</span>
        <small style="color:var(--text-muted);margin-left:8px;">Current: ${(1000 / Tclk).toFixed(1)} MHz</small>
      </div>
      <p style="font-size:0.78rem;color:#cbd5e1;">
        ${!holdPass ? "⚠ Hold fails on the SAME clock edge — slowing down clock will NOT fix silicon hold bugs; add delay buffers!" : !setupPass ? "⚠ Setup fails: increase T_clk or pipeline t_comb!" : "✓ Timing constraints cleanly satisfied."}
      </p>
    `;
  }

  // Lab 4: Verilog Studio + Interactive 101 Moore Sequence Waveform Simulator
  function renderVcdWaveformPreview() {
    const mount = document.getElementById("vcdWaveformPreviewMount");
    // Simulate Moore 101 detector across 8 clock ticks cleanly in browser JS!
    let state = "IDLE";
    const states = [];
    const dets = [];
    waveStream.forEach((bit) => {
      if (state === "IDLE") state = bit ? "S1" : "IDLE";
      else if (state === "S1") state = bit ? "S1" : "S10";
      else if (state === "S10") state = bit ? "S101" : "IDLE";
      else if (state === "S101") state = bit ? "S1" : "S10";
      states.push(state);
      dets.push(state === "S101" ? 1 : 0);
    });

    const stepW = 42;
    const x0 = 72;
    let clkPath = `M${x0} 45`;
    let dinPath = `M${x0} ${waveStream[0] ? 70 : 92}`;
    let detPath = `M${x0} ${dets[0] ? 115 : 137}`;
    for (let i = 0; i < 8; i++) {
      const xs = x0 + i * stepW;
      clkPath += ` H${xs} V25 H${xs + stepW / 2} V45 H${xs + stepW}`;
      const dy = waveStream[i] ? 70 : 92;
      dinPath += ` V${dy} H${xs + stepW}`;
      const oy = dets[i] ? 115 : 137;
      detPath += ` V${oy} H${xs + stepW}`;
    }

    mount.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <h4 style="color:var(--cyan);font-size:0.88rem;">Interactive VCD Timing Waveform (101 Moore FSM)</h4>
        <small style="color:var(--text-muted);font-size:0.72rem;">Click bits below to edit din</small>
      </div>
      <div style="display:flex;gap:5px;margin-bottom:10px;flex-wrap:wrap;">
        ${waveStream.map((b, i) => `<button class="signal-toggle-btn ${b ? "high" : ""}" data-wave-bit="${i}" style="padding:5px 9px;font-size:0.75rem;">C${i}:${b}</button>`).join("")}
      </div>
      <svg viewBox="0 0 420 175" width="100%" style="background:#020510;border-radius:10px;border:1px solid #1e3a8a;">
        <text x="12" y="40" fill="#22d3ee" font-family="monospace" font-size="11">clk</text>
        <path d="${clkPath}" stroke="#22d3ee" stroke-width="2" fill="none"/>
        <text x="12" y="85" fill="#c084fc" font-family="monospace" font-size="11">din</text>
        <path d="${dinPath}" stroke="#c084fc" stroke-width="2.2" fill="none"/>
        <text x="12" y="132" fill="#10b981" font-family="monospace" font-size="11">detect</text>
        <path d="${detPath}" stroke="#10b981" stroke-width="2.4" fill="none"/>
        ${states.map((st, i) => `<text x="${x0 + i * stepW + 8}" y="162" fill="${dets[i] ? "#6ee7b7" : "#94a3b8"}" font-family="monospace" font-size="9">${st}</text>`).join("")}
      </svg>
    `;
    mount.querySelectorAll("[data-wave-bit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.waveBit);
        waveStream[idx] = waveStream[idx] ? 0 : 1;
        renderVcdWaveformPreview();
      });
    });
  }

  function initVerilogStudio() {
    const sel = document.getElementById("verilogProbSelect");
    const desc = document.getElementById("verilogProbDesc");
    const area = document.getElementById("vlsiCodeArea");
    const out = document.getElementById("vlsiSimOut");

    sel.innerHTML = DATA.codingProblems.map((p) => `<option value="${p.id}">#${p.id} [${p.difficulty}] ${escapeHtml(p.title)}</option>`).join("");

    function loadProb() {
      const p = DATA.codingProblems.find((x) => x.id === Number(sel.value)) || DATA.codingProblems[0];
      desc.innerHTML = `<strong>${escapeHtml(p.topic)}:</strong> ${escapeHtml(p.desc)} <span class="pill-dark" style="margin-left:6px;">${escapeHtml(p.sample)}</span>`;
      area.value = p.starter;
      out.textContent = "Loaded Verilog RTL starter. Test Icarus Verilog or explore the live FSM waveform diagram.";
    }
    sel.addEventListener("change", loadProb);
    loadProb();
    renderVcdWaveformPreview();

    document.getElementById("verilogWavePreviewBtn").addEventListener("click", () => {
      renderVcdWaveformPreview();
      showToast("Updated live VCD timing waveform!");
    });

    document.getElementById("verilogRunBackendBtn").addEventListener("click", async () => {
      const p = DATA.codingProblems.find((x) => x.id === Number(sel.value));
      out.textContent = "Contacting VLSI LearnHub Icarus Verilog backend (127.0.0.1:8001)...";
      try {
        const res = await fetch("http://127.0.0.1:8001/api/coding/execute", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ problem_id: p.id, code: area.value, mode: "run" }),
        });
        const data = await res.json();
        if (!data.simulator_available || data.status === "simulator_missing") {
          out.textContent = `[SIMULATOR NOT INSTALLED ON HOST]\n${data.stderr || "Install Icarus Verilog to execute real simulation."}\n\nSetup Steps:\n${(data.setup_instructions || []).join("\n")}`;
        } else {
          out.textContent = `[${(data.status || "").toUpperCase()} in ${data.execution_ms || 0}ms]\n${data.stderr || ""}\n${data.stdout || ""}`;
          if (data.passed) {
            completedCoding.add(p.slug);
            saveSet(CODE_KEY, completedCoding);
            renderKpiAndCertificate();
          }
        }
      } catch (err) {
        out.textContent = `Could not connect to backend Icarus Verilog API (${err.message}).`;
      }
    });

    document.getElementById("verilogMarkSolvedBtn").addEventListener("click", () => {
      const p = DATA.codingProblems.find((x) => x.id === Number(sel.value));
      completedCoding.add(p.slug);
      saveSet(CODE_KEY, completedCoding);
      renderKpiAndCertificate();
      showToast(`Marked "${p.title}" as solved!`);
    });
  }

  function renderSecondaryCards() {
    const careerColors = ["mod-c1", "mod-c2", "mod-c3", "mod-c4", "mod-c5", "mod-c6"];
    document.getElementById("careerPreviewGrid").innerHTML = DATA.careers.slice(0, 6).map((c, idx) => `
      <article class="module-tile ${careerColors[idx % careerColors.length]}" style="cursor:pointer;" onclick="window.location.href='vlsi-career.html?role=${encodeURIComponent(c.slug)}'">
        <div>
          <span class="pill-dark" style="font-size:0.68rem;color:var(--cyan);">${escapeHtml(c.badge)}</span>
          <h3 style="margin:10px 0 6px;font-size:1.02rem;">${escapeHtml(c.title)}</h3>
          <p style="font-size:0.78rem;color:rgba(241,245,249,0.9);margin-bottom:8px;">${escapeHtml(c.desc)}</p>
          <div style="display:flex;gap:5px;flex-wrap:wrap;">
            ${(c.skills || []).slice(0, 3).map((s) => `<span class="pill-dark" style="font-size:0.66rem;">${escapeHtml(s)}</span>`).join("")}
          </div>
        </div>
        <div style="margin-top:10px;">
          <div style="font-size:0.76rem;color:#6ee7b7;font-weight:700;margin-bottom:8px;">${escapeHtml(c.comp)}</div>
          <a href="vlsi-career.html?role=${encodeURIComponent(c.slug)}" class="open-module-glow-btn">Explore Track →</a>
        </div>
      </article>
    `).join("");

    document.getElementById("featuredProjectsGrid").innerHTML = DATA.projects.map((p) => {
      const done = completedProjects.has(p.slug);
      const cls = p.difficulty === "Beginner" ? "mod-c4" : p.difficulty === "Intermediate" ? "mod-c6" : "mod-c2";
      return `
      <article class="module-tile ${cls}" style="cursor:pointer;" onclick="window.location.href='vlsi-project.html?slug=${encodeURIComponent(p.slug)}'">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <span class="pill-dark" style="font-size:0.68rem;">${escapeHtml(p.difficulty)}</span>
            <span class="pill-dark" style="font-size:0.68rem;color:${done ? "#6ee7b7" : "#fde68a"};">${done ? "✓ Built" : escapeHtml(p.category)}</span>
          </div>
          <h3 style="font-size:1.02rem;margin-bottom:6px;">${escapeHtml(p.title)}</h3>
          <p style="font-size:0.78rem;color:rgba(241,245,249,0.9);margin-bottom:10px;">${escapeHtml(p.desc)}</p>
          <div style="display:flex;gap:5px;flex-wrap:wrap;">
            ${(p.concepts || []).map((cn) => `<span class="pill-dark" style="font-size:0.66rem;">${escapeHtml(cn)}</span>`).join("")}
          </div>
        </div>
        <div style="margin-top:12px;">
          <a href="vlsi-project.html?slug=${encodeURIComponent(p.slug)}" class="open-module-glow-btn">Inspect RTL &amp; Build →</a>
        </div>
      </article>`;
    }).join("");

    document.getElementById("vlsiResourcesGrid").innerHTML = DATA.resources.map((r) => `
      <a href="${escapeHtml(r.url)}" target="_blank" rel="noopener" style="padding:11px 12px;border-radius:12px;background:rgba(9,16,44,0.85);border:1px solid var(--border-subtle);display:flex;align-items:center;gap:10px;">
        <i class="${r.icon.includes("fa-brands") ? escapeHtml(r.icon) : "fa-solid " + escapeHtml(r.icon)}" style="color:var(--cyan);font-size:1rem;"></i>
        <div style="min-width:0;">
          <strong style="display:block;font-size:0.82rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(r.title)}</strong>
          <small style="color:var(--text-muted);font-size:0.72rem;">${escapeHtml(r.cat)}</small>
        </div>
      </a>
    `).join("");
  }

  document.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem(THEME_KEY) || "cyber";
    document.body.dataset.theme = savedTheme;
    document.querySelectorAll("[data-theme-set]").forEach((dot) => {
      dot.classList.toggle("active", dot.dataset.themeSet === savedTheme);
      dot.addEventListener("click", () => {
        const t = dot.dataset.themeSet;
        document.body.dataset.theme = t;
        localStorage.setItem(THEME_KEY, t);
        document.querySelectorAll("[data-theme-set]").forEach((d) => d.classList.toggle("active", d === dot));
        showToast(`Switched theme to ${t.toUpperCase()}`);
      });
    });

    const storedName = localStorage.getItem("studentName") || localStorage.getItem("userName");
    if (storedName) document.getElementById("topStudentName").textContent = storedName.split(" ")[0];

    document.getElementById("mobileMenuBtn")?.addEventListener("click", () => {
      document.getElementById("vlsiSidebar").classList.toggle("open");
    });

    document.getElementById("spotPrevBtn").addEventListener("click", () => {
      spotlightIdx = (spotlightIdx - 1 + DATA.spotlight.length) % DATA.spotlight.length;
      renderSpotlight();
    });
    document.getElementById("spotNextBtn").addEventListener("click", () => {
      spotlightIdx = (spotlightIdx + 1) % DATA.spotlight.length;
      renderSpotlight();
    });

    const tabMap = { gates: "labTabGates", kmap: "labTabKmap", sta: "labTabSta", verilog: "labTabVerilog" };
    document.querySelectorAll("[data-lab-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-lab-tab]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        Object.entries(tabMap).forEach(([k, id]) => {
          document.getElementById(id).style.display = k === btn.dataset.labTab ? "block" : "none";
        });
      });
    });

    document.getElementById("toggleABtn").addEventListener("click", () => { inA = inA ? 0 : 1; updateGateSimulator(); });
    document.getElementById("toggleBBtn").addEventListener("click", () => { inB = inB ? 0 : 1; updateGateSimulator(); });
    document.getElementById("gateSelect").addEventListener("change", updateGateSimulator);
    document.getElementById("twosInputNum").addEventListener("input", updateTwosAndKmap);
    ["slTclk", "slTcomb", "slTcq", "slTsu", "slTh", "slSkew"].forEach((id) => {
      document.getElementById(id).addEventListener("input", updateStaCalculator);
    });
    document.getElementById("modLevelFilter").addEventListener("change", () => renderModules(document.getElementById("vlsiGlobalSearch").value));
    document.getElementById("vlsiGlobalSearch").addEventListener("input", (e) => renderModules(e.target.value));

    renderKpiAndCertificate();
    renderRoadmap();
    renderSpotlight();
    renderModules();
    updateGateSimulator();
    updateTwosAndKmap();
    updateStaCalculator();
    initVerilogStudio();
    renderSecondaryCards();
  });
})();
