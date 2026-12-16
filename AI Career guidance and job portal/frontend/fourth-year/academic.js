/* =====================================================================
   4TH YEAR ANNA UNIVERSITY REGULATION 2025 SUBJECTS ENGINE (academic.js)
   Official R2025 Curriculum (Semester 7 & Semester 8) across 9 Depts:
   IT, CSE, AIDS, DS, ECE, EEE, MECH, AUTO, CIVIL
   Sem 7 = Official R2025 Subjects + Verified Notes
   Sem 8 = No Theory Subjects — Animated Internship & Capstone Showcase
   ===================================================================== */

let currentDepartment = "IT";
let currentSemester = "sem7";
let activeModalSubject = null;
let sem8QuoteIdx = 0;
let sem8TimerId = null;
let sem8IsPlaying = true;

const department = document.getElementById("department");
const sem7Btn = document.getElementById("sem7Btn");
const sem8Btn = document.getElementById("sem8Btn");
const search = document.getElementById("search");
const container = document.getElementById("subjectsContainer");

const FY_STORAGE_KEY = "acadProgress.fourthYear.v1";
const FY_THEMES = ["theme-grad-blue", "theme-grad-purple", "theme-grad-teal", "theme-grad-amber"];

// Verified HTTP-200 Study Resources
const L = {
  P_ESS: "https://www.poriyaan.in/paper/environmental-sciences-and-sustainability-29/",
  P_PSA: "https://www.poriyaan.in/paper/power-system-analysis-35/",
  P_CTRL: "https://www.poriyaan.in/paper/control-systems-37/",
  P_PSOC: "https://www.poriyaan.in/paper/power-system-operation-and-control-39/",
  P_HVE: "https://www.poriyaan.in/paper/high-voltage-engineering-40/",
  P_WC: "https://www.poriyaan.in/paper/wireless-communication-51/",
  P_TRF: "https://www.poriyaan.in/paper/transmission-lines-and-rf-systems-53/",
  P_MECH_IOT: "https://www.poriyaan.in/paper/mechatronics-and-iot-69/",
  P_HVE_ETH: "https://www.poriyaan.in/paper/human-values-and-ethics-88/",
  P_RC: "https://www.poriyaan.in/paper/design-of-reinforced-concrete-structural-elements-98/",
  P_EST: "https://www.poriyaan.in/paper/estimation-costing-and-valuation-engineering-104/",
  P_IRR: "https://www.poriyaan.in/paper/hydrology-and-irrigation-engineering-105/",
  P_TQM: "https://www.poriyaan.in/paper/total-quality-management-106/",

  T_ETH: "https://www.tutorialspoint.com/ethical_hacking/index.htm",
  PORTSWIGGER: "https://portswigger.net/web-security",
  G_SEC: "https://www.geeksforgeeks.org/cyber-security-tutorial/",
  T_ENT: "https://www.tutorialspoint.com/entrepreneurship_development/index.htm",
  G_ENT: "https://www.geeksforgeeks.org/entrepreneurship/",
  G_PM: "https://www.geeksforgeeks.org/project-management-tutorial/",
  G_PREP: "https://www.geeksforgeeks.org/interview-preparation/",
  T_MGT: "https://www.tutorialspoint.com/management_concepts/index.htm",
  T_MW: "https://www.tutorialspoint.com/microwave_engineering/index.htm",
  T_COMM: "https://www.tutorialspoint.com/principles_of_communication/index.htm",
  T_WC: "https://www.tutorialspoint.com/wireless_communication/index.htm",
  T_CTRL: "https://www.tutorialspoint.com/control_systems/index.htm",
  T_EMB: "https://www.tutorialspoint.com/embedded_systems/index.htm",
  KHAN_CLIM: "https://www.khanacademy.org/science/ap-biology/ecology-ap/biodiversity/a/climate-change",
  EEE_LIB: "https://eng.libretexts.org/Bookshelves/Electrical_Engineering",
  MECH_LIB: "https://eng.libretexts.org/Bookshelves/Mechanical_Engineering",
  CIV_LIB: "https://eng.libretexts.org/Bookshelves/Civil_Engineering",

  // Official Anna University R2025 Curriculum PDFs (STUCOR / AU CAC)
  CAC_PORTAL: "https://cac.annauniv.edu/aidetails/ai_ug_cands_2025ft.html",
  IT_PDF: "https://cac.annauniv.edu/aidetails/afug_2025_fu/CSIE/B.Tech.%20IT%20.pdf",
  CSE_PDF: "https://cac.annauniv.edu/aidetails/afug_2025_fu/CSIE/BE%20CSE.pdf",
  AIDS_PDF: "https://cac.annauniv.edu/aidetails/afug_2025_fu/CSIE/B.Tech.%20AI%20and%20DS.pdf",
  DS_PDF: "https://cac.annauniv.edu/aidetails/afug_2025_fu/CSIE/B.E.%20CSE%20(DS).pdf",
  ECE_PDF: "https://cac.annauniv.edu/aidetails/afug_2025_fu/ECE/B.E%20ECE.pdf",
  EEE_PDF: "https://cac.annauniv.edu/aidetails/afug_2025_fu/EEE/B.E.%20EEE.pdf",
  MECH_PDF: "https://cac.annauniv.edu/aidetails/afug_2025_fu/Mech/B.E.%20Mechanical%20Engineering.pdf",
  AUTO_PDF: "https://cac.annauniv.edu/aidetails/afug_2025_fu/Mech/B.E.%20Automobile%20Engineering.pdf",
  CIVIL_PDF: "https://cac.annauniv.edu/aidetails/afug_2025_fu/Civil/B.E.%20Civil%20Engineering%20.pdf"
};

const DEPT_PDF = {
  IT: L.IT_PDF,
  CSE: L.CSE_PDF,
  AIDS: L.AIDS_PDF,
  DS: L.DS_PDF,
  ECE: L.ECE_PDF,
  EEE: L.EEE_PDF,
  MECH: L.MECH_PDF,
  AUTO: L.AUTO_PDF,
  CIVIL: L.CIVIL_PDF
};

function c(code, title, desc, icon, link, textbook, modules, sourceName = "Verified R2025 Notes", resources = []) {
  return {
    code, title, desc, icon, link, sourceName, textbook, resources,
    units: modules.map((m, i) => ({ num: `Module ${i + 1}`, title: m[0], topics: m[1] }))
  };
}

