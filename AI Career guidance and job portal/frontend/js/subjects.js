/* =====================================================================
   1ST YEAR ANNA UNIVERSITY REGULATION 2025 SUBJECTS ENGINE (subjects.js)
   Official R2025 Curriculum (Semester 1 & Semester 2) across:
   IT, CSE, AIDS, DS, ECE, EEE, MECH, AUTO, CIVIL
   Verified HTTP-200 Poriyaan R2025 Notes & Official AU CAC Links
   ===================================================================== */

let currentDepartment = "IT";
let currentSemester = "sem1";

const department = document.getElementById("department");
const sem1Btn = document.getElementById("sem1Btn");
const sem2Btn = document.getElementById("sem2Btn");
const search = document.getElementById("search");
const container = document.getElementById("subjectsContainer");

const FY_STORAGE_KEY = "acadProgress.firstYear.v1";
const FY_THEMES = ["theme-grad-blue", "theme-grad-purple", "theme-grad-teal", "theme-grad-amber"];

// Verified Official Anna University R2025 Poriyaan & Resource URLs
const R25_NOTES = {
  MA25C01: "https://www.poriyaan.in/paper/applied-calculus-109/",
  EN25C01: "https://www.poriyaan.in/paper/english-essentials-i-107/",
  UC25H01: "https://www.poriyaan.in/paper/----------------------------------heritage-of-tamils-108/",
  PH25C01: "https://www.poriyaan.in/paper/applied-physics-i-110/",
  CY25C01: "https://www.poriyaan.in/paper/applied-chemistry-i-111/",
  CS25C01: "https://www.poriyaan.in/paper/computer-programming-c-113/",
  CS25C02: "https://www.poriyaan.in/paper/computer-programming-python-114/",
  CS25C03: "https://www.poriyaan.in/paper/essentials-of-computing-118/",
  ME25C04: "https://www.poriyaan.in/paper/makerspace-112/",
  EE25C03: "https://www.poriyaan.in/paper/fundamentals-of-electrical-and-electronics-engineering-115/",
  EE25C04: "https://www.poriyaan.in/paper/basic-electronics-and-electrical-engineering-152/",
  ME25C03: "https://www.poriyaan.in/paper/introduction-to-mechanical-engineering-116/",
  CE25C01: "https://www.poriyaan.in/paper/introduction-to-civil-engineering-117/",
  MA25C02: "https://www.poriyaan.in/paper/linear-algebra-125/",
  MA25C03: "https://www.poriyaan.in/paper/transforms-and-its-applications-126/",
  UC25H02: "https://www.poriyaan.in/paper/tamils-and-technology---------------------------------------------------------------------------------124/",
  EE25C01: "https://www.poriyaan.in/paper/basic-electrical-and-electronics-engineering-135/",
  GE25C01: "https://www.poriyaan.in/paper/basic-civil-and-mechanical-engineering-136/",
  PH25C02: "https://www.poriyaan.in/paper/applied-physics--ce--ii-127/",
  PH25C03: "https://www.poriyaan.in/paper/applied-physics--csie--ii-128/",
  PH25C04: "https://www.poriyaan.in/paper/applied-physics--ee--ii-129/",
  PH25C05: "https://www.poriyaan.in/paper/applied-physics--me--ii-130/",
  CY25C02: "https://www.poriyaan.in/paper/applied-chemistry--ce--ii-131/",
  CY25C03: "https://www.poriyaan.in/paper/applied-chemistry--me--ii-132/",
  EC25C01: "https://www.poriyaan.in/paper/electron-devices-133/",
  CS25C06: "https://www.poriyaan.in/paper/digital-principles-and-computer-organization-134/",
  CS25C05: "https://www.poriyaan.in/paper/data-structures-using-cplusplus-137/",
  CS25C04: "https://www.poriyaan.in/paper/data-structures-and-algorithms-139/",
  EC25C02: "https://www.poriyaan.in/paper/circuits-and-network-analysis-140/",
  ME25C02: "https://www.poriyaan.in/paper/engineering-mechanics-141/",
  CS25C07: "https://www.poriyaan.in/paper/object-oriented-programming--oops--142/",
  AD25201: "https://www.poriyaan.in/paper/python-for-data-science-143/",
  CE25201: "https://www.poriyaan.in/paper/construction-materials-and-technology-144/",
  ME25C05: "https://www.poriyaan.in/paper/re-engineering-for-innovation-145/",
  ME25C01: "https://www.poriyaan.in/paper/engineering-drawing-146/",
  EC25C03: "https://www.poriyaan.in/paper/devices-and-circuits-laboratory-149/",
  IT25201: "https://www.poriyaan.in/paper/foundations-of-data-science-using-python-154/",
  IT25202: "https://www.poriyaan.in/paper/digital-principles-and-system-design-155/",
  EN25C02: "https://www.poriyaan.in/paper/english-essentials-ii-123/",
  LIFE_SKILLS: "https://www.tutorialspoint.com/effective_communication/index.htm",
  AU_CSE_PDF: "https://cac.annauniv.edu/aidetails/afug_2025_fu/CSIE/BE%20CSE.pdf",
  AU_IT_PDF: "https://cac.annauniv.edu/aidetails/afug_2025_fu/CSIE/B.Tech.%20IT%20.pdf"
};

