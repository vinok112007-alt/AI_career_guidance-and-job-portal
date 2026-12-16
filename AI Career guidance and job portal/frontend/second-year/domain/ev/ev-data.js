/* =========================================================
   2ND-YEAR EV POWER & ELECTRONICS DOMAIN DATA STORE
   Top-to-Bottom 2nd-Year EV & Automation Curriculum:
   6 Core Modules (dedicated pages), 6 EV Projects with Verified
   HTTP-200 GitHub Repos & Docs, 4 EV Careers, 6-Stage Roadmap
   ========================================================= */

window.EV_DOMAIN_DATA = {
  roadmap: [
    {
      stage: 1,
      title: "Basics of Electricity",
      subtitle: "Ohm's Law, DC/AC Circuits",
      color: "blue",
      icon: "fa-bolt",
      modules: ["circuit-analysis"],
      milestones: ["HV DC Bus KVL/KCL & Power P=VI", "3-Phase Balanced AC RMS & PF", "HV Pre-Charge Contactor Safety"]
    },
    {
      stage: 2,
      title: "Power Electronics",
      subtitle: "Diodes, SCR, MOSFET, Converters",
      color: "violet",
      icon: "fa-microchip",
      modules: ["power-electronics"],
      milestones: ["Buck/Boost DC-DC Topologies", "SiC MOSFETs vs Silicon IGBTs", "3-Phase SPWM & SVPWM Inverters"]
    },
    {
      stage: 3,
      title: "Battery Technology",
      subtitle: "Li-ion Batteries, BMS",
      color: "emerald",
      icon: "fa-battery-three-quarters",
      modules: ["battery-bms"],
      milestones: ["Series/Parallel Pack Sizing (nSmP)", "Coulomb Counting + EKF SoC", "Passive/Active Balancing & Thermal"]
    },
    {
      stage: 4,
      title: "Electric Motors",
      subtitle: "DC, BLDC, PMSM",
      color: "cyan",
      icon: "fa-fan",
      modules: ["electric-machines"],
      milestones: ["BLDC Trap vs PMSM Sinusoidal", "Clarke/Park Field-Oriented Control", "Flux Weakening & Shaft kW Curves"]
    },
    {
      stage: 5,
      title: "EV Systems",
      subtitle: "Architecture, Control",
      color: "sky",
      icon: "fa-car-side",
      modules: ["ev-control-systems"],
      milestones: ["Regenerative Braking Boost Loop", "CAN / CAN-FD 500kbps Vehicle Bus", "OCPP 1.6J/2.0.1 & J1772 Pilot PWM"]
    },
    {
      stage: 6,
      title: "Hybrid Vehicles",
      subtitle: "HEV, PHEV, FCEV",
      color: "green",
      icon: "fa-leaf",
      modules: ["hybrid-powertrains"],
      milestones: ["Series, Parallel & Power-Split e-CVT", "Solar PV MPPT Microgrid Charging", "Drive-Cycle WLTP/UDDS Modeling"]
    }
  ],

  trending: [
    {
      title: "EV Charging Infrastructure",
      rating: "4.8 (15k+)",
      image: "assets/trending_ev_infra.png",
      link: "ev-project.html?slug=solar-ev-charging-station"
    },
    {
      title: "800V SiC Traction Inverters",
      rating: "4.9 (12k+)",
      image: "assets/hero_ev_car.png",
      link: "modules/power-electronics.html"
    },
    {
      title: "Smart Li-Ion BMS Balancing",
      rating: "4.8 (10k+)",
      image: "assets/proj_bms.png",
      link: "ev-project.html?slug=ev-battery-monitoring-system"
    },
    {
      title: "Hybrid e-CVT Powertrain Sim",
      rating: "4.7 (9k+)",
      image: "assets/proj_hybrid_car.png",
      link: "ev-project.html?slug=hybrid-car-control-model"
    }
  ],

  modules: [
    {
      id: "circuit-analysis",
      step: 1,
      stage: "Module 1 • Electrical Core",
      lessonsCount: 10,
      duration: "2 Weeks",
      difficulty: "Beginner",
      themeColor: "blue",
      icon: "fa-plug-circle-bolt",
      page: "modules/circuit-analysis.html",
      title: "Circuit Analysis (DC/AC)",
      summary: "HV DC bus power laws, 3-phase Y/Delta motor phasors, power factor correction, LC filter resonance, and EV pre-charge resistor dynamics."
    },
    {
      id: "power-electronics",
      step: 2,
      stage: "Module 2 • Conversion",
      lessonsCount: 12,
      duration: "3 Weeks",
      difficulty: "Intermediate",
      themeColor: "purple",
      icon: "fa-gear",
      page: "modules/power-electronics.html",
      title: "Power Electronics (Switching Devices)",
      summary: "Buck, Boost, Bidirectional DC-DC converters, SiC MOSFET & IGBT gate drives, dead-time interlocks, and 3-phase SPWM / SVPWM traction inverters."
    },
    {
      id: "electric-machines",
      step: 3,
      stage: "Module 3 • Propulsion",
      lessonsCount: 10,
      duration: "3 Weeks",
      difficulty: "Intermediate",
      themeColor: "emerald",
      icon: "fa-fan",
      page: "modules/electric-machines.html",
      title: "Electric Machines",
      summary: "BLDC trapezoidal commutation, PMSM synchronous machines, Field-Oriented Control (Clarke & Park), back-EMF constants, and torque-speed maps."
    },
    {
      id: "battery-bms",
      step: 4,
      stage: "Module 4 • Energy Storage",
      lessonsCount: 12,
      duration: "3 Weeks",
      difficulty: "Beginner",
      themeColor: "orange",
      icon: "fa-battery-full",
      page: "modules/battery-bms.html",
      title: "Battery Management Systems",
      summary: "NMC/LFP lithium-ion cell electrochemistry, series-parallel pack sizing, Coulomb counting + EKF SoC estimation, SOH tracking, and active/passive balancing."
    },
    {
      id: "ev-control-systems",
      step: 5,
      stage: "Module 5 • Vehicle Control",
      lessonsCount: 10,
      duration: "3 Weeks",
      difficulty: "Intermediate",
      themeColor: "cyan",
      icon: "fa-microchip",
      page: "modules/ev-control-systems.html",
      title: "EV Control Systems",
      summary: "Vehicle Control Unit (VCU) torque arbitration, regenerative braking energy recovery, CAN / CAN-FD vehicle networking, and OCPP smart charging."
    },
    {
      id: "hybrid-powertrains",
      step: 6,
      stage: "Module 6 • System Architecture",
      lessonsCount: 10,
      duration: "2 Weeks",
      difficulty: "Advanced",
      themeColor: "magenta",
      icon: "fa-car-side",
      page: "modules/hybrid-powertrains.html",
      title: "Hybrid Powertrains",
      summary: "Series, Parallel, and Power-Split (e-CVT) HEV/PHEV/FCEV topologies, MPPT solar microgrids, and longitudinal drive-cycle range optimization."
    }
  ],

  practiceTracks: [
    { num: 1, title: "Inverter Simulation", color: "gold", category: "power-electronics" },
    { num: 2, title: "BLDC Motor Control", color: "pink", category: "machines" },
    { num: 3, title: "EV Battery Management", color: "cyan", category: "bms" },
    { num: 4, title: "Hybrid System Model", color: "green", category: "hybrid" },
    { num: 5, title: "Power Converter Design", color: "blue", category: "circuits" }
  ],

  projects: [
    {
      slug: "ev-battery-monitoring-system",
      title: "EV Battery Monitoring System",
      difficulty: "Intermediate",
      category: "BMS + STM32/ESP32",
      image: "assets/proj_bms.png",
      diagram: "bms_arch",
      featured: true,
      githubUrl: "https://github.com/Akalinismet/4S-Smart-BMS-STM32",
      docsUrl: "https://github.com/vedderb/vesc_bms_fw",
      desc: "Smart Lithium-Ion Battery Management System monitoring per-cell voltages, NTC pack temperatures, Coulomb-counted SoC, passive bleed balancing, and CAN telemetry.",
      objective: "Protect series lithium cells from over-voltage, under-voltage, and over-current while reporting real-time SoC over CAN / Wi-Fi.",
      components: ["STM32G4 / ESP32 Controller", "BQ76920 / LTC6811 Battery AFE IC", "Shunt Current Sense Amplifier", "High-Side Back-to-Back Charge/Discharge MOSFETs", "NTC Thermistors + Bleed Resistors"],
      steps: [
        "Wire series cell taps to the Battery AFE IC through RC differential low-pass filters.",
        "Sample high-side or low-side shunt current continuously to integrate Coulomb-counted Amp-hours.",
        "Enable passive bleed MOSFETs across highest cells whenever voltage delta exceeds 15 mV during top-charge.",
        "Transmit Pack Voltage, Current, Cell Min/Max, and SoC frames over 500 kbps CAN Bus."
      ],
      code: `# Python BMS Pack Voltage, Capacity & Bleed Balance Checker
cells_mv = [4120, 4155, 4118, 4192]
v_min, v_max = min(cells_mv), max(cells_mv)
delta_mv = v_max - v_min
bleed = [i for i, v in enumerate(cells_mv) if v - v_min > 25]
print(f"Pack={sum(cells_mv)/1000:.2f}V | Delta={delta_mv}mV | Balance Cells={bleed}")`,
      expected: "Identifies imbalanced high cells cleanly and trips safety cutoff FETs whenever any cell leaves [2.8V, 4.22V].",
      refs: [
        { label: "GitHub: 4S Smart BMS STM32", url: "https://github.com/Akalinismet/4S-Smart-BMS-STM32" },
        { label: "GitHub: VESC Official BMS FW", url: "https://github.com/vedderb/vesc_bms_fw" },
        { label: "GitHub: DieBieMS Smart BMS", url: "https://github.com/DieBieEngineering/DieBieMS" }
      ]
    },
    {
      slug: "solar-ev-charging-station",
      title: "Solar EV Charging Station",
      difficulty: "Intermediate",
      category: "MPPT + OCPP",
      image: "assets/proj_solar_ev.png",
      diagram: "solar_mppt",
      featured: true,
      githubUrl: "https://github.com/Abd-El-Rhman-Saad/solar-ev-charging-station-bess",
      docsUrl: "https://github.com/ShellRechargeSolutionsEU/ocpp",
      desc: "PV solar EV charging microgrid implementing Perturb & Observe (P&O) MPPT tracking, stationary BESS DC buffer, and OCPP 1.6J/2.0.1 smart charger telemetry.",
      objective: "Maximize clean solar kW harvest via P&O MPPT and dynamically throttle EV charging current via OCPP / J1772 pilot PWM.",
      components: ["Solar PV Array + Interleaved Boost MPPT", "600V DC Link + Bidirectional BESS", "ESP32 / Raspberry Pi OCPP Controller", "J1772 1kHz Control Pilot PWM Circuit", "Hall Current Sensor + Contactor"],
      steps: [
        "Measure PV array voltage and current at 50 Hz and perturb boost duty cycle by delta_D to track Peak Power (dP/dV = 0).",
        "Adjust J1772 Control Pilot 1 kHz PWM duty cycle (`amps / 0.6`) matching available solar + BESS wattage.",
        "Stream StartTransaction and MeterValues Wh updates over WebSocket using OCPP JSON frames."
      ],
      code: `# Perturb & Observe (P&O) MPPT Duty Step for Solar EV Charger
def mppt_step(v_now, i_now, v_prev, p_prev, duty, step=0.01):
    p_now = v_now * i_now
    if p_now > p_prev:
        duty += step if v_now < v_prev else -step
    else:
        duty += -step if v_now < v_prev else step
    return round(max(0.1, min(0.9, duty)), 3), p_now`,
      expected: "Tracks peak solar irradiance within 1% power error and modulates EVSE current smoothly during passing clouds.",
      refs: [
        { label: "GitHub: Solar EV BESS Microgrid", url: "https://github.com/Abd-El-Rhman-Saad/solar-ev-charging-station-bess" },
        { label: "GitHub: OCPP Python Stack", url: "https://github.com/ShellRechargeSolutionsEU/ocpp" },
        { label: "Open Charge Alliance Docs", url: "https://www.openchargealliance.org/" }
      ]
    },
    {
      slug: "hybrid-car-control-model",
      title: "Hybrid Car Control Model",
      difficulty: "Advanced",
      category: "HEV + Powertrain Sim",
      image: "assets/proj_hybrid_car.png",
      diagram: "hybrid_split",
      featured: true,
      githubUrl: "https://github.com/m0in92/EV_sim",
      docsUrl: "https://github.com/StephanRhode/py-algorithms-4-automotive-engineering",
      desc: "Longitudinal EV & Series-Parallel Hybrid powertrain simulator computing rolling resistance, aerodynamic drag, climbing force, motor torque, and regenerative recovery across WLTP/UDDS drive cycles.",
      objective: "Model total road-load power and optimize battery-vs-engine torque split across urban & highway velocity profiles.",
      components: ["Python Vehicle Dynamics Engine", "WLTP / UDDS Velocity Cycle Tables", "e-CVT Planetary Split Torque Model", "Regenerative Brake Allocation Law", "Drive-Cycle kWh/km Plotter"],
      steps: [
        "Compute aerodynamic drag (0.5·rho·Cd·A·v²), rolling drag (Crr·m·g·cosθ), and grade force (m·g·sinθ).",
        "Map wheel torque back through final-drive gear ratio & efficiency to traction motor torque & RPM.",
        "Switch between EV-only at low load, Blended Boost during passing, and Regenerative Braking under deceleration."
      ],
      code: `# EV Longitudinal Road-Load Tractive Power Calculator
def road_load_kw(mass_kg, v_mps, crr=0.012, cd_a=0.65, slope_deg=0.0):
    import math
    rad = math.radians(slope_deg)
    f_roll = crr * mass_kg * 9.81 * math.cos(rad)
    f_aero = 0.5 * 1.225 * cd_a * (v_mps ** 2)
    f_grade = mass_kg * 9.81 * math.sin(rad)
    return round(((f_roll + f_aero + f_grade) * v_mps) / 1000.0, 2)

print("EV @ 25 m/s (90 km/h) flat road power (kW):", road_load_kw(1650, 25.0))`,
      expected: "Predicts cruising wattage, regenerative Wh recaptured, and total km driving range accurately per battery kWh.",
      refs: [
        { label: "GitHub: EV_sim Python Tool", url: "https://github.com/m0in92/EV_sim" },
        { label: "GitHub: Automotive Algorithms", url: "https://github.com/StephanRhode/py-algorithms-4-automotive-engineering" }
      ]
    },
    {
      slug: "vesc-foc-bldc-controller",
      title: "3-Phase FOC BLDC / PMSM Motor Drive",
      difficulty: "Advanced",
      category: "Machines + FOC",
      image: "assets/practice_motor_3d.png",
      diagram: "foc_drive",
      featured: false,
      githubUrl: "https://github.com/vedderb/bldc",
      docsUrl: "https://vesc-project.com/",
      desc: "Field-Oriented Control (FOC) sinusoidal 3-phase EV motor inverter implementing Clarke/Park transforms, PI current loops (Id, Iq), and SVPWM modulation.",
      objective: "Achieve silent, high-efficiency sinusoidal motor torque from DC battery supply using FOC.",
      components: ["STM32F4 / VESC 6 Compatible Stage", "6x SiC / Trench MOSFET Half-Bridges", "3x Inline Phase Shunt Amplifiers", "ABI / AS5047P Magnetic Rotor Encoder", "CAN Bus Throttle & Regen Interface"],
      steps: [
        "Sample phase currents Ia, Ib and rotor electrical angle theta_e at 20 kHz PWM center-aligned ISR.",
        "Run Clarke (abc -> alpha,beta) and Park (alpha,beta -> d,q) coordinate rotations.",
        "Hold Id=0 via PI controller while tracking requested throttle torque Iq and generating SVPWM compare ticks."
      ],
      code: `# Clarke & Park FOC Current Transform (Python)
import math
def clarke_park(ia, ib, theta_deg):
    alpha = ia
    beta = (ia + 2.0 * ib) / math.sqrt(3.0)
    th = math.radians(theta_deg)
    id_val = alpha * math.cos(th) + beta * math.sin(th)
    iq_val = -alpha * math.sin(th) + beta * math.cos(th)
    return round(id_val, 3), round(iq_val, 3)

print("d-q Frame (Id, Iq):", clarke_park(10.0, -5.0, 30.0))`,
      expected: "Transforms 3-phase rotating AC currents cleanly into decoupled DC torque (Iq) and flux (Id) vectors.",
      refs: [
        { label: "GitHub: VESC Open BLDC Repo", url: "https://github.com/vedderb/bldc" },
        { label: "Official VESC Project Docs", url: "https://vesc-project.com/" }
      ]
    },
    {
      slug: "ocpp-smart-evse-simulator",
      title: "OCPP 2.0.1 EV Charger Simulator",
      difficulty: "Intermediate",
      category: "Control + IoT",
      image: "assets/trending_ev_infra.png",
      diagram: "solar_mppt",
      featured: false,
      githubUrl: "https://github.com/kiprotichdominic/EV-Charger-Simulator",
      docsUrl: "https://github.com/ShellRechargeSolutionsEU/ocpp",
      desc: "Connected Level-2/DC EV Supply Equipment (EVSE) software stack speaking OCPP WebSocket JSON messages, RFID user auth, and load-balancing power caps.",
      objective: "Orchestrate smart charger authorization, session metering, and dynamic current scheduling over OCPP.",
      components: ["Python FastAPI / Asyncio OCPP CSMS", "Simulated Charge Point Client", "ESP32 VESC Express / Wi-Fi Bridge", "Smart Grid Demand Cap Scheduler"],
      steps: [
        "Connect simulated charge point to CSMS WebSocket endpoint and send `BootNotification`.",
        "Send `Authorize` + `StartTransaction` with initial meter Wh and monitor live charging kW.",
        "Enforce dynamic grid `SetChargingProfile` current limits cleanly."
      ],
      code: `# OCPP J1772 1kHz Control Pilot Current Calculator
def max_amps_from_duty(duty_pct):
    if 10 <= duty_pct <= 85:
        return round(duty_pct * 0.6, 1)
    elif 85 < duty_pct <= 96:
        return round((duty_pct - 64) * 2.5, 1)
    return 0.0

print("Duty 50% -> Max AC Charging Amps:", max_amps_from_duty(50), "A")`,
      expected: "Translates J1772 Control Pilot duty and OCPP messages seamlessly into onboard charger current limits.",
      refs: [
        { label: "GitHub: EV-Charger-Simulator", url: "https://github.com/kiprotichdominic/EV-Charger-Simulator" },
        { label: "GitHub: VESC Express ESP32", url: "https://github.com/vedderb/vesc_express" }
      ]
    },
    {
      slug: "bidirectional-dcdc-hv-aux",
      title: "48V/400V Bidirectional Buck-Boost Stage",
      difficulty: "Intermediate",
      category: "Power Electronics",
      image: "assets/hero_ev_car.png",
      diagram: "bms_arch",
      featured: false,
      githubUrl: "https://github.com/nptel/courses",
      docsUrl: "https://nptel.ac.in/courses/108106170",
      desc: "Synchronous bidirectional DC-DC converter linking HV traction bus (400V) and 48V mild-hybrid / 12V auxiliary bus with PI voltage-mode duty regulation.",
      objective: "Step down HV DC smoothly for vehicle loads while supporting reverse boost pre-charge or regen buffering.",
      components: ["Dual GaN / SiC Half-Bridge Stage", "Ferrite Power Inductor + Film Caps", "Isolated Gate Driver (UCC21520)", "PID Duty Loop on STM32 HRTIM"],
      steps: [
        "Size inductor L for <25% peak-to-peak ripple current at 100 kHz switching frequency.",
        "Configure complementary PWM channels with 500 ns dead-time protection.",
        "Close PI output voltage feedback loop with feed-forward nominal duty D = Vout / Vin."
      ],
      code: `# Buck Converter Minimum Inductance for Target Ripple
def buck_inductor_uh(vin, vout, freq_hz, delta_i):
    d = vout / vin
    L_henry = (vout * (1.0 - d)) / (freq_hz * delta_i)
    return round(L_henry * 1e6, 2)

print("48V->12V @ 100kHz, 2A ripple L =", buck_inductor_uh(48, 12, 100000, 2.0), "uH")`,
      expected: "Maintains regulated 12.0V/48.0V bus within ±1% under step headlight and actuator loads.",
      refs: [
        { label: "NPTEL EV & Power Electronics Course", url: "https://nptel.ac.in/courses/108106170" },
        { label: "GitHub: VESC Open Firmware", url: "https://github.com/vedderb/bldc" }
      ]
    },
    {
      slug: "ev-canbus-telemetry-logger",
      title: "EV CAN Bus Telemetry & GUI Logger",
      difficulty: "Intermediate",
      category: "CAN-FD + Python",
      image: "assets/proj_hybrid_car.png",
      diagram: "foc_drive",
      featured: false,
      githubUrl: "https://github.com/autowp/arduino-mcp2515",
      docsUrl: "https://github.com/festlv/canbus_logger",
      desc: "Arduino + MCP2515 500 kbps CAN bus sniffer streaming EV pack voltage, motor torque, and regenerative brake frames into a Python real-time plotting GUI.",
      objective: "Capture multi-ECU EV CAN arbitration frames via SPI and decode live telemetry plots on PC.",
      components: ["Arduino Uno / ESP32 Controller", "MCP2515 CAN Transceiver + 120Ω Terminator", "Python Serial / python-can Telemetry Parser", "Comma.ai OpenDBC Signal Spec"],
      steps: [
        "Wire MCP2515 SPI pins (CS, SI, SO, SCK) cleanly to Arduino and bridge CANH/CANL across a 120Ω bus.",
        "Configure bit rate to 500 kbps matching automotive VCU/BMS CAN timing.",
        "Stream decoded frame IDs and bytes over USB Serial to the Python GUI oscilloscope."
      ],
      code: `# Decode Standard EV 11-Bit CAN Frame Bytes (Voltage & Current)
def decode_bms_frame(data_bytes):
    raw_v = (data_bytes[0] << 8) | data_bytes[1]
    raw_i = (data_bytes[2] << 8) | data_bytes[3]
    if raw_i >= 32768: raw_i -= 65536
    return round(raw_v * 0.1, 1), round(raw_i * 0.1, 1)

print("Pack V, A:", decode_bms_frame([0x0E, 0xD8, 0x01, 0x90]))`,
      expected: "Streams decoded pack voltage (380.0V) and current (+40.0A) at 50 Hz with zero dropped packets.",
      refs: [
        { label: "GitHub: autowp Arduino MCP2515", url: "https://github.com/autowp/arduino-mcp2515" },
        { label: "GitHub: CANBus Python Logger", url: "https://github.com/festlv/canbus_logger" },
        { label: "GitHub: Comma.ai OpenDBC", url: "https://github.com/commaai/opendbc" }
      ]
    },
    {
      slug: "ev-battery-thermal-cooling",
      title: "Li-Ion Liquid Cold-Plate Thermal Model",
      difficulty: "Advanced",
      category: "BTMS + PyBaMM",
      image: "assets/proj_bms.png",
      diagram: "bms_arch",
      featured: false,
      githubUrl: "https://github.com/pybamm-team/PyBaMM",
      docsUrl: "https://github.com/TUMFTM/sim_VTMS",
      desc: "Electrochemical + thermal EV battery pack model computing I²R cell heat generation during 3C DC fast charging and liquid coolant cold-plate delta-T heat rejection.",
      objective: "Prevent Li-ion cell temperatures from exceeding 45°C during aggressive acceleration and fast-charge sessions.",
      components: ["PyBaMM Electro-Thermal Python Solver", "NMC 21700 Pack Parameters", "Serpentine Cold-Plate Flow Model", "Proportional Coolant Pump PWM Controller"],
      steps: [
        "Compute irreversible I²R pack internal heat across 96S4P strings at 200A discharge/charge.",
        "Balance fluid heat capacity rate (m_dot * Cp * delta_T) against pack heat generation.",
        "Ramp electric coolant pump PWM smoothly whenever max thermistor temp rises past 34°C."
      ],
      code: `# Liquid Coolant Pump Mass Flow for Pack Thermal Stability
def required_coolant_flow(i_pack, r_pack_ohm, cp=3800.0, delta_t=5.0):
    heat_w = (i_pack ** 2) * r_pack_ohm
    flow_kgs = heat_w / (cp * delta_t)
    return round(heat_w, 1), round(flow_kgs, 3)

print("Heat(W), Flow(kg/s):", required_coolant_flow(250, 0.048))`,
      expected: "Calculates exact coolant flow rate keeping cell core-to-surface gradient tightly controlled under 5°C.",
      refs: [
        { label: "GitHub: PyBaMM Official Repo", url: "https://github.com/pybamm-team/PyBaMM" },
        { label: "GitHub: TUMFTM Vehicle Thermal Sim", url: "https://github.com/TUMFTM/sim_VTMS" },
        { label: "GitHub: Cold-Plate CFD Study", url: "https://github.com/lordkunkun/coldplate-cfd-reproduction" }
      ]
    },
    {
      slug: "hv-precharge-contactor-box",
      title: "400V HV Junction Box & Pre-Charge Unit",
      difficulty: "Intermediate",
      category: "HV Safety + Circuits",
      image: "assets/sidebar_ev_charger.png",
      diagram: "bms_arch",
      featured: false,
      githubUrl: "https://github.com/DieBieEngineering/DieBieMS",
      docsUrl: "https://nptel.ac.in/courses/108106170",
      desc: "High-voltage battery junction box controller sequencing HV- contactor, 5-tau pre-charge resistor relay, and HVIL interlock verification prior to closing HV+ main contactor.",
      objective: "Eliminate DC contactor contact welding caused by uncharged inverter bus capacitor surge currents.",
      components: ["STM32 / Arduino HV Controller", "3x HV DC Contactors (Main+, Main-, Precharge)", "68Ω 100W Aluminum-Housed Precharge Resistor", "ISO-Isolated Differential Voltage ADC"],
      steps: [
        "Check HVIL continuity loop and isolation monitor status before energizing coils.",
        "Close HV- Negative Contactor + Precharge Relay, timing RC rise until V_bus >= 0.95 * V_pack.",
        "Latch HV+ Main Contactor cleanly and drop precharge relay after 50 ms overlap."
      ],
      code: `# HV Pre-Charge Contactor Sequencing State Machine
def precharge_sequence(hvil_ok, v_pack, v_bus):
    if not hvil_ok: return "FAULT_OPEN_HV"
    if v_bus < 0.95 * v_pack: return "PRECHARGING_HOLD"
    return "MAIN_CONTACTOR_CLOSED_DRIVE_READY"

print(precharge_sequence(True, 400.0, 388.0))`,
      expected: "Engages main traction bus smoothly with <10A inrush surge instead of destructive 1000A+ arcs.",
      refs: [
        { label: "GitHub: DieBieMS HV Contactor FW", url: "https://github.com/DieBieEngineering/DieBieMS" },
        { label: "NPTEL EV & HV Architecture", url: "https://nptel.ac.in/courses/108106170" }
      ]
    },
    {
      slug: "regenerative-braking-vcu",
      title: "Single-Pedal Regenerative Braking VCU",
      difficulty: "Intermediate",
      category: "Control Systems",
      image: "assets/proj_hybrid_car.png",
      diagram: "hybrid_split",
      featured: false,
      githubUrl: "https://github.com/StephanRhode/py-algorithms-4-automotive-engineering",
      docsUrl: "https://github.com/m0in92/EV_sim",
      desc: "Vehicle Control Unit arbitration algorithm blending motor regenerative braking, SoC overcharge derating, low-speed speed fadeout, and UNECE brake lamp latching.",
      objective: "Maximize urban kinetic energy recovery while keeping deceleration linear and compliant with BMS charge limits.",
      components: ["VCU State Machine (Python / Embedded C)", "Dual-Channel APPS Pedal Sensor", "PMSM -Iq Negative Torque Limiter", "UNECE >1.3 m/s² Brake Light Trigger"],
      steps: [
        "Map lifted accelerator zone (0..25% pedal) proportionally to negative regen torque.",
        "Taper regen smoothly down between 90%–100% battery SoC and below 5 km/h vehicle speed.",
        "Trigger brake tail lamps automatically whenever calculated deceleration reaches 1.3 m/s²."
      ],
      code: `# Single-Pedal Regen Torque Blend With SoC Taper
def compute_regen_nm(pedal_frac, speed_kmh, soc_pct, max_regen=140.0):
    if pedal_frac >= 0.25 or speed_kmh < 4.0: return 0.0
    demand = (0.25 - pedal_frac) / 0.25
    soc_scale = max(0.0, min(1.0, (100.0 - soc_pct) / 10.0))
    return round(max_regen * demand * soc_scale, 1)

print("Regen Torque (Nm):", compute_regen_nm(0.05, 45, 93))`,
      expected: "Recovers up to 70% braking energy cleanly in city traffic without tripping BMS high-voltage cutoffs.",
      refs: [
        { label: "GitHub: Automotive Algorithms", url: "https://github.com/StephanRhode/py-algorithms-4-automotive-engineering" },
        { label: "GitHub: EV_sim Drive Simulator", url: "https://github.com/m0in92/EV_sim" }
      ]
    },
    {
      slug: "ovms-connected-ev-telemetry",
      title: "Connected OVMS EV Cloud Telemetry Hub",
      difficulty: "Intermediate",
      category: "IoT + Connected EV",
      image: "assets/trending_ev_infra.png",
      diagram: "solar_mppt",
      featured: false,
      githubUrl: "https://github.com/openvehicles/Open-Vehicle-Monitoring-System-3",
      docsUrl: "https://github.com/vedderb/vesc_express",
      desc: "ESP32 connected-car OVMS node reading EV CAN metrics (SoC, range km, tire pressure, cabin temp, GPS) and publishing encrypted MQTT updates to driver mobile apps.",
      objective: "Build remote EV charge status alerts, live route SoC tracking, and pre-conditioning telemetry via MQTT.",
      components: ["ESP32 / OVMS v3 Dual-CAN Module", "4G LTE / Wi-Fi Modem + GPS", "MQTT Broker TLS Telemetry Pipe", "VESC Express BLE Bridge"],
      steps: [
        "Poll read-only OBD-II / EV CAN PIDs for SoC, Pack Voltage, and Charge Plug State.",
        "Format lightweight JSON MQTT telemetry frames and publish on change or 10-second intervals.",
        "Push smart notifications when vehicle reaches target 80% SoC on public chargers."
      ],
      code: `# OVMS Remote 80% Charge Completion ETA Estimator
def mins_to_target(soc_now, soc_target, pack_kwh, charger_kw):
    if soc_now >= soc_target: return 0.0
    needed_kwh = ((soc_target - soc_now) / 100.0) * pack_kwh
    return round((needed_kwh / charger_kw) * 60.0, 1)

print("Minutes 22% -> 80% @ 50kW:", mins_to_target(22, 80, 60, 50))`,
      expected: "Tracks live charge progress accurately and alerts owners before idle charger fees apply.",
      refs: [
        { label: "GitHub: Open Vehicle Monitoring System", url: "https://github.com/openvehicles/Open-Vehicle-Monitoring-System-3" },
        { label: "GitHub: VESC Express ESP32", url: "https://github.com/vedderb/vesc_express" }
      ]
    },
    {
      slug: "ev-powertrain-dbc-decoder",
      title: "Automotive CAN DBC Signal Unpacker",
      difficulty: "Advanced",
      category: "CAN Bus + Diagnostics",
      image: "assets/practice_motor_3d.png",
      diagram: "foc_drive",
      featured: false,
      githubUrl: "https://github.com/commaai/opendbc",
      docsUrl: "https://github.com/autowp/arduino-mcp2515",
      desc: "Bit-level CAN DBC parser extracting packed integer motor RPM, inverter FET temperatures, and signed torque signals (`phys = raw * scale + offset`) from 64-bit EV bus payloads.",
      objective: "Decode OEM DBC signal definitions in Python for real-time EV dynamometer & fault diagnostics.",
      components: ["Comma.ai OpenDBC Reference Database", "64-Bit Bit-Slice Unpacker", "Scale + Signed Offset Transformer", "Live Anomaly Threshold Checker"],
      steps: [
        "Extract arbitrary start-bit & bit-length slices from 8-byte CAN data frames.",
        "Apply two's complement sign extension when signals represent negative regen torque.",
        "Multiply by DBC `scale` factor and add `offset` (e.g., Temp_C = raw - 40)."
      ],
      code: `# DBC Signal Physical Value Decoder (Temp Offset & Torque Scale)
def unpack_ev_signal(raw_int, scale, offset, is_signed=False, bits=16):
    if is_signed and (raw_int & (1 << (bits - 1))):
        raw_int -= (1 << bits)
    return round(raw_int * scale + offset, 2)

print("Inverter Temp (C):", unpack_ev_signal(105, 1.0, -40.0))`,
      expected: "Unpacks multi-signal OEM CAN payloads cleanly into calibrated SI engineering units.",
      refs: [
        { label: "GitHub: Comma.ai OpenDBC", url: "https://github.com/commaai/opendbc" },
        { label: "GitHub: autowp Arduino MCP2515", url: "https://github.com/autowp/arduino-mcp2515" }
      ]
    }
  ],

  careers: [
    {
      slug: "ev-engineer",
      title: "EV Engineer",
      subtitle: "Design & Develop",
      icon: "fa-car-side",
      companies: "Tata Motors EV, Ather Energy, KPIT, Bosch, Texas Instruments",
      salaryRange: "₹9L – ₹26L / $110k – $165k",
      salaryIndia: "Fresher: ₹6L–10L | Mid (3-5 yrs): ₹14L–24L | Lead: ₹28L+",
      salaryGlobal: "Entry: $85k–110k | Mid: $125k–155k | Senior: $165k+",
      languages: "MATLAB/Simulink, Python, Embedded C",
      tools: "Simulink, Vector CANoe, LTSpice, VESC Tool, Altium Designer",
      summary: "Architects complete electric vehicle powertrains—sizing battery packs, motors, single-speed gearboxes, HV safety contactors, and regenerative braking calibration to hit range and 0-100 km/h performance targets.",
      dailyWork: [
        "Simulate longitudinal drive cycles (WLTP, MIDC, UDDS) to validate battery kWh vs real-world range targets.",
        "Architect HV Bus distribution boxes: main/pre-charge contactors, pyro-fuses, and ISO 6469 isolation guards.",
        "Coordinate BMS charge limits, Traction Inverter torque curves, and VCU drive modes (Eco / Sport / Regen).",
        "Analyze CAN-FD dynamometer & track test logs to eliminate throttle lag or thermal derating."
      ],
      techSkills: {
        hardware: ["400V/800V HV Distribution & Contactor Boxes", "HVIL Safety Loops & Isolation Monitors", "12V/48V Aux Buck Rails & Automotive Harnessing"],
        software: ["Python Longitudinal Vehicle Dynamics", "Embedded C / State Machines", "Vector CAN DBC Signal Analysis"],
        protocols: ["CAN / CAN-FD (500 kbps)", "SAE J1772 & CCS2", "ISO 26262 Functional Safety"]
      },
      semesterRoadmap: [
        { term: "2nd Year (Sem 3–4)", focus: "Master DC/AC Circuit Analysis, Ohm's/Power Laws, Buck/Boost equations, and write a Python EV road-load simulator." },
        { term: "3rd Year (Sem 5–6)", focus: "Build a 48V/72V BLDC testbench with Arduino + MCP2515 CAN sniffer; learn MATLAB/Simulink powertrain blocks." },
        { term: "Final Year (Sem 7–8)", focus: "Complete an EV Formula Student or Solar-EV Capstone with documented GitHub schematics & apply to Ather, Tata EV, KPIT." }
      ],
      portfolioBlueprint: [
        "Longitudinal EV Range & Regen Simulator in Python modeling aero/rolling/grade drag cleanly.",
        "400V HV Pre-Charge Contactor State Machine + LTSpice Inrush Waveforms repo.",
        "Arduino MCP2515 CAN-to-Python Telemetry Dashboard reading live RPM & SoC."
      ],
      interviewQA: [
        { q: "Why is a pre-charge resistor circuit mandatory before closing main HV+ contactors?", a: "Uncharged inverter DC-link capacitors (1000–3000µF) act like a dead short at t=0. Pre-charging through a ~50–100Ω power resistor for 5·R·C keeps inrush under ~10A, preventing contactor arc welding." },
        { q: "Why does high-speed highway driving shrink EV range far faster than city driving?", a: "Aerodynamic drag force scales as v², so power P = F·v scales as v³! Doubling speed demands nearly 8× aerodynamic power, while highways offer minimal regenerative braking." },
        { q: "Explain how regenerative braking recharges a higher-voltage battery pack cleanly.", a: "Commanding negative q-axis current (-Iq) turns the traction PMSM into a generator, and the 3-phase bridge inverter operates as a controlled active Boost rectifier raising phase voltage onto the HV DC bus." },
        { q: "How do dual-channel APPS accelerator sensors satisfy ISO 26262 safety?", a: "Two inverse/proportional potentiometers (e.g., V1 + V2 = 5.0V) are sampled continuously; any discrepancy > ±5% cuts traction torque immediately." }
      ],
      topCompanies: [
        { name: "Tata Motors (Tata.ev)", url: "https://www.tatamotors.com/", role: "EV Powertrain & VCU" },
        { name: "KPIT Technologies", url: "https://www.kpit.com/", role: "SDV & EV Control Stack" },
        { name: "Bosch Automotive", url: "https://www.bosch.com/", role: "Inverter & Vehicle ECU" },
        { name: "Texas Instruments", url: "https://www.ti.com/", role: "EV Power & BMS Reference" }
      ]
    },
    {
      slug: "power-electronics-specialist",
      title: "Power Electronics Specialist",
      subtitle: "Traction Inverters & Converters",
      icon: "fa-microchip",
      companies: "Infineon, Texas Instruments, Bosch, VESC Project, Tata Motors",
      salaryRange: "₹10L – ₹28L / $115k – $170k",
      salaryIndia: "Fresher: ₹7L–12L | Mid (3-5 yrs): ₹16L–26L | Lead: ₹32L+",
      salaryGlobal: "Entry: $95k–120k | Mid: $135k–170k | Senior: $180k+",
      languages: "Embedded C, C++, SPICE Netlists, Python",
      tools: "PLECS, LTSpice, KiCad / Altium PCB, STM32CubeIDE, Oscilloscope",
      summary: "Designs 400V/800V SiC MOSFET traction inverters, isolated bidirectional onboard chargers (OBC), resonant LLC DC-DC stages, and EMI-clean high-current busbars.",
      dailyWork: [
        "Select wide-bandgap SiC/GaN MOSFETs & size gate resistors + dead-time for zero shoot-through switching.",
        "Design ferrite inductors, DC-link polypropylene film cap banks, and PCB creepage clearances for 800V buses.",
        "Simulate SPWM/SVPWM harmonics and transient load steps in LTSpice / PLECS before lab bring-up.",
        "Debug double-pulse test waveforms on high-voltage differential oscilloscopes."
      ],
      techSkills: {
        hardware: ["Buck / Boost / LLC / 3-Phase Bridge Topologies", "Isolated Half-Bridge Gate Drivers (UCC21520)", "SiC MOSFETs, Thermal Heatsinks & Busbar Parasitic Inductance"],
        software: ["STM32 HRTIM Center-Aligned PWM", "SVPWM Hexagon Sector Math in C", "Python Inductor & Thermal Loss Sizing"],
        protocols: ["PMBus Digital Power", "CAN Bus Inverter Fault Telemetry", "AEC-Q101 / Creepage Rules"]
      },
      semesterRoadmap: [
        { term: "2nd Year (Sem 3–4)", focus: "Master Diode/MOSFET switching, CCM Buck/Boost derivations, inductor ripple sizing, and LTSpice simulations." },
        { term: "3rd Year (Sem 5–6)", focus: "Build a 48V Synchronous Buck converter + STM32 PWM inverter bridge & test efficiency curves on hardware." },
        { term: "Final Year (Sem 7–8)", focus: "Design a 3-Phase SVPWM SiC Inverter driver PCB in KiCad and benchmark thermal efficiency cleanly." }
      ],
      portfolioBlueprint: [
        "48V -> 12V 200W Synchronous Buck Converter schematic, inductor design math & efficiency plot.",
        "STM32 3-Phase SVPWM Modulation Firmware achieving +15.4% DC utilization over SPWM.",
        "LTSpice SiC Half-Bridge Dead-Time & Snubber Ringing Simulation repo."
      ],
      interviewQA: [
        { q: "Why do SiC MOSFETs beat Silicon IGBTs in 800V EV traction inverters?", a: "SiC MOSFETs are unipolar with zero minority-carrier turn-off tail current, cutting switching losses by 60–75% at 40+ kHz while running hotter with superior thermal conductivity." },
        { q: "What happens if half-bridge dead-time is too short vs too long?", a: "Too short risks upper & lower switches overlapping (destructive shoot-through short across Vdc); too long causes body-diode conduction drops and waveform distortion." },
        { q: "Why does Space Vector PWM (SVPWM) yield +15.47% higher output voltage than SPWM?", a: "SVPWM implicitly injects triplen zero-sequence shifts maximizing phase-to-phase peak amplitude up to Vdc/√3 instead of Vdc/2 (ratio 2/√3 ≈ 1.1547)." },
        { q: "Where does DC-link film capacitor ripple current peak across duty cycle D?", a: "RMS ripple current equals I_dc·√(D(1−D)), peaking sharply at D = 0.50 (50% duty)." }
      ],
      topCompanies: [
        { name: "Infineon Technologies", url: "https://www.infineon.com/", role: "SiC & Gate Driver Apps" },
        { name: "Texas Instruments", url: "https://www.ti.com/", role: "GaN/C2000 Power Reference" },
        { name: "Bosch Engineering", url: "https://www.bosch.com/", role: "400V/800V Inverter HW" },
        { name: "VESC Open Ecosystem", url: "https://vesc-project.com/", role: "Open Inverter Firmware" }
      ]
    },
    {
      slug: "battery-engineer",
      title: "Battery & BMS Engineer",
      subtitle: "Energy Storage & Cell Safety",
      icon: "fa-battery-three-quarters",
      companies: "Tata EV, Texas Instruments, Bosch, PyBaMM Community, KPIT",
      salaryRange: "₹9L – ₹25L / $110k – $160k",
      salaryIndia: "Fresher: ₹6L–10L | Mid (3-5 yrs): ₹15L–25L | Lead: ₹30L+",
      salaryGlobal: "Entry: $90k–115k | Mid: $125k–160k | Senior: $175k+",
      languages: "Python, Embedded C, MATLAB",
      tools: "PyBaMM, STM32CubeIDE, BQStudio / LTC6811, CANalyzer",
      summary: "Designs lithium-ion NMC/LFP pack topologies, writes BMS over/under-voltage protection & Extended Kalman Filter SoC estimation firmware, and validates liquid cold-plate thermal rejection.",
      dailyWork: [
        "Architect nSmP cell configurations balancing pack voltage (400V/800V), C-rate, and total kWh energy.",
        "Tune Extended Kalman Filter (EKF) SoC + State-of-Health (SoH) observers against real cycle test data.",
        "Program STM32/ESP32 SPI interfaces to multi-cell AFE chips (BQ76920 / LTC6811) with isoSPI daisies.",
        "Ensure sub-zero charge lockouts (<0°C) prevent metallic lithium plating & thermal runaway."
      ],
      techSkills: {
        hardware: ["Series-Parallel nSmP Pack Busbars", "Multi-Cell AFE Monitor ICs & NTC Arrays", "Passive Shunt Bleed & Active Flyback Balancers"],
        software: ["Coulomb Counting + EKF OCV SoC Fusion", "PyBaMM Electro-Thermal Modeling", "Embedded C STM32 AFE Drivers"],
        protocols: ["isoSPI Daisy Chain", "CAN BMS Safety Broadcast", "UN 38.3 / AIS-156 Battery Testing"]
      },
      semesterRoadmap: [
        { term: "2nd Year (Sem 3–4)", focus: "Master NMC vs LFP chemistries, Pack Sizing Math, Coulomb Counting, and 4S Smart BMS microcontroller logic." },
        { term: "3rd Year (Sem 5–6)", focus: "Simulate high-C-rate cell heat generation in PyBaMM and implement passive balancing on hardware." },
        { term: "Final Year (Sem 7–8)", focus: "Build an STM32 + BQ76920 BMS with CAN telemetry & thermal cutoff safety validation." }
      ],
      portfolioBlueprint: [
        "PyBaMM NMC vs LFP 3C Fast-Charge Thermal & Voltage Sag Comparison Notebook.",
        "STM32 + ESP32 4S/12S Smart BMS repo with Passive Balancing + CAN Alerts.",
        "Extended Kalman Filter (EKF) SoC Estimator written in clean Python/C."
      ],
      interviewQA: [
        { q: "Why combine Coulomb Counting with EKF Open-Circuit-Voltage models for SoC?", a: "Coulomb counting drifts monotonically from shunt offset errors and unknown initial SoC; EKF continually corrects drift using non-linear ECM + OCV terminal voltage feedback." },
        { q: "Compare Passive vs Active cell balancing.", a: "Passive switches bleed excess top-cell energy through resistors as heat (cheap, simple); Active shuttles energy via inductors/capacitors from high cells to low cells (higher efficiency for big packs)." },
        { q: "Why block fast charging of Lithium-Ion cells below 0°C?", a: "Slow anode lithium-ion diffusivity causes metallic lithium plating onto graphite surfaces, permanently losing capacity and creating internal dendrite short hazards." },
        { q: "What triggers Thermal Runaway and how does AIS-156 BMS mitigate it?", a: "Overcharging >4.3V, internal shorts, or impact decomposes cathode/electrolyte exothermically (~130°C+). Early NTC delta-T alarms, cell cutoffs, and liquid cooling keep cells safe." }
      ],
      topCompanies: [
        { name: "Texas Instruments (BMS)", url: "https://www.ti.com/", role: "Cell Monitor AFE & Gauges" },
        { name: "Tata Motors EV", url: "https://www.tatamotors.com/", role: "Pack Engineering & BTMS" },
        { name: "PyBaMM Open Science", url: "https://github.com/pybamm-team/PyBaMM", role: "Electrochemical Simulation" },
        { name: "Bosch Battery Systems", url: "https://www.bosch.com/", role: "Cloud & Edge BMS SW" }
      ]
    },
    {
      slug: "control-systems-engineer",
      title: "Control Systems & FOC Engineer",
      subtitle: "Motor FOC & Vehicle VCU",
      icon: "fa-gear",
      companies: "KPIT, VESC Project, Bosch, Infineon, Tata EV",
      salaryRange: "₹8L – ₹24L / $105k – $155k",
      salaryIndia: "Fresher: ₹6L–10L | Mid (3-5 yrs): ₹14L–22L | Lead: ₹28L+",
      salaryGlobal: "Entry: $85k–110k | Mid: $120k–155k | Senior: $170k+",
      languages: "Embedded C, C++17, Python, Simulink Coder",
      tools: "VESC Tool, MATLAB/Simulink, STM32 FOC SDK, Trace32",
      summary: "Writes deterministic 20 kHz Field-Oriented Control (FOC) firmware (Clarke/Park + Id/Iq PI loops), sensorless flux observers, MTPA torque tables, and smooth single-pedal driving.",
      dailyWork: [
        "Implement fixed-point / float32 Clarke, Park, and Inverse Park transforms inside 50µs ADC+PWM ISRs.",
        "Tune cascaded Current (Iq/Id), Velocity, and Field-Weakening PI loops on motor dynos.",
        "Build sensorless Sliding-Mode / Flux-Observer estimators so motors run reliably even if Hall sensors fail.",
        "Implement torque-vectoring & traction-control anti-slip loops over CAN-FD."
      ],
      techSkills: {
        hardware: ["AS5047P Magnetic Encoders & Resolvers", "Inline/Low-Side Phase Shunt Current Sensing", "STM32F4 / C2000 DSP Timers"],
        software: ["Clarke/Park Orthogonal Transforms", "Anti-Windup PI Loops & MTPA LUTs", "20 kHz Bare-Metal C ISRs"],
        protocols: ["CAN-FD Motor Command", "UART/USB VESC Tool Telemetry", "MISRA-C / ISO 26262"]
      },
      semesterRoadmap: [
        { term: "2nd Year (Sem 3–4)", focus: "Master PID anti-windup, discrete time sampling, and Clarke/Park math in Python." },
        { term: "3rd Year (Sem 5–6)", focus: "Flash & tune open-source VESC FOC firmware on a brushless hub motor with Hall sensors." },
        { term: "Final Year (Sem 7–8)", focus: "Build a custom C2000 / STM32 Field-Oriented Motor Controller implementing Flux Weakening." }
      ],
      portfolioBlueprint: [
        "Python Interactive Clarke-Park-SVPWM FOC Simulator plotting Iq step response.",
        "VESC CAN Telemetry + Custom Single-Pedal Torque Map controller firmware.",
        "Anti-Windup Speed PI Controller benchmarked on a dyno wheel rig."
      ],
      interviewQA: [
        { q: "Why hold d-axis current Id = 0 below base speed in surface-mount PMSM FOC?", a: "Because rotor permanent magnets already supply air-gap flux along d-axis; keeping Id = 0 puts 100% stator current into torque-producing q-axis Iq, maximizing torque per ampere." },
        { q: "How does Flux Weakening extend EV speed beyond rated battery voltage?", a: "Above base speed, Back-EMF nears inverter DC limit. Injecting negative Id opposes rotor magnet flux, cutting Back-EMF so speed rises cleanly at constant power." },
        { q: "How does CAN arbitration resolve two ECUs transmitting simultaneously?", a: "Dominant 0 bits overwrite recessive 1 bits; any node sending 1 while sensing 0 immediately backs off cleanly, letting the lowest numerical CAN ID win zero-delay access." }
      ],
      topCompanies: [
        { name: "KPIT Technologies", url: "https://www.kpit.com/", role: "AUTOSAR & Motor Control" },
        { name: "Infineon Motor Control", url: "https://www.infineon.com/", role: "AURIX / XMC FOC Drives" },
        { name: "VESC Open Source", url: "https://vesc-project.com/", role: "EV Drive Controllers" },
        { name: "Bosch Engineering", url: "https://www.bosch.com/", role: "ESP & Traction VCU" }
      ]
    },
    {
      slug: "ev-charging-ocpp-engineer",
      title: "EV Charging & OCPP Systems Engineer",
      subtitle: "Smart Grids & Fast Chargers",
      icon: "fa-charging-station",
      companies: "Open Charge Alliance, Bosch, KPIT, Texas Instruments",
      salaryRange: "₹8L – ₹22L / $100k – $150k",
      salaryIndia: "Fresher: ₹5.5L–9L | Mid (3-5 yrs): ₹13L–21L | Lead: ₹26L+",
      salaryGlobal: "Entry: $85k–105k | Mid: $115k–145k | Senior: $160k+",
      languages: "Python (FastAPI/Asyncio), Embedded C, JavaScript",
      tools: "OCPP 1.6J/2.0.1, Wireshark, ESP32, ISO 15118, MQTT",
      summary: "Builds intelligent Level-2 AC & CCS2 DC fast-charging stations, SAE J1772 pilot PWM circuits, OCPP WebSocket central management clouds (CSMS), and solar-BESS microgrid load balancers.",
      dailyWork: [
        "Design SAE J1772 1 kHz Control Pilot & Proximity Pilot analog interface stages on ESP32/STM32.",
        "Build Python / FastAPI OCPP 2.0.1 WebSocket Central System backends handling `Authorize`, `MeterValues`, and `SetChargingProfile`.",
        "Implement Solar PV MPPT + BESS load management capping transformer overload across apartment/mall parking lots."
      ],
      techSkills: {
        hardware: ["SAE J1772 1kHz ±12V Pilot Stage", "Solar PV MPPT Boost Converters", "Residual RCD Type-B AC/DC Fault Protection"],
        software: ["Python Asyncio OCPP Stacks", "ESP32 TLS WebSockets & RFID Auth", "Dynamic Site Load Balancing"],
        protocols: ["OCPP 1.6J / 2.0.1", "ISO 15118 Plug & Charge", "IEC 61851 & Modbus TCP"]
      },
      semesterRoadmap: [
        { term: "2nd Year (Sem 3–4)", focus: "Learn AC/DC rectifiers, J1772 Control Pilot duty-to-amps math, and WebSockets in Python." },
        { term: "3rd Year (Sem 5–6)", focus: "Run `ShellRechargeSolutionsEU/ocpp` locally alongside an ESP32 RFID charger prototype." },
        { term: "Final Year (Sem 7–8)", focus: "Ship a Solar MPPT + OCPP 2.0.1 Smart EVSE charging station with cloud billing dashboard." }
      ],
      portfolioBlueprint: [
        "Python FastAPI OCPP 2.0.1 CSMS Backend + Live MeterValues kWh Dashboard.",
        "Solar PV Perturb & Observe MPPT EV Charger Microgrid Model.",
        "ESP32 + J1772 Pilot PWM Smart Wallbox Prototype."
      ],
      interviewQA: [
        { q: "What does a 50% duty cycle on the J1772 1 kHz Control Pilot wire tell the car?", a: "Under SAE J1772 (10%–85% range), Max Amps = Duty × 0.6, so 50% duty signals a 30A AC EVSE current ceiling to the car's Onboard Charger." },
        { q: "Why is OCPP 2.0.1 preferred over OCPP 1.6J for modern charging networks?", a: "OCPP 2.0.1 adds native ISO 15118 Plug & Charge security, rich device diagnostics, smart grid V2G profiles, and structured transaction states." }
      ],
      topCompanies: [
        { name: "Open Charge Alliance", url: "https://www.openchargealliance.org/", role: "OCPP Standard Ecosystem" },
        { name: "Texas Instruments", url: "https://www.ti.com/", role: "EVSE Level 2/3 Reference" },
        { name: "Bosch Energy & EVSE", url: "https://www.bosch.com/", role: "Charging Cloud CSMS" },
        { name: "KPIT Technologies", url: "https://www.kpit.com/", role: "ISO 15118 Plug & Charge" }
      ]
    },
    {
      slug: "hybrid-powertrain-sim-engineer",
      title: "Powertrain Simulation Engineer",
      subtitle: "HEV, PHEV & Digital Twins",
      icon: "fa-chart-line",
      companies: "Tata Motors, KPIT, Bosch, TUMFTM Ecosystem, Infineon",
      salaryRange: "₹8.5L – ₹24L / $105k – $155k",
      salaryIndia: "Fresher: ₹6L–10L | Mid (3-5 yrs): ₹14L–23L | Lead: ₹29L+",
      salaryGlobal: "Entry: $90k–115k | Mid: $125k–155k | Senior: $170k+",
      languages: "Python (NumPy/SciPy), MATLAB/Simulink, C++",
      tools: "Simscape Electrical, EV_sim, PyBaMM, Git",
      summary: "Models longitudinal EV/HEV/FCEV vehicle dynamics, planetary e-CVT power-split gearsets, thermal loops, and battery energy consumption across global certification drive cycles.",
      dailyWork: [
        "Build 1D physical plant models computing aero drag, tire rolling loss, gradeability, and gearbox losses.",
        "Design rule-based & optimal ECMS energy management strategies splitting torque between ICE generator and battery.",
        "Validate virtual vehicle digital twins against real chassis dynamometer kWh/km results."
      ],
      techSkills: {
        hardware: ["Series, Parallel & Power-Split e-CVT Topologies", "Hydrogen FCEV Stack Balance-of-Plant", "Axle Final-Drive Ratios"],
        software: ["Python Scientific Computing (`EV_sim`)", "Simulink Model-in-the-Loop (MIL)", "Monte Carlo Range Prediction"],
        protocols: ["WLTP / UDDS / MIDC Cycles", "FMI / FMU Co-Simulation", "Git Reproducible Modeling"]
      },
      semesterRoadmap: [
        { term: "2nd Year (Sem 3–4)", focus: "Master longitudinal F = ma road-load physics and build drive-cycle energy calculators in Python." },
        { term: "3rd Year (Sem 5–6)", focus: "Simulate Series-Parallel planetary e-CVT Willis speed equations & cold-weather range drops." },
        { term: "Final Year (Sem 7–8)", focus: "Publish a complete Python/Simulink HEV Digital Twin validating WLTP vs urban regen economy." }
      ],
      portfolioBlueprint: [
        "Python EV/HEV Drive-Cycle Energy & Range Predictor matching WLTP benchmarks.",
        "e-CVT Planetary Willis Gear Ratio Torque Splitter simulator.",
        "TUMFTM-inspired Thermal + Range Co-Simulation dashboard."
      ],
      interviewQA: [
        { q: "How does a Series-Parallel Power-Split Hybrid decouple engine speed from wheel speed?", a: "Using a planetary gearset (Sun -> MG1 Generator, Carrier -> ICE Engine, Ring -> Wheels + MG2 Motor), continuous speed blending lets the engine hold peak efficiency RPM regardless of road speed." },
        { q: "Compare BEV vs HEV vs FCEV energy efficiency from source to wheels.", a: "Pure BEVs deliver ~75–85% grid-to-wheel efficiency cleanly; FCEVs pay electrolysis + compression + fuel cell conversion penalties (~30–38% total); HEVs recover urban braking via battery buffering (~35–42%)." }
      ],
      topCompanies: [
        { name: "Tata Motors (ERC)", url: "https://www.tatamotors.com/", role: "CAE & Vehicle Simulation" },
        { name: "KPIT Technologies", url: "https://www.kpit.com/", role: "MIL / HIL Powertrain Sim" },
        { name: "Bosch Engineering", url: "https://www.bosch.com/", role: "Hybrid ECMS Calibration" },
        { name: "EV_sim Open Source", url: "https://github.com/m0in92/EV_sim", role: "Longitudinal Dynamics" }
      ]
    }
  ],

  resources: [
    { category: "Official Docs", title: "NPTEL Electric Vehicles & Renewable Energy", desc: "IIT Madras video lectures on EV mechanics, BMS, motors, and converters.", url: "https://nptel.ac.in/courses/108106170" },
    { category: "GitHub Repo", title: "VESC Open-Source BLDC / FOC Firmware", desc: "Production STM32 FOC motor controller source code & CAN protocol.", url: "https://github.com/vedderb/bldc" },
    { category: "GitHub Repo", title: "VESC Official Smart BMS Firmware", desc: "Cell balancing, Coulomb counting & VESC CAN battery firmware.", url: "https://github.com/vedderb/vesc_bms_fw" },
    { category: "GitHub Repo", title: "4S Smart BMS STM32 + ESP32 Hardware", desc: "Complete Altium + firmware BMS monitoring project.", url: "https://github.com/Akalinismet/4S-Smart-BMS-STM32" },
    { category: "GitHub Repo", title: "Solar EV Charging + BESS MPPT Microgrid", desc: "Photovoltaic P&O MPPT converter & energy storage charging model.", url: "https://github.com/Abd-El-Rhman-Saad/solar-ev-charging-station-bess" },
    { category: "GitHub Repo", title: "Python OCPP 1.6 / 2.0.1 EV Charging Stack", desc: "Official Open Charge Point Protocol implementation in Python.", url: "https://github.com/ShellRechargeSolutionsEU/ocpp" },
    { category: "GitHub Repo", title: "EV_sim Longitudinal Vehicle Dynamics", desc: "Python tool simulating EV range, torque & drive cycle wattage.", url: "https://github.com/m0in92/EV_sim" },
    { category: "Standard Docs", title: "Open Charge Alliance (OCPP Standards)", desc: "Industry standard docs for EVSE <-> backend central management.", url: "https://www.openchargealliance.org/" }
  ]
};