function makeEntrepreneurshipCard(code, pdfUrl) {
  return c(code, "Engineering Entrepreneurship Development", "Opportunity Discovery, MVP Business Model Canvas, Unit Economics, Startup Funding & IP Filing", "fas fa-lightbulb", L.T_ENT, "Donald F. Kuratko, 'Entrepreneurship: Theory, Process, and Practice'", [
    ["Startup Ideation & Design Thinking", "Problem Validation, Customer Personas & Value Proposition Canvas."],
    ["Business Modeling & Pricing", "TAM/SAM/SOM, Break-Even Unit Economics & Go-To-Market Plan."],
    ["Venture Finance & IP Law", "Angel/VC Pitch Decks, Incubators, Patents, Trademarks & MSME Grants."],
    ["Legal Entity & Scaling", "Company Incorporation, Equity Cap Tables & Operations Scaling."]
  ], "TutorialsPoint + GFG Entrepreneurship", [
    { label: "TutorialsPoint Entrepreneurship", url: L.T_ENT },
    { label: "GeeksforGeeks Entrepreneurship", url: L.G_ENT },
    { label: "Official AU R2025 Curriculum PDF", url: pdfUrl }
  ]);
}

function makeClimateCard(code, pdfUrl) {
  return c(code, "Climate Change and Sustainability", "Carbon Footprints, Net-Zero Engineering, Circular Economy, Green Energy & SDG Policy", "fas fa-leaf", L.P_ESS, "G. Tyler Miller & AU R2025 Climate Sustainability Syllabus", [
    ["Climate Systems & Carbon Audits", "GHG Accounting Scope 1/2/3, Global Warming & ESG Metrics."],
    ["Circular Lifecycle & Green Tech", "E-Waste Recycling, Sustainable Manufacturing & Carbon Capture."],
    ["Renewable Transition & Policy", "Solar/Wind Grid Decarbonization, Carbon Credits & UN SDGs."]
  ], "Poriyaan ESS + Khan Academy", [
    { label: "Poriyaan Sustainability Notes", url: L.P_ESS },
    { label: "Khan Academy Climate Change", url: L.KHAN_CLIM },
    { label: "Official AU R2025 Curriculum PDF", url: pdfUrl }
  ]);
}

function makeEthicalHackingCard(code, pdfUrl) {
  return c(code, "Ethical Hacking & Penetration Testing", "Reconnaissance, Vulnerability Scanning, OWASP Top 10 Exploits, Metasploit & Hardening Reports", "fas fa-user-secret", L.T_ETH, "Georgia Weidman / Peter Kim, 'The Hacker Playbook'", [
    ["Footprinting & Recon", "OSINT Enumeration, Nmap Port Scanning & Attack Surface Mapping."],
    ["Web & Application Security", "OWASP Top 10, SQL Injection, XSS, CSRF & Burp Suite Testing."],
    ["System & Network Exploitation", "Privilege Escalation, Wireless Audits & Password Cracking."],
    ["Reporting & Blue-Team Defense", "CVSS Risk Scoring, Patch Verification & Incident Hardening."]
  ], "TutorialsPoint + PortSwigger Labs", [
    { label: "TutorialsPoint Ethical Hacking", url: L.T_ETH },
    { label: "PortSwigger Web Security Academy", url: L.PORTSWIGGER },
    { label: "GeeksforGeeks Cyber Security", url: L.G_SEC },
    { label: "Official AU R2025 Curriculum PDF", url: pdfUrl }
  ]);
}

function makeElectivesCard(code, title, domainNote, pdfUrl) {
  return c(code, title, domainNote, "fas fa-layer-group", pdfUrl, "Anna University R2025 Programme Elective Syllabi", [
    ["Elective IV Specialization", "Domain-specific advanced technical track chosen from R2025 PE list."],
    ["Elective V Specialization", "Industry-aligned architecture, cloud, AI, or hardware elective track."]
  ], "Official AU R2025 Curriculum", [
    { label: "Official AU R2025 Curriculum PDF", url: pdfUrl },
    { label: "AU CAC R2025 Syllabus Index", url: L.CAC_PORTAL }
  ]);
}

function makeInternshipCard(code, title, desc, pdfUrl) {
  return c(code, title, desc, "fas fa-briefcase", L.G_PREP, "Anna University R2025 Internship & Placement Handbook", [
    ["Industry Logbook & Training", "Daily Engineering Task Logs, Mentor Feedback & Code/CAD Artifacts."],
    ["Technical Report & Viva", "Internship Outcomes Report, Presentation & Placement Readiness."]
  ], "GFG Interview Prep + AU PDF", [
    { label: "GeeksforGeeks Interview Prep", url: L.G_PREP },
    { label: "Official AU R2025 Curriculum PDF", url: pdfUrl }
  ]);
}

function makeProjectMgmtCard(code, pdfUrl) {
  return c(code, "Project Management", "WBS Decomposition, CPM/PERT Network Scheduling, Risk Registers, Earned Value & Agile Contracts", "fas fa-diagram-project", L.G_PM, "PMI PMBOK Guide & Engineering Project Management", [
    ["Project Scope & WBS", "Milestone Breakdown, Charter Definition & Stakeholder Alignment."],
    ["CPM, PERT & Resource Flow", "Critical Path Calculation, Crashing Cost Tradeoffs & Gantt."],
    ["EVM, Quality & Contracts", "Earned Value Variance (CPI/SPI), Procurement & Total Quality."]
  ], "GFG Project Mgmt + TQM Notes", [
    { label: "GeeksforGeeks Project Management", url: L.G_PM },
    { label: "Poriyaan TQM & Management Notes", url: L.P_TQM },
    { label: "Official AU R2025 Curriculum PDF", url: pdfUrl }
  ]);
}

function makeHumanEthicsCard(code, pdfUrl) {
  return c(code, "Human Values and Ethics", "Democratic Values, Secular Values, Scientific Temper, Social & Research Ethics", "fas fa-scale-balanced", L.P_HVE_ETH, "Anna University STUCOR GE3791 / HUM Ethics Compendium", [
    ["Democratic Values", "Equality, Liberty, Fraternity, Justice, Pluralism, Tolerance & John Stuart Mill's On Liberty."],
    ["Secular Values", "Secularism in Indian Context, Non-Discriminatory Governance & Constitutional Values."],
    ["Scientific Values", "Inductive/Deductive Method, Rationalism, Skepticism & Evidence-Based Inquiry."],
    ["Social Ethics", "Gender Equity, Constitutional Safeguards & Inclusive Social Reasoning."],
    ["Scientific Ethics", "R&D Integrity, Conflict of Interest, Ownership of Ideas, Plagiarism & Sustainability."]
  ], "Poriyaan GE3791 AU Notes", [
    { label: "Poriyaan Human Values & Ethics", url: L.P_HVE_ETH },
    { label: "Official AU R2025 Curriculum PDF", url: pdfUrl },
    { label: "AU CAC R2025 Syllabus Index", url: L.CAC_PORTAL }
  ]);
}

