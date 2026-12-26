/**
 * ============================================================================
 * EV POWER & ELECTRONICS — 3RD & 4TH YEAR ADVANCED HUB + MODULE CONTROLLER
 * Preserves 2nd-Year EV Theme, 3D Holographic SVG Cards, 3D PMSM Motor & BMS
 * Labs while upgrading Explore Modules, Matched Learning Roadmap, Expanded
 * Real-Time Projects, Internships, 4th-Year Referrals & 105+ Mock Questions.
 * ============================================================================
 */
(function () {
  const _EV_HOST = window.location.port === "8000" ? window.location.origin : (["127.0.0.1", "localhost", ""].includes(window.location.hostname) ? "http://127.0.0.1:8000" : "https://ai-career-guidance-and-job-portal-1.onrender.com");
  const EV_API_BASE = `${_EV_HOST}/api/ev`;
  const ASSET_BASE = "../../../second-year/domain/ev/assets";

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
    const colors = ["#22c55e", "#22d3ee", "#a855f7", "#fbbf24", "#ec4899"];
    const rect = anchor ? anchor.getBoundingClientRect() : { left: window.innerWidth / 2, top: 220, width: 40, height: 20 };
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    for (let i = 0; i < 32; i++) {
      const p = document.createElement("span");
      const a = (Math.PI * 2 * i) / 32 + (Math.random() - 0.5) * 0.4;
      const d = 55 + Math.random() * 145;
      p.style.cssText = `position:fixed;left:${cx}px;top:${cy}px;width:6px;height:6px;background:${colors[i % colors.length]};border-radius:2px;pointer-events:none;z-index:99999;transition:transform .85s cubic-bezier(.16,1,.3,1),opacity .85s ease;`;
      document.body.appendChild(p);
      requestAnimationFrame(() => {
        p.style.transform = `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d + 50}px) rotate(${Math.random() * 480}deg)`;
        p.style.opacity = "0";
      });
      setTimeout(() => p.remove(), 900);
    }
  }

  function injectExtraStyles() {
    if (document.getElementById("evAdvExtraStyles")) return;
    const st = document.createElement("style");
    st.id = "evAdvExtraStyles";
    st.textContent = `
      .ev-adv-cards-grid {
        display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; margin-top: 14px;
      }
      @media (max-width: 1120px) { .ev-adv-cards-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      @media (max-width: 720px)  { .ev-adv-cards-grid { grid-template-columns: 1fr; } }
      .ev-adv-card {
        background: rgba(8, 16, 44, 0.85);
        border: 1px solid rgba(34, 197, 94, 0.28);
        border-radius: 16px; padding: 16px;
        display: flex; flex-direction: column; justify-content: space-between; gap: 10px;
        transition: transform .22s ease, border-color .22s ease, box-shadow .22s ease;
      }
      .ev-adv-card:hover { transform: translateY(-4px); border-color: #22d3ee; box-shadow: 0 12px 28px rgba(34, 197, 94, 0.14); }
      body.theme-light .ev-adv-card { background: rgba(255, 255, 255, 0.94); border-color: rgba(37, 99, 235, 0.2); color: #0f172a; }
      body.theme-light .dm105-section { background: rgba(255, 255, 255, 0.96) !important; color: #0f172a !important; }
      body.theme-light .dm105-card { background: #f8fafc !important; border-color: rgba(15, 23, 42, 0.14) !important; }
      body.theme-light .dm105-head h2, body.theme-light .dm105-q { color: #0f172a !important; }
      body.theme-light .dm105-ans { background: #e2e8f0 !important; color: #1e293b !important; }
    `;
    document.head.appendChild(st);
  }

  /* ==================== 3D SVG ARTWORK + HOLOGRAPHIC TILT ==================== */
  function getEvRoadmap3DSvg(stage) {
    const svgs = {
      1: `<svg viewBox="0 0 64 64" class="svg-3d-art" aria-hidden="true">
        <defs><linearGradient id="evRm1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#1d4ed8"/></linearGradient></defs>
        <rect x="8" y="8" width="48" height="48" rx="14" fill="rgba(15,35,90,0.65)" stroke="#38bdf8" stroke-width="1.5"/>
        <ellipse cx="32" cy="21" rx="13" ry="5" fill="#60a5fa"/><path d="M19 21 v22 a13 5 0 0 0 26 0 v-22" fill="url(#evRm1)" stroke="#93c5fd" stroke-width="1.2"/>
        <path d="M33 25 L26 35 H32 L29 44 L39 33 H33 Z" fill="#fde047" stroke="#fff" stroke-width="0.7"/>
      </svg>`,
      2: `<svg viewBox="0 0 64 64" class="svg-3d-art" aria-hidden="true">
        <rect x="8" y="8" width="48" height="48" rx="14" fill="rgba(30,27,75,0.65)" stroke="#818cf8" stroke-width="1.5"/>
        <rect x="19" y="19" width="26" height="26" rx="5" fill="#4338ca" stroke="#a5b4fc" stroke-width="1.5"/>
        <rect x="24" y="24" width="16" height="16" rx="3" fill="#0f172a" stroke="#22d3ee" stroke-width="1.2"/>
        <path d="M27 34 L31 28 L35 34 L38 29" fill="none" stroke="#4ade80" stroke-width="2" stroke-linecap="round"/>
      </svg>`,
      3: `<svg viewBox="0 0 64 64" class="svg-3d-art" aria-hidden="true">
        <rect x="8" y="8" width="48" height="48" rx="14" fill="rgba(6,48,38,0.65)" stroke="#34d399" stroke-width="1.5"/>
        <rect x="26" y="13" width="12" height="5" rx="2" fill="#86efac"/>
        <rect x="20" y="18" width="24" height="32" rx="5" fill="#059669" stroke="#34d399" stroke-width="1.8"/>
        <path d="M33 24 L27 34 H32 L29 43 L38 32 H33 Z" fill="#fef08a"/>
      </svg>`,
      4: `<svg viewBox="0 0 64 64" class="svg-3d-art" aria-hidden="true">
        <rect x="8" y="8" width="48" height="48" rx="14" fill="rgba(8,40,68,0.68)" stroke="#22d3ee" stroke-width="1.5"/>
        <rect x="17" y="21" width="26" height="22" rx="6" fill="#0284c7" stroke="#a5f3fc" stroke-width="1.4"/>
        <line x1="23" y1="24" x2="23" y2="40" stroke="#083344" stroke-width="2"/><line x1="30" y1="24" x2="30" y2="40" stroke="#083344" stroke-width="2"/><line x1="37" y1="24" x2="37" y2="40" stroke="#083344" stroke-width="2"/>
        <rect x="43" y="29" width="9" height="6" rx="2" fill="#e0f2fe"/>
      </svg>`,
      5: `<svg viewBox="0 0 64 64" class="svg-3d-art" aria-hidden="true">
        <rect x="8" y="8" width="48" height="48" rx="14" fill="rgba(12,35,74,0.68)" stroke="#38bdf8" stroke-width="1.5"/>
        <path d="M13 38 L16 30 L24 23 H39 L47 30 L51 34 V39 H13 Z" fill="#22d3ee" stroke="#e0f2fe" stroke-width="1.3" stroke-linejoin="round"/>
        <circle cx="22" cy="40" r="5" fill="#0f172a" stroke="#4ade80" stroke-width="2"/>
        <circle cx="43" cy="40" r="5" fill="#0f172a" stroke="#4ade80" stroke-width="2"/>
      </svg>`,
      6: `<svg viewBox="0 0 64 64" class="svg-3d-art" aria-hidden="true">
        <rect x="8" y="8" width="48" height="48" rx="14" fill="rgba(6,52,40,0.68)" stroke="#4ade80" stroke-width="1.5"/>
        <path d="M14 40 L17 32 L24 26 H38 L45 32 L49 36 V40 H14 Z" fill="#14b8a6" stroke="#bbf7d0" stroke-width="1.2"/>
        <path d="M40 14 C46 14 50 18 50 23 C45 24 40 21 40 14 Z" fill="#a3e635" stroke="#fff" stroke-width="0.8"/>
        <circle cx="22" cy="41" r="4.5" fill="#0f172a" stroke="#a3e635" stroke-width="2"/><circle cx="42" cy="41" r="4.5" fill="#0f172a" stroke="#a3e635" stroke-width="2"/>
      </svg>`
    };
    return svgs[stage] || svgs[1];
  }

  function getEvModule3DSvg(svgId) {
    const svgs = {
      "circuit-analysis": `<svg viewBox="0 0 72 72" class="mod-3d-svg" aria-hidden="true"><rect x="10" y="14" width="52" height="44" rx="10" fill="rgba(8,28,68,0.75)" stroke="#67e8f9" stroke-width="2"/><path d="M16 36 H25 L29 25 L35 45 L40 31 L44 36 H56" fill="none" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/><circle cx="20" cy="22" r="3" fill="#4ade80"/><circle cx="52" cy="50" r="3" fill="#38bdf8"/></svg>`,
      "power-electronics": `<svg viewBox="0 0 72 72" class="mod-3d-svg" aria-hidden="true"><rect x="16" y="16" width="40" height="40" rx="10" fill="rgba(46,16,101,0.8)" stroke="#e9d5ff" stroke-width="2"/><circle cx="36" cy="36" r="13" fill="none" stroke="#38bdf8" stroke-width="4" stroke-dasharray="6 4"/><circle cx="36" cy="36" r="6" fill="#c084fc"/><path d="M36 9 V16 M36 56 V63 M9 36 H16 M56 36 H63" stroke="#a5f3fc" stroke-width="3"/></svg>`,
      "electric-machines": `<svg viewBox="0 0 72 72" class="mod-3d-svg" aria-hidden="true"><rect x="13" y="20" width="38" height="32" rx="8" fill="#10b981" stroke="#ecfccb" stroke-width="2"/><rect x="51" y="30" width="11" height="12" rx="3" fill="#e2e8f0" stroke="#064e3b" stroke-width="1.5"/><line x1="20" y1="24" x2="20" y2="48" stroke="#064e3b" stroke-width="2.5"/><line x1="28" y1="24" x2="28" y2="48" stroke="#064e3b" stroke-width="2.5"/><line x1="36" y1="24" x2="36" y2="48" stroke="#064e3b" stroke-width="2.5"/></svg>`,
      "battery-bms": `<svg viewBox="0 0 72 72" class="mod-3d-svg" aria-hidden="true"><rect x="24" y="11" width="24" height="6" rx="2" fill="#fef08a"/><rect x="16" y="17" width="40" height="44" rx="8" fill="rgba(67,20,7,0.78)" stroke="#fed7aa" stroke-width="2"/><rect x="21" y="23" width="30" height="8" rx="3" fill="#4ade80"/><rect x="21" y="34" width="30" height="8" rx="3" fill="#f59e0b"/><rect x="21" y="45" width="30" height="8" rx="3" fill="#fb923c"/><path d="M38 22 L30 37 H36 L33 52 L44 35 H37 Z" fill="#fff"/></svg>`,
      "ev-control-systems": `<svg viewBox="0 0 72 72" class="mod-3d-svg" aria-hidden="true"><path d="M12 44 L16 33 L26 24 H45 L55 33 L60 39 V46 H12 Z" fill="#38bdf8" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/><circle cx="24" cy="48" r="7" fill="#0f172a" stroke="#67e8f9" stroke-width="2.5"/><circle cx="49" cy="48" r="7" fill="#0f172a" stroke="#67e8f9" stroke-width="2.5"/></svg>`,
      "hybrid-powertrains": `<svg viewBox="0 0 72 72" class="mod-3d-svg" aria-hidden="true"><path d="M12 45 L16 34 L25 26 H44 L54 34 L59 40 V46 H12 Z" fill="#c084fc" stroke="#fdf2f8" stroke-width="1.8"/><circle cx="24" cy="48" r="6.5" fill="#0f172a" stroke="#f9a8d4" stroke-width="2.2"/><circle cx="48" cy="48" r="6.5" fill="#0f172a" stroke="#4ade80" stroke-width="2.2"/><path d="M35 28 L31 35 H35 L33 41 L40 33 H36 Z" fill="#fef08a"/></svg>`
    };
    return svgs[svgId] || svgs["power-electronics"];
  }

  function bindTiltCards(container) {
    if (!container) return;
    container.querySelectorAll(".ev-rm-card, .ev-mod-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--rx", `${((0.5 - y) * 14).toFixed(2)}deg`);
        card.style.setProperty("--ry", `${((x - 0.5) * 14).toFixed(2)}deg`);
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

  function startParticles(canvasId, count, heroMode, labels) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const colors = ["#22c55e", "#22d3ee", "#818cf8", "#facc15", "#e879f9"];
    let w = 0, h = 0;
    function resize() {
      if (heroMode && canvas.parentElement) {
        w = canvas.width = canvas.parentElement.clientWidth || 960;
        h = canvas.height = canvas.parentElement.clientHeight || 260;
      } else { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }
    }
    resize(); window.addEventListener("resize", resize);
    const pts = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * (heroMode ? 0.55 : 0.45),
      vy: (heroMode ? (Math.random() - 0.5) * 0.45 : -0.25 - Math.random() * 0.35),
      r: heroMode ? 1.8 + Math.random() * 2.4 : 2.0 + Math.random() * 2.2,
      text: labels && idx % 4 === 0 ? labels[idx % labels.length] : null,
      color: colors[idx % colors.length], alpha: 0.45 + Math.random() * 0.45
    }));
    function tick() {
      ctx.clearRect(0, 0, w, h);
      pts.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy;
        if (p.y < -15) { p.y = h + 15; p.x = Math.random() * w; }
        if (p.y > h + 15) { p.y = -15; p.x = Math.random() * w; }
        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          if (Math.hypot(p.x - q.x, p.y - q.y) < (heroMode ? 90 : 110)) {
            ctx.strokeStyle = heroMode ? "rgba(74, 222, 128, 0.16)" : "rgba(56, 189, 248, 0.11)";
            ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        ctx.save(); ctx.globalAlpha = p.alpha; ctx.fillStyle = p.color; ctx.shadowColor = p.color; ctx.shadowBlur = 9;
        if (p.text) { ctx.font = "700 11px 'Fira Code', monospace"; ctx.fillText(p.text, p.x, p.y); }
        else { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); }
        ctx.restore();
      });
      requestAnimationFrame(tick);
    }
    tick();
  }

  /* ==================== 3D PMSM MOTOR, BUCK, BMS & RANGE LABS ==================== */
  function initEvSimLabs() {
    document.querySelectorAll(".sim-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".sim-tab").forEach((b) => b.classList.remove("active"));
        document.querySelectorAll(".sim-pane").forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(`sim-${btn.dataset.sim}`)?.classList.add("active");
      });
    });

    // 3D Motor
    let yaw = 0.45, pitch = 0.35, rotorAngle = 0, dragging = false, lx = 0, ly = 0;
    const mc = document.getElementById("ev3dMotorCanvas");
    if (mc) {
      mc.addEventListener("mousedown", (e) => { dragging = true; lx = e.clientX; ly = e.clientY; });
      window.addEventListener("mouseup", () => { dragging = false; });
      window.addEventListener("mousemove", (e) => {
        if (!dragging) return;
        yaw += (e.clientX - lx) * 0.01;
        pitch = Math.max(-0.8, Math.min(0.9, pitch + (e.clientY - ly) * 0.008));
        lx = e.clientX; ly = e.clientY;
      });
      function drawMotor() {
        const ctx = mc.getContext("2d"), w = mc.width, h = mc.height;
        const vdc = Number(document.getElementById("evVdc")?.value || 400);
        const iq = Number(document.getElementById("evIq")?.value || 120);
        const rpm = Number(document.getElementById("evRpm")?.value || 2400);
        if (document.getElementById("valVdc")) document.getElementById("valVdc").textContent = `${vdc} V`;
        if (document.getElementById("valIq")) document.getElementById("valIq").textContent = `${iq} A`;
        if (document.getElementById("valRpm")) document.getElementById("valRpm").textContent = `${rpm} RPM`;
        const torque = Math.round(iq * 1.4), kw = ((torque * rpm) / 9550).toFixed(1);
        if (document.getElementById("outTorque")) document.getElementById("outTorque").textContent = `${torque} N·m`;
        if (document.getElementById("outKw")) document.getElementById("outKw").textContent = `${kw} kW`;
        if (document.getElementById("outBemf")) document.getElementById("outBemf").textContent = rpm * 0.085 < vdc * 0.85 ? "Linear FOC" : "Flux Weaken";

        ctx.clearRect(0, 0, w, h);
        rotorAngle += rpm * 0.00004;
        const cx = w / 2, cy = h / 2, rOut = 108, rIn = 66;
        for (let z = -34; z <= 34; z += 17) {
          const sx = cx + z * Math.sin(yaw) * 0.9, sy = cy + z * Math.sin(pitch) * 0.5;
          ctx.strokeStyle = z === 34 ? "#38bdf8" : "rgba(56, 189, 248, 0.3)";
          ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(sx, sy, rOut, 0, Math.PI * 2); ctx.stroke();
        }
        for (let p = 0; p < 8; p++) {
          const a = rotorAngle + (Math.PI * 2 * p) / 8;
          ctx.fillStyle = p % 2 === 0 ? "#22c55e" : "#ec4899";
          ctx.beginPath(); ctx.arc(cx + Math.cos(a) * (rIn - 12), cy + Math.sin(a) * (rIn - 12), 11, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.arc(cx, cy, 20, 0, Math.PI * 2); ctx.fill();
        requestAnimationFrame(drawMotor);
      }
      drawMotor();
    }

    // Buck Scope
    function drawBuck() {
      const c = document.getElementById("buckScopeCanvas");
      if (!c) return;
      const vin = Number(document.getElementById("convVin")?.value || 48);
      const d = Number(document.getElementById("convDuty")?.value || 25);
      const f = Number(document.getElementById("convFreq")?.value || 100);
      document.getElementById("valVin").textContent = `${vin} V`;
      document.getElementById("valDuty").textContent = `${d}%`;
      document.getElementById("valFreq").textContent = `${f} kHz`;
      document.getElementById("outVout").textContent = `${((vin * d) / 100).toFixed(1)} V`;
      document.getElementById("outEff").textContent = `${(96.5 - f * 0.014).toFixed(1)}%`;
      document.getElementById("outPeriod").textContent = `${(1000 / f).toFixed(1)} µs`;

      const ctx = c.getContext("2d"), w = c.width, h = c.height;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = "#22d3ee"; ctx.lineWidth = 3; ctx.beginPath();
      const cycles = 4, cyW = (w - 40) / cycles;
      for (let i = 0; i < cycles; i++) {
        const x0 = 20 + i * cyW, xHigh = x0 + cyW * (d / 100);
        if (i === 0) ctx.moveTo(x0, 220);
        ctx.lineTo(x0, 75); ctx.lineTo(xHigh, 75); ctx.lineTo(xHigh, 220); ctx.lineTo(x0 + cyW, 220);
      }
      ctx.stroke();
    }
    ["convVin", "convDuty", "convFreq"].forEach((id) => document.getElementById(id)?.addEventListener("input", drawBuck));
    drawBuck();

    // 96S Smart BMS
    let cells = [4.14, 4.08, 4.16, 4.05];
    function renderBms() {
      const wrap = document.getElementById("bmsCellBars");
      if (!wrap) return;
      const minV = Math.min(...cells), maxV = Math.max(...cells), delta = Math.round((maxV - minV) * 1000);
      wrap.innerHTML = cells.map((v, idx) => {
        const bleed = v - minV > 0.02;
        return `<div class="bms-bar-item">
          <div style="display:flex;justify-content:space-between;font-size:12px;"><span>Cell #${idx + 1} ${bleed ? '<em style="color:#f59e0b;">(Balancing)</em>' : ""}</span><strong>${v.toFixed(3)} V</strong></div>
          <div class="bms-track"><span style="width:${Math.round(((v - 3.0) / 1.25) * 100)}%;background:${bleed ? "#f59e0b" : "#22c55e"};"></span></div>
        </div>`;
      }).join("");
      document.getElementById("bmsPackV").textContent = `${cells.reduce((a, b) => a + b, 0).toFixed(2)} V`;
      document.getElementById("bmsDelta").textContent = `${delta} mV`;
      document.getElementById("bmsStatus").textContent = delta <= 20 ? "Balanced (<20mV)" : "Balancing Needed";
    }
    window.stepBmsBalance = () => {
      const minV = Math.min(...cells);
      cells = cells.map((v) => (v - minV > 0.02 ? Number((v - 0.018).toFixed(3)) : v));
      renderBms();
    };
    window.resetBmsCells = () => { cells = [4.14, 4.08, 4.16, 4.05]; renderBms(); };
    renderBms();

    // Drive-Cycle Range
    function calcRange() {
      if (!document.getElementById("evKwh")) return;
      const kwh = Number(document.getElementById("evKwh").value);
      const vkmh = Number(document.getElementById("evSpeed").value);
      const grade = Number(document.getElementById("evGrade").value);
      document.getElementById("valKwh").textContent = `${kwh} kWh`;
      document.getElementById("valSpeed").textContent = `${vkmh} km/h`;
      document.getElementById("valGrade").textContent = `${grade}%`;
      const vms = vkmh / 3.6;
      const force = 1650 * 9.81 * (0.011 + grade / 100) + 0.5 * 1.22 * 0.24 * 2.3 * vms * vms;
      const kw = Math.max(3.0, (force * vms) / (1000 * 0.89));
      const whKm = Math.round((kw * 1000) / vkmh);
      document.getElementById("outRoadKw").textContent = `${kw.toFixed(1)} kW`;
      document.getElementById("outWhKm").textContent = `${whKm} Wh/km`;
      document.getElementById("outRangeKm").textContent = `${Math.round((kwh * 1000) / whKm)} km`;
    }
    ["evKwh", "evSpeed", "evGrade"].forEach((id) => document.getElementById(id)?.addEventListener("input", calcRange));
    calcRange();
  }

  /* ==================== MAIN EV HUB CONTROLLER ==================== */
  window.initEvAdvancedHub = function ({ yearMode = "3rd" } = {}) {
    injectExtraStyles();
    const advRoot = window.EV_ADV_DATA;
    const baseData = window.EV_DOMAIN_DATA || {};
    if (!advRoot) return;

    const isFourth = yearMode === "4th";
    const yrTag = isFourth ? "4th" : "3rd";
    const adv = isFourth ? advRoot.year4th : advRoot.year3rd;

    const modKey = `ev.${yrTag}.modules.v1`;
    const internKey = `ev.${yrTag}.internships.v1`;
    const projKey = `ev.${yrTag}.projects.v1`;

    // Theme switching identical to 2nd Year EV
    const savedTheme = localStorage.getItem("evDomain.theme.v1") || "cyber";
    function applyTheme(t) {
      const valid = ["cyber", "eco", "light"].includes(t) ? t : "cyber";
      document.body.classList.remove("theme-cyber", "theme-eco", "theme-light");
      document.body.classList.add(`theme-${valid}`);
      localStorage.setItem("evDomain.theme.v1", valid);
      document.querySelectorAll("[data-theme-choice]").forEach((b) => b.classList.toggle("active", b.dataset.themeChoice === valid));
    }
    applyTheme(savedTheme);
    document.querySelectorAll("[data-theme-choice]").forEach((b) => b.addEventListener("click", () => applyTheme(b.dataset.themeChoice)));

    startParticles("evParticlesCanvas", 34, false, null);
    startParticles("evHeroParticlesCanvas", 22, true, ["SiC 800V", "FOC", "EKF SoC", "CAN-FD", "HIL", "V2G"]);

    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");
    document.getElementById("mobileMenuBtn")?.addEventListener("click", () => { sidebar?.classList.toggle("open"); overlay?.classList.toggle("active"); });
    overlay?.addEventListener("click", () => { sidebar?.classList.remove("open"); overlay?.classList.remove("active"); });

    // Merge 2nd-year EV projects (fixing relative asset URL) + new 3rd/4th year projects
    const baseProjects = (baseData.projects || []).map((p) => ({
      ...p,
      isClassic: true,
      image: p.image.startsWith("http") || p.image.startsWith("../") ? p.image : `${ASSET_BASE}/${p.image.replace(/^assets\//, "")}`
    }));
    const allProjects = [...adv.extraProjects, ...baseProjects];

    function refreshStats() {
      const mDone = new Set(loadJson(modKey, [])).size;
      const pDone = new Set(loadJson(projKey, [])).size;
      const pct = Math.min(100, Math.round(((mDone + pDone) / (adv.modules.length + allProjects.length)) * 100));
      if (document.getElementById("evModStat")) document.getElementById("evModStat").textContent = `${mDone}/${adv.modules.length}`;
      if (document.getElementById("evProjStat")) document.getElementById("evProjStat").textContent = `${pDone}/${allProjects.length}`;
      if (document.getElementById("evProgressPct")) document.getElementById("evProgressPct").textContent = `${pct}%`;
      if (document.getElementById("evProgressFill")) document.getElementById("evProgressFill").style.width = `${pct}%`;
    }

    // 1. Your Learning Roadmap (6 Colorful 3D SVG cards matching 3rd/4th modules!)
    const rmRow = document.getElementById("evRoadmapRow");
    if (rmRow) {
      rmRow.innerHTML = adv.roadmap.map((r, idx) => `
        <div class="ev-rm-card rm-accent-${r.color}" onclick="openEvAdvRoadmapStage(${r.stage})">
          <div class="card-3d-sheen"></div>
          <div class="ev-rm-num">${r.stage}</div>
          <div class="ev-rm-art-wrap">${getEvRoadmap3DSvg(r.svgIdx)}</div>
          <h4>${esc(r.title)}</h4>
          <p>&bull; ${esc(r.subtitle)}</p>
        </div>
        ${idx < adv.roadmap.length - 1 ? '<div class="ev-rm-arrow" aria-hidden="true"><i class="fa-solid fa-arrow-right-long"></i></div>' : ""}
      `).join("");
      bindTiltCards(rmRow);
    }

    window.openEvAdvRoadmapStage = function (stageNum) {
      const items = stageNum ? adv.roadmap.filter((s) => s.stage === stageNum) : adv.roadmap;
      const html = items.map((s) => `
        <div class="career-mini-tile" style="margin-bottom:10px;align-items:flex-start;text-align:left;padding:12px;">
          <h4 style="color:#4ade80;margin-bottom:4px;">Step 0${s.stage}. ${esc(s.title)} — ${esc(s.subtitle)}</h4>
          <ul style="margin-left:18px;font-size:12.5px;color:#cbd5e1;">
            ${s.milestones.map((m) => `<li>${esc(m)}</li>`).join("")}
          </ul>
        </div>
      `).join("");
      openModal(stageNum ? `Step 0${stageNum} EV Learning Milestones` : `${adv.yearLabel} Roadmap`, html);
    };

    // 2. Trending Carousel
    let trendIdx = 0;
    window.renderEvTrending = function (idx) {
      const list = adv.trending || [];
      trendIdx = ((idx % list.length) + list.length) % list.length;
      const it = list[trendIdx];
      const box = document.getElementById("trendingBox");
      const dots = document.getElementById("trendingDots");
      if (!box || !it) return;
      box.innerHTML = `
        <img src="${esc(it.image)}" alt="${esc(it.title)}" class="trending-thumb">
        <div style="flex:1;min-width:0;">
          <strong style="font-size:14px;display:block;margin-bottom:4px;">${esc(it.title)}</strong>
          <div style="font-size:12px;color:#facc15;margin-bottom:8px;"><i class="fa-solid fa-star"></i> ${esc(it.rating)}</div>
          <a href="${esc(it.link)}" class="btn-try-pink">Explore Now <i class="fa-solid fa-arrow-right"></i></a>
        </div>
      `;
      if (dots) {
        dots.innerHTML = list.map((_, i) => `<button type="button" class="${i === trendIdx ? "active" : ""}" onclick="renderEvTrending(${i})"></button>`).join("");
      }
    };
    window.renderEvTrending(0);

    // 3. Explore 6 Colorful 3D Modules
    let curLevel = "ALL", curSearch = "";
    function renderModules() {
      const grid = document.getElementById("evModulesGrid");
      if (!grid) return;
      const doneSet = new Set(loadJson(modKey, []));
      const q = curSearch.toLowerCase();
      const items = adv.modules.filter((m) =>
        (curLevel === "ALL" || m.difficulty === curLevel) &&
        (!q || `${m.title} ${m.subtitle} ${m.summary}`.toLowerCase().includes(q))
      );
      if (!items.length) {
        grid.innerHTML = `<p class="muted-sm" style="grid-column:1/-1;">No EV modules match your search.</p>`;
        return;
      }
      grid.innerHTML = items.map((m) => `
        <a href="ev-module.html?id=${encodeURIComponent(m.id)}" class="ev-mod-card mod-${m.themeColor}" title="Open ${esc(m.title)}">
          <div class="card-3d-sheen"></div>
          ${doneSet.has(m.id) ? '<span class="mod-done-tag">✓ Done</span>' : ""}
          <div class="ev-mod-art-3d">${getEvModule3DSvg(m.svgId)}</div>
          <h3>${esc(m.title)}</h3>
          <span style="font-size:10.5px;opacity:.88;line-height:1.25;">${esc(m.subtitle)}</span>
          <span class="ev-explore-pill">Explore <i class="fa-solid fa-arrow-right"></i></span>
        </a>
      `).join("");
      bindTiltCards(grid);
    }
    document.getElementById("evLevelFilter")?.addEventListener("change", (e) => { curLevel = e.target.value; renderModules(); });

    // 4. Practice Tracks, Career Mini, Featured Projects, Learning Resources
    const trackList = document.getElementById("practiceTrackList");
    if (trackList && baseData.practiceTracks) {
      trackList.innerHTML = baseData.practiceTracks.map((t) => `
        <li><a href="../../../second-year/domain/ev/ev-coding-practice.html?category=${encodeURIComponent(t.category)}">${t.num} &nbsp; ${esc(t.title)}</a></li>
      `).join("");
    }
    const carMini = document.getElementById("evCareerMiniGrid");
    if (carMini && baseData.careers) {
      carMini.innerHTML = baseData.careers.slice(0, 4).map((c) => `
        <a href="../../../second-year/domain/ev/ev-career.html?role=${encodeURIComponent(c.slug)}" class="career-mini-tile">
          <i class="fa-solid ${c.icon}"></i>
          <strong>${esc(c.title)}</strong>
          <span>${esc(c.subtitle)}</span>
        </a>
      `).join("");
    }
    const featGrid = document.getElementById("featuredEvProjectsGrid");
    if (featGrid) {
      featGrid.innerHTML = allProjects.slice(0, 3).map((p) => `
        <a href="#" class="feat-ev-proj" data-open-evproj="${esc(p.slug)}">
          <img src="${esc(p.image)}" alt="${esc(p.title)}">
          <span>${esc(p.title)}</span>
        </a>
      `).join("");
    }
    const resList = document.getElementById("resMiniList");
    if (resList && baseData.resources) {
      resList.innerHTML = baseData.resources.slice(0, 5).map((r) => `
        <a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer" class="res-mini-item">
          <i class="fa-solid fa-arrow-up-right-from-square text-cyan"></i>
          <span>${esc(r.title)}</span>
        </a>
      `).join("");
    }

    // 5. All Expanded EV Projects Grid
    function renderProjects() {
      const grid = document.getElementById("allEvProjectsGrid");
      if (!grid) return;
      const q = curSearch.toLowerCase();
      const list = allProjects.filter((p) => !q || `${p.title} ${p.desc} ${p.category}`.toLowerCase().includes(q));
      const cntEl = document.getElementById("allEvProjectsCount");
      if (cntEl) cntEl.textContent = `${allProjects.length} Real EV Builds`;
      grid.innerHTML = list.map((p) => {
        const href = p.isClassic
          ? `../../../second-year/domain/ev/ev-project.html?slug=${encodeURIComponent(p.slug)}`
          : "#";
        return `
          <article class="full-proj-card">
            <div class="full-proj-top">
              <img src="${esc(p.image)}" alt="${esc(p.title)}" class="full-proj-img">
              <div>
                <span class="diff-pill diff-${p.difficulty.toLowerCase()}">${esc(p.difficulty)}</span>
                <h3 style="font-size:14.5px;margin-top:5px;">${esc(p.title)}</h3>
              </div>
            </div>
            <p>${esc(p.desc)}</p>
            <div class="proj-links-row">
              <a href="${href}" ${p.isClassic ? "" : `data-open-evproj="${esc(p.slug)}"`} class="btn-neon-glow" style="padding:6px 12px;font-size:11px;">Open Build</a>
              <a href="${esc(p.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn-xs-outline"><i class="fa-brands fa-github"></i> GitHub</a>
              <a href="${esc(p.docsUrl)}" target="_blank" rel="noopener noreferrer" class="btn-xs-outline"><i class="fa-solid fa-book"></i> Docs</a>
            </div>
          </article>
        `;
      }).join("");
    }

    document.addEventListener("click", (e) => {
      const trg = e.target.closest("[data-open-evproj]");
      if (!trg) return;
      const slug = trg.dataset.openEvproj;
      const proj = allProjects.find((p) => p.slug === slug);
      if (!proj) return;
      if (proj.isClassic) {
        e.preventDefault();
        window.location.href = `../../../second-year/domain/ev/ev-project.html?slug=${encodeURIComponent(slug)}`;
        return;
      }
      e.preventDefault();
      const done = new Set(loadJson(projKey, [])).has(slug);
      openModal(proj.title, `
        <p style="margin-bottom:10px;color:#cbd5e1;">${esc(proj.desc)}</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
          <span class="pill-dark">${esc(proj.difficulty)}</span>
          <span class="pill-dark">${esc(proj.category)}</span>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <a href="${esc(proj.githubUrl)}" target="_blank" rel="noopener" class="btn-neon-glow"><i class="fa-brands fa-github"></i> GitHub Repo</a>
          <a href="${esc(proj.docsUrl)}" target="_blank" rel="noopener" class="btn-glass-secondary"><i class="fa-solid fa-book"></i> Official Docs</a>
          <button type="button" id="evModalToggleProjBtn" class="btn-neon-violet">${done ? "✓ Marked Built" : "Mark Project Built"}</button>
        </div>
      `);
      document.getElementById("evModalToggleProjBtn")?.addEventListener("click", (evBtn) => {
        const s = new Set(loadJson(projKey, []));
        if (s.has(slug)) s.delete(slug); else { s.add(slug); burstConfetti(evBtn.currentTarget); }
        saveJson(projKey, [...s]);
        refreshStats();
        evBtn.currentTarget.textContent = s.has(slug) ? "✓ Marked Built" : "Mark Project Built";
      });
    });

    // 6. Internships & 4th Year Company Referrals + 105 Mock Qs
    const internGrid = document.getElementById("evInternshipsGrid");
    if (internGrid) {
      const savedI = new Set(loadJson(internKey, []));
      internGrid.innerHTML = adv.internships.map((it, idx) => {
        const applied = savedI.has(idx);
        return `
          <article class="ev-adv-card">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
                <span class="eyebrow-pill">${esc(it.duration)}</span>
                <span class="tech-pill">${esc(it.stipend)}</span>
              </div>
              <h3 style="font-size:15.5px;margin:0 0 4px;">${esc(it.title)}</h3>
              <div style="font-size:13px;color:#4ade80;font-weight:700;margin-bottom:6px;">${esc(it.company)}</div>
              <p style="font-size:12.5px;opacity:.85;margin:0;line-height:1.45;"><strong>Stack:</strong> ${esc(it.skills)}</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;padding-top:10px;border-top:1px solid rgba(56,189,248,0.18);">
              <a href="${esc(it.url)}" target="_blank" rel="noopener noreferrer" class="btn-neon-glow" style="padding:6px 12px;font-size:11.5px;">Apply Role &rarr;</a>
              <button type="button" class="btn-xs-outline" data-ev-intern="${idx}">${applied ? "✓ Tracked" : "Track App"}</button>
            </div>
          </article>
        `;
      }).join("");
      internGrid.querySelectorAll("[data-ev-intern]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = parseInt(btn.dataset.evIntern, 10);
          const s = new Set(loadJson(internKey, []));
          if (s.has(i)) s.delete(i); else { s.add(i); burstConfetti(btn); }
          saveJson(internKey, [...s]);
          btn.textContent = s.has(i) ? "✓ Tracked" : "Track App";
        });
      });
    }

    if (isFourth) {
      const refGrid = document.getElementById("evReferralsGrid");
      if (refGrid) {
        refGrid.innerHTML = adv.referrals.map((r) => `
          <article class="ev-adv-card">
            <div>
              <span class="eyebrow-pill" style="margin-bottom:8px;">${esc(r.track)}</span>
              <h3 style="font-size:15.5px;margin:0 0 4px;">${esc(r.company)}</h3>
              <div style="font-size:12.5px;color:#38bdf8;font-weight:700;margin-bottom:6px;">Target: ${esc(r.roles)}</div>
              <p style="font-size:12.5px;opacity:.85;margin:0;line-height:1.5;">${esc(r.tip)}</p>
            </div>
            <a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer" class="btn-xs-outline" style="align-self:flex-start;">Explore Careers &rarr;</a>
          </article>
        `).join("");
      }

      if (window.renderDomainMock100Section && Array.isArray(window.EV_105_MOCK_QUESTIONS)) {
        window.renderDomainMock100Section({
          hostId: "evMock105Section",
          domainId: "ev_4th",
          storageKey: "domMock105.ev.4th.v1",
          heading: "105+ EV Powertrain, BMS & Motor Control Mock Interview Questions",
          subtitle: "Practice all 105 verified interview Q&As across SiC Power Electronics, AI/EKF BMS, Sensorless FOC/DTC, V2G EMS, Charging, AUTOSAR/ISO 26262 & HIL Validation.",
          questions: window.EV_105_MOCK_QUESTIONS
        });
      }
    }

    // 7. Timed EV Quiz + Search + Modals
    document.getElementById("evSearchInput")?.addEventListener("input", (e) => {
      curSearch = e.target.value.trim();
      renderModules(); renderProjects();
    });

    let activeQuiz = [], quizAns = {}, quizTimer = null, secsLeft = 600;
    document.getElementById("loadEvQuizBtn")?.addEventListener("click", async () => {
      const topic = document.getElementById("evQuizTopicSelect")?.value || "All Topics";
      const body = document.getElementById("evQuizBody");
      body.innerHTML = `<p class="muted-sm">Loading curated EV quiz from FastAPI...</p>`;
      try {
        const res = await fetch(`${EV_API_BASE}/quiz?topic=${encodeURIComponent(topic)}&limit=5`);
        const d = await res.json();
        activeQuiz = d.questions || [];
        quizAns = {}; secsLeft = 600;
        clearInterval(quizTimer);
        quizTimer = setInterval(() => {
          secsLeft = Math.max(0, secsLeft - 1);
          const m = String(Math.floor(secsLeft / 60)).padStart(2, "0"), s = String(secsLeft % 60).padStart(2, "0");
          if (document.getElementById("evQuizTimer")) document.getElementById("evQuizTimer").textContent = `${m}:${s}`;
          if (secsLeft <= 0) clearInterval(quizTimer);
        }, 1000);
        body.innerHTML = activeQuiz.map((q, idx) => `
          <div class="quiz-q-card">
            <h4>Q${idx + 1}. ${esc(q.question)}</h4>
            ${q.options.map((o, oi) => `<label class="quiz-opt-label"><input type="radio" name="eq_${q.id}" value="${oi}"> <span>${esc(o)}</span></label>`).join("")}
          </div>
        `).join("") + `<button type="button" id="submitEvQuizBtn" class="btn-neon-glow">Submit &amp; Save Score</button>`;
        body.querySelectorAll("input[type='radio']").forEach((inp) => {
          inp.addEventListener("change", () => { quizAns[inp.name.slice(3)] = parseInt(inp.value, 10); });
        });
        document.getElementById("submitEvQuizBtn")?.addEventListener("click", async () => {
          clearInterval(quizTimer);
          const filled = {};
          activeQuiz.forEach((q) => { filled[q.id] = quizAns[q.id] ?? -1; });
          const sr = await fetch(`${EV_API_BASE}/quiz/submit`, {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ topic, difficulty: "Mixed", answers: filled, time_taken_seconds: 600 - secsLeft })
          });
          const resData = await sr.json();
          burstConfetti(document.getElementById("quizSection"));
          body.innerHTML = `<div class="quiz-q-card" style="border-color:#22c55e;"><h3 style="color:#4ade80;">Score: ${resData.score} / ${resData.totalQuestions} (${resData.percentage}%)</h3></div>` +
            (resData.results || []).map((r, i) => `
              <div class="quiz-q-card" style="border-color:${r.isCorrect ? "rgba(34,197,94,0.45)" : "rgba(248,113,113,0.45)"}">
                <h4>Q${i + 1}. ${r.isCorrect ? "✅" : "❌"} ${esc(r.question)}</h4>
                <p class="muted-sm"><strong>Correct:</strong> ${esc(r.correctOption)}</p>
              </div>
            `).join("");
        });
      } catch (err) {
        body.innerHTML = `<p style="color:#f87171;">Quiz fetch error: ${esc(err.message)}</p>`;
      }
    });

    function openModal(title, html) {
      document.getElementById("modalTitle").textContent = title;
      document.getElementById("modalBody").innerHTML = html;
      document.getElementById("cyberModal")?.classList.remove("hidden");
    }
    document.getElementById("modalCloseBtn")?.addEventListener("click", () => document.getElementById("cyberModal")?.classList.add("hidden"));
    document.getElementById("cyberModal")?.addEventListener("click", (e) => { if (e.target.id === "cyberModal") e.target.classList.add("hidden"); });
    document.getElementById("notifBtn")?.addEventListener("click", () => document.getElementById("notifPopover")?.classList.toggle("hidden"));
    document.getElementById("closeNotifBtn")?.addEventListener("click", () => document.getElementById("notifPopover")?.classList.add("hidden"));
    document.getElementById("viewRoadmapBtn")?.addEventListener("click", () => window.openEvAdvRoadmapStage(0));
    document.getElementById("watchIntroBtn")?.addEventListener("click", () => {
      openModal(`${adv.yearLabel} Overview`, `<p style="color:#cbd5e1;margin-bottom:12px;">${esc(adv.heroDesc)}</p><a href="#modulesSection" onclick="document.getElementById('cyberModal').classList.add('hidden')" class="btn-neon-glow">Start Step 01</a>`);
    });
    document.getElementById("joinCommunityBtn")?.addEventListener("click", () => openModal("EV Open-Source Ecosystem", `<p style="color:#cbd5e1;">Explore verified GitHub firmware repositories (VESC BLDC/FOC, FoxBMS 2, PyBaMM, OpenDBC, OCPP 2.0.1) in the Learning Resources & Projects cards.</p>`));

    initEvSimLabs();
    renderModules();
    renderProjects();
    refreshStats();
  };

  /* ==================== EV MODULE STUDY PAGE CONTROLLER ==================== */
  window.initEvAdvancedModule = function ({ yearMode = "3rd" } = {}) {
    const advRoot = window.EV_ADV_DATA;
    if (!advRoot) return;
    const isFourth = yearMode === "4th";
    const yrTag = isFourth ? "4th" : "3rd";
    const adv = isFourth ? advRoot.year4th : advRoot.year3rd;
    const modKey = `ev.${yrTag}.modules.v1`;
    const topicKey = `ev.${yrTag}.topics.v1`;

    const params = new URLSearchParams(window.location.search);
    const modId = params.get("id") || adv.modules[0].id;
    const idx = Math.max(0, adv.modules.findIndex((m) => m.id === modId));
    const mod = adv.modules[idx];
    const prevMod = idx > 0 ? adv.modules[idx - 1] : null;
    const nextMod = idx < adv.modules.length - 1 ? adv.modules[idx + 1] : null;
    let activeIdx = 0;

    document.title = `${mod.title} | ${adv.yearLabel}`;
    const savedTheme = localStorage.getItem("evDomain.theme.v1") || "cyber";
    document.body.className = `theme-${["cyber", "eco", "light"].includes(savedTheme) ? savedTheme : "cyber"}`;

    const svgMap = {
      inverter_3ph: `<svg viewBox="0 0 600 155" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="151" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="24" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">800V SiC 3-PHASE SVPWM TRACTION INVERTER</text><rect x="55" y="48" width="110" height="72" rx="10" fill="#064e3b" stroke="#22c55e"/><text x="110" y="88" text-anchor="middle" fill="#86efac" font-family="monospace" font-size="11">400V/800V LINK</text><line x1="165" y1="84" x2="235" y2="84" stroke="#22d3ee" stroke-width="3"/><rect x="235" y="48" width="145" height="72" rx="10" fill="#1e1b4b" stroke="#a855f7"/><text x="307" y="88" text-anchor="middle" fill="#e9d5ff" font-family="monospace" font-size="11">6-PACK SiC SVPWM</text><line x1="380" y1="84" x2="445" y2="84" stroke="#38bdf8" stroke-width="3"/><circle cx="495" cy="84" r="34" fill="#0c4a6e" stroke="#22d3ee" stroke-width="2.5"/><text x="495" y="88" text-anchor="middle" fill="#fff" font-family="monospace" font-size="11">PMSM</text></svg>`,
      buck_scope: `<svg viewBox="0 0 600 155" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="151" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="24" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">BIDIRECTIONAL DC-DC BUCK-BOOST / DAB CONVERTER</text><path d="M55 110 H95 V55 H185 V110 H305 V55 H395 V110 H545" stroke="#22c55e" stroke-width="3" fill="none"/><text x="300" y="135" text-anchor="middle" fill="#a5f3fc" font-family="monospace" font-size="10">Duty Cycle D &amp; Phase Shift Control</text></svg>`,
      bms_arch: `<svg viewBox="0 0 600 155" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="151" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="24" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">96S SMART BMS: EKF SoC, BALANCING &amp; THERMAL CHILLER</text><rect x="45" y="50" width="145" height="68" rx="10" fill="#064e3b" stroke="#22c55e"/><text x="117" y="88" text-anchor="middle" fill="#fff" font-family="monospace" font-size="10">CELLS + NTC + AFE</text><line x1="190" y1="84" x2="245" y2="84" stroke="#22d3ee" stroke-width="2.5"/><rect x="245" y="50" width="140" height="68" rx="10" fill="#172554" stroke="#38bdf8"/><text x="315" y="88" text-anchor="middle" fill="#67e8f9" font-family="monospace" font-size="10">EKF / PINN BMS</text><line x1="385" y1="84" x2="435" y2="84" stroke="#f59e0b" stroke-width="2.5"/><rect x="435" y="50" width="120" height="68" rx="10" fill="#431407" stroke="#f59e0b"/><text x="495" y="88" text-anchor="middle" fill="#fcd34d" font-family="monospace" font-size="10">PRECHARGE/IMD</text></svg>`,
      foc_svg: `<svg viewBox="0 0 600 155" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="151" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="24" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">CLARKE -> PARK VECTOR FOC &amp; SENSORLESS OBSERVER</text><rect x="45" y="54" width="115" height="62" rx="10" fill="#172554" stroke="#38bdf8"/><text x="102" y="89" text-anchor="middle" fill="#fff" font-family="monospace" font-size="10">CLARKE Ia/Ib</text><line x1="160" y1="85" x2="225" y2="85" stroke="#22d3ee" stroke-width="2.5"/><rect x="225" y="54" width="130" height="62" rx="10" fill="#1e1b4b" stroke="#a855f7"/><text x="290" y="89" text-anchor="middle" fill="#e9d5ff" font-family="monospace" font-size="10">PARK Id/Iq PI</text><line x1="355" y1="85" x2="420" y2="85" stroke="#22c55e" stroke-width="2.5"/><rect x="420" y="54" width="130" height="62" rx="10" fill="#064e3b" stroke="#22c55e"/><text x="485" y="89" text-anchor="middle" fill="#86efac" font-family="monospace" font-size="10">SVPWM + MTPA</text></svg>`,
      can_bus: `<svg viewBox="0 0 600 155" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="151" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="24" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">AUTOSAR / CAN-FD 5Mbps &amp; ISO 26262 VEHICLE BUS</text><line x1="50" y1="90" x2="550" y2="90" stroke="#f59e0b" stroke-width="4"/><rect x="75" y="45" width="110" height="36" rx="8" fill="#172554" stroke="#38bdf8"/><text x="130" y="67" text-anchor="middle" fill="#fff" font-family="monospace" font-size="10">BMS 0x100</text><rect x="245" y="45" width="110" height="36" rx="8" fill="#1e1b4b" stroke="#a855f7"/><text x="300" y="67" text-anchor="middle" fill="#e9d5ff" font-family="monospace" font-size="10">VCU ASIL-D</text><rect x="415" y="45" width="110" height="36" rx="8" fill="#064e3b" stroke="#22c55e"/><text x="470" y="67" text-anchor="middle" fill="#86efac" font-family="monospace" font-size="10">INVERTER</text></svg>`,
      circuit_wave: `<svg viewBox="0 0 600 155" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="151" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="24" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">EV CHARGING CP PILOT, CCS2 PLC &amp; V2G GRID LINK</text><path d="M55 88 Q 130 30, 205 88 T 355 88 T 505 88" stroke="#22d3ee" stroke-width="3" fill="none"/><text x="300" y="132" text-anchor="middle" fill="#4ade80" font-family="monospace" font-size="10">Totem-Pole PFC PF > 0.99 | ISO 15118-20 V2G</text></svg>`,
      sim_plot: `<svg viewBox="0 0 600 155" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="151" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="24" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">SIMULINK ROAD-LOAD, ECMS &amp; REAL-TIME HIL VALIDATION</text><path d="M50 120 L140 65 L250 65 L320 95 L430 48 L545 105" stroke="#4ade80" stroke-width="3" fill="none"/><text x="300" y="138" text-anchor="middle" fill="#c4b5fd" font-family="monospace" font-size="10">WLTP Drive Cycle -> MIL -> SIL -> FPGA HIL Bench</text></svg>`
    };

    document.getElementById("modNavPill").textContent = `${mod.stage} (${mod.duration})`;
    document.getElementById("modHeroCard").innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:14px;">
        <div>
          <span class="pill-dark" style="color:#4ade80;">${esc(mod.stage)} • ${esc(mod.difficulty)} • ${mod.topics.length} Topics</span>
          <h1 style="font-size:1.7rem;margin:10px 0 6px;">${esc(mod.title)}</h1>
          <p style="color:#cbd5e1;font-size:0.93rem;max-width:840px;line-height:1.55;">${esc(mod.summary)}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${prevMod ? `<a href="ev-module.html?id=${encodeURIComponent(prevMod.id)}" class="btn-outline-cyber" style="padding:8px 14px;font-size:0.82rem;"><i class="fa-solid fa-chevron-left"></i> Prev Module</a>` : ""}
          ${nextMod ? `<a href="ev-module.html?id=${encodeURIComponent(nextMod.id)}" class="btn-neon-glow" style="padding:8px 14px;font-size:0.82rem;">Next Module <i class="fa-solid fa-chevron-right"></i></a>` : ""}
        </div>
      </div>
    `;

    function updateDoneBtn() {
      const done = new Set(loadJson(modKey, []));
      const btn = document.getElementById("completeModuleBtn");
      if (btn) {
        btn.innerHTML = done.has(mod.id)
          ? `<i class="fa-solid fa-check-double"></i> Completed (${done.size}/${adv.modules.length})`
          : `<i class="fa-solid fa-circle-check"></i> Mark Module Completed`;
      }
    }

    function renderTopic() {
      const t = mod.topics[activeIdx];
      const topicDone = new Set(loadJson(topicKey, []));
      const tKey = `${mod.id}:${activeIdx}`;
      document.querySelectorAll("[data-topic-idx]").forEach((b, i) => {
        b.style.borderColor = i === activeIdx ? "#22c55e" : "rgba(99,102,241,0.28)";
        b.style.background = i === activeIdx ? "rgba(34,197,94,0.18)" : "rgba(9,16,44,0.85)";
      });

      document.getElementById("topicDetailMount").innerHTML = `
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">
          <span class="pill-dark" style="color:#4ade80;">Topic ${activeIdx + 1} of ${mod.topics.length}</span>
          <div style="display:flex;gap:8px;align-items:center;">
            <span class="pill-dark" style="color:#c4b5fd;">${esc(mod.subtitle)}</span>
            <button id="markTopicReadBtn" class="pill-dark" style="cursor:pointer;color:${topicDone.has(tKey) ? "#6ee7b7" : "#fff"};border-color:${topicDone.has(tKey) ? "#10b981" : "rgba(99,102,241,0.3)"};">
              ${topicDone.has(tKey) ? "✓ Topic Read" : "Mark Topic Read"}
            </button>
          </div>
        </div>
        <h2 style="font-size:1.55rem;margin-bottom:10px;">${esc(t.name)}</h2>
        <div style="background:#030714;border:1px solid rgba(34,197,94,0.28);border-radius:14px;padding:12px;margin:14px 0;text-align:center;">
          ${svgMap[t.diagram] || svgMap.inverter_3ph}
        </div>
        <p style="font-size:0.97rem;color:#e2e8f0;line-height:1.72;margin-bottom:16px;">${esc(t.note)}</p>
        <div style="padding:14px;border-radius:12px;background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.35);margin-bottom:16px;">
          <strong style="color:#6ee7b7;"><i class="fa-solid fa-car-battery"></i> Real EV System Example:</strong>
          <p style="margin-top:4px;font-size:0.9rem;color:#ecfdf5;">${esc(t.example)}</p>
        </div>
        <div style="padding:14px;border-radius:12px;background:rgba(8,14,38,0.88);border:1px solid rgba(99,102,241,0.3);margin-bottom:16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
            <h4 style="color:#22d3ee;">${isFourth ? "4th-Year" : "3rd-Year"} EV Design Tasks &amp; Lab</h4>
            <a href="../../../second-year/domain/ev/ev-coding-practice.html" class="btn-outline-cyber" style="padding:5px 12px;font-size:0.76rem;">Open 100 EV Coding Lab &rarr;</a>
          </div>
          <ul style="margin-left:18px;font-size:0.88rem;color:#cbd5e1;line-height:1.65;">
            ${t.pq.map((p) => `<li>${esc(p)}</li>`).join("")}
          </ul>
        </div>
        <div style="padding:14px;border-radius:12px;background:rgba(139,92,246,0.1);border:1px solid rgba(139,92,246,0.32);margin-bottom:16px;">
          <h4 style="color:#c4b5fd;margin-bottom:8px;">Quick Knowledge Check</h4>
          <p style="font-size:0.92rem;font-weight:600;margin-bottom:10px;">${esc(t.mcq.q)}</p>
          <div style="display:grid;gap:8px;">
            ${t.mcq.opts.map((opt, oi) => `
              <button class="mcq-opt-btn" data-opt="${oi}" style="text-align:left;padding:9px 12px;border-radius:10px;background:rgba(6,11,30,0.9);border:1px solid rgba(99,102,241,0.32);color:#e2e8f0;font-size:0.86rem;cursor:pointer;">
                ${String.fromCharCode(65 + oi)}. ${esc(opt)}
              </button>
            `).join("")}
          </div>
          <div id="mcqFeedback" style="margin-top:10px;font-size:0.84rem;display:none;"></div>
        </div>
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;border-top:1px solid rgba(99,102,241,0.28);padding-top:12px;">
          <div id="modResources" style="display:flex;gap:8px;flex-wrap:wrap;">
            ${(mod.refs || []).map((r) => `
              <a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer" class="btn-outline-cyber" style="padding:6px 12px;font-size:0.78rem;">
                <i class="fa-solid fa-book"></i> ${esc(r.label)}
              </a>
            `).join("")}
          </div>
          <div style="display:flex;gap:8px;">
            ${activeIdx > 0 ? `<button id="prevTopicBtn" class="btn-outline-cyber" style="padding:7px 14px;font-size:0.8rem;">&larr; Previous Topic</button>` : ""}
            ${activeIdx < mod.topics.length - 1 ? `<button id="nextTopicBtn" class="btn-neon-glow" style="padding:7px 14px;font-size:0.8rem;">Next Topic &rarr;</button>` : ""}
          </div>
        </div>
      `;

      document.getElementById("markTopicReadBtn")?.addEventListener("click", (ev) => {
        const s = new Set(loadJson(topicKey, []));
        if (s.has(tKey)) s.delete(tKey); else { s.add(tKey); burstConfetti(ev.currentTarget); }
        saveJson(topicKey, [...s]);
        renderSidebar(); renderTopic();
      });
      document.querySelectorAll(".mcq-opt-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const ok = parseInt(btn.dataset.opt, 10) === t.mcq.ans;
          if (ok) burstConfetti(btn);
          const fb = document.getElementById("mcqFeedback");
          fb.style.display = "block";
          fb.style.color = ok ? "#6ee7b7" : "#fca5a5";
          fb.innerHTML = `${ok ? "<strong>✓ Correct!</strong>" : "<strong>✕ Try again.</strong>"} ${esc(t.mcq.exp)}`;
        });
      });
      document.getElementById("prevTopicBtn")?.addEventListener("click", () => { activeIdx--; renderTopic(); });
      document.getElementById("nextTopicBtn")?.addEventListener("click", () => { activeIdx++; renderTopic(); });
    }

    function renderSidebar() {
      const done = new Set(loadJson(topicKey, []));
      document.getElementById("topicListMount").innerHTML = mod.topics.map((t, i) => `
        <button data-topic-idx="${i}" style="text-align:left;padding:10px 12px;border-radius:11px;background:rgba(9,16,44,0.85);border:1px solid rgba(99,102,241,0.28);color:#fff;font-size:0.82rem;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <span>${i + 1}. ${esc(t.name)}</span>
          ${done.has(`${mod.id}:${i}`) ? '<span style="color:#6ee7b7;font-weight:700;">✓</span>' : ""}
        </button>
      `).join("");
      document.querySelectorAll("[data-topic-idx]").forEach((b) => {
        b.addEventListener("click", () => { activeIdx = parseInt(b.dataset.topicIdx, 10); renderTopic(); });
      });
    }

    document.getElementById("completeModuleBtn")?.addEventListener("click", (ev) => {
      const s = new Set(loadJson(modKey, []));
      if (s.has(mod.id)) s.delete(mod.id); else { s.add(mod.id); burstConfetti(ev.currentTarget); }
      saveJson(modKey, [...s]);
      updateDoneBtn();
    });

    updateDoneBtn();
    renderSidebar();
    renderTopic();
  };
})();
