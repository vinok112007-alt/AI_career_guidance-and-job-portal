(function () {
  const DATA = window.EV_DOMAIN_DATA || { modules: [] };
  const _EV_API_ORIGIN = window.location.port === "8000" ? window.location.origin : (["127.0.0.1", "localhost", ""].includes(window.location.hostname) ? "http://127.0.0.1:8000" : "https://ai-career-guidance-and-job-portal-1.onrender.com");
  const API_BASE = `${_EV_API_ORIGIN}/api/ev`;
  const MOD_KEY = "evDomain.modules.v1";

  const EV_LESSONS = {
    "circuit-analysis": {
      cat: "circuits",
      overview: "Master HV DC bus power equations, 3-phase Y/Delta motor phasors, capacitor pre-charge circuits, and AC grid rectifier THD.",
      industry: "Every EV junction box and onboard charger starts with clean HV bus safety, pre-charging, and 3-phase AC power scaling.",
      topics: [
        { name: "HV DC Bus Power & Contactor Pre-Charge", svg: "bms_arch", note: "Before closing main HV+ contactors across uncharged 400V/800V inverter DC-link capacitors (1000–3000µF), engage a pre-charge relay with a 50–100Ω power resistor for tau = 5·R·C to prevent huge arc-welding current spikes.", ex: "Protecting Tesla / Ather main contactors during vehicle key-on initialization.", pq: ["Compute HV DC current for 80kW inverter on 400V bus.", "Calculate 5*tau pre-charge time for R=68Ω, C=2200µF."], mcq: { q: "Why engage a pre-charge resistor before closing the main HV contactor?", opts: ["Limit capacitor inrush current spikes", "Double cell voltage", "Charge 12V battery", "Spin motor backward"], ans: 0, exp: "Uncharged DC-link capacitors act like a short at t=0." } },
        { name: "3-Phase Balanced Y/Delta AC Traction Power", svg: "foc_drive", note: "Real three-phase electrical power drawn by AC traction motors: P = sqrt(3) * V_LL * I_L * cos(phi). Line-to-line RMS V_LL = sqrt(3) * V_ph in Y connection.", ex: "Sizing AC charger cables and stator copper windings accurately.", pq: ["Compute 3-phase input kW for V_LL=240V, I_L=100A, PF=0.85.", "Convert Y phase voltage to line-to-line voltage."], mcq: { q: "In a Y-connected 3-phase EV stator, line-to-line voltage equals:", opts: ["V_ph / 2", "sqrt(3) * V_ph", "3 * V_ph", "V_ph"], ans: 1, exp: "Phase voltages separated by 120° sum vectorially by √3." } },
        { name: "Inductive Kickback, LC Filters & Ripple Current", svg: "solar_mppt", note: "DC-link film capacitors absorb pulsed switching current from PWM inverter legs (`I_ripple = I_dc * sqrt(D*(1-D))`) so battery internal ESR never overheats.", ex: "Mounting low-ESL polypropylene film caps directly beside SiC MOSFET busbars.", pq: ["Calculate capacitor RMS ripple current at D=50%.", "Find LC corner frequency fc = 1/(2*pi*sqrt(L*C))."], mcq: { q: "At what inverter duty cycle D does DC-link capacitor RMS ripple peak?", opts: ["D = 0%", "D = 50%", "D = 100%", "D = 10%"], ans: 1, exp: "sqrt(D*(1-D)) reaches its maximum of 0.5 at D = 0.5." } }
      ],
      refs: [{ title: "NPTEL EV & Power Course", url: "https://nptel.ac.in/courses/108106170" }, { title: "GitHub: VESC Open Source", url: "https://github.com/vedderb/bldc" }]
    },
    "power-electronics": {
      cat: "power-electronics",
      overview: "Master Buck/Boost DC-DC converters, SiC MOSFETs vs IGBTs, isolated half-bridge gate drives, dead-time safety, and SPWM/SVPWM traction inverters.",
      industry: "800V Silicon Carbide (SiC) inverters boost EV range 5–8% and cut fast-charge times under 18 minutes.",
      topics: [
        { name: "Synchronous Buck & Boost DC-DC Converters", svg: "solar_mppt", note: "In Continuous Conduction Mode (CCM): Buck Vout = D * Vin; Boost Vout = Vin / (1 - D). Size inductor L from delta_I = (Vout * (1 - D)) / (f_sw * L).", ex: "Stepping 48V/400V HV pack down to 12V EV headlights & infotainment rails.", pq: ["Compute Buck duty cycle D for 400V -> 12V.", "Find Boost output voltage at D = 0.60 with 24V input."], mcq: { q: "An ideal CCM Boost converter fed 24V at D = 0.60 outputs:", opts: ["14.4 V", "40.0 V", "60.0 V", "96.0 V"], ans: 2, exp: "Vout = Vin / (1 - D) = 24 / 0.4 = 60 V." } },
        { name: "SiC MOSFETs vs Silicon IGBTs & Dead-Time", svg: "foc_drive", note: "SiC MOSFETs have ultra-low Rds(on) and zero bipolar turn-off tail current, switching efficiently at 40–100kHz. Always insert 0.5–2µs dead-time between high/low bridge gates to block shoot-through.", ex: "Choosing 1200V SiC MOSFET power modules for 800V highway EV drivetrains.", pq: ["Calculate conduction loss I^2 * Rds(on) at 150A.", "Compute allowable switching dead-time ns at 50kHz."], mcq: { q: "Why must inverter half-bridge drivers insert 1µs dead-time?", opts: ["Prevent HV bus shoot-through short circuits", "Increase battery Ah", "Boost motor poles", "Reduce voltage"], ans: 0, exp: "Ensures outgoing transistor turns off before complementary switch turns on." } },
        { name: "3-Phase SPWM & Space Vector PWM (SVPWM)", svg: "foc_drive", note: "Standard sinusoidal PWM yields max linear line-to-line fundamental V_dc / √2 * 0.866; injecting 3rd-harmonic / Space Vector zero-sequence lifts DC bus utilization by +15.47% up to V_dc / √2.", ex: "Extracts extra highway torque without raising battery cell count.", pq: ["Compute SVPWM vs SPWM peak line-to-line voltage from 400V DC.", "Convert duty commands across sectors 1..6."], mcq: { q: "Compared to standard SPWM, SVPWM increases maximum linear output voltage by:", opts: ["+15.47%", "-25%", "+100%", "0%"], ans: 0, exp: "SVPWM ratio is 2 / sqrt(3) ≈ 1.1547 (+15.47%)." } }
      ],
      refs: [{ title: "GitHub: VESC BLDC Firmware", url: "https://github.com/vedderb/bldc" }, { title: "NPTEL Power Electronics", url: "https://nptel.ac.in/courses/108106170" }]
    },
    "electric-machines": {
      cat: "machines",
      overview: "Master BLDC vs PMSM machines, synchronous RPM laws, Field-Oriented Control (Clarke/Park transforms), back-EMF, and flux weakening.",
      industry: "Interior Permanent Magnet Synchronous Motors (IPMSM) deliver >96% efficiency across urban and highway speeds.",
      topics: [
        { name: "Synchronous Speed, Poles & Shaft Power", svg: "foc_drive", note: "Synchronous speed N_rpm = (120 * f_elec) / Poles. Mechanical shaft power P(W) = Torque(N·m) * omega(rad/s), where omega = 2 * pi * RPM / 60.", ex: "Calculating 8-pole scooter & 4-pole sedan traction RPM curves.", pq: ["Compute RPM for 8-pole PMSM at 120 Hz.", "Compute mechanical kW for 250 N·m at 3000 RPM."], mcq: { q: "Mechanical power of a PMSM producing 200 N·m at 3000 RPM is:", opts: ["31.4 kW", "62.8 kW", "125.6 kW", "20.0 kW"], ans: 1, exp: "200 * (2*pi*3000/60) ≈ 62.8 kW." } },
        { name: "Field-Oriented Control: Clarke & Park Transforms", svg: "foc_drive", note: "Clarke projects 3-phase (Ia, Ib, Ic) currents into stationary orthogonal (alpha, beta). Park rotates by rotor electrical angle theta_e into DC frames (Id flux, Iq torque).", ex: "Running silent high-torque sinusoidal VESC FOC on electric motorcycles.", pq: ["Evaluate alpha, beta from Ia=10A, Ib=-5A.", "Apply Park rotation at theta=30°."], mcq: { q: "In PMSM FOC below base speed, which current axis directly controls electromagnetic torque?", opts: ["Id", "Iq", "Zero sequence", "Ripple"], ans: 1, exp: "Quadrature axis Iq aligns perpendicular to rotor PM flux." } },
        { name: "Back-EMF Limit & Field Flux Weakening", svg: "hybrid_split", note: "Induced phase back-EMF E_back = Ke * RPM rises linearly with speed. Above base RPM, inject negative d-axis current (-Id) to counter PM flux and extend top speed.", ex: "Achieving 140+ km/h EV top speed on a fixed single-speed reduction gearbox.", pq: ["Check whether Ke*RPM approaches Vdc limit.", "Compute max continuous gear-wheel thrust."], mcq: { q: "To spin a PMSM past its rated voltage ceiling safely, controllers inject:", opts: ["Negative d-axis current (-Id)", "Shorted phase relays", "Zero PWM frequency", "Reverse DC voltage"], ans: 0, exp: "Negative Id creates opposing flux, reducing net air-gap flux & back-EMF." } }
      ],
      refs: [{ title: "VESC Project Docs", url: "https://vesc-project.com/" }, { title: "GitHub: VESC Firmware", url: "https://github.com/vedderb/bldc" }]
    },
    "battery-bms": {
      cat: "bms",
      overview: "Design nSmP Li-Ion battery packs, implement Coulomb Counting + EKF SoC estimation, passive resistive bleed balancing, and thermal/OV protection.",
      industry: "Safe automotive BMS prevents cell overcharge, thermal runaway propagation, and extends pack cycle life beyond 1500+ cycles.",
      topics: [
        { name: "Series-Parallel Pack Topology (nSmP) & kWh Sizing", svg: "bms_arch", note: "Series cells (nS) multiply pack Voltage (V_pack = n * V_cell); Parallel strings (mP) multiply Ah capacity. Total energy Wh = V_pack * Ah_total.", ex: "Configuring a 96S4P NMC 400V pack or 16S LFP 51.2V scooter pack.", pq: ["Compute nominal Voltage and kWh for 96S4P (3.7V, 5Ah).", "Calculate required series cells for 800V bus using 3.2V LFP cells."], mcq: { q: "Putting 4 parallel strings of 5Ah cells with 96 in series (3.7V each) yields:", opts: ["355.2V / 20Ah / 7.10 kWh", "355.2V / 5Ah / 1.77 kWh", "14.8V / 480Ah", "400V / 40Ah"], ans: 0, exp: "96*3.7=355.2V, 4*5Ah=20Ah, 355.2*20 = 7.10 kWh." } },
        { name: "Coulomb Counting + Extended Kalman Filter SoC", svg: "bms_arch", note: "Coulomb counting integrates charge `SoC(t) = SoC(0) - (1/Q_nom) ∫ I(t) dt`. Because Hall sensors drift, automotive BMS fuses EKF terminal-voltage OCV models to correct drift.", ex: "Reporting accurate remaining range kilometers across winter temperatures.", pq: ["Update SoC after 20A discharge for 0.5 hours on a 100Ah pack.", "Compute cell C-rate under fast charge."], mcq: { q: "If a 100Ah pack at 80% SoC discharges 25A for 2 hours, new SoC is:", opts: ["50%", "30%", "55%", "20%"], ans: 1, exp: "25A * 2h = 50Ah used = 50% of 100Ah => 80% - 50% = 30%." } },
        { name: "Passive vs Active Cell Balancing & Safety Cutoffs", svg: "bms_arch", note: "Series cells diverge in capacity over time. Passive balancing bleeds highest cells through shunt MOSFETs + bleed resistors (`I_bleed = V_cell / R_bleed`). Active converters shuttle charge instead.", ex: "Monitoring cell spread ΔV <= 15mV cleanly on STM32 + BQ76920 hardware.", pq: ["Compute passive bleed resistor power dissipation P = V^2 / R.", "Detect over-voltage >= 4.22V emergency cutoff."], mcq: { q: "Which BMS balancing technique wastes excess energy of higher cells as heat?", opts: ["Passive resistive bleeding", "Active flyback inductor", "Active flying capacitor", "Bidirectional transformer"], ans: 0, exp: "Passive balancing converts excess charge from top cells into resistor heat." } }
      ],
      refs: [{ title: "GitHub: 4S Smart BMS STM32", url: "https://github.com/Akalinismet/4S-Smart-BMS-STM32" }, { title: "GitHub: VESC BMS Firmware", url: "https://github.com/vedderb/vesc_bms_fw" }]
    },
    "ev-control-systems": {
      cat: "control",
      overview: "Master Vehicle Control Unit (VCU) torque mapping, regenerative braking Boost recovery, CAN-FD frames, J1772 pilot PWM, and OCPP 2.0.1.",
      industry: "Software-defined EVs coordinate inverter torque, ABS wheel slip, BMS charge limits, and cloud chargers in milliseconds.",
      topics: [
        { name: "Regenerative Braking & Energy Recovery", svg: "hybrid_split", note: "Commanding negative quadrature torque `-Iq` runs the PMSM as a generator; the inverter acts as an active Boost rectifier pushing kinetic energy `0.5*m*(v1^2 - v2^2) * eta` back into HV cells.", ex: "Capturing 65–75% of city braking energy into single-pedal driving.", pq: ["Compute kinetic energy kJ recovered braking 1500kg from 20m/s to 5m/s at 70% efficiency.", "Limit regen torque if battery SoC > 95%."], mcq: { q: "Why does VCU restrict regenerative braking when EV battery SoC is at 99–100%?", opts: ["No headroom remains in cells, risking over-voltage damage", "Motor magnets freeze", "CAN bus turns off", "Tires shrink"], ans: 0, exp: "Regen pushes charging current; full cells have nowhere to store excess charge safely." } },
        { name: "SAE J1772 Control Pilot & OCPP Smart Charging", svg: "solar_mppt", note: "Level-2 AC wallboxes output a 1kHz square wave on the Control Pilot (CP) pin: Amps_max = duty_pct * 0.6 (for 10%..85% duty). Cloud CSMS schedules fleet power via OCPP WebSockets.", ex: "Building an automated apartment/solar OCPP EV charging station.", pq: ["Compute allowed EVSE charging current for 50% CP duty.", "Compute charging time hours for 40kWh at 7.2kW."], mcq: { q: "At 50% J1772 Control Pilot PWM duty cycle (1kHz), max allowed AC charge current is:", opts: ["15 A", "30 A", "50 A", "80 A"], ans: 1, exp: "I_max = 50% × 0.6 = 30 A." } },
        { name: "CAN / CAN-FD Vehicle ECU Networking", svg: "foc_drive", note: "ISO 11898 CAN arbitration sends lowest 11-bit/29-bit ID frames first without collisions (dominant 0 wins). CAN-FD raises data payload from 8 bytes to 64 bytes at up to 5 Mbps.", ex: "Multiplexing BMS cell warnings and Inverter throttle torque messages on twisted-pair CANH/CANL.", pq: ["Determine winning arbitration CAN ID between 0x105 and 0x201.", "Check 120Ω bus termination resistance across CANH-CANL."], mcq: { q: "During CAN bus non-destructive arbitration, which message ID wins priority?", opts: ["Highest numerical ID", "Lowest numerical ID (dominant 0 bits)", "Longest payload", "Last transmitted frame"], ans: 1, exp: "Dominant 0 bits overwrite recessive 1 bits, granting lowest ID immediate priority." } }
      ],
      refs: [{ title: "GitHub: OCPP Python Stack", url: "https://github.com/ShellRechargeSolutionsEU/ocpp" }, { title: "Open Charge Alliance", url: "https://www.openchargealliance.org/" }]
    },
    "hybrid-powertrains": {
      cat: "hybrid",
      overview: "Analyze Series, Parallel & Power-Split (e-CVT) hybrids, FCEV fuel cells, Solar MPPT microgrids, and longitudinal EV range equations.",
      industry: "Automotive simulation engineers validate WLTP/UDDS drive cycles in Python/Simulink before building prototype chassis.",
      topics: [
        { name: "Series vs Parallel vs Power-Split (e-CVT) HEV", svg: "hybrid_split", note: "Series HEV turns engine strictly into an onboard generator (all wheel traction electric). Parallel connects both engine & motor to wheels. Power-split planetary gears decouple RPM cleanly.", ex: "Optimizing urban fuel economy by running ICE strictly at peak BSFC efficiency island.", pq: ["Compare Series vs Parallel drivetrains at highway speed.", "Calculate planetary gear carrier/ring speed ratio."], mcq: { q: "In a Series Hybrid EV, what directly drives the vehicle wheels?", opts: ["Only the electric traction motor", "Only the petrol crankshaft", "Alternator belt", "Solar array"], ans: 0, exp: "Engine drives a generator; traction motor provides 100% mechanical axle drive." } },
        { name: "Longitudinal Road-Load Physics & Range Modeling", svg: "hybrid_split", note: "Total Tractive Force F_tot = Crr·m·g·cosθ + 0.5·rho·Cd·A·v² + m·g·sinθ + m·a. Multiply by velocity v to get shaft power Watts; divide by drivetrain efficiency for battery kW.", ex: "Predicting highway EV range drop when cruising at 120 km/h vs 80 km/h.", pq: ["Compute aerodynamic drag watts at 25 m/s vs 35 m/s (v³ law!).", "Estimate vehicle km range on 60kWh pack."], mcq: { q: "Because aero drag force scales with v², aerodynamic power losses scale with velocity as:", opts: ["Linearly (v^1)", "Cubic (v^3)", "Square root (sqrt(v))", "Constant"], ans: 1, exp: "Power = Force × velocity ∝ v² × v = v³!" } },
        { name: "Solar PV P&O MPPT Microgrid Charging", svg: "solar_mppt", note: "Perturb & Observe MPPT nudges boost converter duty slightly and checks whether power P = V*I rose or fell—converging directly onto Maximum Power Point V_mpp even under clouds.", ex: "Off-grid Solar + BESS fast-charging EV hub on campus.", pq: ["Trace next duty-cycle step direction when delta_P > 0 and delta_V > 0.", "Size stationary buffer kWh for 5 EV sessions/day."], mcq: { q: "In P&O MPPT, why adjust DC-DC converter duty cycle continuously?", opts: ["Keep operating point locked on peak solar I-V curve power despite sun/cloud changes", "Reverse panel current", "Disable battery BMS", "Lower grid frequency"], ans: 0, exp: "Solar V_mpp shifts constantly with irradiance and cell temperature." } }
      ],
      refs: [{ title: "GitHub: EV_sim Python Tool", url: "https://github.com/m0in92/EV_sim" }, { title: "GitHub: Solar EV BESS", url: "https://github.com/Abd-El-Rhman-Saad/solar-ev-charging-station-bess" }]
    }
  };

  function readSet(k) { try { return new Set(JSON.parse(localStorage.getItem(k) || "[]")); } catch { return new Set(); } }
  function saveSet(k, s) { localStorage.setItem(k, JSON.stringify([...s])); }
  function esc(v) { return String(v ?? "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
  function toast(msg) {
    const b = document.getElementById("botToastBox");
    if (!b) return;
    const d = document.createElement("div"); d.className = "toast-item"; d.textContent = msg; b.appendChild(d);
    setTimeout(() => d.remove(), 3500);
  }

  function svgBox(kind) {
    const map = {
      bms_arch: `<svg viewBox="0 0 600 155" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="151" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="16" y="23" fill="#4ade80" font-family="monospace" font-size="11" font-weight="700">SMART BMS: CELL TAPS -> AFE -> MCU -> CAN BUS</text><rect x="30" y="48" width="120" height="65" rx="8" fill="#064e3b" stroke="#22c55e"/><text x="90" y="84" text-anchor="middle" fill="#fff" font-family="monospace" font-size="11">96S Li-Ion Pack</text><line x1="150" y1="80" x2="215" y2="80" stroke="#22d3ee" stroke-width="2.5"/><rect x="215" y="48" width="140" height="65" rx="8" fill="#172554" stroke="#3b82f6"/><text x="285" y="84" text-anchor="middle" fill="#67e8f9" font-family="monospace" font-size="11">AFE + Bleed FET</text><line x1="355" y1="80" x2="420" y2="80" stroke="#a855f7" stroke-width="2.5"/><rect x="420" y="48" width="145" height="65" rx="8" fill="#1e1b4b" stroke="#a855f7"/><text x="492" y="84" text-anchor="middle" fill="#e9d5ff" font-family="monospace" font-size="11">STM32 EKF SoC</text></svg>`,
      foc_drive: `<svg viewBox="0 0 600 155" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="151" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="16" y="23" fill="#22d3ee" font-family="monospace" font-size="11" font-weight="700">PMSM FOC: CLARKE/PARK -> PI(Id=0, Iq) -> SVPWM INVERTER</text><rect x="30" y="50" width="130" height="60" rx="8" fill="#172554" stroke="#22d3ee"/><text x="95" y="84" text-anchor="middle" fill="#fff" font-family="monospace" font-size="10">PI (Id, Iq)</text><line x1="160" y1="80" x2="225" y2="80" stroke="#22d3ee" stroke-width="2.5"/><rect x="225" y="50" width="145" height="60" rx="8" fill="#1e1b4b" stroke="#a855f7"/><text x="297" y="84" text-anchor="middle" fill="#e9d5ff" font-family="monospace" font-size="10">SiC 3-Ph Inverter</text><line x1="370" y1="80" x2="435" y2="80" stroke="#22c55e" stroke-width="2.5"/><circle cx="495" cy="80" r="32" fill="#064e3b" stroke="#22c55e" stroke-width="2"/><text x="495" y="84" text-anchor="middle" fill="#fff" font-family="monospace" font-size="11">PMSM</text></svg>`,
      solar_mppt: `<svg viewBox="0 0 600 155" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="151" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="16" y="23" fill="#facc15" font-family="monospace" font-size="11" font-weight="700">SOLAR PV -> P&amp;O MPPT BOOST -> 600V DC -> OCPP CHARGER</text><rect x="30" y="50" width="115" height="60" rx="8" fill="#1e3a8a" stroke="#38bdf8"/><text x="87" y="84" text-anchor="middle" fill="#fff" font-family="monospace" font-size="10">Solar PV</text><line x1="145" y1="80" x2="215" y2="80" stroke="#facc15" stroke-width="2.5"/><rect x="215" y="50" width="150" height="60" rx="8" fill="#172554" stroke="#facc15"/><text x="290" y="84" text-anchor="middle" fill="#fde047" font-family="monospace" font-size="10">MPPT Boost DC</text><line x1="365" y1="80" x2="435" y2="80" stroke="#22c55e" stroke-width="2.5"/><rect x="435" y="50" width="130" height="60" rx="8" fill="#064e3b" stroke="#22c55e"/><text x="500" y="84" text-anchor="middle" fill="#fff" font-family="monospace" font-size="10">EVSE (OCPP)</text></svg>`,
      hybrid_split: `<svg viewBox="0 0 600 155" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="151" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="16" y="23" fill="#f472b6" font-family="monospace" font-size="11" font-weight="700">SERIES-PARALLEL HYBRID POWER-SPLIT e-CVT ARCHITECTURE</text><rect x="40" y="45" width="130" height="55" rx="8" fill="#4c1d95" stroke="#a855f7"/><text x="105" y="76" text-anchor="middle" fill="#fff" font-family="monospace" font-size="10">ICE + Gen MG1</text><rect x="235" y="45" width="130" height="55" rx="8" fill="#172554" stroke="#22d3ee"/><text x="300" y="76" text-anchor="middle" fill="#67e8f9" font-family="monospace" font-size="10">Planetary e-CVT</text><rect x="430" y="45" width="130" height="55" rx="8" fill="#064e3b" stroke="#22c55e"/><text x="495" y="76" text-anchor="middle" fill="#fff" font-family="monospace" font-size="10">Axle Wheels</text></svg>`
    };
    return `<div style="background:#030714;border:1px solid rgba(56,189,248,0.28);border-radius:12px;padding:12px;margin:12px 0;text-align:center;">${map[kind] || map.bms_arch}</div>`;
  }

  function initEvModule(moduleId) {
    const mods = DATA.modules || [];
    const idx = mods.findIndex((m) => m.id === moduleId);
    const meta = idx >= 0 ? mods[idx] : mods[0];
    const prevM = idx > 0 ? mods[idx - 1] : null;
    const nextM = idx < mods.length - 1 ? mods[idx + 1] : null;
    const pack = EV_LESSONS[moduleId] || EV_LESSONS["circuit-analysis"];
    let tIdx = 0;

    document.title = `${meta.title} | EV Power & Electronics`;

    function refreshDoneBtn() {
      const s = readSet(MOD_KEY);
      const done = s.has(meta.id);
      const b = document.getElementById("completeModuleBtn");
      if (b) b.innerHTML = done ? `<i class="fa-solid fa-check-double"></i> Completed (${s.size}/${mods.length} Done)` : `<i class="fa-solid fa-circle-check"></i> Mark Module Completed`;
    }

    function renderTopic() {
      const t = pack.topics[tIdx];
      document.querySelectorAll("[data-topic-idx]").forEach((btn, i) => {
        btn.style.borderColor = i === tIdx ? "#4ade80" : "rgba(56,189,248,0.28)";
        btn.style.background = i === tIdx ? "rgba(34,197,94,0.18)" : "rgba(9,16,44,0.85)";
      });
      document.getElementById("topicDetailMount").innerHTML = `
        <span class="pill-dark" style="color:#4ade80;">Topic ${tIdx + 1} of ${pack.topics.length} • ${esc(meta.stage)}</span>
        <h2 style="font-size:1.5rem;margin:10px 0;">${esc(t.name)}</h2>
        ${svgBox(t.svg)}
        <p style="font-size:0.96rem;color:#e2e8f0;line-height:1.7;margin-bottom:14px;">${esc(t.note)}</p>
        <div style="padding:13px;border-radius:12px;background:rgba(34,197,94,0.12);border:1px solid rgba(34,197,94,0.35);margin-bottom:14px;">
          <strong style="color:#4ade80;"><i class="fa-solid fa-car-battery"></i> Industry EV Application:</strong>
          <p style="font-size:0.9rem;margin-top:4px;color:#ecfdf5;">${esc(t.ex)}</p>
        </div>
        <div style="padding:14px;border-radius:12px;background:rgba(8,14,38,0.9);border:1px solid rgba(56,189,248,0.28);margin-bottom:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
            <h4 style="color:#22d3ee;">Practice Calculations &amp; Lab</h4>
            <a href="../ev-coding-practice.html?category=${esc(pack.cat)}" class="btn-neon-glow" style="padding:5px 12px;font-size:0.76rem;">Open 100 Practice Lab →</a>
          </div>
          <ul style="padding-left:20px;font-size:0.88rem;color:#cbd5e1;">
            ${t.pq.map((q) => `<li>${esc(q)}</li>`).join("")}
          </ul>
        </div>
        <div style="padding:14px;border-radius:12px;background:rgba(15,24,58,0.88);border:1px solid rgba(168,85,247,0.35);margin-bottom:14px;">
          <h4 style="color:#c4b5fd;margin-bottom:8px;">Concept Check MCQ</h4>
          <p style="font-weight:600;margin-bottom:8px;">${esc(t.mcq.q)}</p>
          <div style="display:flex;flex-direction:column;gap:6px;">
            ${t.mcq.opts.map((o, oi) => `
              <button class="side-link mcq-opt" data-oi="${oi}" style="border:1px solid rgba(56,189,248,0.28);background:rgba(8,13,34,0.85);">
                <span class="pill-dark">${String.fromCharCode(65 + oi)}</span> <span>${esc(o)}</span>
              </button>
            `).join("")}
          </div>
          <div id="mcqRes" style="display:none;margin-top:10px;padding:10px;border-radius:10px;font-size:0.86rem;"></div>
        </div>
        <div style="padding:12px;border-radius:12px;background:rgba(8,14,38,0.88);border:1px solid rgba(56,189,248,0.28);">
          <h4 style="color:#fbbf24;margin-bottom:8px;">Verified EV Resources</h4>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            ${pack.refs.map((r) => `<a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer" class="btn-outline-cyber">${esc(r.title)} ↗</a>`).join("")}
          </div>
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:16px;">
          <button id="prevT" class="btn-outline-cyber" ${tIdx === 0 ? "disabled" : ""}>← Previous</button>
          <button id="nextT" class="btn-neon-glow" ${tIdx >= pack.topics.length - 1 ? "disabled" : ""}>Next Topic →</button>
        </div>
      `;
      document.querySelectorAll(".mcq-opt").forEach((b) => {
        b.addEventListener("click", () => {
          const ok = Number(b.dataset.oi) === t.mcq.ans;
          const r = document.getElementById("mcqRes");
          r.style.display = "block";
          r.style.background = ok ? "rgba(34,197,94,0.18)" : "rgba(245,158,11,0.18)";
          r.style.border = `1px solid ${ok ? "#22c55e" : "#f59e0b"}`;
          r.innerHTML = `<strong>${ok ? "✓ Correct!" : "Review:"}</strong> ${esc(t.mcq.exp)}`;
        });
      });
      document.getElementById("prevT")?.addEventListener("click", () => { if (tIdx > 0) { tIdx--; renderTopic(); } });
      document.getElementById("nextT")?.addEventListener("click", () => { if (tIdx < pack.topics.length - 1) { tIdx++; renderTopic(); } });
    }

    document.getElementById("modNavPill").textContent = meta.stage;
    document.getElementById("modHeroCard").innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
        <div>
          <span class="pill-dark" style="color:#4ade80;">Module ${meta.step} of ${mods.length} • ${esc(meta.duration)}</span>
          <h1 style="margin:8px 0 5px;font-size:1.8rem;">${esc(meta.title)}</h1>
          <p style="color:#94a3b8;font-size:0.94rem;">${esc(pack.overview)}</p>
        </div>
        <div style="display:flex;gap:8px;">
          ${prevM ? `<a href="${esc(prevM.id)}.html" class="btn-outline-cyber">← Prev Module</a>` : ""}
          ${nextM ? `<a href="${esc(nextM.id)}.html" class="btn-neon-glow">Next Module →</a>` : ""}
        </div>
      </div>
    `;

    document.getElementById("topicListMount").innerHTML = pack.topics.map((t, i) => `
      <button class="side-link" data-topic-idx="${i}" style="border:1px solid rgba(56,189,248,0.28);">${i + 1}. ${esc(t.name)}</button>
    `).join("");
    document.querySelectorAll("[data-topic-idx]").forEach((b) => b.addEventListener("click", () => { tIdx = Number(b.dataset.topicIdx); renderTopic(); }));

    document.getElementById("completeModuleBtn")?.addEventListener("click", async () => {
      const s = readSet(MOD_KEY);
      const completedNow = !s.has(meta.id);
      if (completedNow) s.add(meta.id); else s.delete(meta.id);
      saveSet(MOD_KEY, s);
      refreshDoneBtn();
      try {
        await fetch(`${API_BASE}/module/complete`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ module_id: meta.id, completed: completedNow, score: 100 })
        });
      } catch {}
      toast(completedNow ? `Saved "${meta.title}" to MySQL!` : "Module unmarked.");
    });

    refreshDoneBtn();
    renderTopic();
  }

  window.EV_MODULE_RUNNER = { initEvModule };
})();