const subjectData = {
  IT: {
    sem7: [
      makeEntrepreneurshipCard("IT-SEM7-01", L.IT_PDF),
      makeClimateCard("IT-SEM7-02", L.IT_PDF),
      makeElectivesCard("IT-SEM7-PE4", "Programme Elective – IV", "Advanced Cloud Computing, Microservices, Big Data Security or DevSecOps Track", L.IT_PDF),
      makeElectivesCard("IT-SEM7-PE5", "Programme Elective – V", "Generative AI Applications, Distributed Systems, AR/VR or Blockchain Systems", L.IT_PDF),
      makeEthicalHackingCard("IT-SEM7-05", L.IT_PDF),
      makeHumanEthicsCard("IT-SEM7-HVE", L.IT_PDF),
      makeInternshipCard("IT-SEM7-06", "Summer Internship", "4-Week Industry Internship Evaluation, Production PRs, System Documentation & Viva", L.IT_PDF)
    ],
    sem8: []
  },

  CSE: {
    sem7: [
      makeClimateCard("CS-SEM7-01", L.CSE_PDF),
      makeElectivesCard("CS-SEM7-PE4", "Programme Elective – IV", "High-Performance Systems, Distributed Databases, Cloud Native or Compiler Opt.", L.CSE_PDF),
      makeElectivesCard("CS-SEM7-PE5", "Programme Elective – V", "Multi-Agent AI, Quantum Computing Intro, Edge Security or Graphics Engine.", L.CSE_PDF),
      makeEntrepreneurshipCard("CS-SEM7-04", L.CSE_PDF),
      makeEthicalHackingCard("CS-SEM7-05", L.CSE_PDF),
      makeHumanEthicsCard("CS-SEM7-HVE", L.CSE_PDF),
      makeInternshipCard("CS-SEM7-06", "Summer Internship", "Industry Engineering Internship Evaluation, System Reports & Final Technical Viva", L.CSE_PDF)
    ],
    sem8: []
  },

  AIDS: {
    sem7: [
      makeElectivesCard("AD-SEM7-PE4", "Programme Elective – IV", "Reinforcement Learning, MLOps Pipelines, Knowledge Graphs or Time Series AI", L.AIDS_PDF),
      makeElectivesCard("AD-SEM7-PE5", "Programme Elective – V", "Multimodal Foundation Models, Recommender Systems, Edge AI or Bio-Informatics", L.AIDS_PDF),
      makeClimateCard("AD-SEM7-03", L.AIDS_PDF),
      makeEthicalHackingCard("AD-SEM7-04", L.AIDS_PDF),
      makeEntrepreneurshipCard("AD-SEM7-05", L.AIDS_PDF),
      makeHumanEthicsCard("AD-SEM7-HVE", L.AIDS_PDF),
      makeInternshipCard("AD-SEM7-06", "Summer Internship", "AI/Data Engineering Industry Internship Evaluation, Model Card & Project Viva", L.AIDS_PDF)
    ],
    sem8: []
  },

  DS: {
    sem7: [
      makeClimateCard("DS-SEM7-01", L.DS_PDF),
      makeElectivesCard("DS-SEM7-PE4", "Programme Elective – IV", "Streaming Analytics, Cloud Data Warehousing, Predictive Modeling or Bayesian AI", L.DS_PDF),
      makeElectivesCard("DS-SEM7-PE5", "Programme Elective – V", "Business Intelligence, Causal Inference, Healthcare Analytics or FinTech Data", L.DS_PDF),
      makeEntrepreneurshipCard("DS-SEM7-04", L.DS_PDF),
      makeEthicalHackingCard("DS-SEM7-05", L.DS_PDF),
      makeHumanEthicsCard("DS-SEM7-HVE", L.DS_PDF),
      makeInternshipCard("DS-SEM7-06", "Summer Internship", "Data Science Industry Internship Evaluation, Analytics Deliverables & Viva", L.DS_PDF)
    ],
    sem8: []
  },

  ECE: {
    sem7: [
      makeEntrepreneurshipCard("EC-SEM7-01", L.ECE_PDF),
      c("EC-SEM7-02", "Optical and Microwave Engineering", "Optical Fiber Waveguides, Laser/LED Sources, Gunn/Klystron Microwave Tubes & S-Parameters", "fas fa-satellite-dish", L.T_MW, "Gerd Keiser / Samuel Y. Liao, 'Microwave Devices & Optical Fiber'", [
        ["Optical Fiber & Sources", "Step/Graded Index Fibers, Attenuation, Dispersion, LEDs & Laser Diodes."],
        ["Optical Receivers & WDM", "PIN/APD Photodiodes, Link Power Budget & EDFA Amplification."],
        ["Microwave Passive Networks", "Scattering (S) Matrix, Directional Couplers, Circulators & Tees."],
        ["Microwave Active Tubes & Solid State", "Reflex Klystron, Magnetron, TWT, Gunn Diode & IMPATT Oscillators."]
      ], "TutorialsPoint Microwave + RF", [
        { label: "TutorialsPoint Microwave Eng", url: L.T_MW },
        { label: "Poriyaan Transmission & RF Notes", url: L.P_TRF },
        { label: "Official AU R2025 ECE PDF", url: L.ECE_PDF }
      ]),
      c("EC-SEM7-03", "Wireless Communication", "Multipath Fading Channels, MIMO Diversity, OFDM Modulation, 4G LTE & 5G NR Architecture", "fas fa-tower-cell", L.P_WC, "Theodore S. Rappaport, 'Wireless Communications'", [
        ["Propagation & Small-Scale Fading", "Path Loss, Shadowing, Rayleigh/Rician Fading & Doppler Spread."],
        ["Cellular & Multiple Access", "Frequency Reuse, Co-Channel Interference, OFDMA & NOMA."],
        ["MIMO & Equalization", "Rake Receivers, Alamouti Space-Time Coding & Beamforming."],
        ["4G LTE & 5G NR Standards", "Massive MIMO, Millimeter-Wave Bands & URLLC Slices."]
      ], "Poriyaan WC + TutorialsPoint", [
        { label: "Poriyaan Wireless Communication", url: L.P_WC },
        { label: "TutorialsPoint Wireless Comm", url: L.T_WC },
        { label: "TutorialsPoint Comm Principles", url: L.T_COMM },
        { label: "Official AU R2025 ECE PDF", url: L.ECE_PDF }
      ]),
      makeElectivesCard("EC-SEM7-PE4", "Programme Elective – IV", "5G Network Architecture, Radar/Avionics, Cognitive Radio or SoC Verification", L.ECE_PDF),
      makeElectivesCard("EC-SEM7-PE5", "Programme Elective – V", "ASIC Physical Design, Edge AI Accelerators, Satellite Systems or MEMS Sensors", L.ECE_PDF),
      c("EC-SEM7-06", "Wireless Communication Laboratory", "Rayleigh/Rician Fading Sim, OFDM BER Curves, MIMO Channel Capacity & SDR Link Tests", "fas fa-wifi", L.T_WC, "Anna University R2025 Wireless Lab Manual", [
        ["Channel & Link Budget Sims", "Two-Ray Path Loss, Shadowing & Doppler Fading Profiles."],
        ["OFDM & MIMO Systems", "QPSK/16-QAM OFDM BER, Diversity Combining & Antenna Arrays."]
      ], "TutorialsPoint Wireless + AU", [
        { label: "TutorialsPoint Wireless Comm", url: L.T_WC },
        { label: "Poriyaan Wireless Notes", url: L.P_WC },
        { label: "Official AU R2025 ECE PDF", url: L.ECE_PDF }
      ]),
      c("EC-SEM7-07", "Microwave and Optical Laboratory", "Klystron Characteristics, VSWR/Impedance Bench, Fiber Numerical Aperture & Loss Tests", "fas fa-wave-square", L.T_MW, "Anna University R2025 Microwave & Optical Lab Manual", [
        ["Microwave Waveguide Bench", "Gunn/Klystron Mode Plots, VSWR, Isolator & Horn Gain."],
        ["Optical Fiber Characteristics", "NA Measurement, Bending Loss, LED/Laser LI Curves & Link."]
      ], "TutorialsPoint Microwave + AU", [
        { label: "TutorialsPoint Microwave Eng", url: L.T_MW },
        { label: "Poriyaan RF & Transmission Notes", url: L.P_TRF },
        { label: "Official AU R2025 ECE PDF", url: L.ECE_PDF }
      ]),
      makeInternshipCard("EC-SEM7-08", "Summer Internship", "VLSI / Embedded / Telecom Industry Training Assessment, Field Logs & Seminar Viva", L.ECE_PDF),
      makeHumanEthicsCard("EC-SEM7-HVE", L.ECE_PDF)
    ],
    sem8: []
  },

  EEE: {
    sem7: [
      makeHumanEthicsCard("GE3791 / HUM", L.EEE_PDF),
      c("EE-SEM7-03", "High Voltage Engineering", "Gas/Liquid/Solid Dielectric Breakdown, Impulse HV Generation, Sphere Gaps & Surge Testing", "fas fa-bolt", L.P_HVE, "M.S. Naidu & V. Kamaraju, 'High Voltage Engineering'", [
        ["Overvoltages & Insulation Coordination", "Lightning Strikes, Switching Surges & Travelling Waves."],
        ["Dielectric Breakdown Mechanisms", "Townsend/Streamer Theory, Paschen Law & Liquid/Solid Breakdown."],
        ["Generation of HV AC/DC/Impulse", "Cockcroft-Walton Multiplier, Cascaded Transformers & Marx Gen."],
        ["HV Measurements & Testing", "Sphere Gaps, Peak Voltmeters, Tan-Delta & Partial Discharge."]
      ], "Poriyaan HVE + LibreTexts", [
        { label: "Poriyaan High Voltage Eng Notes", url: L.P_HVE },
        { label: "LibreTexts Electrical Eng", url: L.EEE_LIB },
        { label: "Official AU R2025 EEE PDF", url: L.EEE_PDF }
      ]),
      makeClimateCard("EE-SEM7-02", L.EEE_PDF),
      makeEntrepreneurshipCard("EE-SEM7-01", L.EEE_PDF),
      c("EE-SEM7-PE4", "Programme Elective – IV (PSOC & Smart Grid)", "Power System Operation & Control, AGC/Economic Dispatch, Smart Grid, EV Drives & HVDC", "fas fa-layer-group", L.P_PSOC, "D.P. Kothari / Poriyaan PSOC & AU R2025 Electives", [
        ["Power System Operation & Control", "Load Frequency Control, AGC, Unit Commitment & Hydrothermal Dispatch."],
        ["Smart Grid, EV & HVDC Electives", "Microgrid SCADA, Electric Vehicle Drives & Power Quality."]
      ], "Poriyaan PSOC + AU R2025 PDF", [
        { label: "Poriyaan Power System Op. & Control", url: L.P_PSOC },
        { label: "Official AU R2025 EEE PDF", url: L.EEE_PDF }
      ]),
      makeElectivesCard("EE-SEM7-PE5", "Programme Elective – V", "Renewable Grid Integration, Digital Relays, Battery Storage or Flexible AC FACTS", L.EEE_PDF),
      makeProjectMgmtCard("EE-SEM7-06", L.EEE_PDF),
      c("EE-SEM7-07", "Power System Laboratory", "Bus Admittance Y-Bus, Newton-Raphson Load Flow, Fault Simulation & Economic Dispatch", "fas fa-plug", L.P_PSA, "Anna University R2025 Power System Simulation Lab Manual", [
        ["Network Matrix & Load Flow", "Y-Bus/Z-Bus Formation, Gauss-Seidel & Newton-Raphson Sims."],
        ["Fault, Relay & Dispatch Labs", "LG/LLG Fault Analysis, Transient Stability & Microgrid Sync."]
      ], "Poriyaan PSA + LibreTexts", [
        { label: "Poriyaan Power System Analysis", url: L.P_PSA },
        { label: "LibreTexts Electrical Eng", url: L.EEE_LIB },
        { label: "Official AU R2025 EEE PDF", url: L.EEE_PDF }
      ]),
      makeInternshipCard("EE-SEM7-08", "Summer Internship", "Substation / Power Plant / EV Drive Industry Training Report & Final Viva", L.EEE_PDF)
    ],
    sem8: []
  },

  MECH: {
    sem7: [
      makeEntrepreneurshipCard("ME-SEM7-01", L.MECH_PDF),
      makeClimateCard("ME-SEM7-02", L.MECH_PDF),
      c("ME-SEM7-03", "Mechatronics and Automation", "Sensors/Actuators, Stepper/Servo Drives, PLC Ladder Logic, Microcontrollers & Industry 4.0", "fas fa-robot", L.P_MECH_IOT, "W. Bolton, 'Mechatronics: Electronic Control Systems'", [
        ["Mechatronics Sensors & Signal", "Encoders, Proximity, Strain Gauges & Op-Amp Conditioning."],
        ["Pneumatic & Electric Actuators", "Servo Motors, Stepper Stepping, Solenoid Valves & Hydraulics."],
        ["PLC Ladder & Microcontrollers", "PLC Scan Cycle, Timers, Counters, Interlocks & Closed-Loop PID."],
        ["Industrial Automation & IoT", "CNC Robotics Integration, OPC-UA & Digital Twin Monitoring."]
      ], "Poriyaan Mechatronics + LibreTexts", [
        { label: "Poriyaan Mechatronics & IoT Notes", url: L.P_MECH_IOT },
        { label: "LibreTexts Mechanical Eng", url: L.MECH_LIB },
        { label: "Official AU R2025 Mech PDF", url: L.MECH_PDF }
      ]),
      makeElectivesCard("ME-SEM7-PE4", "Programme Elective – IV", "Additive Manufacturing, Computational Fluid Dynamics (CFD), Robotics or Lean Six Sigma", L.MECH_PDF),
      makeElectivesCard("ME-SEM7-PE5", "Programme Elective – V", "Composite Materials, Solar HVAC Systems, Tribology or Autonomous Drones", L.MECH_PDF),
      makeProjectMgmtCard("ME-SEM7-06", L.MECH_PDF),
      makeHumanEthicsCard("ME-SEM7-HVE", L.MECH_PDF),
      makeInternshipCard("ME-SEM7-07", "Industrial Training", "Certified Plant / Manufacturing / R&D Industrial Training Diary, Presentation & Viva", L.MECH_PDF)
    ],
    sem8: []
  },

  AUTO: {
    sem7: [
      makeEntrepreneurshipCard("AU-SEM7-01", L.AUTO_PDF),
      makeClimateCard("AU-SEM7-02", L.AUTO_PDF),
      c("AU-SEM7-03", "Automotive Control System", "Engine ECU Feedback Loops, ABS/ESC Yaw Control, Cruise/ADAS PID & State-Space Tuning", "fas fa-microchip", L.P_CTRL, "Uwe Kiencke & Lars Nielsen, 'Automotive Control Systems'", [
        ["Powertrain Dynamic Modeling", "Throttle, Air-Fuel Lambda Closed-Loop & Ignition Spark Maps."],
        ["Chassis Stability Control", "Wheel Slip Regulation, ABS Bang-Bang & ESP Yaw Moment Control."],
        ["EV Motor & Battery Control", "Torque Vectoring, Regenerative Braking Blend & Thermal PID."],
        ["ADAS & Autonomous Control", "Adaptive Cruise (ACC), Lane Keeping MPC & CAN Calibration."]
      ], "Poriyaan Control + TutorialsPoint", [
        { label: "Poriyaan Control Systems Notes", url: L.P_CTRL },
        { label: "TutorialsPoint Control Systems", url: L.T_CTRL },
        { label: "TutorialsPoint Embedded/ECU", url: L.T_EMB },
        { label: "Official AU R2025 Auto PDF", url: L.AUTO_PDF }
      ]),
      makeElectivesCard("AU-SEM7-PE4", "Programme Elective – IV", "Electric & Hybrid Vehicles, Autonomous Navigation, Vehicle Aerodynamics or NVH", L.AUTO_PDF),
      makeElectivesCard("AU-SEM7-PE5", "Programme Elective – V", "Alternative Fuels & Hydrogen, Automotive Safety Crashworthiness or Fleet Telematics", L.AUTO_PDF),
      makeProjectMgmtCard("AU-SEM7-06", L.AUTO_PDF),
      makeHumanEthicsCard("AU-SEM7-HVE", L.AUTO_PDF),
      makeInternshipCard("AU-SEM7-07", "Industrial Training", "OEM / EV Startup / Automotive Tier-1 Plant Industrial Training Report & Viva", L.AUTO_PDF)
    ],
    sem8: []
  },

  CIVIL: {
    sem7: [
      makeEntrepreneurshipCard("CE-SEM7-01", L.CIVIL_PDF),
      makeClimateCard("CE-SEM7-02", L.CIVIL_PDF),
      c("CE-SEM7-03", "Estimation, Costing and Valuation Engineering", "Centerline/Long-Wall Earthwork & Masonry Takeoffs, Rate Analysis, BBS, Tenders & Valuation", "fas fa-calculator", L.P_EST, "B.N. Dutta, 'Estimating and Costing in Civil Engineering'", [
        ["Quantity Takeoff Methods", "Long-Wall/Short-Wall, Centerline & Multi-Storey Building Estimates."],
        ["Rate Analysis & Roadways", "Material/Labor Lead Calculations, Culverts & Bituminous Roads."],
        ["Specifications & Tenders", "CPWD Detailed Specs, EMD/Security Deposit, e-Tendering & Contracts."],
        ["Property Valuation", "Depreciation, Sinking Fund, Capitalized Value & Rent Fixation."]
      ], "Poriyaan Estimation Notes + AU", [
        { label: "Poriyaan Estimation & Valuation", url: L.P_EST },
        { label: "LibreTexts Civil Engineering", url: L.CIV_LIB },
        { label: "Official AU R2025 Civil PDF", url: L.CIVIL_PDF }
      ]),
      c("CE-SEM7-04", "Prestressed Concrete Structures", "Post/Pre-Tensioning Losses, Magnel Equations, End-Block Anchorage, Composite & Tank Design", "fas fa-building", L.P_RC, "N. Krishna Raju, 'Prestressed Concrete'", [
        ["Prestressing & Losses", "Freyssinet/Magnel Systems, Elastic Shortening, Creep & Relaxation."],
        ["Flexure & Shear Design", "Stress Concept, Pressure Line, Load Balancing & Ultimate Moment."],
        ["End-Block & Deflection", "Anchorage Zone Bursting Tension, Guyon/IS 1343 Detailing."],
        ["Composite & Circular Tanks", "Precast Deck Slabs, Continuous Cables & Cylindrical Silos."]
      ], "Poriyaan Concrete + LibreTexts", [
        { label: "Poriyaan RC & Structural Notes", url: L.P_RC },
        { label: "LibreTexts Civil Engineering", url: L.CIV_LIB },
        { label: "Official AU R2025 Civil PDF", url: L.CIVIL_PDF }
      ]),
      makeElectivesCard("CE-SEM7-PE4", "Programme Elective – IV", "Earthquake Resistant Design, Bridge Engineering, Smart Materials or GIS Surveying", L.CIVIL_PDF),
      makeElectivesCard("CE-SEM7-PE5", "Programme Elective – V", "Green Buildings, Repair & Rehabilitation, Traffic Engineering or Geosynthetics", L.CIVIL_PDF),
      c("CE-SEM7-07", "Irrigation Engineering and Drawings", "Crop Water Duty-Delta, Kennedy/Lacey Canals, Gravity Dams, Spillways & Headworks CAD", "fas fa-water", L.P_IRR, "S.K. Garg, 'Irrigation Engineering and Hydraulic Structures'", [
        ["Crop Water & Reservoir Planning", "Duty, Delta, Base Period, Soil Moisture & Reservoir Yield."],
        ["Canal Alignment & Silt Theory", "Kennedy Critical Velocity, Lacey Regime & Lined Canals."],
        ["Dams, Spillways & Headworks", "Gravity Dam Stability, Ogee Spillways, Bligh/Khosla Weirs."],
        ["Irrigation Structure Drawings", "Tank Sluice, Canal Drop, Syphon Aqueduct & Weir Plan Views."]
      ], "Poriyaan Irrigation Notes + AU", [
        { label: "Poriyaan Hydrology & Irrigation", url: L.P_IRR },
        { label: "LibreTexts Civil Engineering", url: L.CIV_LIB },
        { label: "Official AU R2025 Civil PDF", url: L.CIVIL_PDF }
      ]),
      makeHumanEthicsCard("CE-SEM7-HVE", L.CIVIL_PDF),
      makeInternshipCard("CE-SEM7-08", "Mini Project", "Civil Design / Structural / Environmental Team Mini Project Prototype & Defense", L.CIVIL_PDF)
    ],
    sem8: []
  }
};

