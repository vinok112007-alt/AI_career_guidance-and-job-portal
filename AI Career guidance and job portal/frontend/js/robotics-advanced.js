
/**
 * ============================================================================
 * ROBOTICS & AUTOMATION — 3RD & 4TH YEAR ADVANCED HUB + MODULE CONTROLLER
 * Preserves 2nd-Year Robotics Theme, 3D Simulators, Floating Particles,
 * Backend Quiz & Color Module Cards while upgrading Curriculum, Expanded
 * Real-Time Projects, Internships, 4th-Year Referrals & 105+ Mock Questions.
 * ============================================================================
 */
(function () {
  const _ROB_HOST = window.location.port === "8000" ? window.location.origin : (["127.0.0.1", "localhost", ""].includes(window.location.hostname) ? "http://127.0.0.1:8000" : "https://ai-career-guidance-and-job-portal-1.onrender.com");
  const ROBOTICS_API_BASE = `${_ROB_HOST}/api/robotics`;
  const ASSET_BASE = "../../../second-year/domain/robotics/assets";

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
    try { localStorage.setItem(key, JSON.stringify(val)); } catch { }
  }

  function burstConfetti(anchor) {
    const colors = ["#22d3ee", "#a855f7", "#34d399", "#fbbf24", "#f472b6"];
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
    if (document.getElementById("robAdvExtraStyles")) return;
    const st = document.createElement("style");
    st.id = "robAdvExtraStyles";
    st.textContent = `
      .modules-grid-8 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
      .modules-grid-9 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
      @media (max-width: 1120px) {
        .modules-grid-8, .modules-grid-9 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      }
      @media (max-width: 560px) {
        .modules-grid-8, .modules-grid-9 { grid-template-columns: 1fr; }
      }
      .rob-adv-cards-grid {
        display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; margin-top: 14px;
      }
      @media (max-width: 1120px) { .rob-adv-cards-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      @media (max-width: 720px)  { .rob-adv-cards-grid { grid-template-columns: 1fr; } }
      .rob-adv-card {
        background: rgba(11, 18, 46, 0.85);
        border: 1px solid rgba(56, 189, 248, 0.25);
        border-radius: 16px; padding: 16px;
        display: flex; flex-direction: column; justify-content: space-between; gap: 10px;
        transition: transform .22s ease, border-color .22s ease, box-shadow .22s ease;
      }
      .rob-adv-card:hover { transform: translateY(-4px); border-color: #22d3ee; box-shadow: 0 12px 28px rgba(34, 211, 238, 0.14); }
      body.theme-light .rob-adv-card { background: rgba(255, 255, 255, 0.94); border-color: rgba(37, 99, 235, 0.2); color: #0f172a; }
      body.theme-light .dm105-section { background: rgba(255, 255, 255, 0.96) !important; color: #0f172a !important; }
      body.theme-light .dm105-card { background: #f8fafc !important; border-color: rgba(15, 23, 42, 0.14) !important; }
      body.theme-light .dm105-head h2, body.theme-light .dm105-q { color: #0f172a !important; }
      body.theme-light .dm105-ans { background: #e2e8f0 !important; color: #1e293b !important; }
    `;
    document.head.appendChild(st);
  }

  /* ==================== PARTICLES ENGINE ==================== */
  function startParticles(canvasId, count, heroMode, labels) {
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
      r: heroMode ? 1.8 + Math.random() * 2.5 : 2.0 + Math.random() * 2.3,
      text: labels && idx % 4 === 0 ? labels[idx % labels.length] : null,
      color: colors[idx % colors.length],
      alpha: 0.45 + Math.random() * 0.45
    }));

    function tick() {
      ctx.clearRect(0, 0, width, height);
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
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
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
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
      requestAnimationFrame(tick);
    }
    tick();
  }

  /* ==================== 3D ARM / PID / LIDAR / PLC SIMULATORS ==================== */
  function initInteractiveSimulators() {
    document.querySelectorAll(".sim-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".sim-tab").forEach((b) => b.classList.remove("active"));
        document.querySelectorAll(".sim-pane").forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(`sim-${btn.dataset.sim}`)?.classList.add("active");
      });
    });

    // 3D Arm
    const armState = { camYaw: -0.62, camPitch: 0.42, dragging: false, lastX: 0, lastY: 0, theta1: 25, theta2: 48, theta3: -55, grip: 65 };
    function project3D(x, y, z, w, h) {
      const cy = Math.cos(armState.camYaw), sy = Math.sin(armState.camYaw);
      const cp = Math.cos(armState.camPitch), sp = Math.sin(armState.camPitch);
      const rx = x * cy - y * sy, ry = x * sy + y * cy;
      const rz = z * cp - ry * sp;
      const depth = ry * cp + z * sp + 48;
      const scale = 580 / Math.max(12, depth);
      return { sx: w / 2 + rx * scale, sy: h * 0.72 - rz * scale };
    }
    function drawArm() {
      const c = document.getElementById("arm3dCanvas");
      if (!c) return;
      const ctx = c.getContext("2d"), w = c.width, h = c.height;
      ctx.clearRect(0, 0, w, h);
      document.getElementById("valTheta1").textContent = `${armState.theta1}°`;
      document.getElementById("valTheta2").textContent = `${armState.theta2}°`;
      document.getElementById("valTheta3").textContent = `${armState.theta3}°`;
      document.getElementById("valGrip").textContent = `${armState.grip}%`;

      ctx.strokeStyle = "rgba(56, 189, 248, 0.16)";
      ctx.lineWidth = 1;
      for (let g = -24; g <= 24; g += 6) {
        const a = project3D(g, -24, 0, w, h), b = project3D(g, 24, 0, w, h);
        ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.stroke();
        const cPt = project3D(-24, g, 0, w, h), d = project3D(24, g, 0, w, h);
        ctx.beginPath(); ctx.moveTo(cPt.sx, cPt.sy); ctx.lineTo(d.sx, d.sy); ctx.stroke();
      }

      const q1 = (armState.theta1 * Math.PI) / 180, q2 = (armState.theta2 * Math.PI) / 180, q3 = (armState.theta3 * Math.PI) / 180;
      const p0 = { x: 0, y: 0, z: 0 }, p1 = { x: 0, y: 0, z: 6.0 };
      const r2 = 12 * Math.cos(q2);
      const p2 = { x: r2 * Math.cos(q1), y: r2 * Math.sin(q1), z: 6.0 + 12 * Math.sin(q2) };
      const r3 = r2 + 10.5 * Math.cos(q2 + q3);
      const p3 = { x: r3 * Math.cos(q1), y: r3 * Math.sin(q1), z: p2.z + 10.5 * Math.sin(q2 + q3) };
      document.getElementById("fkX").textContent = `${p3.x.toFixed(1)} cm`;
      document.getElementById("fkY").textContent = `${p3.y.toFixed(1)} cm`;
      document.getElementById("fkZ").textContent = `${p3.z.toFixed(1)} cm`;

      const pts = [p0, p1, p2, p3].map((p) => project3D(p.x, p.y, p.z, w, h));
      const links = [["#6366f1", "#22d3ee", 18], ["#38bdf8", "#a855f7", 13], ["#ec4899", "#22d3ee", 10]];
      links.forEach(([c1, c2, lw], i) => {
        const a = pts[i], b = pts[i + 1];
        const g = ctx.createLinearGradient(a.sx, a.sy, b.sx, b.sy);
        g.addColorStop(0, c1); g.addColorStop(1, c2);
        ctx.strokeStyle = g; ctx.lineWidth = lw; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.stroke();
      });
      pts.forEach((pt, idx) => {
        ctx.fillStyle = idx === 3 ? "#f472b6" : "#f8fafc";
        ctx.beginPath(); ctx.arc(pt.sx, pt.sy, idx === 0 ? 10 : 7, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#22d3ee"; ctx.lineWidth = 2; ctx.stroke();
      });
    }
    const armC = document.getElementById("arm3dCanvas");
    if (armC) {
      ["armTheta1", "armTheta2", "armTheta3", "armGrip"].forEach((id) => {
        document.getElementById(id)?.addEventListener("input", () => {
          armState.theta1 = Number(document.getElementById("armTheta1").value);
          armState.theta2 = Number(document.getElementById("armTheta2").value);
          armState.theta3 = Number(document.getElementById("armTheta3").value);
          armState.grip = Number(document.getElementById("armGrip").value);
          drawArm();
        });
      });
      armC.addEventListener("mousedown", (e) => { armState.dragging = true; armState.lastX = e.clientX; armState.lastY = e.clientY; });
      window.addEventListener("mouseup", () => { armState.dragging = false; });
      window.addEventListener("mousemove", (e) => {
        if (!armState.dragging) return;
        armState.camYaw += (e.clientX - armState.lastX) * 0.01;
        armState.camPitch = Math.max(0.08, Math.min(1.25, armState.camPitch + (e.clientY - armState.lastY) * 0.008));
        armState.lastX = e.clientX; armState.lastY = e.clientY;
        drawArm();
      });
      window.setArmPose = (t1, t2, t3, grip) => {
        document.getElementById("armTheta1").value = t1;
        document.getElementById("armTheta2").value = t2;
        document.getElementById("armTheta3").value = t3;
        document.getElementById("armGrip").value = grip;
        armState.theta1 = t1; armState.theta2 = t2; armState.theta3 = t3; armState.grip = grip;
        drawArm();
      };
      drawArm();
    }

    // PID Loop Simulator
    function drawPid() {
      const c = document.getElementById("pidCanvas");
      if (!c) return;
      const kp = Number(document.getElementById("pidKp")?.value || 1.4);
      const ki = Number(document.getElementById("pidKi")?.value || 0.2);
      const kd = Number(document.getElementById("pidKd")?.value || 0.55);
      document.getElementById("valKp").textContent = kp.toFixed(2);
      document.getElementById("valKi").textContent = ki.toFixed(2);
      document.getElementById("valKd").textContent = kd.toFixed(2);
      const ctx = c.getContext("2d"), w = c.width, h = c.height;
      ctx.clearRect(0, 0, w, h);
      let y = 0, v = 0, integral = 0, prevE = 1, maxY = 0, settle = 4.0;
      const pts = [];
      for (let step = 0; step < 200; step++) {
        const dt = 0.025, e = 1 - y;
        integral += e * dt;
        const u = kp * e + ki * integral + kd * ((e - prevE) / dt);
        prevE = e;
        v += (u * 2.2 - 1.1 * v - 0.6 * y) * dt;
        y += v * dt;
        maxY = Math.max(maxY, y);
        if (Math.abs(1 - y) > 0.04) settle = (step * dt).toFixed(1);
        pts.push(y);
      }
      ctx.strokeStyle = "rgba(148,163,184,0.28)"; ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(40, h * 0.35); ctx.lineTo(w - 20, h * 0.35); ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = "#22d3ee"; ctx.lineWidth = 3;
      ctx.beginPath();
      pts.forEach((val, idx) => {
        const px = 40 + (idx / 200) * (w - 60);
        const py = h * 0.85 - val * (h * 0.5);
        if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.stroke();
      const os = Math.max(0, (maxY - 1) * 100);
      document.getElementById("pidOvershoot").textContent = `${os.toFixed(1)}%`;
      document.getElementById("pidSettle").textContent = `${settle} s`;
      document.getElementById("pidVerdict").textContent = os > 25 ? "Oscillatory" : os < 3 ? "Overdamped" : "Well Damped";
    }
    ["pidKp", "pidKi", "pidKd"].forEach((id) => document.getElementById(id)?.addEventListener("input", drawPid));
    drawPid();

    // 2D LiDAR Rover
    const rover = { x: 170, y: 180, angle: 0, obstacles: [{ x: 310, y: 120, r: 28 }, { x: 440, y: 240, r: 34 }, { x: 520, y: 120, r: 26 }, { x: 140, y: 280, r: 24 }] };
    function drawRover() {
      const c = document.getElementById("roverCanvas");
      if (!c) return;
      const ctx = c.getContext("2d"), w = c.width, h = c.height;
      ctx.clearRect(0, 0, w, h);
      rover.obstacles.forEach((o) => {
        ctx.fillStyle = "rgba(244,63,94,0.3)"; ctx.strokeStyle = "#fb7185";
        ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
      let frontDist = 300;
      for (let i = -12; i <= 12; i++) {
        const ang = rover.angle + i * 0.12;
        let hit = 260;
        for (let r = 10; r <= 260; r += 6) {
          const px = rover.x + Math.cos(ang) * r, py = rover.y + Math.sin(ang) * r;
          if (px < 10 || px > w - 10 || py < 10 || py > h - 10 || rover.obstacles.some((o) => Math.hypot(px - o.x, py - o.y) < o.r)) {
            hit = r; break;
          }
        }
        if (i === 0) frontDist = hit;
        ctx.strokeStyle = hit < 80 ? "rgba(248,113,113,0.75)" : "rgba(34,211,238,0.32)";
        ctx.beginPath(); ctx.moveTo(rover.x, rover.y); ctx.lineTo(rover.x + Math.cos(ang) * hit, rover.y + Math.sin(ang) * hit); ctx.stroke();
      }
      ctx.fillStyle = "#22d3ee";
      ctx.beginPath(); ctx.arc(rover.x, rover.y, 14, 0, Math.PI * 2); ctx.fill();
      document.getElementById("roverFrontDist").textContent = `${Math.round(frontDist)} cm`;
      document.getElementById("roverPose").textContent = `${Math.round(rover.x)}, ${Math.round(rover.y)}`;
      document.getElementById("roverHeading").textContent = `${Math.round((rover.angle * 180) / Math.PI)}°`;
    }
    window.moveRover = (fwd, turn) => {
      rover.angle += turn * 0.24;
      rover.x = Math.max(30, Math.min(610, rover.x + Math.cos(rover.angle) * fwd * 18));
      rover.y = Math.max(30, Math.min(330, rover.y + Math.sin(rover.angle) * fwd * 18));
      drawRover();
    };
    drawRover();

    // PLC Ladder
    function updatePlc() {
      const s = document.getElementById("plcStartBtn")?.checked;
      const e = document.getElementById("plcEstopOk")?.checked;
      const p = document.getElementById("plcPartSensor")?.checked;
      const f = document.getElementById("plcTallFault")?.checked;
      if (!document.getElementById("coilMotor")) return;
      const motorOn = !!e && !!s;
      const rejectOn = motorOn && !!p && !!f;
      document.getElementById("coilMotor").textContent = motorOn ? "ENERGIZED" : "STOPPED";
      document.getElementById("coilMotor").className = motorOn ? "coil-on" : "coil-off";
      document.getElementById("coilReject").textContent = rejectOn ? "FIRE SOLENOID" : "IDLE";
      document.getElementById("coilReject").className = rejectOn ? "coil-on" : "coil-off";
      document.getElementById("coilBeacon").textContent = !e || f ? "RED ALERT" : "OFF";
      document.getElementById("plcRungCode").textContent = `Q0.0 := ${motorOn ? "TRUE" : "FALSE"} (Start=${s ? 1 : 0} & EstopNC=${e ? 1 : 0}) | Q0.1 := ${rejectOn ? "TRUE" : "FALSE"}`;
    }
    ["plcStartBtn", "plcEstopOk", "plcPartSensor", "plcTallFault"].forEach((id) => document.getElementById(id)?.addEventListener("change", updatePlc));
    updatePlc();
  }

  /* ==================== MAIN HUB CONTROLLER ==================== */
  window.initRoboticsAdvancedHub = function ({ yearMode = "3rd" } = {}) {
    injectExtraStyles();
    const advRoot = window.ROBOTICS_ADV_DATA;
    const baseData = window.ROBOTICS_DOMAIN_DATA || {};
    if (!advRoot) return;

    const isFourth = yearMode === "4th";
    const yrTag = isFourth ? "4th" : "3rd";
    const adv = isFourth ? advRoot.year4th : advRoot.year3rd;

    const modKey = `robotics.${yrTag}.modules.v1`;
    const internKey = `robotics.${yrTag}.internships.v1`;
    const projKey = `robotics.${yrTag}.projects.v1`;

    // Theme switching identical to 2nd Year
    const savedTheme = localStorage.getItem("roboticsDomain.theme.v1") || "cyber";
    function applyTheme(t) {
      const valid = ["cyber", "emerald", "light"].includes(t) ? t : "cyber";
      document.body.classList.remove("theme-cyber", "theme-emerald", "theme-light");
      document.body.classList.add(`theme-${valid}`);
      localStorage.setItem("roboticsDomain.theme.v1", valid);
      document.querySelectorAll("[data-theme-choice]").forEach((b) => b.classList.toggle("active", b.dataset.themeChoice === valid));
    }
    applyTheme(savedTheme);
    document.querySelectorAll("[data-theme-choice]").forEach((b) => b.addEventListener("click", () => applyTheme(b.dataset.themeChoice)));

    // Floating Particles & Sidebar Mobile
    startParticles("particlesCanvas", 34, false, null);
    startParticles("heroParticlesCanvas", 22, true, ["ROS 2", "SLAM", "MPC", "PID", "YOLO", "Nav2"]);
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");
    document.getElementById("mobileMenuBtn")?.addEventListener("click", () => { sidebar?.classList.toggle("open"); overlay?.classList.toggle("active"); });
    overlay?.addEventListener("click", () => { sidebar?.classList.remove("open"); overlay?.classList.remove("active"); });

    // Merge 2nd-year projects (rewriting asset paths cleanly) + new 3rd/4th year real-time projects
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
      if (document.getElementById("statModulesText")) document.getElementById("statModulesText").textContent = `${mDone} / ${adv.modules.length}`;
      if (document.getElementById("statProjectsText")) document.getElementById("statProjectsText").textContent = `${pDone} / ${allProjects.length}`;
      if (document.getElementById("progressPctValue")) document.getElementById("progressPctValue").textContent = `${pct}%`;
      const arc = document.getElementById("progressDonutArc");
      if (arc) arc.style.strokeDashoffset = String(201 - (201 * pct) / 100);
    }

    // 1. Learning Roadmap (Colorful Nodes matching Modules)
    const rRow = document.getElementById("roadmapRow");
    if (rRow) {
      rRow.innerHTML = adv.roadmap.map((node) => `
        <div class="roadmap-node node-${node.color}" onclick="openRobAdvRoadmapStage(${node.stage})">
          <span class="node-num">${node.num}</span>
          <div class="node-ring"><i class="fa-solid ${node.icon}"></i></div>
          <div class="node-title">${esc(node.title)}</div>
          <div class="node-sub">${esc(node.subtitle)}</div>
        </div>
      `).join("");
    }

    window.openRobAdvRoadmapStage = function (stageNum) {
      const items = stageNum ? adv.roadmap.filter((s) => s.stage === stageNum) : adv.roadmap;
      const html = items.map((s) => `
        <div class="res-card" style="margin-bottom:10px;">
          <h4>${s.num}. ${esc(s.title)} — <span style="color:#22d3ee;">${esc(s.subtitle)}</span></h4>
          <ul style="margin-left:18px;margin-top:6px;font-size:12.5px;color:#cbd5e1;">
            ${s.milestones.map((m) => `<li>${esc(m)}</li>`).join("")}
          </ul>
        </div>
      `).join("");
      openModal(stageNum ? `Stage ${stageNum} Robotics Milestones` : `${adv.yearLabel} Roadmap`, html);
    };

    // 2. Colorful Gradient Learning Modules Grid (2nd-year box aesthetics)
    let curLevel = "ALL";
    let curQuery = "";
    function renderModules() {
      const grid = document.getElementById("modulesGrid");
      if (!grid) return;
      grid.className = isFourth ? "modules-grid-9" : "modules-grid-8";
      const doneSet = new Set(loadJson(modKey, []));
      const q = curQuery.toLowerCase();
      const filtered = adv.modules.filter((m) =>
        (curLevel === "ALL" || m.difficulty === curLevel) &&
        (!q || `${m.title} ${m.summary} ${m.topics.map((t) => t.name).join(" ")}`.toLowerCase().includes(q))
      );
      if (!filtered.length) {
        grid.innerHTML = `<p class="muted-sm" style="grid-column:1/-1;">No modules match "${esc(curQuery)}".</p>`;
        return;
      }
      grid.innerHTML = filtered.map((m) => `
        <a href="robotics-module.html?id=${encodeURIComponent(m.id)}" class="module-box mod-theme-${m.themeColor}" title="${esc(m.title)}">
          ${doneSet.has(m.id) ? '<span class="mod-done-badge"><i class="fa-solid fa-check"></i> Done</span>' : ""}
          <div class="mod-box-title">${esc(m.title)}</div>
          <div class="mod-box-icon"><i class="fa-solid ${m.icon}"></i></div>
          <div class="mod-box-foot">
            <span><i class="fa-regular fa-clock"></i> ${m.lessonsCount} Topics</span>
            <span class="mod-arrow-circle"><i class="fa-solid fa-arrow-right"></i></span>
          </div>
        </a>
      `).join("");
    }
    document.getElementById("levelFilter")?.addEventListener("change", (e) => { curLevel = e.target.value; renderModules(); });

    // 3. Featured Project Ideas (Right Panel) + Full Expanded Projects Grid
    const featList = document.getElementById("featuredProjectsList");
    if (featList) {
      featList.innerHTML = allProjects.slice(0, 6).map((p) => `
        <a href="#" class="featured-proj-row" data-open-proj="${esc(p.slug)}">
          <img src="${esc(p.image)}" alt="${esc(p.title)}" class="featured-proj-thumb">
          <div class="featured-proj-info">
            <strong>${esc(p.title)}</strong>
            <div class="featured-proj-tags">
              <span class="diff-pill diff-${p.difficulty.toLowerCase()}">${esc(p.difficulty)}</span>
              <span class="tech-pill">${esc(p.techTag || p.category)}</span>
            </div>
          </div>
          <i class="fa-solid fa-chevron-right muted-sm"></i>
        </a>
      `).join("");
    }

    function renderAllProjects() {
      const grid = document.getElementById("allProjectsGrid");
      if (!grid) return;
      const q = curQuery.toLowerCase();
      const list = allProjects.filter((p) => !q || `${p.title} ${p.desc} ${p.category}`.toLowerCase().includes(q));
      const countEl = document.getElementById("allProjectsCount");
      if (countEl) countEl.textContent = `(${allProjects.length} Real Builds)`;
      const viewBtn = document.getElementById("viewAllProjSidebarBtn");
      if (viewBtn) viewBtn.innerHTML = `View All Projects (${allProjects.length}) <i class="fa-solid fa-arrow-right"></i>`;

      grid.innerHTML = list.map((p) => {
        const href = p.isClassic
          ? `../../../second-year/domain/robotics/robotics-project.html?slug=${encodeURIComponent(p.slug)}`
          : "#";
        return `
          <article class="full-proj-card">
            <div class="full-proj-top">
              <img src="${esc(p.image)}" alt="${esc(p.title)}" class="full-proj-img">
              <div>
                <span class="diff-pill diff-${p.difficulty.toLowerCase()}">${esc(p.difficulty)}</span>
                <h3 style="font-size:15px;margin-top:5px;">${esc(p.title)}</h3>
              </div>
            </div>
            <p>${esc(p.desc)}</p>
            <div class="proj-links-row">
              <a href="${href}" ${p.isClassic ? "" : `data-open-proj="${esc(p.slug)}"`} class="btn-neon-primary" style="padding:6px 12px;font-size:11.5px;">Open Build</a>
              <a href="${esc(p.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn-xs-outline"><i class="fa-brands fa-github"></i> GitHub</a>
              <a href="${esc(p.docsUrl)}" target="_blank" rel="noopener noreferrer" class="btn-xs-outline"><i class="fa-solid fa-book"></i> Docs</a>
            </div>
          </article>
        `;
      }).join("");
    }

    document.addEventListener("click", (e) => {
      const trg = e.target.closest("[data-open-proj]");
      if (!trg) return;
      const slug = trg.dataset.openProj;
      const proj = allProjects.find((p) => p.slug === slug);
      if (!proj) return;
      if (proj.isClassic) {
        window.location.href = `../../../second-year/domain/robotics/robotics-project.html?slug=${encodeURIComponent(slug)}`;
        return;
      }
      e.preventDefault();
      const done = new Set(loadJson(projKey, [])).has(slug);
      openModal(proj.title, `
        <p style="margin-bottom:10px;color:#cbd5e1;">${esc(proj.desc)}</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
          <span class="pill-dark">${esc(proj.difficulty)}</span>
          <span class="pill-dark">${esc(proj.category)}</span>
          <span class="pill-dark">${esc(proj.techTag)}</span>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <a href="${esc(proj.githubUrl)}" target="_blank" rel="noopener" class="btn-neon-primary"><i class="fa-brands fa-github"></i> GitHub Repo</a>
          <a href="${esc(proj.docsUrl)}" target="_blank" rel="noopener" class="btn-glass-secondary"><i class="fa-solid fa-book"></i> Official Docs</a>
          <button type="button" id="modalToggleProjBtn" class="btn-pill-violet">${done ? "✓ Marked Built" : "Mark Project Built"}</button>
        </div>
      `);
      document.getElementById("modalToggleProjBtn")?.addEventListener("click", (btnEv) => {
        const s = new Set(loadJson(projKey, []));
        if (s.has(slug)) s.delete(slug); else { s.add(slug); burstConfetti(btnEv.currentTarget); }
        saveJson(projKey, [...s]);
        refreshStats();
        btnEv.currentTarget.textContent = s.has(slug) ? "✓ Marked Built" : "Mark Project Built";
      });
    });

    // 4. Plan, Skills, Careers, Resources
    const weeksFlow = document.getElementById("weeksFlow");
    if (weeksFlow) {
      weeksFlow.innerHTML = adv.plan.map((w) => `
        <a href="${esc(w.target)}" class="week-pill-card mod-theme-${w.color}">
          <strong>${esc(w.weeks)}</strong>
          <span>${esc(w.title)}</span>
        </a>
      `).join("");
    }
    const skillsRow = document.getElementById("skillsRow");
    if (skillsRow) {
      skillsRow.innerHTML = adv.skills.map((s) => `
        <div class="skill-badge-tile">
          <div class="skill-icon-box"><i class="fa-solid ${s.icon}"></i></div>
          <span>${esc(s.label)}</span>
        </div>
      `).join("");
    }
    const careersGrid = document.getElementById("careersGrid");
    if (careersGrid && baseData.careers) {
      careersGrid.innerHTML = baseData.careers.map((c) => `
        <article class="career-card">
          <div>
            <span class="eyebrow-pill" style="margin-bottom:8px;">${esc(c.salaryRange)}</span>
            <h3 style="font-size:16px;margin-bottom:6px;">${esc(c.title)}</h3>
            <p>${esc(c.summary)}</p>
          </div>
          <div style="font-size:12px;color:#93c5fd;">
            <div><strong>Stack:</strong> ${esc(c.languages)}</div>
            <div><strong>Companies:</strong> ${esc(c.companies)}</div>
          </div>
          <a href="../../../second-year/domain/robotics/robotics-career.html?role=${encodeURIComponent(c.slug)}" class="btn-xs-outline" style="align-self:flex-start;">Explore Career &amp; Questions <i class="fa-solid fa-arrow-right"></i></a>
        </article>
      `).join("");
    }
    const resGrid = document.getElementById("resourcesGrid");
    if (resGrid && baseData.resources) {
      resGrid.innerHTML = baseData.resources.map((r) => `
        <a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer" class="res-card">
          <div>
            <span class="eyebrow-pill" style="margin-bottom:7px;">${esc(r.category)}</span>
            <h3 style="font-size:14.5px;margin-bottom:5px;">${esc(r.title)}</h3>
            <p>${esc(r.desc)}</p>
          </div>
          <span style="font-size:12px;color:#22d3ee;font-weight:700;">Open Verified Link <i class="fa-solid fa-arrow-up-right-from-square"></i></span>
        </a>
      `).join("");
    }

    // 5. Below Verified Online Docs: Internships & (4th Year) Company Referrals + 105 Mock Qs
    const internGrid = document.getElementById("robInternshipsGrid");
    if (internGrid) {
      const savedI = new Set(loadJson(internKey, []));
      internGrid.innerHTML = adv.internships.map((it, idx) => {
        const applied = savedI.has(idx);
        return `
          <article class="rob-adv-card">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
                <span class="eyebrow-pill">${esc(it.duration)}</span>
                <span class="tech-pill">${esc(it.stipend)}</span>
              </div>
              <h3 style="font-size:15.5px;margin:0 0 4px;">${esc(it.title)}</h3>
              <div style="font-size:13px;color:#38bdf8;font-weight:700;margin-bottom:6px;">${esc(it.company)}</div>
              <p style="font-size:12.5px;opacity:.85;margin:0;line-height:1.45;"><strong>Stack:</strong> ${esc(it.skills)}</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;padding-top:10px;border-top:1px solid rgba(56,189,248,0.18);">
              <a href="${esc(it.url)}" target="_blank" rel="noopener noreferrer" class="btn-neon-primary" style="padding:6px 12px;font-size:11.5px;">Apply Role &rarr;</a>
              <button type="button" class="btn-xs-outline" data-track-intern="${idx}">${applied ? "✓ Tracked" : "Track App"}</button>
            </div>
          </article>
        `;
      }).join("");
      internGrid.querySelectorAll("[data-track-intern]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = parseInt(btn.dataset.trackIntern, 10);
          const s = new Set(loadJson(internKey, []));
          if (s.has(i)) s.delete(i); else { s.add(i); burstConfetti(btn); }
          saveJson(internKey, [...s]);
          btn.textContent = s.has(i) ? "✓ Tracked" : "Track App";
        });
      });
    }

    if (isFourth) {
      const refGrid = document.getElementById("robReferralsGrid");
      if (refGrid) {
        refGrid.innerHTML = adv.referrals.map((r) => `
          <article class="rob-adv-card">
            <div>
              <span class="eyebrow-pill" style="margin-bottom:8px;">${esc(r.track)}</span>
              <h3 style="font-size:15.5px;margin:0 0 4px;">${esc(r.company)}</h3>
              <div style="font-size:12.5px;color:#34d399;font-weight:700;margin-bottom:6px;">Target: ${esc(r.roles)}</div>
              <p style="font-size:12.5px;opacity:.85;margin:0;line-height:1.5;">${esc(r.tip)}</p>
            </div>
            <a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer" class="btn-xs-outline" style="align-self:flex-start;">Explore Careers &rarr;</a>
          </article>
        `).join("");
      }

      if (window.renderDomainMock100Section && Array.isArray(window.ROBOTICS_105_MOCK_QUESTIONS)) {
        window.renderDomainMock100Section({
          hostId: "robMock105Section",
          domainId: "robotics_4th",
          storageKey: "domMock105.robotics.4th.v1",
          heading: "105+ Robotics & Automation Placement Mock Interview Questions",
          subtitle: "Practice all 105 verified interview Q&As across ROS 2, Kinematics/MPC, SLAM/Nav2, Edge AI & VLA, Cobots, RTOS/Jetson, and ISO Safety — or launch a 10-question timed mock simulator.",
          questions: window.ROBOTICS_105_MOCK_QUESTIONS
        });
      }
    }

    // 6. Search bar wiring
    document.getElementById("globalSearchInput")?.addEventListener("input", (e) => {
      curQuery = e.target.value.trim();
      renderModules();
      renderAllProjects();
    });

    // 7. Timed Quiz Engine (same FastAPI MySQL endpoint as 2nd Year)
    let activeQuiz = [], quizAns = {}, quizTimer = null, secsLeft = 600;
    document.getElementById("loadQuizBtn")?.addEventListener("click", async () => {
      const topic = document.getElementById("quizTopicSelect")?.value || "All Topics";
      const body = document.getElementById("quizBody");
      body.innerHTML = `<p class="muted-sm">Loading curated robotics quiz from backend...</p>`;
      try {
        const res = await fetch(`${ROBOTICS_API_BASE}/quiz?topic=${encodeURIComponent(topic)}&limit=5`);
        const data = await res.json();
        activeQuiz = data.questions || [];
        quizAns = {}; secsLeft = 600;
        clearInterval(quizTimer);
        quizTimer = setInterval(() => {
          secsLeft = Math.max(0, secsLeft - 1);
          const m = String(Math.floor(secsLeft / 60)).padStart(2, "0");
          const s = String(secsLeft % 60).padStart(2, "0");
          if (document.getElementById("quizTimer")) document.getElementById("quizTimer").textContent = `${m}:${s}`;
          if (secsLeft <= 0) clearInterval(quizTimer);
        }, 1000);
        body.innerHTML = activeQuiz.map((q, idx) => `
          <div class="quiz-q-card">
            <h4>Q${idx + 1}. ${esc(q.question)}</h4>
            ${q.options.map((opt, oi) => `
              <label class="quiz-opt-label"><input type="radio" name="rq_${q.id}" value="${oi}"> <span>${esc(opt)}</span></label>
            `).join("")}
          </div>
        `).join("") + `<button type="button" id="submitRobQuizBtn" class="btn-neon-primary">Submit &amp; Save Score</button>`;
        body.querySelectorAll("input[type='radio']").forEach((inp) => {
          inp.addEventListener("change", () => { quizAns[inp.name.slice(3)] = parseInt(inp.value, 10); });
        });
        document.getElementById("submitRobQuizBtn")?.addEventListener("click", async () => {
          clearInterval(quizTimer);
          const filled = {};
          activeQuiz.forEach((q) => { filled[q.id] = quizAns[q.id] ?? -1; });
          const sr = await fetch(`${ROBOTICS_API_BASE}/quiz/submit`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ topic, difficulty: "Mixed", answers: filled, time_taken_seconds: 600 - secsLeft })
          });
          const result = await sr.json();
          burstConfetti(document.getElementById("quizSection"));
          body.innerHTML = `<div class="quiz-q-card" style="border-color:#10b981;"><h3 style="color:#34d399;">Score: ${result.score} / ${result.totalQuestions} (${result.percentage}%)</h3></div>` +
            (result.results || []).map((r, i) => `
              <div class="quiz-q-card" style="border-color:${r.isCorrect ? "rgba(16,185,129,0.5)" : "rgba(248,113,113,0.5)"}">
                <h4>Q${i + 1}. ${r.isCorrect ? "✅" : "❌"} ${esc(r.question)}</h4>
                <p class="muted-sm"><strong>Correct:</strong> ${esc(r.correctOption)}</p>
              </div>
            `).join("");
        });
      } catch (err) {
        body.innerHTML = `<p style="color:#f87171;">Quiz fetch error: ${esc(err.message)}</p>`;
      }
    });

    // 8. Modals & Notifications
    function openModal(title, html) {
      document.getElementById("modalTitle").textContent = title;
      document.getElementById("modalBody").innerHTML = html;
      document.getElementById("cyberModal")?.classList.remove("hidden");
    }
    document.getElementById("modalCloseBtn")?.addEventListener("click", () => document.getElementById("cyberModal")?.classList.add("hidden"));
    document.getElementById("cyberModal")?.addEventListener("click", (e) => { if (e.target.id === "cyberModal") e.target.classList.add("hidden"); });
    document.getElementById("notifBtn")?.addEventListener("click", () => document.getElementById("notifPopover")?.classList.toggle("hidden"));
    document.getElementById("closeNotifBtn")?.addEventListener("click", () => document.getElementById("notifPopover")?.classList.add("hidden"));
    document.getElementById("viewRoadmapBtn")?.addEventListener("click", () => window.openRobAdvRoadmapStage(0));
    document.getElementById("watchIntroBtn")?.addEventListener("click", () => {
      openModal(`${adv.yearLabel} — Kickoff Overview`, `
        <p style="margin-bottom:12px;color:#cbd5e1;">${esc(adv.heroDesc)}</p>
        <a href="#modulesSection" onclick="document.getElementById('cyberModal').classList.add('hidden')" class="btn-neon-primary">Jump to Modules</a>
      `);
    });

    initInteractiveSimulators();
    renderModules();
    renderAllProjects();
    refreshStats();
  };

  /* ==================== MODULE STUDY PAGE CONTROLLER ==================== */
  window.initRoboticsAdvancedModule = function ({ yearMode = "3rd" } = {}) {
    const advRoot = window.ROBOTICS_ADV_DATA;
    if (!advRoot) return;
    const isFourth = yearMode === "4th";
    const yrTag = isFourth ? "4th" : "3rd";
    const adv = isFourth ? advRoot.year4th : advRoot.year3rd;
    const modKey = `robotics.${yrTag}.modules.v1`;
    const topicKey = `robotics.${yrTag}.topics.v1`;

    const params = new URLSearchParams(window.location.search);
    const modId = params.get("id") || adv.modules[0].id;
    const idx = Math.max(0, adv.modules.findIndex((m) => m.id === modId));
    const mod = adv.modules[idx];
    const prevMod = idx > 0 ? adv.modules[idx - 1] : null;
    const nextMod = idx < adv.modules.length - 1 ? adv.modules[idx + 1] : null;
    let activeIdx = 0;

    document.title = `${mod.title} | ${adv.yearLabel} Robotics Hub`;
    const savedTheme = localStorage.getItem("roboticsDomain.theme.v1") || "cyber";
    document.body.dataset.theme = savedTheme;

    const svgMap = {
      ros2_graph: `<svg viewBox="0 0 600 160" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="156" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="24" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">ROS 2 COMPUTATION GRAPH &amp; AUTONOMY PIPELINE</text><rect x="40" y="56" width="135" height="54" rx="10" fill="#172554" stroke="#22d3ee"/><text x="107" y="87" text-anchor="middle" fill="#67e8f9" font-family="monospace" font-size="10">/sensors + /tf2</text><line x1="175" y1="83" x2="230" y2="83" stroke="#22d3ee" stroke-width="2.5"/><rect x="230" y="56" width="140" height="54" rx="10" fill="#1e1b4b" stroke="#a855f7"/><text x="300" y="87" text-anchor="middle" fill="#e9d5ff" font-family="monospace" font-size="10">/planner + AI</text><line x1="370" y1="83" x2="425" y2="83" stroke="#10b981" stroke-width="2.5"/><rect x="425" y="56" width="135" height="54" rx="10" fill="#064e3b" stroke="#10b981"/><text x="492" y="87" text-anchor="middle" fill="#6ee7b7" font-family="monospace" font-size="10">/ros2_control</text></svg>`,
      arm_kin: `<svg viewBox="0 0 600 160" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="156" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="24" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">ARTICULATED KINEMATICS, TRAJECTORY &amp; GRASP FRAME</text><line x1="150" y1="136" x2="255" y2="66" stroke="#22d3ee" stroke-width="10" stroke-linecap="round"/><line x1="255" y1="66" x2="410" y2="86" stroke="#a855f7" stroke-width="8" stroke-linecap="round"/><circle cx="150" cy="136" r="8" fill="#09122e" stroke="#3b82f6" stroke-width="3"/><circle cx="255" cy="66" r="7" fill="#09122e" stroke="#22d3ee" stroke-width="3"/><circle cx="410" cy="86" r="6" fill="#10b981"/><text x="424" y="90" fill="#6ee7b7" font-family="monospace" font-size="11">TCP SE(3) Pose</text></svg>`,
      slam_rover: `<svg viewBox="0 0 600 160" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="156" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="24" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">AUTONOMOUS MOBILE ROBOT SLAM &amp; KINEMATICS</text><rect x="190" y="50" width="220" height="76" rx="12" fill="#111d4a" stroke="#22d3ee" stroke-width="2"/><text x="300" y="84" text-anchor="middle" fill="#fff" font-family="monospace" font-size="11">v = (Vr+Vl)/2 · w = (Vr-Vl)/L</text><text x="300" y="104" text-anchor="middle" fill="#6ee7b7" font-family="monospace" font-size="10">EKF / Pose-Graph + Nav2 MPPI</text></svg>`,
      lidar_scan: `<svg viewBox="0 0 600 160" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="156" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="24" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">3D PERCEPTION, LiDAR &amp; DEPTH SENSING</text><circle cx="130" cy="92" r="22" fill="#172554" stroke="#22d3ee" stroke-width="2.5"/><path d="M152 92 L435 46 L435 138 Z" fill="#22d3ee" fill-opacity="0.16"/><rect x="435" y="60" width="75" height="64" rx="8" fill="#1e293b" stroke="#f43f5e"/><text x="472" y="96" text-anchor="middle" fill="#fda4af" font-family="monospace" font-size="10">OBJECT / WALL</text></svg>`,
      pid_loop: `<svg viewBox="0 0 600 160" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="156" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="24" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">CLOSED-LOOP FEEDBACK, MPC &amp; INTELLIGENT CONTROL</text><circle cx="95" cy="82" r="15" fill="#172554" stroke="#22d3ee"/><text x="95" y="86" text-anchor="middle" fill="#fff" font-family="monospace" font-size="12">Σ</text><line x1="110" y1="82" x2="175" y2="82" stroke="#3b82f6" stroke-width="2.5"/><rect x="175" y="52" width="150" height="58" rx="10" fill="#1e1b4b" stroke="#a855f7"/><text x="250" y="85" text-anchor="middle" fill="#e9d5ff" font-family="monospace" font-size="11" font-weight="700">PID / MPC / RL</text><line x1="325" y1="82" x2="385" y2="82" stroke="#10b981" stroke-width="2.5"/><rect x="385" y="52" width="135" height="58" rx="10" fill="#064e3b" stroke="#10b981"/><text x="452" y="85" text-anchor="middle" fill="#6ee7b7" font-family="monospace" font-size="11" font-weight="700">ROBOT PLANT</text><path d="M520 82 H555 V135 H95 V97" stroke="#f59e0b" stroke-width="2" fill="none"/></svg>`,
      plc_ladder: `<svg viewBox="0 0 600 160" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="156" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="24" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">INDUSTRIAL AUTOMATION, SCADA &amp; ISO SAFETY CHAIN</text><line x1="50" y1="45" x2="50" y2="140" stroke="#22d3ee" stroke-width="3"/><line x1="550" y1="45" x2="550" y2="140" stroke="#22d3ee" stroke-width="3"/><path d="M50 82 H550" stroke="#10b981" stroke-width="2.5" fill="none"/><rect x="90" y="70" width="110" height="22" rx="4" fill="#09122e" stroke="#10b981"/><text x="145" y="85" text-anchor="middle" fill="#fff" font-family="monospace" font-size="9">CELL ENABLE</text><rect x="240" y="70" width="120" height="22" rx="4" fill="#09122e" stroke="#f59e0b"/><text x="300" y="85" text-anchor="middle" fill="#fff" font-family="monospace" font-size="9">NC SAFETY STO</text><circle cx="485" cy="82" r="16" fill="#064e3b" stroke="#10b981" stroke-width="2"/><text x="485" y="86" text-anchor="middle" fill="#fff" font-family="monospace" font-size="9">ACT</text></svg>`,
      encoder: `<svg viewBox="0 0 600 160" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="156" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="24" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">REAL-TIME BUS, ENCODERS &amp; SENSOR DIAGNOSTICS</text><path d="M80 72 H140 V45 H220 V72 H300 V45 H380 V72 H490" stroke="#22d3ee" stroke-width="2.5" fill="none"/><path d="M80 118 H180 V91 H260 V118 H340 V91 H420 V118 H490" stroke="#a855f7" stroke-width="2.5" fill="none"/><text x="45" y="64" fill="#67e8f9" font-family="monospace" font-size="11">CH A</text><text x="45" y="110" fill="#e9d5ff" font-family="monospace" font-size="11">CH B</text></svg>`,
      motor_drive: `<svg viewBox="0 0 600 160" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="156" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="24" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">EMBEDDED SBC / JETSON / RTOS / MOTOR STAGE</text><rect x="65" y="52" width="130" height="66" rx="10" fill="#172554" stroke="#3b82f6"/><text x="130" y="89" text-anchor="middle" fill="#fff" font-family="monospace" font-size="10">JETSON / LINUX</text><line x1="195" y1="85" x2="255" y2="85" stroke="#22d3ee" stroke-width="4"/><rect x="255" y="52" width="135" height="66" rx="10" fill="#1e1b4b" stroke="#a855f7"/><text x="322" y="89" text-anchor="middle" fill="#e9d5ff" font-family="monospace" font-size="10">CAN / UART / SPI</text><line x1="390" y1="85" x2="445" y2="85" stroke="#10b981" stroke-width="4"/><rect x="445" y="52" width="100" height="66" rx="10" fill="#064e3b" stroke="#10b981"/><text x="495" y="89" text-anchor="middle" fill="#6ee7b7" font-family="monospace" font-size="10">RTOS / FOC</text></svg>`,
      pwm_wave: `<svg viewBox="0 0 600 160" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="156" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="24" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">PWM / REAL-TIME SIGNAL &amp; IMAGE PROCESSING</text><path d="M50 110 H80 V55 H160 V110 H280 V55 H360 V110 H540" stroke="#22d3ee" stroke-width="3" fill="none"/><text x="300" y="136" text-anchor="middle" fill="#c4b5fd" font-family="monospace" font-size="10">Deterministic Timing &amp; Edge Kernel Execution</text></svg>`,
      hbridge: `<svg viewBox="0 0 600 160" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="156" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="24" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">SAFE HARDWARE / POWER STAGE INTERLOCK</text><rect x="130" y="52" width="140" height="62" rx="10" fill="#0c4a6e" stroke="#22d3ee"/><text x="200" y="87" text-anchor="middle" fill="#fff" font-family="monospace" font-size="11">MCU / RTOS</text><line x1="270" y1="83" x2="340" y2="83" stroke="#10b981" stroke-width="3"/><rect x="340" y="52" width="150" height="62" rx="10" fill="#064e3b" stroke="#10b981"/><text x="415" y="87" text-anchor="middle" fill="#6ee7b7" font-family="monospace" font-size="11">H-BRIDGE / STO</text></svg>`
    };

    document.getElementById("modNavPill").textContent = `${mod.stage} (${mod.duration})`;
    document.getElementById("modHeroCard").innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:14px;">
        <div>
          <span class="pill-dark" style="color:#22d3ee;">${esc(mod.stage)} • ${esc(mod.difficulty)} • ${mod.topics.length} Topics</span>
          <h1 style="font-size:1.7rem;margin:10px 0 6px;">${esc(mod.title)}</h1>
          <p style="color:#cbd5e1;font-size:0.93rem;max-width:840px;line-height:1.55;">${esc(mod.summary)}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${prevMod ? `<a href="robotics-module.html?id=${encodeURIComponent(prevMod.id)}" class="btn-outline-cyber" style="padding:8px 14px;font-size:0.82rem;"><i class="fa-solid fa-chevron-left"></i> Prev Module</a>` : ""}
          ${nextMod ? `<a href="robotics-module.html?id=${encodeURIComponent(nextMod.id)}" class="btn-glow-primary" style="padding:8px 14px;font-size:0.82rem;">Next Module <i class="fa-solid fa-chevron-right"></i></a>` : ""}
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
        b.style.borderColor = i === activeIdx ? "#22d3ee" : "rgba(99,102,241,0.28)";
        b.style.background = i === activeIdx ? "rgba(34,211,238,0.18)" : "rgba(9,16,44,0.85)";
      });

      document.getElementById("topicDetailMount").innerHTML = `
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">
          <span class="pill-dark" style="color:#22d3ee;">Topic ${activeIdx + 1} of ${mod.topics.length}</span>
          <div style="display:flex;gap:8px;align-items:center;">
            <span class="pill-dark" style="color:#c4b5fd;">${esc(mod.stage)}</span>
            <button id="markTopicReadBtn" class="pill-dark" style="cursor:pointer;color:${topicDone.has(tKey) ? "#6ee7b7" : "#fff"};border-color:${topicDone.has(tKey) ? "#10b981" : "rgba(99,102,241,0.3)"};">
              ${topicDone.has(tKey) ? "✓ Topic Read" : "Mark Topic Read"}
            </button>
          </div>
        </div>
        <h2 style="font-size:1.55rem;margin-bottom:10px;">${esc(t.name)}</h2>
        <div style="background:#030714;border:1px solid rgba(34,211,238,0.28);border-radius:14px;padding:12px;margin:14px 0;text-align:center;">
          ${svgMap[t.diagram] || svgMap.ros2_graph}
        </div>
        <p style="font-size:0.97rem;color:#e2e8f0;line-height:1.72;margin-bottom:16px;">${esc(t.note)}</p>
        <div style="padding:14px;border-radius:12px;background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.35);margin-bottom:16px;">
          <strong style="color:#6ee7b7;"><i class="fa-solid fa-robot"></i> Real Robot &amp; Industry Application:</strong>
          <p style="margin-top:4px;font-size:0.9rem;color:#ecfdf5;">${esc(t.example)}</p>
        </div>
        <div style="padding:14px;border-radius:12px;background:rgba(8,14,38,0.88);border:1px solid rgba(99,102,241,0.3);margin-bottom:16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
            <h4 style="color:#22d3ee;">${isFourth ? "4th-Year" : "3rd-Year"} Engineering Tasks &amp; Lab</h4>
            <a href="../../../second-year/domain/robotics/robotics-coding-practice.html" class="btn-outline-cyber" style="padding:5px 12px;font-size:0.76rem;">Open 100 Coding Practice Lab &rarr;</a>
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
            ${activeIdx < mod.topics.length - 1 ? `<button id="nextTopicBtn" class="btn-glow-primary" style="padding:7px 14px;font-size:0.8rem;">Next Topic &rarr;</button>` : ""}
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
          const picked = parseInt(btn.dataset.opt, 10);
          const ok = picked === t.mcq.ans;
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