function mk(code, title, desc, icon, link, source = "Poriyaan R2025 Notes") {
  return { code, title, desc, icon, link, source, progress: 0 };
}

// Common R2025 Semester 1 blocks per track
const SEM1_CSIE = [
  mk("MA25C01", "Applied Calculus", "Matrices, Differential & Integral Calculus & Multiple Integrals", "fas fa-square-root-alt", R25_NOTES.MA25C01),
  mk("EN25C01", "English Essentials – I", "Grammar, Technical Vocabulary, Listening & Reading Comprehension", "fas fa-language", R25_NOTES.EN25C01),
  mk("UC25H01", "தமிழர் மரபு / Heritage of Tamils", "Tamil Language, Heritage, Art Forms & Cultural History", "fas fa-landmark", R25_NOTES.UC25H01),
  mk("PH25C01", "Applied Physics – I", "Properties of Matter, Optics, Quantum Mechanics & Lasers", "fas fa-atom", R25_NOTES.PH25C01),
  mk("CY25C01", "Applied Chemistry – I", "Water Treatment, Electrochemistry, Fuels & Nano Chemistry", "fas fa-flask", R25_NOTES.CY25C01),
  mk("CS25C01", "Computer Programming: C", "C Control Flow, Arrays, Pointers, Functions & Structures", "fas fa-code", R25_NOTES.CS25C01),
  mk("CS25C03", "Essentials of Computing", "Computer Organization, Number Systems, Computational Thinking", "fas fa-desktop", R25_NOTES.CS25C03),
  mk("ME25C04", "Makerspace", "Hardware Assembly, Prototyping, 3D Printing & Basic Circuits", "fas fa-tools", R25_NOTES.ME25C04),
  mk("UC25A01", "Life Skills for Engineers – I", "Emotional Intelligence, Time Management & Financial Literacy", "fas fa-user-graduate", R25_NOTES.LIFE_SKILLS, "Communication & Soft Skills")
];

const SEM2_CSIE_COMMON = [
  mk("MA25C02", "Linear Algebra", "Vector Spaces, Eigenvalues, Orthogonalization & Least Squares", "fas fa-square-root-variable", R25_NOTES.MA25C02),
  mk("EE25C01", "Basic Electrical and Electronics Engineering", "DC/AC Circuits, Transformers, Machines & Semiconductor Basics", "fas fa-bolt", R25_NOTES.EE25C01),
  mk("UC25H02", "Tamils and Technology", "Ancient Tamil Engineering, Irrigation, Metallurgy & Digital Tamil", "fas fa-microchip", R25_NOTES.UC25H02),
  mk("PH25C03", "Applied Physics (CSIE) – II", "Magnetic Data Storage, Logic Gates, Nano-Devices & Quantum Wells", "fas fa-atom", R25_NOTES.PH25C03),
  mk("EN25C02", "English Essentials – II", "Professional Writing, Presentations & Technical Communication", "fas fa-language", R25_NOTES.EN25C02),
  mk("ME25C05", "Re-Engineering for Innovation", "Reverse Engineering, Design Thinking & Prototype Testing", "fas fa-lightbulb", R25_NOTES.ME25C05),
  mk("UC25A03", "Life Skills for Engineers – II", "Career Planning, Leadership & Teamwork Habits", "fas fa-user-tie", R25_NOTES.LIFE_SKILLS, "Communication & Soft Skills")
];