const SEM8_QUOTES = [
  {
    quote: "“Your 8th semester has no classrooms — the real engineering industry is your studio. Ship real products, ask bold questions, and earn your launchpad.”",
    author: "CareerGuide AI • Final Year Internship Track"
  },
  {
    quote: "“An internship turns textbook theory into production confidence. Every bug resolved and every prototype delivered brings your dream offer closer.”",
    author: "Engineering Excellence • Semester 8 Mission"
  },
  {
    quote: "“Do not wait for graduation to think like a senior builder — own your capstone project end-to-end and let your portfolio speak louder than your resume.”",
    author: "Anna University R2025 • Project Work / IPW (8 Credits)"
  },
  {
    quote: "“Success in final year comes from small daily wins: one clean commit, one mock interview, one measurable outcome in your internship diary.”",
    author: "Placement Launchpad • Class of 2026+"
  }
];

function cycleSem8Quote(step) {
  sem8QuoteIdx = (sem8QuoteIdx + step + SEM8_QUOTES.length) % SEM8_QUOTES.length;
  const qWrap = document.getElementById("sem8QuoteContainer");
  if (!qWrap) return;
  const current = SEM8_QUOTES[sem8QuoteIdx];
  qWrap.innerHTML = `
    <div class="sem8-quote-text" key="${sem8QuoteIdx}">
      <blockquote>${current.quote}</blockquote>
      <cite>— ${current.author}</cite>
    </div>
  `;
  const stageIdx = sem8QuoteIdx % 4;
  document.querySelectorAll(".sem8-milestone").forEach((el, i) => {
    el.classList.toggle("active-stage", i === stageIdx);
  });
}

