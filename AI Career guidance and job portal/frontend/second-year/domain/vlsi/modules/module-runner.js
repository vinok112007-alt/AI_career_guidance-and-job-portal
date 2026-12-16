/* =========================================================
   DEDICATED MODULE WEBPAGE ENGINE
   Drives each of the 9 standalone Module HTML pages with
   interactive SVG circuit visuals, MCQs, verified study
   links, Previous/Next module navigation, & cert unlock.
   ========================================================= */
(function () {
  const DATA = window.VLSI_DOMAIN_DATA;
  const MOD_KEY = "vlsiDomain.modules.v1";
  const TOPIC_KEY = "vlsiDomain.topics.v1";
  const THEME_KEY = "vlsiDomain.theme.v1";

  document.body.dataset.theme = localStorage.getItem(THEME_KEY) || "cyber";

  function readSet(k) {
    try { return new Set(JSON.parse(localStorage.getItem(k) || "[]")); }
    catch { return new Set(); }
  }
  function saveSet(k, s) { localStorage.setItem(k, JSON.stringify([...s])); }
  function esc(v) {
    return String(v ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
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

  function diagramSvg(type) {
    const map = {
      logic_gate: `<svg viewBox="0 0 600 175" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="171" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="26" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">UNIVERSAL NAND2 CMOS LOGIC GATE</text><line x1="55" y1="68" x2="145" y2="68" stroke="#22d3ee" stroke-width="3"/><line x1="55" y1="114" x2="145" y2="114" stroke="#22d3ee" stroke-width="3"/><text x="34" y="73" fill="#fff" font-family="monospace" font-size="12">A</text><text x="34" y="119" fill="#fff" font-family="monospace" font-size="12">B</text><path d="M145 50 H205 A38 38 0 0 1 205 132 H145 Z" fill="#172554" stroke="#3b82f6" stroke-width="2.5"/><circle cx="250" cy="91" r="7" fill="#030714" stroke="#22d3ee" stroke-width="2.5"/><line x1="257" y1="91" x2="345" y2="91" stroke="#a855f7" stroke-width="3"/><rect x="345" y="58" width="220" height="66" rx="10" fill="#111a42" stroke="#8b5cf6"/><text x="455" y="88" text-anchor="middle" fill="#e9d5ff" font-family="monospace" font-size="12" font-weight="700">Y = ~(A &amp; B)</text><text x="455" y="108" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="10">4 Transistors in Static CMOS</text></svg>`,
      adder_block: `<svg viewBox="0 0 600 175" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="171" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="26" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">2'S COMPLEMENT ADDER / SUBTRACTOR DATAPATH</text><rect x="175" y="48" width="240" height="100" rx="12" fill="#101b47" stroke="#22d3ee" stroke-width="2"/><text x="295" y="88" text-anchor="middle" fill="#67e8f9" font-family="monospace" font-size="13" font-weight="700">FULL ADDER / ALU</text><text x="295" y="110" text-anchor="middle" fill="#cbd5e1" font-family="monospace" font-size="11">Sum = A ^ (B ^ sub) ^ Cin</text><line x1="75" y1="74" x2="175" y2="74" stroke="#3b82f6" stroke-width="2.5"/><line x1="75" y1="100" x2="175" y2="100" stroke="#3b82f6" stroke-width="2.5"/><line x1="75" y1="126" x2="175" y2="126" stroke="#a855f7" stroke-width="2.5"/><text x="48" y="78" fill="#fff" font-family="monospace" font-size="11">A</text><text x="48" y="104" fill="#fff" font-family="monospace" font-size="11">B</text><text x="36" y="130" fill="#c4b5fd" font-family="monospace" font-size="11">Cin</text><line x1="415" y1="80" x2="520" y2="80" stroke="#10b981" stroke-width="2.5"/><line x1="415" y1="122" x2="520" y2="122" stroke="#f59e0b" stroke-width="2.5"/><text x="530" y="84" fill="#6ee7b7" font-family="monospace" font-size="11">SUM</text><text x="530" y="126" fill="#fcd34d" font-family="monospace" font-size="11">COUT</text></svg>`,
      mux_block: `<svg viewBox="0 0 600 175" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="171" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="26" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">4:1 MULTIPLEXER / FPGA LUT PRIMITIVE</text><polygon points="220,44 360,64 360,130 220,150" fill="#172554" stroke="#22d3ee" stroke-width="2.2"/><text x="290" y="101" text-anchor="middle" fill="#67e8f9" font-family="monospace" font-size="13" font-weight="700">4:1 MUX</text><line x1="120" y1="60" x2="220" y2="60" stroke="#3b82f6" stroke-width="2"/><line x1="120" y1="85" x2="220" y2="85" stroke="#3b82f6" stroke-width="2"/><line x1="120" y1="110" x2="220" y2="110" stroke="#3b82f6" stroke-width="2"/><line x1="120" y1="135" x2="220" y2="135" stroke="#3b82f6" stroke-width="2"/><line x1="290" y1="164" x2="290" y2="140" stroke="#f59e0b" stroke-width="2.2"/><text x="302" y="164" fill="#fcd34d" font-family="monospace" font-size="11">SEL[1:0]</text><line x1="360" y1="97" x2="495" y2="97" stroke="#10b981" stroke-width="3"/><text x="505" y="101" fill="#6ee7b7" font-family="monospace" font-size="12">Y = D[SEL]</text></svg>`,
      flip_flop: `<svg viewBox="0 0 600 175" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="171" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="26" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">POSITIVE-EDGE D FLIP-FLOP / SCAN STORAGE</text><rect x="200" y="45" width="190" height="106" rx="12" fill="#172554" stroke="#8b5cf6" stroke-width="2.2"/><polygon points="200,118 218,127 200,136" fill="none" stroke="#22d3ee" stroke-width="2"/><text x="226" y="80" fill="#fff" font-family="monospace" font-size="12">D</text><text x="226" y="131" fill="#67e8f9" font-family="monospace" font-size="11">CLK</text><text x="364" y="80" fill="#6ee7b7" font-family="monospace" font-size="12">Q</text><text x="295" y="108" text-anchor="middle" fill="#c4b5fd" font-family="monospace" font-size="11">Q &lt;= D @ posedge</text><line x1="100" y1="76" x2="200" y2="76" stroke="#3b82f6" stroke-width="2.5"/><line x1="100" y1="127" x2="200" y2="127" stroke="#22d3ee" stroke-width="2.5"/><line x1="390" y1="76" x2="500" y2="76" stroke="#10b981" stroke-width="2.5"/></svg>`,
      cmos_inverter: `<svg viewBox="0 0 600 175" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="171" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="26" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">STATIC CMOS COMPLEMENTARY SWITCHING NETWORK</text><line x1="150" y1="45" x2="360" y2="45" stroke="#f43f5e" stroke-width="2.5"/><text x="112" y="49" fill="#fda4af" font-family="monospace" font-size="11">VDD</text><rect x="225" y="56" width="60" height="32" rx="6" fill="#4c1d95" stroke="#c084fc"/><text x="255" y="76" text-anchor="middle" fill="#fff" font-family="monospace" font-size="10">PMOS</text><rect x="225" y="108" width="60" height="32" rx="6" fill="#0c4a6e" stroke="#22d3ee"/><text x="255" y="128" text-anchor="middle" fill="#fff" font-family="monospace" font-size="10">NMOS</text><line x1="255" y1="45" x2="255" y2="56" stroke="#94a3b8" stroke-width="2"/><line x1="255" y1="88" x2="255" y2="108" stroke="#94a3b8" stroke-width="2"/><line x1="255" y1="140" x2="255" y2="158" stroke="#94a3b8" stroke-width="2"/><line x1="130" y1="98" x2="225" y2="98" stroke="#3b82f6" stroke-width="2.5"/><text x="95" y="102" fill="#93c5fd" font-family="monospace" font-size="11">Vin</text><line x1="255" y1="98" x2="400" y2="98" stroke="#10b981" stroke-width="2.5"/><text x="410" y="102" fill="#6ee7b7" font-family="monospace" font-size="11">Vout = ~Vin (P = αCV²f)</text></svg>`,
      fsm: `<svg viewBox="0 0 600 175" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="171" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="26" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">MOORE FINITE STATE MACHINE ARCHITECTURE</text><rect x="45" y="64" width="140" height="66" rx="10" fill="#172554" stroke="#3b82f6"/><text x="115" y="95" text-anchor="middle" fill="#93c5fd" font-family="monospace" font-size="11" font-weight="700">NEXT STATE</text><text x="115" y="112" text-anchor="middle" fill="#cbd5e1" font-family="monospace" font-size="9">always @(*)</text><line x1="185" y1="97" x2="230" y2="97" stroke="#22d3ee" stroke-width="2.5"/><rect x="230" y="64" width="140" height="66" rx="10" fill="#1e1b4b" stroke="#a855f7"/><text x="300" y="95" text-anchor="middle" fill="#e9d5ff" font-family="monospace" font-size="11" font-weight="700">STATE FF</text><text x="300" y="112" text-anchor="middle" fill="#cbd5e1" font-family="monospace" font-size="9">posedge clk &lt;=</text><line x1="370" y1="97" x2="415" y2="97" stroke="#10b981" stroke-width="2.5"/><rect x="415" y="64" width="140" height="66" rx="10" fill="#064e3b" stroke="#10b981"/><text x="485" y="95" text-anchor="middle" fill="#6ee7b7" font-family="monospace" font-size="11" font-weight="700">OUTPUT</text><text x="485" y="112" text-anchor="middle" fill="#cbd5e1" font-family="monospace" font-size="9">f(state)</text></svg>`,
      clock_timing: `<svg viewBox="0 0 600 175" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="171" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="26" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">SETUP (t_su) &amp; HOLD (t_h) CLOCK CAPTURE WINDOW</text><path d="M50 115 H135 V62 H240 V115 H360 V62 H475 V115 H555" stroke="#22d3ee" stroke-width="2.5" fill="none"/><line x1="240" y1="48" x2="240" y2="155" stroke="#f59e0b" stroke-dasharray="4,3"/><rect x="195" y="126" width="45" height="22" rx="4" fill="#1e3a8a" stroke="#60a5fa"/><text x="217" y="141" text-anchor="middle" fill="#fff" font-family="monospace" font-size="10">t_su</text><rect x="240" y="126" width="45" height="22" rx="4" fill="#581c87" stroke="#c084fc"/><text x="262" y="141" text-anchor="middle" fill="#fff" font-family="monospace" font-size="10">t_h</text><text x="430" y="144" fill="#6ee7b7" font-family="monospace" font-size="11">F_max = 1 / T_min</text></svg>`,
      cpu_datapath: `<svg viewBox="0 0 600 175" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="171" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="26" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">RISC DATAPATH + CONTROL PARTITION</text><rect x="40" y="56" width="110" height="80" rx="10" fill="#172554" stroke="#22d3ee"/><text x="95" y="100" text-anchor="middle" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">PC + IMEM</text><line x1="150" y1="96" x2="185" y2="96" stroke="#3b82f6" stroke-width="2.5"/><rect x="185" y="56" width="110" height="80" rx="10" fill="#1e1b4b" stroke="#8b5cf6"/><text x="240" y="100" text-anchor="middle" fill="#c4b5fd" font-family="monospace" font-size="11" font-weight="700">REG FILE</text><line x1="295" y1="96" x2="330" y2="96" stroke="#22d3ee" stroke-width="2.5"/><rect x="330" y="56" width="110" height="80" rx="10" fill="#064e3b" stroke="#10b981"/><text x="385" y="100" text-anchor="middle" fill="#6ee7b7" font-family="monospace" font-size="11" font-weight="700">ALU</text><line x1="440" y1="96" x2="475" y2="96" stroke="#f59e0b" stroke-width="2.5"/><rect x="475" y="56" width="95" height="80" rx="10" fill="#451a03" stroke="#f59e0b"/><text x="522" y="100" text-anchor="middle" fill="#fde68a" font-family="monospace" font-size="11" font-weight="700">SRAM / WB</text></svg>`,
    };
    return `<div style="background:#030714;border:1px solid rgba(34,211,238,0.28);border-radius:14px;padding:12px;margin:14px 0;text-align:center;">${map[type] || map.cpu_datapath}</div>`;
  }

  function initModulePage(moduleId) {
    const modIndex = DATA.modules.findIndex((m) => m.id === moduleId);
    const mod = modIndex >= 0 ? DATA.modules[modIndex] : DATA.modules[0];
    const prevMod = modIndex > 0 ? DATA.modules[modIndex - 1] : null;
    const nextMod = modIndex < DATA.modules.length - 1 ? DATA.modules[modIndex + 1] : null;
    let activeTopicIdx = 0;

    document.title = `Module ${mod.num}: ${mod.title} | VLSI 2nd-Year Hub`;

    function updateDoneBtn() {
      const s = readSet(MOD_KEY);
      const done = s.has(mod.id);
      const btn = document.getElementById("completeModuleBtn");
      btn.innerHTML = done
        ? `<i class="fa-solid fa-check-double"></i> Completed (${s.size}/${DATA.modules.length} Done)`
        : `<i class="fa-solid fa-circle-check"></i> Mark Module Completed`;
    }

    function renderTopic() {
      const t = mod.topics[activeTopicIdx];
      const topicDoneSet = readSet(TOPIC_KEY);
      const topicKey = `${mod.id}:${activeTopicIdx}`;

      document.querySelectorAll("[data-topic-idx]").forEach((b, idx) => {
        const isCurrent = idx === activeTopicIdx;
        b.style.borderColor = isCurrent ? "var(--cyan)" : "var(--border-subtle)";
        b.style.background = isCurrent ? "rgba(34,211,238,0.18)" : "rgba(9,16,44,0.85)";
      });

      const mcq = t.mcq;
      document.getElementById("topicDetailMount").innerHTML = `
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">
          <span class="pill-dark" style="color:var(--cyan);">Topic ${activeTopicIdx + 1} of ${mod.topics.length}</span>
          <div style="display:flex;gap:8px;align-items:center;">
            <span class="pill-dark" style="color:#c4b5fd;">${esc(mod.stageTag)} • ${esc(mod.level)}</span>
            <button id="markTopicReadBtn" class="pill-dark" style="cursor:pointer;color:${topicDoneSet.has(topicKey) ? "#6ee7b7" : "#fff"};border-color:${topicDoneSet.has(topicKey) ? "#10b981" : "var(--border-subtle)"};">
              ${topicDoneSet.has(topicKey) ? "✓ Topic Read" : "Mark Topic Read"}
            </button>
          </div>
        </div>

        <h2 style="font-size:1.55rem;margin-bottom:10px;">${esc(t.name)}</h2>
        ${diagramSvg(t.diagram)}
        <p style="font-size:0.97rem;color:#e2e8f0;line-height:1.72;margin-bottom:16px;">${esc(t.note)}</p>

        <div style="padding:14px;border-radius:12px;background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.35);margin-bottom:16px;">
          <strong style="color:#6ee7b7;"><i class="fa-solid fa-microchip"></i> Real Chip &amp; Industry Application:</strong>
          <p style="margin-top:4px;font-size:0.9rem;color:#ecfdf5;">${esc(t.example)}</p>
        </div>

        <div style="padding:14px;border-radius:12px;background:rgba(8,14,38,0.88);border:1px solid var(--border-subtle);margin-bottom:16px;">
          <h4 style="color:var(--cyan);margin-bottom:8px;">2nd-Year Practice Problems</h4>
          <ul style="padding-left:20px;font-size:0.88rem;color:#cbd5e1;">
            ${t.pq.map((q) => `<li style="margin-bottom:4px;">${esc(q)}</li>`).join("")}
          </ul>
        </div>

        <div style="padding:16px;border-radius:12px;background:rgba(15,24,58,0.88);border:1px solid rgba(168,85,247,0.35);margin-bottom:16px;">
          <h4 style="color:#c4b5fd;margin-bottom:8px;">Interactive Concept Check MCQ</h4>
          <p style="font-weight:600;margin-bottom:10px;">${esc(mcq.q)}</p>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${mcq.opts.map((opt, oi) => `
              <button class="side-link mcq-opt-btn" data-oi="${oi}" style="border:1px solid var(--border-subtle);background:rgba(8,13,34,0.85);">
                <span class="pill-dark">${String.fromCharCode(65 + oi)}</span>
                <span>${esc(opt)}</span>
              </button>
            `).join("")}
          </div>
          <div id="mcqResultBox" style="display:none;margin-top:10px;padding:10px 12px;border-radius:10px;font-size:0.86rem;"></div>
        </div>

        <div style="padding:14px;border-radius:12px;background:rgba(8,14,38,0.88);border:1px solid var(--border-subtle);">
          <h4 style="color:var(--amber);margin-bottom:8px;">Verified Online Study Resources</h4>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            ${(mod.refs || []).map((r) => `
              <a href="${esc(r.url)}" target="_blank" rel="noopener" class="btn-outline-cyber" style="padding:6px 12px;font-size:0.78rem;">
                <i class="fa-solid fa-arrow-up-right-from-square"></i> ${esc(r.title)}
              </a>
            `).join("")}
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;margin-top:18px;padding-top:14px;border-top:1px solid var(--border-subtle);">
          <button id="prevTopicBtn" class="btn-outline-cyber" style="padding:7px 14px;font-size:0.8rem;" ${activeTopicIdx === 0 ? "disabled" : ""}>← Previous Topic</button>
          <button id="nextTopicBtn" class="btn-glow-primary" style="padding:7px 14px;font-size:0.8rem;" ${activeTopicIdx >= mod.topics.length - 1 ? "disabled" : ""}>Next Topic →</button>
        </div>
      `;

      document.getElementById("markTopicReadBtn")?.addEventListener("click", () => {
        const s = readSet(TOPIC_KEY);
        if (s.has(topicKey)) s.delete(topicKey); else s.add(topicKey);
        saveSet(TOPIC_KEY, s);
        renderTopicList();
        renderTopic();
      });

      document.querySelectorAll(".mcq-opt-btn").forEach((b) => {
        b.addEventListener("click", () => {
          const ok = Number(b.dataset.oi) === mcq.ans;
          const rb = document.getElementById("mcqResultBox");
          rb.style.display = "block";
          rb.style.background = ok ? "rgba(16,185,129,0.18)" : "rgba(245,158,11,0.18)";
          rb.style.border = `1px solid ${ok ? "#10b981" : "#f59e0b"}`;
          rb.innerHTML = `<strong>${ok ? "✓ Correct!" : "Review hint:"}</strong> ${esc(mcq.exp)}`;
        });
      });

      document.getElementById("prevTopicBtn")?.addEventListener("click", () => {
        if (activeTopicIdx > 0) { activeTopicIdx--; renderTopic(); }
      });
      document.getElementById("nextTopicBtn")?.addEventListener("click", () => {
        if (activeTopicIdx < mod.topics.length - 1) { activeTopicIdx++; renderTopic(); }
      });
    }

    function renderTopicList() {
      const topicDone = readSet(TOPIC_KEY);
      document.getElementById("topicListMount").innerHTML = mod.topics.map((t, i) => `
        <button class="side-link" data-topic-idx="${i}" style="border:1px solid var(--border-subtle);">
          <span>${i + 1}. ${esc(t.name)}</span>
          ${topicDone.has(`${mod.id}:${i}`) ? `<span style="margin-left:auto;color:#6ee7b7;">✓</span>` : ""}
        </button>
      `).join("");
      document.querySelectorAll("[data-topic-idx]").forEach((b) => {
        b.addEventListener("click", () => { activeTopicIdx = Number(b.dataset.topicIdx); renderTopic(); });
      });
    }

    document.getElementById("modNavPill").textContent = `Module ${mod.num} • ${mod.stageTag}`;
    document.getElementById("modHeroCard").innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
        <div>
          <span class="pill-dark" style="color:var(--cyan);">2nd-Year VLSI Path • Module ${mod.num} of 9 • ${esc(mod.duration)}</span>
          <h1 style="margin:8px 0 6px;font-size:1.85rem;">${esc(mod.title)}</h1>
          <p style="color:var(--text-muted);font-size:0.94rem;margin-bottom:8px;">${esc(mod.overview)}</p>
          <div style="font-size:0.84rem;color:#a5f3fc;"><strong>Silicon Context:</strong> ${esc(mod.realWorld)}</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${prevMod ? `<a href="${esc(prevMod.id)}.html" class="btn-outline-cyber" style="padding:7px 12px;font-size:0.78rem;">← Mod ${prevMod.num}</a>` : ""}
          ${nextMod ? `<a href="${esc(nextMod.id)}.html" class="btn-glow-primary" style="padding:7px 12px;font-size:0.78rem;">Mod ${nextMod.num} →</a>` : ""}
        </div>
      </div>
    `;

    document.getElementById("completeModuleBtn").addEventListener("click", () => {
      const s = readSet(MOD_KEY);
      if (s.has(mod.id)) s.delete(mod.id); else s.add(mod.id);
      saveSet(MOD_KEY, s);
      updateDoneBtn();
      showToast(s.has(mod.id) ? `Completed Module ${mod.num}! (${s.size}/${DATA.modules.length} toward VLSI Certificate)` : "Module unmarked.");
    });

    updateDoneBtn();
    renderTopicList();
    renderTopic();
  }

  window.VLSI_MODULE_RUNNER = { initModulePage };
})();