const subjectData = {
  IT: {
    sem1: [...SEM1_CSIE],
    sem2: [
      SEM2_CSIE_COMMON[0],
      SEM2_CSIE_COMMON[1],
      mk("IT25201", "Foundations of Data Science using Python", "NumPy, Pandas, EDA, Statistics & Data Visualization", "fab fa-python", R25_NOTES.IT25201),
      mk("IT25202", "Digital Principles and System Design", "Boolean Algebra, K-Maps, Combinational & Sequential Circuits", "fas fa-microchip", R25_NOTES.IT25202),
      SEM2_CSIE_COMMON[2],
      SEM2_CSIE_COMMON[3],
      SEM2_CSIE_COMMON[4],
      SEM2_CSIE_COMMON[5],
      SEM2_CSIE_COMMON[6]
    ]
  },

  CSE: {
    sem1: [...SEM1_CSIE],
    sem2: [
      SEM2_CSIE_COMMON[0],
      SEM2_CSIE_COMMON[1],
      mk("CS25C06", "Digital Principles and Computer Organization", "Boolean Logic, Combinational/Sequential Circuits & CPU Pipeline", "fas fa-microchip", R25_NOTES.CS25C06),
      mk("CS25C07", "Object Oriented Programming", "Classes, Inheritance, Polymorphism, Exceptions & Generics", "fab fa-java", R25_NOTES.CS25C07),
      SEM2_CSIE_COMMON[2],
      SEM2_CSIE_COMMON[3],
      SEM2_CSIE_COMMON[4],
      SEM2_CSIE_COMMON[5],
      SEM2_CSIE_COMMON[6]
    ]
  },

  AIDS: {
    sem1: [...SEM1_CSIE],
    sem2: [
      SEM2_CSIE_COMMON[0],
      SEM2_CSIE_COMMON[1],
      mk("CS25C06", "Digital Principles and Computer Organization", "Logic Gates, Flip-Flops, Memory & Computer Architecture", "fas fa-microchip", R25_NOTES.CS25C06),
      mk("AD25201", "Python for Data Science", "Python Structures, NumPy, Pandas, Matplotlib & Regression", "fab fa-python", R25_NOTES.AD25201),
      SEM2_CSIE_COMMON[2],
      SEM2_CSIE_COMMON[3],
      SEM2_CSIE_COMMON[4],
      SEM2_CSIE_COMMON[5],
      SEM2_CSIE_COMMON[6]
    ]
  },

  DS: {
    sem1: [...SEM1_CSIE],
    sem2: [
      SEM2_CSIE_COMMON[0],
      SEM2_CSIE_COMMON[1],
      mk("CS25C06", "Digital Principles and Computer Organization", "Boolean Logic, Digital Circuits & Processor Organization", "fas fa-microchip", R25_NOTES.CS25C06),
      mk("CS25C07", "Object Oriented Programming", "Encapsulation, Inheritance, Interfaces & Stream Collections", "fab fa-java", R25_NOTES.CS25C07),
      SEM2_CSIE_COMMON[2],
      SEM2_CSIE_COMMON[3],
      SEM2_CSIE_COMMON[4],
      SEM2_CSIE_COMMON[5],
      SEM2_CSIE_COMMON[6]
    ]
  },

  ECE: {
    sem1: [
      mk("MA25C01", "Applied Calculus", "Differential Calculus, Functions of Several Variables & Integrals", "fas fa-square-root-alt", R25_NOTES.MA25C01),
      mk("EN25C01", "English Essentials – I", "Grammar, Comprehension & Engineering Communication", "fas fa-language", R25_NOTES.EN25C01),
      mk("UC25H01", "தமிழர் மரபு / Heritage of Tamils", "Tamil Civilization, Craftsmanship & Cultural Traditions", "fas fa-landmark", R25_NOTES.UC25H01),
      mk("EE25C04", "Basic Electronics and Electrical Engineering", "Network Laws, Diodes, BJT, FET & Electrical Machines", "fas fa-bolt", R25_NOTES.EE25C04),
      mk("PH25C01", "Applied Physics – I", "Acoustics, Ultrasonics, Lasers & Quantum Physics", "fas fa-atom", R25_NOTES.PH25C01),
      mk("CY25C01", "Applied Chemistry – I", "Electrochemistry, Corrosion, Batteries & Polymers", "fas fa-flask", R25_NOTES.CY25C01),
      mk("CS25C01", "Computer Programming: C", "C Programming, Pointers, Functions & File Handling", "fas fa-code", R25_NOTES.CS25C01),
      mk("ME25C04", "Makerspace", "Hands-On Soldering, Fabrication & Embedded Kits", "fas fa-tools", R25_NOTES.ME25C04),
      mk("UC25A01", "Life Skills for Engineers – I", "Self-Awareness, Resilience & Digital Ethics", "fas fa-user-graduate", R25_NOTES.LIFE_SKILLS, "Communication & Soft Skills")
    ],
    sem2: [
      mk("MA25C02", "Linear Algebra", "Matrices, Eigenvalues, Diagonalization & Vector Spaces", "fas fa-square-root-variable", R25_NOTES.MA25C02),
      mk("EC25C01", "Electron Devices", "PN Junction Diodes, BJT, JFET, MOSFET & Optoelectronic Devices", "fas fa-microchip", R25_NOTES.EC25C01),
      mk("EC25C02", "Circuits and Network Analysis", "Mesh/Node Analysis, Network Theorems, Resonance & Two-Ports", "fas fa-bolt", R25_NOTES.EC25C02),
      mk("CS25C05", "Data Structures using C++", "OOP C++, Linked Lists, Stacks, Queues, Trees & Graphs", "fas fa-sitemap", R25_NOTES.CS25C05),
      mk("EC25C03", "Devices and Circuits Laboratory", "Semiconductor Characteristics & Network Theorems Lab Manual", "fas fa-wave-square", R25_NOTES.EC25C03),
      mk("UC25H02", "Tamils and Technology", "Ancient Engineering, Textile, Architecture & Scientific Heritage", "fas fa-landmark", R25_NOTES.UC25H02),
      mk("EN25C02", "English Essentials – II", "Report Writing, Oral Presentations & Workplace Skills", "fas fa-language", R25_NOTES.EN25C02),
      mk("ME25C05", "Re-Engineering for Innovation", "Rapid Prototyping & Product Tear-Down Engineering", "fas fa-lightbulb", R25_NOTES.ME25C05),
      mk("UC25A03", "Life Skills for Engineers – II", "Teamwork, Ethical Leadership & Career Habits", "fas fa-people-group", R25_NOTES.LIFE_SKILLS, "Communication & Soft Skills")
    ]
  },

  EEE: {
    sem1: [
      mk("MA25C01", "Applied Calculus", "Partial Derivatives, Multiple Integrals & Differential Calculus", "fas fa-square-root-alt", R25_NOTES.MA25C01),
      mk("EE25C03", "Fundamentals of Electrical & Electronics Engineering", "DC/AC Analysis, Power Systems, Semiconductor & Transducers", "fas fa-bolt", R25_NOTES.EE25C03),
      mk("EN25C01", "English Essentials – I", "Academic Writing, Listening & Technical Vocabulary", "fas fa-language", R25_NOTES.EN25C01),
      mk("UC25H01", "தமிழர் மரபு / Heritage of Tamils", "Tamil Cultural History, Epigraphy & Folk Traditions", "fas fa-landmark", R25_NOTES.UC25H01),
      mk("PH25C01", "Applied Physics – I", "Thermal Physics, Optics, Photonics & Quantum Principles", "fas fa-atom", R25_NOTES.PH25C01),
      mk("CY25C01", "Applied Chemistry – I", "Water Quality, Corrosion Control, Fuel Cells & Composites", "fas fa-flask", R25_NOTES.CY25C01),
      mk("CS25C01", "Computer Programming: C", "Structured C Programming, Arrays, Structures & Pointers", "fas fa-code", R25_NOTES.CS25C01),
      mk("ME25C04", "Makerspace", "Workshop Fabrication, Wiring & Microcontroller Builds", "fas fa-tools", R25_NOTES.ME25C04),
      mk("UC25A01", "Life Skills for Engineers – I", "Self-Awareness, Resilience & Digital Ethics", "fas fa-user-graduate", R25_NOTES.LIFE_SKILLS, "Communication & Soft Skills")
    ],
    sem2: [
      mk("MA25C03", "Transforms and its Applications", "Laplace, Fourier & Z-Transforms with PDE Solutions", "fas fa-wave-square", R25_NOTES.MA25C03),
      mk("GE25C01", "Basic Civil and Mechanical Engineering", "Surveying, Buildings, Turbines, Boilers & IC Engines", "fas fa-cogs", R25_NOTES.GE25C01),
      mk("PH25C04", "Applied Physics (EE) – II", "Dielectrics, Magnetic Materials, Superconductors & Lasers", "fas fa-atom", R25_NOTES.PH25C04),
      mk("ME25C01", "Engineering Drawing", "Orthographic Projection, Section of Solids & Isometric Views", "fas fa-drafting-compass", R25_NOTES.ME25C01),
      mk("CS25C04", "Data Structures and Algorithms", "Linear Structures, Trees, Graph Traversals & Searching", "fas fa-sitemap", R25_NOTES.CS25C04),
      mk("UC25H02", "Tamils and Technology", "Metallurgy, Irrigation & Traditional Tamil Innovations", "fas fa-landmark", R25_NOTES.UC25H02),
      mk("EN25C02", "English Essentials – II", "Business Correspondence & Interview Readiness", "fas fa-language", R25_NOTES.EN25C02),
      mk("ME25C05", "Re-Engineering for Innovation", "System Redesign & Sustainable Engineering Lab", "fas fa-lightbulb", R25_NOTES.ME25C05),
      mk("UC25A03", "Life Skills for Engineers – II", "Teamwork, Ethical Leadership & Career Habits", "fas fa-people-group", R25_NOTES.LIFE_SKILLS, "Communication & Soft Skills")
    ]
  },

  MECH: {
    sem1: [
      mk("MA25C01", "Applied Calculus", "Differential Calculus, Eigenvalues & Multiple Integrals", "fas fa-square-root-alt", R25_NOTES.MA25C01),
      mk("ME25C03", "Introduction to Mechanical Engineering", "Manufacturing, Thermal Cycles, Powertrains & Automation", "fas fa-cogs", R25_NOTES.ME25C03),
      mk("ME25C01", "Engineering Drawing", "Orthographic Projections, Conics & CAD Drafting", "fas fa-drafting-compass", R25_NOTES.ME25C01),
      mk("PH25C01", "Applied Physics – I", "Ultrasonics, Lasers, Mechanics & Optical Fibers", "fas fa-atom", R25_NOTES.PH25C01),
      mk("CY25C01", "Applied Chemistry – I", "Boilers, Alloys, Corrosion, Polymers & Fuels", "fas fa-flask", R25_NOTES.CY25C01),
      mk("CS25C02", "Computer Programming: Python", "Python Basics, Functions, File I/O, Lists & Dictionaries", "fab fa-python", R25_NOTES.CS25C02),
      mk("UC25H01", "தமிழர் மரபு / Heritage of Tamils", "Tamil Cultural History & Traditional Crafts", "fas fa-landmark", R25_NOTES.UC25H01),
      mk("EN25C01", "English Essentials – I", "Technical Vocabulary, Reading & Grammar", "fas fa-language", R25_NOTES.EN25C01),
      mk("ME25C04", "Makerspace", "Machining, Fitting, 3D Printing & Sensors", "fas fa-tools", R25_NOTES.ME25C04),
      mk("UC25A01", "Life Skills for Engineers – I", "Self-Awareness, Resilience & Digital Ethics", "fas fa-user-graduate", R25_NOTES.LIFE_SKILLS, "Communication & Soft Skills")
    ],
    sem2: [
      mk("MA25C02", "Linear Algebra", "Matrices, Vector Spaces & Linear Transformations", "fas fa-square-root-variable", R25_NOTES.MA25C02),
      mk("ME25C02", "Engineering Mechanics", "Statics of Particles, Rigid Bodies, Friction & Dynamics", "fas fa-cogs", R25_NOTES.ME25C02),
      mk("EE25C01", "Basic Electrical and Electronics Engineering", "Electrical Circuits, DC/AC Motors & Sensors", "fas fa-bolt", R25_NOTES.EE25C01),
      mk("PH25C05", "Applied Physics (ME) – II", "Smart Materials, NDT, Composites & Crystal Physics", "fas fa-atom", R25_NOTES.PH25C05),
      mk("CY25C03", "Applied Chemistry (ME) – II", "Lubricants, Refractories, Abrasive Materials & Batteries", "fas fa-flask", R25_NOTES.CY25C03),
      mk("UC25H02", "Tamils and Technology", "Ancient Maritime, Metallurgy & Agricultural Tech", "fas fa-landmark", R25_NOTES.UC25H02),
      mk("ME25C05", "Re-Engineering for Innovation", "Mechanical Tear-Down & Prototyping Project", "fas fa-lightbulb", R25_NOTES.ME25C05),
      mk("EN25C02", "English Essentials – II", "Technical Presentations & Report Writing", "fas fa-language", R25_NOTES.EN25C02),
      mk("UC25A03", "Life Skills for Engineers – II", "Teamwork, Ethical Leadership & Career Habits", "fas fa-people-group", R25_NOTES.LIFE_SKILLS, "Communication & Soft Skills")
    ]
  },

  AUTO: {
    sem1: [
      mk("MA25C01", "Applied Calculus", "Differential Calculus, Applications & Multiple Integrals", "fas fa-square-root-alt", R25_NOTES.MA25C01),
      mk("ME25C03", "Introduction to Mechanical Engineering", "Vehicle Systems, Energy Conversion & Manufacturing Basics", "fas fa-car", R25_NOTES.ME25C03),
      mk("ME25C01", "Engineering Drawing", "Geometric Construction, Orthographic & Isometric Views", "fas fa-drafting-compass", R25_NOTES.ME25C01),
      mk("PH25C01", "Applied Physics – I", "Properties of Matter, Optics & Thermal Physics", "fas fa-atom", R25_NOTES.PH25C01),
      mk("CY25C01", "Applied Chemistry – I", "Fuels, Corrosion, Battery Electrochemistry & Polymers", "fas fa-flask", R25_NOTES.CY25C01),
      mk("CS25C02", "Computer Programming: Python", "Problem Solving in Python, Loops, Lists & File Handling", "fab fa-python", R25_NOTES.CS25C02),
      mk("UC25H01", "தமிழர் மரபு / Heritage of Tamils", "Tamil Cultural History & Traditions", "fas fa-landmark", R25_NOTES.UC25H01),
      mk("EN25C01", "English Essentials – I", "Technical Communication & Vocabulary", "fas fa-language", R25_NOTES.EN25C01),
      mk("ME25C04", "Makerspace", "Workshop Tools, Welding & Basic Assembly", "fas fa-tools", R25_NOTES.ME25C04),
      mk("UC25A01", "Life Skills for Engineers – I", "Self-Awareness, Resilience & Digital Ethics", "fas fa-user-graduate", R25_NOTES.LIFE_SKILLS, "Communication & Soft Skills")
    ],
    sem2: [
      mk("MA25C02", "Linear Algebra", "Matrices, Eigenvalues, Inner Products & Least Squares", "fas fa-square-root-variable", R25_NOTES.MA25C02),
      mk("ME25C02", "Engineering Mechanics", "Forces, Moments, Equilibrium, Friction & Kinematics", "fas fa-cogs", R25_NOTES.ME25C02),
      mk("EE25C01", "Basic Electrical and Electronics Engineering", "Electrical Machines, Alternators, Circuits & Electronics", "fas fa-bolt", R25_NOTES.EE25C01),
      mk("PH25C05", "Applied Physics (ME) – II", "Smart Alloys, Shape Memory Materials & Ultrasonic NDT", "fas fa-atom", R25_NOTES.PH25C05),
      mk("CY25C03", "Applied Chemistry (ME) – II", "Automotive Lubricants, Coolants, Fuels & Nanomaterials", "fas fa-flask", R25_NOTES.CY25C03),
      mk("UC25H02", "Tamils and Technology", "Tamil Technological Heritage & Metallurgy", "fas fa-landmark", R25_NOTES.UC25H02),
      mk("ME25C05", "Re-Engineering for Innovation", "Product Reverse-Engineering & Prototype Lab", "fas fa-lightbulb", R25_NOTES.ME25C05),
      mk("EN25C02", "English Essentials – II", "Technical Presentations & Documentation", "fas fa-language", R25_NOTES.EN25C02),
      mk("UC25A03", "Life Skills for Engineers – II", "Teamwork, Ethical Leadership & Career Habits", "fas fa-people-group", R25_NOTES.LIFE_SKILLS, "Communication & Soft Skills")
    ]
  },

  CIVIL: {
    sem1: [
      mk("MA25C01", "Applied Calculus", "Differential Calculus, Functions & Multiple Integrals", "fas fa-square-root-alt", R25_NOTES.MA25C01),
      mk("CE25C01", "Introduction to Civil Engineering", "Building Infrastructure, Surveying Basics & Green Buildings", "fas fa-building", R25_NOTES.CE25C01),
      mk("PH25C01", "Applied Physics – I", "Properties of Matter, Acoustics & Optics", "fas fa-atom", R25_NOTES.PH25C01),
      mk("CY25C01", "Applied Chemistry – I", "Water Technology, Corrosion, Polymers & Cements", "fas fa-flask", R25_NOTES.CY25C01),
      mk("ME25C01", "Engineering Drawing", "Projections of Points, Lines, Planes & Solids", "fas fa-drafting-compass", R25_NOTES.ME25C01),
      mk("CS25C02", "Computer Programming: Python", "Python Syntax, Functions, Arrays & File Processing", "fab fa-python", R25_NOTES.CS25C02),
      mk("UC25H01", "தமிழர் மரபு / Heritage of Tamils", "Tamil Architecture, Culture & Heritage", "fas fa-landmark", R25_NOTES.UC25H01),
      mk("EN25C01", "English Essentials – I", "Grammar, Comprehension & Technical Writing", "fas fa-language", R25_NOTES.EN25C01),
      mk("ME25C04", "Makerspace", "Model Making, Surveying Gear & Workshop Practice", "fas fa-tools", R25_NOTES.ME25C04),
      mk("UC25A01", "Life Skills for Engineers – I", "Self-Awareness, Resilience & Digital Ethics", "fas fa-user-graduate", R25_NOTES.LIFE_SKILLS, "Communication & Soft Skills")
    ],
    sem2: [
      mk("MA25C02", "Linear Algebra", "Matrices, Vector Spaces & System of Equations", "fas fa-square-root-variable", R25_NOTES.MA25C02),
      mk("ME25C02", "Engineering Mechanics", "Static Equilibrium, Trusses, Friction & Centroids", "fas fa-cogs", R25_NOTES.ME25C02),
      mk("PH25C02", "Applied Physics (CE) – II", "Building Acoustics, Illumination, Thermal Comfort & NDT", "fas fa-atom", R25_NOTES.PH25C02),
      mk("EE25C01", "Basic Electrical and Electronics Engineering", "Electrical Wiring, Safety, Illumination & Transducers", "fas fa-bolt", R25_NOTES.EE25C01),
      mk("CY25C02", "Applied Chemistry (CE) – II", "Portland Cement, Concrete Admixtures & Water Analysis", "fas fa-flask", R25_NOTES.CY25C02),
      mk("CE25201", "Construction Materials and Technology", "Stones, Bricks, Cement, Concrete, Timber & Formwork", "fas fa-building", R25_NOTES.CE25201),
      mk("UC25H02", "Tamils and Technology", "Ancient Water Management, Temples & Architecture", "fas fa-landmark", R25_NOTES.UC25H02),
      mk("ME25C05", "Re-Engineering for Innovation", "Structural Innovation & Sustainable Prototypes", "fas fa-lightbulb", R25_NOTES.ME25C05),
      mk("EN25C02", "English Essentials – II", "Technical Presentations & Report Writing", "fas fa-language", R25_NOTES.EN25C02),
      mk("UC25A03", "Life Skills for Engineers – II", "Teamwork, Ethical Leadership & Career Habits", "fas fa-people-group", R25_NOTES.LIFE_SKILLS, "Communication & Soft Skills")
    ]
  }
};