function toggleSem8Animation() {
  sem8IsPlaying = !sem8IsPlaying;
  const wrap = document.getElementById("sem8CinemaWrap");
  const btn = document.getElementById("sem8PlayBtn");
  if (wrap) wrap.classList.toggle("paused", !sem8IsPlaying);
  if (btn) {
    btn.innerHTML = sem8IsPlaying
      ? '<i class="fa-solid fa-pause"></i> Pause Motion'
      : '<i class="fa-solid fa-play"></i> Play Motion';
  }
}

function stopSem8Timer() {
  if (sem8TimerId) {
    clearInterval(sem8TimerId);
    sem8TimerId = null;
  }
}

function startSem8Timer() {
  stopSem8Timer();
  sem8TimerId = setInterval(() => {
    if (sem8IsPlaying && currentSemester === "sem8") {
      cycleSem8Quote(1);
    }
  }, 4000);
}

function renderSem8AnimatedShowcase() {
  const deptPdf = DEPT_PDF[currentDepartment] || L.IT_PDF;
  const q = SEM8_QUOTES[sem8QuoteIdx % SEM8_QUOTES.length];

  container.innerHTML = `
    <div class="sem8-cinema-wrap ${sem8IsPlaying ? "" : "paused"}" id="sem8CinemaWrap">
      <div class="sem8-aurora-sweep" aria-hidden="true"></div>

      <div class="sem8-top-bar">
        <div class="sem8-status-pill">
          <span class="sem8-live-dot"></span>
          No Theory Subjects in Semester 8 &bull; ${currentDepartment} R2025
        </div>
        <div class="sem8-controls">
          <span style="font-size:12px;color:rgba(203,213,225,0.8);font-weight:600;">PW / IPW &bull; 0-0-16 &bull; 8 Credits</span>
          <button type="button" class="sem8-play-btn" id="sem8PlayBtn" onclick="toggleSem8Animation()">
            <i class="fa-solid ${sem8IsPlaying ? "fa-pause" : "fa-play"}"></i> ${sem8IsPlaying ? "Pause Motion" : "Play Motion"}
          </button>
        </div>
      </div>

      <div class="sem8-hero-head">
        <h3>No Subjects — Full-Time Industry Internship &amp; Capstone Project!</h3>
        <p>Under Anna University Regulation 2025, Semester 8 has zero classroom theory exams so <strong>${currentDepartment}</strong> students can focus 100% on real-world internships, capstone execution, and final placement launches.</p>
      </div>

      <!-- Looping Video-Style Motion Track -->
      <div class="sem8-motion-stage">
        <div class="sem8-stars" aria-hidden="true">
          <span class="sem8-star" style="top:14%;left:12%;animation-delay:0s;"></span>
          <span class="sem8-star" style="top:28%;left:45%;animation-delay:1.1s;"></span>
          <span class="sem8-star" style="top:18%;left:78%;animation-delay:2.2s;"></span>
          <span class="sem8-star" style="top:65%;left:26%;animation-delay:0.8s;"></span>
          <span class="sem8-star" style="top:72%;left:88%;animation-delay:1.9s;"></span>
        </div>

        <div class="sem8-flight-track">
          <div class="sem8-track-line"><div class="sem8-scrubber-fill"></div></div>
          <div class="sem8-rocket-carrier" aria-hidden="true"><i class="fa-solid fa-rocket"></i></div>

          <div class="sem8-milestone active-stage">
            <div class="sem8-pulse-ring"><i class="fa-solid fa-building-user"></i></div>
            <h4>1. Industry Onboarding</h4>
            <span>Join an engineering team or research lab and align your project problem statement.</span>
          </div>

          <div class="sem8-milestone">
            <div class="sem8-pulse-ring" style="color:#a855f7;background:rgba(168,85,247,0.18);"><i class="fa-solid fa-laptop-code"></i></div>
            <h4>2. Live Sprint &amp; Build</h4>
            <span>Ship production features, hardware PCBs, simulations, or automated test pipelines.</span>
          </div>

          <div class="sem8-milestone">
            <div class="sem8-pulse-ring" style="color:#34d399;background:rgba(52,211,153,0.18);"><i class="fa-solid fa-file-shield"></i></div>
            <h4>3. Thesis &amp; Evaluation</h4>
            <span>Document architecture benchmarks, complete Zeroth-to-Final reviews, and compile thesis.</span>
          </div>

          <div class="sem8-milestone">
            <div class="sem8-pulse-ring" style="color:#facc15;background:rgba(250,204,21,0.18);"><i class="fa-solid fa-award"></i></div>
            <h4>4. Final Viva &amp; PPO Launch</h4>
            <span>Defend your Capstone/Internship work for 8 credits and convert into a Full-Time Offer.</span>
          </div>
        </div>
      </div>

      <!-- Auto-Rotating Quotes Showcase -->
      <div class="sem8-quote-box">
        <div id="sem8QuoteContainer" style="flex:1;min-width:260px;">
          <div class="sem8-quote-text">
            <blockquote>${q.quote}</blockquote>
            <cite>— ${q.author}</cite>
          </div>
        </div>
        <div class="sem8-quote-nav">
          <button type="button" class="sem8-qbtn" title="Previous Quote" onclick="cycleSem8Quote(-1)"><i class="fa-solid fa-chevron-left"></i></button>
          <button type="button" class="sem8-qbtn" title="Next Quote" onclick="cycleSem8Quote(1)"><i class="fa-solid fa-chevron-right"></i></button>
        </div>
      </div>

      <!-- Direct Launch Links -->
      <div class="sem8-actions-row">
        <a href="../roadmaps/resume-builder.html" class="sem8-cta-pill sem8-cta-primary">
          <i class="fa-solid fa-file-lines"></i> Build ATS Resume
        </a>
        <a href="../roadmaps/mock-interview.html" class="sem8-cta-pill sem8-cta-secondary">
          <i class="fa-solid fa-comments"></i> Mock Interview Prep
        </a>
        <a href="../roadmaps/coding-practice.html" class="sem8-cta-pill sem8-cta-secondary">
          <i class="fa-solid fa-code"></i> Placement Coding Lab
        </a>
        <a href="${deptPdf}" target="_blank" rel="noopener noreferrer" class="sem8-cta-pill sem8-cta-secondary">
          <i class="fa-solid fa-file-pdf" style="color:#fb7185;"></i> Official ${currentDepartment} R2025 Sem 8 PDF
        </a>
      </div>
    </div>
  `;

  startSem8Timer();
}