function renderSubjects() {
  const deptMap = subjectData[currentDepartment];
  const data = (deptMap && deptMap[currentSemester]) ? deptMap[currentSemester] : [];
  container.innerHTML = "";

  const keyword = (search.value || "").toLowerCase().trim();
  const filtered = data.filter(subject =>
    subject.title.toLowerCase().includes(keyword) ||
    subject.desc.toLowerCase().includes(keyword) ||
    (subject.code && subject.code.toLowerCase().includes(keyword))
  );

  if (!filtered.length) {
    container.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:36px;color:#cbd5e1;">No 1st-year R2025 subjects match "${search.value}".</div>`;
  } else {
    filtered.forEach((subject, idx) => {
      const themeCls = FY_THEMES[idx % FY_THEMES.length];
      const isDone = window.isAcadSubjectDone ? window.isAcadSubjectDone(FY_STORAGE_KEY, currentDepartment, currentSemester, subject.title) : false;
      const artHtml = window.getAcademicSubjectSvg ? window.getAcademicSubjectSvg(subject.title + " " + subject.desc, idx) : `<i class="${subject.icon}"></i>`;
      const origIdx = data.indexOf(subject);
      const safeTitle = subject.title.replace(/'/g, "\\'");

      container.innerHTML += `
        <article class="acad-subject-card ${themeCls}" style="animation-delay:${idx * 0.04}s">
          <div class="acad-card-sheen"></div>
          <button type="button" class="card-done-pill ${isDone ? "completed" : ""}" onclick="event.stopPropagation(); markFirstYearSubjectDone('${safeTitle}')">
            <i class="fa-solid ${isDone ? "fa-check-circle" : "fa-circle"}"></i> ${isDone ? "Done" : subject.code}
          </button>
          <button type="button" class="card-dots-btn" title="Course Notes & Syllabus" onclick="event.stopPropagation(); openFirstYearSubjectModal(${origIdx})">
            <i class="fa-solid fa-ellipsis"></i>
          </button>

          <div class="subject-3d-art">${artHtml}</div>
          <h3>${subject.title}</h3>
          <p class="acad-subject-desc">${subject.desc}</p>

          <div class="acad-card-actions">
            <button type="button" class="btn-start-white" onclick="openSubject('${subject.link}', '${safeTitle}')">
              Start Learning <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </article>
      `;
    });
  }

  if (window.bindAcad3DCards) window.bindAcad3DCards(container);
  if (window.updateAcadProgressWidget) {
    window.updateAcadProgressWidget(FY_STORAGE_KEY, data, currentDepartment, currentSemester, renderSubjects);
  }
}

function markFirstYearSubjectDone(title) {
  if (window.toggleAcadSubjectDone) {
    window.toggleAcadSubjectDone(FY_STORAGE_KEY, currentDepartment, currentSemester, title, renderSubjects);
  }
}

function openFirstYearSubjectModal(index) {
  const list = (subjectData[currentDepartment] && subjectData[currentDepartment][currentSemester]) || [];
  const subj = list[index];
  if (!subj) return;
  document.getElementById("fyModalTag").textContent = `${currentDepartment} • R2025 • ${currentSemester.toUpperCase()} • ${subj.code}`;
  document.getElementById("fyModalTitle").textContent = subj.title;
  document.getElementById("fyModalDesc").textContent = subj.desc;
  document.getElementById("fyModalBody").innerHTML = `
    <div class="unit-card">
      <div class="unit-title"><i class="fa-solid fa-book"></i> Verified Anna University Regulation 2025 Notes (${subj.source})</div>
      <div class="unit-desc">Official unit notes, important questions &amp; previous question papers:<br><code style="color:#67e8f9;word-break:break-all;">${subj.link}</code></div>
    </div>
    <div class="unit-card">
      <div class="unit-title"><i class="fa-solid fa-circle-check"></i> Quick Study Tip</div>
      <div class="unit-desc">Click <strong>Open Official Notes</strong> to study this Regulation 2025 course directly, and click <strong>${subj.code} / Done</strong> on the card to update your semester completion ring.</div>
    </div>
  `;
  document.getElementById("fyModalLaunch").onclick = () => openSubject(subj.link, subj.title);
  document.getElementById("firstYearModal").classList.add("active");
}

function openFirstYearSummaryModal() {
  const list = (subjectData[currentDepartment] && subjectData[currentDepartment][currentSemester]) || [];
  let doneCount = 0;
  const rows = list.map((s) => {
    const done = window.isAcadSubjectDone ? window.isAcadSubjectDone(FY_STORAGE_KEY, currentDepartment, currentSemester, s.title) : false;
    if (done) doneCount++;
    return `<div class="unit-card" style="display:flex;justify-content:space-between;align-items:center;">
      <span><strong style="color:#38bdf8;">${s.code}</strong> &bull; <strong>${s.title}</strong></span>
      <span style="color:${done ? "#4ade80" : "#94a3b8"};font-weight:700;">${done ? "✓ Completed" : "Pending"}</span>
    </div>`;
  }).join("");
  document.getElementById("fyModalTag").textContent = `${currentDepartment} • R2025 ${currentSemester.toUpperCase()} PROGRESS`;
  document.getElementById("fyModalTitle").textContent = `${doneCount} / ${list.length} Subjects Completed`;
  document.getElementById("fyModalDesc").textContent = "Anna University Regulation 2025 1st Year Course Progress.";
  document.getElementById("fyModalBody").innerHTML = rows;
  document.getElementById("fyModalLaunch").onclick = () => closeFirstYearModal();
  document.getElementById("firstYearModal").classList.add("active");
}

function closeFirstYearModal() {
  document.getElementById("firstYearModal")?.classList.remove("active");
}

function openSubject(page, title) {
  if (title && window.isAcadSubjectDone && !window.isAcadSubjectDone(FY_STORAGE_KEY, currentDepartment, currentSemester, title)) {
    window.toggleAcadSubjectDone(FY_STORAGE_KEY, currentDepartment, currentSemester, title, renderSubjects);
  }
  window.open(page, "_blank", "noopener,noreferrer");
}

department.addEventListener("change", () => {
  currentDepartment = department.value;
  renderSubjects();
});

sem1Btn.addEventListener("click", () => {
  currentSemester = "sem1";
  sem1Btn.classList.add("active");
  sem2Btn.classList.remove("active");
  renderSubjects();
});

sem2Btn.addEventListener("click", () => {
  currentSemester = "sem2";
  sem2Btn.classList.add("active");
  sem1Btn.classList.remove("active");
  renderSubjects();
});

search.addEventListener("input", renderSubjects);
search.addEventListener("keyup", renderSubjects);

if (window.initAcadTheme) window.initAcadTheme();
if (window.initAcadParticles) window.initAcadParticles();
renderSubjects();