function renderSubjects() {
  container.innerHTML = "";

  if (currentSemester === "sem8") {
    renderSem8AnimatedShowcase();
    const sem8Items = [
      { title: "Industry Internship / Project Work (8 Cr)", code: "PW / IPW" },
      { title: "ATS Resume & Portfolio Polish", code: "CAREER" },
      { title: "Final Capstone Viva Defense", code: "VIVA" }
    ];
    if (window.updateAcadProgressWidget) {
      window.updateAcadProgressWidget(FY_STORAGE_KEY, sem8Items, currentDepartment, "sem8", renderSubjects);
    }
    return;
  }

  stopSem8Timer();

  const deptData = subjectData[currentDepartment];
  if (!deptData || !deptData[currentSemester]) {
    container.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding:40px; color:rgba(255,255,255,0.7);">No 4th-year R2025 subjects found for ${currentDepartment} ${currentSemester.toUpperCase()}.</div>`;
    return;
  }

  const subjects = deptData[currentSemester];
  const searchText = (search.value || "").toLowerCase().trim();

  const filtered = subjects.filter(subject =>
    subject.title.toLowerCase().includes(searchText) ||
    subject.desc.toLowerCase().includes(searchText) ||
    (subject.code && subject.code.toLowerCase().includes(searchText))
  );

  if (filtered.length === 0) {
    container.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding:40px; color:rgba(255,255,255,0.7); font-size:17px;"><i class="fas fa-search" style="font-size:28px; margin-bottom:12px; display:block; color:#38bdf8;"></i>No 4th-year R2025 subjects match "${search.value}".</div>`;
  } else {
    filtered.forEach((subject, idx) => {
      const originalIndex = subjects.indexOf(subject);
      const themeCls = FY_THEMES[idx % FY_THEMES.length];
      const isDone = window.isAcadSubjectDone ? window.isAcadSubjectDone(FY_STORAGE_KEY, currentDepartment, currentSemester, subject.title) : false;
      const artHtml = window.getAcademicSubjectSvg ? window.getAcademicSubjectSvg(subject.title + " " + subject.desc, idx) : `<i class="${subject.icon}"></i>`;
      const safeTitle = subject.title.replace(/'/g, "\\'");

      container.innerHTML += `
        <article class="acad-subject-card ${themeCls}" style="animation-delay:${idx * 0.04}s">
          <div class="acad-card-sheen"></div>
          <button type="button" class="card-done-pill ${isDone ? "completed" : ""}" onclick="event.stopPropagation(); markFourthYearDone('${safeTitle}')">
            <i class="fa-solid ${isDone ? "fa-check-circle" : "fa-circle"}"></i> ${isDone ? "Done" : (subject.code || "Track")}
          </button>
          <button type="button" class="card-dots-btn" title="View R2025 Syllabus & Resources" onclick="event.stopPropagation(); openSyllabusModal('${currentDepartment}', '${currentSemester}', ${originalIndex})">
            <i class="fa-solid fa-ellipsis"></i>
          </button>

          <div class="subject-3d-art">${artHtml}</div>
          <h3>${subject.title}</h3>
          <p class="acad-subject-desc">${subject.desc}</p>

          <div class="acad-card-actions">
            <button type="button" class="btn-start-white" onclick="openSubject('${subject.link}', '${safeTitle}')">
              Start Learning <i class="fas fa-arrow-right"></i>
            </button>
            <button type="button" class="btn-syllabus-mini" onclick="openSyllabusModal('${currentDepartment}', '${currentSemester}', ${originalIndex})">
              <i class="fas fa-list-check"></i> R2025 Syllabus
            </button>
          </div>
        </article>
      `;
    });
  }

  if (window.bindAcad3DCards) window.bindAcad3DCards(container);
  if (window.updateAcadProgressWidget) {
    window.updateAcadProgressWidget(FY_STORAGE_KEY, subjects, currentDepartment, currentSemester, renderSubjects);
  }
}

function markFourthYearDone(title) {
  if (window.toggleAcadSubjectDone) {
    window.toggleAcadSubjectDone(FY_STORAGE_KEY, currentDepartment, currentSemester, title, renderSubjects);
  }
}

function openFourthYearProgressSummary() {
  const deptData = subjectData[currentDepartment];
  const subjects = currentSemester === "sem8"
    ? [
        { code: "PW / IPW", title: "Industry Internship / Project Work (8 Cr)" },
        { code: "CAREER", title: "ATS Resume & Portfolio Polish" },
        { code: "VIVA", title: "Final Capstone Viva Defense" }
      ]
    : ((deptData && deptData[currentSemester]) || []);

  let doneCount = 0;
  const rows = subjects.map((s) => {
    const done = window.isAcadSubjectDone ? window.isAcadSubjectDone(FY_STORAGE_KEY, currentDepartment, currentSemester, s.title) : false;
    if (done) doneCount++;
    return `<div class="unit-card" style="display:flex;justify-content:space-between;align-items:center;">
      <span><strong style="color:#38bdf8;">${s.code || ""}</strong> &bull; ${s.title}</span>
      <span style="color:${done ? "#4ade80" : "#94a3b8"};font-weight:700;">${done ? "✓ Completed" : "In Queue"}</span>
    </div>`;
  }).join("");
  document.getElementById("modalDeptTag").innerHTML = `<i class="fas fa-chart-pie"></i> ${currentDepartment} &bull; R2025 &bull; ${currentSemester.toUpperCase()}`;
  document.getElementById("modalSubjectTitle").textContent = `${doneCount} / ${subjects.length} Milestones Completed`;
  document.getElementById("modalSubjectDesc").textContent = "Anna University Regulation 2025 Final Year Course & Internship Progress.";
  document.getElementById("modalUnitsContent").innerHTML = rows;
  document.getElementById("modalLaunchBtn").onclick = () => closeSyllabusModal();
  document.getElementById("syllabusModal").classList.add("active");
}

function openSubject(page, title) {
  if (!page) return;
  if (title && window.isAcadSubjectDone && !window.isAcadSubjectDone(FY_STORAGE_KEY, currentDepartment, currentSemester, title)) {
    window.toggleAcadSubjectDone(FY_STORAGE_KEY, currentDepartment, currentSemester, title, renderSubjects);
  }
  window.open(page, "_blank", "noopener,noreferrer");
}

function openSyllabusModal(deptKey, semKey, index) {
  const dept = subjectData[deptKey];
  if (!dept || !dept[semKey] || !dept[semKey][index]) return;

  const subject = dept[semKey][index];
  activeModalSubject = subject;

  document.getElementById("modalDeptTag").innerHTML = `<i class="fas fa-graduation-cap"></i> ${deptKey} &bull; R2025 &bull; ${semKey.toUpperCase()} &bull; ${subject.code || "Course"}`;
  document.getElementById("modalSubjectTitle").textContent = subject.title;
  document.getElementById("modalSubjectDesc").textContent = subject.desc;

  const unitsContainer = document.getElementById("modalUnitsContent");
  let unitsHtml = "";

  if (subject.resources && subject.resources.length > 0) {
    unitsHtml += `
      <div style="margin-bottom:16px;padding:14px;border-radius:14px;background:rgba(56,189,248,0.08);border:1px solid rgba(56,189,248,0.28);">
        <div style="font-size:12px;font-weight:700;color:#38bdf8;text-transform:uppercase;letter-spacing:0.6px;margin-bottom:10px;">
          <i class="fas fa-link" style="margin-right:6px;"></i> Verified Online Notes &amp; Resources (${subject.sourceName || "Verified R2025"})
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          ${subject.resources.map((r) => `
            <a href="${r.url}" target="_blank" rel="noopener noreferrer"
               style="display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:999px;background:rgba(15,23,42,0.8);border:1px solid rgba(103,232,249,0.35);color:#e0f2fe;font-size:12px;font-weight:600;text-decoration:none;">
              <i class="fas fa-external-link-alt" style="font-size:10px;color:#38bdf8;"></i> ${r.label}
            </a>
          `).join("")}
        </div>
      </div>
    `;
  }

  if (subject.units && subject.units.length > 0) {
    unitsHtml += `<h4 style="font-size: 14px; color: #38bdf8; margin-bottom: 12px; text-transform: uppercase; letter-spacing: 0.5px;"><i class="fas fa-layer-group" style="margin-right: 6px;"></i> R2025 Module Breakdown</h4>`;
    subject.units.forEach(unit => {
      unitsHtml += `
        <div class="unit-card">
          <div class="unit-title">
            <i class="fa-solid fa-bookmark" style="font-size: 12px;"></i>
            <span>${unit.num}: ${unit.title}</span>
          </div>
          <div class="unit-desc">${unit.topics}</div>
        </div>
      `;
    });
  }

  if (subject.textbook) {
    unitsHtml += `
      <div class="textbook-box">
        <strong style="color: #38bdf8; display: block; margin-bottom: 4px;"><i class="fas fa-book"></i> Prescribed Reference Textbook:</strong>
        <span>${subject.textbook}</span>
      </div>
    `;
  }

  unitsContainer.innerHTML = unitsHtml;
  document.getElementById("modalLaunchBtn").onclick = () => openSubject(subject.link, subject.title);
  document.getElementById("syllabusModal").classList.add("active");
}

function closeSyllabusModal() {
  document.getElementById("syllabusModal")?.classList.remove("active");
}

function handleOverlayClick(event) {
  if (event.target.id === "syllabusModal") {
    closeSyllabusModal();
  }
}

function openSearchNotes() {
  if (!activeModalSubject) return;
  const query = encodeURIComponent(`${activeModalSubject.code || ""} ${activeModalSubject.title} anna university regulation 2025 notes pdf`);
  window.open(`https://www.google.com/search?q=${query}`, "_blank", "noopener,noreferrer");
}

department.addEventListener("change", () => {
  currentDepartment = department.value;
  renderSubjects();
});

sem7Btn.addEventListener("click", () => {
  currentSemester = "sem7";
  sem7Btn.classList.add("active");
  sem8Btn.classList.remove("active");
  renderSubjects();
});

sem8Btn.addEventListener("click", () => {
  currentSemester = "sem8";
  sem8Btn.classList.add("active");
  sem7Btn.classList.remove("active");
  renderSubjects();
});

search.addEventListener("input", renderSubjects);
search.addEventListener("keyup", renderSubjects);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeSyllabusModal();
  }
});

const params = new URLSearchParams(window.location.search || "");
const qDept = (params.get("dept") || "").toUpperCase();
if (qDept && subjectData[qDept]) {
  currentDepartment = qDept;
  department.value = qDept;
}
if (params.get("sem") === "sem8") {
  currentSemester = "sem8";
  sem8Btn.classList.add("active");
  sem7Btn.classList.remove("active");
}

if (window.initAcadTheme) window.initAcadTheme();
if (window.initAcadParticles) window.initAcadParticles();
renderSubjects();
