/* =====================================================================
   3RD YEAR ANNA UNIVERSITY REGULATION 2025 SUBJECTS ENGINE (academic.js)
   Official R2025 Curriculum (Semester 5 & Semester 6) across 9 Depts:
   IT, CSE, AIDS, DS, ECE, EEE, MECH, AUTO, CIVIL
   Verified HTTP-200 Poriyaan Notes, Tutorials & Official AU CAC PDFs
   ===================================================================== */

let currentDepartment = "IT";
let currentSemester = "sem5";
let activeModalSubject = null;

const department = document.getElementById("department");
const sem5Btn = document.getElementById("sem5Btn");
const sem6Btn = document.getElementById("sem6Btn");
const search = document.getElementById("search");
const container = document.getElementById("subjectsContainer");

const TY_STORAGE_KEY = "acadProgress.thirdYear.v1";
const TY_THEMES = ["theme-grad-blue", "theme-grad-purple", "theme-grad-teal", "theme-grad-amber"];

// Verified HTTP-200 Study Resources (Poriyaan AU Notes + Online Tutorials + Official R2025 CAC PDFs)
const L = {
  // Poriyaan AU Notes & Important Questions
  P_ESS: "https://www.poriyaan.in/paper/environmental-sciences-and-sustainability-29/",
  P_TD: "https://www.poriyaan.in/paper/transmission-and-distribution-30/",
  P_LIC_EEE: "https://www.poriyaan.in/paper/linear-integrated-circuits-31/",
  P_MI: "https://www.poriyaan.in/paper/measurements-and-instrumentation-32/",
  P_MPMC: "https://www.poriyaan.in/paper/microprocessor-and-microcontroller-33/",
  P_EM2: "https://www.poriyaan.in/paper/electrical-machines-ii-34/",
  P_PSA: "https://www.poriyaan.in/paper/power-system-analysis-35/",
  P_PE: "https://www.poriyaan.in/paper/power-electronics-36/",
  P_CS: "https://www.poriyaan.in/paper/control-systems-37/",
  P_PSW: "https://www.poriyaan.in/paper/protection-and-switchgear-38/",
  P_PSOC: "https://www.poriyaan.in/paper/power-system-operation-and-control-39/",
  P_LIC_ECE: "https://www.poriyaan.in/paper/linear-integrated-circuits-48/",
  P_DSP: "https://www.poriyaan.in/paper/digital-signal-processing-49/",
  P_WC: "https://www.poriyaan.in/paper/wireless-communication-51/",
  P_VLSI: "https://www.poriyaan.in/paper/vlsi-and-chip-design-52/",
  P_EIOT_ECE: "https://www.poriyaan.in/paper/embedded-systems-and-iot-design-54/",
  P_TE: "https://www.poriyaan.in/paper/thermal-engineering-62/",
  P_MT: "https://www.poriyaan.in/paper/manufacturing-technology-64/",
  P_DME: "https://www.poriyaan.in/paper/design-of-machine-elements-66/",
  P_MM: "https://www.poriyaan.in/paper/metrology-and-measurements-67/",
  P_HMT: "https://www.poriyaan.in/paper/heat-and-mass-transfer-68/",
  P_MECH_IOT: "https://www.poriyaan.in/paper/mechatronics-and-iot-69/",
  P_CIM: "https://www.poriyaan.in/paper/computer-integrated-manufacturing-70/",
  P_AIML: "https://www.poriyaan.in/paper/artificial-intelligence-and-machine-learning-78/",
  P_CN: "https://www.poriyaan.in/paper/computer-networks-82/",
  P_COMP: "https://www.poriyaan.in/paper/compiler-design-83/",
  P_CRYPTO: "https://www.poriyaan.in/paper/cryptography-and-cyber-security-84/",
  P_DC: "https://www.poriyaan.in/paper/distributed-computing-85/",
  P_OOSE: "https://www.poriyaan.in/paper/object-oriented-software-engineering-86/",
  P_EIOT_CS: "https://www.poriyaan.in/paper/embedded-systems-and-iot-87/",
  P_TOC: "https://www.poriyaan.in/paper/theory-of-computation-77/",
  P_WW: "https://www.poriyaan.in/paper/water-supply-and-wastewater-engineering-91/",
  P_RC: "https://www.poriyaan.in/paper/design-of-reinforced-concrete-structural-elements-98/",
  P_SA1: "https://www.poriyaan.in/paper/structural-analysis-i-99/",
  P_FE: "https://www.poriyaan.in/paper/foundation-engineering-100/",
  P_STEEL: "https://www.poriyaan.in/paper/design-of-steel-structural-elements-101/",
  P_SA2: "https://www.poriyaan.in/paper/structural-analysis-ii-102/",

  // Verified Online Tutorials & Official Docs
  G_ML: "https://www.geeksforgeeks.org/machine-learning/",
  G_CN: "https://www.geeksforgeeks.org/computer-network-tutorials/",
  G_TOC: "https://www.geeksforgeeks.org/theory-of-computation-automata-tutorials/",
  G_SE: "https://www.geeksforgeeks.org/software-engineering/",
  G_CV: "https://www.geeksforgeeks.org/computer-vision/",
  G_IOT: "https://www.geeksforgeeks.org/introduction-to-internet-of-things-iot-set-1/",
  G_UIUX: "https://www.geeksforgeeks.org/principles-of-ui-ux-design/",
  M3_UI: "https://m3.material.io/foundations",
  G_COMP: "https://www.geeksforgeeks.org/compiler-design-tutorials/",
  G_WEB: "https://www.geeksforgeeks.org/web-development/",
  REACT: "https://react.dev/learn",
  G_CRYPTO: "https://www.geeksforgeeks.org/cryptography-tutorial/",
  G_SEC: "https://www.geeksforgeeks.org/cyber-security-tutorial/",
  G_AI: "https://www.geeksforgeeks.org/artificial-intelligence/",
  G_LLM: "https://www.geeksforgeeks.org/large-language-model-llm/",
  HF_LLM: "https://huggingface.co/learn/llm-course/chapter1/1",
  G_DL: "https://www.geeksforgeeks.org/deep-learning-tutorial/",
  FLUTTER: "https://flutter.dev/learn",
  ANDROID: "https://developer.android.com/courses",
  G_OPT: "https://www.geeksforgeeks.org/optimization-for-data-science/",
  G_LP: "https://www.geeksforgeeks.org/python-linear-programming-in-pulp/",
  G_NLP: "https://www.geeksforgeeks.org/natural-language-processing-nlp-tutorial/",
  G_IP: "https://www.geeksforgeeks.org/digital-image-processing-basics/",
  G_SPEECH: "https://www.geeksforgeeks.org/speech-recognition-in-python-using-google-speech-api/",
  HF_AUDIO: "https://huggingface.co/learn/audio-course/chapter1/introduction",
  G_BIGDATA: "https://www.geeksforgeeks.org/big-data-analytics-tutorial/",
  G_EDA: "https://www.geeksforgeeks.org/what-is-exploratory-data-analysis/",
  G_R: "https://www.geeksforgeeks.org/r-tutorial/",
  T_R: "https://www.tutorialspoint.com/r/index.htm",
  G_COA: "https://www.geeksforgeeks.org/computer-organization-and-architecture-tutorials/",
  T_LIC: "https://www.tutorialspoint.com/linear_integrated_circuits_applications/index.htm",
  T_DSP: "https://www.tutorialspoint.com/digital_signal_processing/index.htm",
  T_ANT: "https://www.tutorialspoint.com/antenna_theory/index.htm",
  T_VLSI: "https://www.tutorialspoint.com/vlsi_design/index.htm",
  T_EMB: "https://www.tutorialspoint.com/embedded_systems/index.htm",
  T_PE: "https://www.tutorialspoint.com/power_electronics/index.htm",
  T_MP: "https://www.tutorialspoint.com/microprocessor/index.htm",
  T_CTRL: "https://www.tutorialspoint.com/control_systems/index.htm",
  T_WC: "https://www.tutorialspoint.com/wireless_communication/index.htm",
  T_BE: "https://www.tutorialspoint.com/basic_electronics/index.htm",
  T_RE: "https://www.tutorialspoint.com/renewable_energy/index.htm",
  T_CAD: "https://www.tutorialspoint.com/computer_graphics/index.htm",
  G_FEM: "https://www.geeksforgeeks.org/boundary-value-problems/",
  G_PM: "https://www.geeksforgeeks.org/project-management-tutorial/",
  KHAN_CLIM: "https://www.khanacademy.org/science/ap-biology/ecology-ap/biodiversity/a/climate-change",
  NIST_STD: "https://www.nist.gov/standards",
  IETF_STD: "https://www.ietf.org/standards/",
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

function c(code, title, desc, icon, link, textbook, modules, sourceName = "Verified R2025 Notes", resources = []) {
  return {
    code, title, desc, icon, link, sourceName, textbook, resources,
    units: modules.map((m, i) => ({ num: `Module ${i + 1}`, title: m[0], topics: m[1] }))
  };
}

const subjectData = {
  IT: {
    sem5: [
      c("IT-SEM5-01", "Machine Learning", "Supervised & Unsupervised Learning, Decision Trees, SVM, Ensemble Methods & Validation", "fas fa-brain", L.G_ML, "Ethem Alpaydin, 'Introduction to Machine Learning'", [
        ["ML Foundations & Regression", "Linear & Logistic Regression, Gradient Descent, Bias-Variance Tradeoff."],
        ["Classification & Margin Models", "Naive Bayes, k-NN, Decision Trees & Support Vector Machines."],
        ["Ensemble & Dimensionality", "Bagging, Random Forests, AdaBoost, XGBoost & PCA."],
        ["Clustering & Unsupervised", "k-Means, Hierarchical Clustering, DBSCAN & Gaussian Mixtures."],
        ["Model Evaluation & Pipeline", "Cross-Validation, ROC-AUC, Hyperparameter Tuning."]
      ], "GeeksforGeeks & AU Notes", [
        { label: "GeeksforGeeks ML Track", url: L.G_ML },
        { label: "Poriyaan AI & ML Notes", url: L.P_AIML },
        { label: "AU R2025 IT Curriculum PDF", url: L.IT_PDF }
      ]),
      c("IT-SEM5-02", "Computer Networks", "OSI/TCP-IP Stack, Routing Algorithms, Congestion Control, HTTP/DNS & Network Security", "fas fa-network-wired", L.P_CN, "Kurose & Ross, 'Computer Networking: A Top-Down Approach'", [
        ["Application Layer", "HTTP/3, DNS, SMTP, DHCP & Socket Programming."],
        ["Transport Layer", "UDP, TCP Flow/Congestion Control & Reliable Data Transfer."],
        ["Network Layer & Routing", "IPv4/IPv6, CIDR Subnetting, OSPF, BGP & SDN Concepts."],
        ["Data Link & MAC", "CRC Error Detection, Ethernet, ARP & VLAN Switching."],
        ["Wireless & QoS", "Wi-Fi 802.11ax, Mobile IP & Quality of Service."]
      ], "Poriyaan AU Notes + GFG", [
        { label: "Poriyaan Computer Networks Notes", url: L.P_CN },
        { label: "GeeksforGeeks CN Tutorial", url: L.G_CN },
        { label: "AU R2025 IT Curriculum PDF", url: L.IT_PDF }
      ]),
      c("IT-SEM5-03", "Theory of Computation", "Deterministic/Non-Deterministic Automata, Context-Free Grammars, PDA & Turing Machines", "fas fa-project-diagram", L.P_TOC, "Michael Sipser, 'Introduction to the Theory of Computation'", [
        ["Regular Languages", "DFA, NFA, Regular Expressions & Equivalence."],
        ["Closure & Minimizing", "Pumping Lemma for Regular Sets & DFA Minimization."],
        ["Context-Free Languages", "CFGs, Chomsky Normal Form & Pushdown Automata."],
        ["Turing Machines", "Recursive/RE Languages & Multi-Tape Variations."],
        ["Decidability", "Halting Problem, Reductions & Complexity Classes P/NP."]
      ], "Poriyaan AU Notes + GFG", [
        { label: "Poriyaan TOC Notes", url: L.P_TOC },
        { label: "GeeksforGeeks Automata Track", url: L.G_TOC },
        { label: "AU R2025 IT Curriculum PDF", url: L.IT_PDF }
      ]),
      c("IT-SEM5-04", "Object Oriented Software Engineering", "Agile Scrum, UML Modeling, GoF Design Patterns, Automated Testing & CI/CD", "fas fa-diagram-project", L.P_OOSE, "Ian Sommerville, 'Software Engineering'", [
        ["Agile & Requirements", "User Stories, SRS & Scrum Sprint Workflows."],
        ["Architecture & UML", "Class, Sequence & Deployment Modeling."],
        ["Design Patterns", "Singleton, Factory, Observer & MVC Architecture."],
        ["Software Testing", "Unit, Integration, Mocking & Regression CI Pipelines."],
        ["Maintenance & Metrics", "Refactoring, Code Quality & Effort Estimation."]
      ], "Poriyaan OOSE Notes + GFG", [
        { label: "Poriyaan OOSE AU Notes", url: L.P_OOSE },
        { label: "GeeksforGeeks SE Guide", url: L.G_SE },
        { label: "AU R2025 IT Curriculum PDF", url: L.IT_PDF }
      ]),
      c("IT-SEM5-PE", "Programme Electives I & II / Skill Dev III", "Cloud Native Systems, Security Electives & Industry-Oriented Track I", "fas fa-layer-group", L.IT_PDF, "Anna University R2025 IT Elective Curriculum", [
        ["Elective Specialization", "Cloud Native Microservices, DevOps & Applied Security."],
        ["Skill Dev & Industry I", "Weekly Coding Studio & Industry Certification Pathway."]
      ], "Official AU R2025 Curriculum", [
        { label: "Official AU R2025 IT PDF", url: L.IT_PDF },
        { label: "CAC R2025 Syllabus Index", url: L.CAC_PORTAL }
      ])
    ],
    sem6: [
      c("IT-SEM6-01", "Computer Vision", "Image Filtering, Feature Detectors, Camera Geometry, CNN Object Detection & Segmentation", "fas fa-eye", L.G_CV, "Richard Szeliski, 'Computer Vision: Algorithms and Applications'", [
        ["Image Formation & Filtering", "Edge Detection, Canny, Sobel, Pyramids & Frequency Filtering."],
        ["Features & Alignment", "Harris Corners, SIFT, ORB & Homography RANSAC."],
        ["3D Geometry & Motion", "Epipolar Geometry, Stereo Depth & Optical Flow."],
        ["Deep Vision Models", "CNNs, ResNet, YOLO Object Detection & U-Net Segmentation."]
      ], "GeeksforGeeks Vision Guide", [
        { label: "GeeksforGeeks Computer Vision", url: L.G_CV },
        { label: "Digital Image Processing", url: L.G_IP },
        { label: "AU R2025 IT Curriculum PDF", url: L.IT_PDF }
      ]),
      c("IT-SEM6-02", "IOT Architecture and Protocols", "Smart Sensors, 6LoWPAN, MQTT/CoAP Messaging, Edge Fog Gateways & Cloud IoT", "fas fa-microchip", L.P_EIOT_CS, "Arshdeep Bahga & Vijay Madisetti, 'Internet of Things'", [
        ["IoT Functional Stack", "Sensing, Actuation & Embedded Controller Integration."],
        ["LPWAN & Link Protocols", "6LoWPAN, RPL Routing, BLE & LoRaWAN."],
        ["Application Messaging", "MQTT Publish-Subscribe, CoAP REST & WebSockets."],
        ["Edge Analytics & Security", "Cloud Telemetry Pipelines, TLS/DTLS & Device Provisioning."]
      ], "Poriyaan IoT Notes + GFG", [
        { label: "Poriyaan Embedded & IoT Notes", url: L.P_EIOT_CS },
        { label: "GeeksforGeeks IoT Track", url: L.G_IOT },
        { label: "AU R2025 IT Curriculum PDF", url: L.IT_PDF }
      ]),
      c("IT-SEM6-03", "UI/UX Design and Human Centered Design", "Design Thinking, Wireframing, Figma Prototyping, Usability Heuristics & WCAG Accessibility", "fas fa-palette", L.G_UIUX, "Don Norman, 'The Design of Everyday Things'", [
        ["Human-Centered Discovery", "Empathy Maps, Personas & User Journey Flows."],
        ["Information Architecture", "Low-Fi Wireframes, Design Systems & Material Guidelines."],
        ["Interactive Prototyping", "Micro-interactions, Responsive Grids & Design Handoff."],
        ["Usability & Accessibility", "Nielsen's 10 Heuristics, A/B Testing & WCAG Compliance."]
      ], "GFG UI/UX & Material Design", [
        { label: "GeeksforGeeks UI/UX Principles", url: L.G_UIUX },
        { label: "Material Design 3 Foundations", url: L.M3_UI },
        { label: "AU R2025 IT Curriculum PDF", url: L.IT_PDF }
      ]),
      c("IT-SEM6-04", "Compiler Design", "Lexical Analysis, LL/LR Parsing, Syntax-Directed Translation, IR & Code Optimization", "fas fa-code", L.P_COMP, "Aho, Lam, Sethi, Ullman, 'Compilers (Dragon Book)'", [
        ["Lexical Analysis", "Finite Automata Scanners, Tokens & Lex Tool."],
        ["Syntax Parsing", "LL(1), SLR, CLR & LALR(1) Bottom-Up Parsers."],
        ["Semantic Translation", "Syntax-Directed Definitions, Three-Address Code & Type Checking."],
        ["Optimization & Code Gen", "Basic Blocks, DAGs, Register Allocation & Target Assembly."]
      ], "Poriyaan AU Notes + GFG", [
        { label: "Poriyaan Compiler Design Notes", url: L.P_COMP },
        { label: "GeeksforGeeks Compiler Track", url: L.G_COMP },
        { label: "AU R2025 IT Curriculum PDF", url: L.IT_PDF }
      ]),
      c("IT-SEM6-05", "Full Stack Development Laboratory", "RESTful Microservices, React Frontend, Auth Middleware, ORM Databases & Docker Deploy", "fas fa-laptop-code", L.REACT, "MDN / React Official Docs & Full Stack Lab Manual", [
        ["Modern Component UI", "React Hooks, State Routing & Accessible Forms."],
        ["API & DB Integration", "REST/GraphQL Endpoints, JWT Security & SQL/NoSQL Persistence."],
        ["Testing & Deployment", "API Integration Tests, CI/CD Containers & Cloud Hosting."]
      ], "React Official & GFG Web", [
        { label: "React Official Learn Docs", url: L.REACT },
        { label: "GeeksforGeeks Web Dev Track", url: L.G_WEB },
        { label: "AU R2025 IT Curriculum PDF", url: L.IT_PDF }
      ])
    ]
  },

  CSE: {
    sem5: [
      c("CS-SEM5-01", "Computer Networks", "OSI/TCP-IP Protocols, IPv4/IPv6 Subnetting, OSPF/BGP Routing, Congestion Control & Sockets", "fas fa-network-wired", L.P_CN, "Andrew S. Tanenbaum, 'Computer Networks'", [
        ["Data Link & LANs", "Framing, Error Control, MAC & Gigabit Ethernet Switching."],
        ["Network Layer Routing", "CIDR, NAT, RIP, OSPF, BGP & SDN Control Plane."],
        ["Transport Reliability", "TCP Three-Way Handshake, AIMD & UDP Sockets."],
        ["Application Layer", "DNS, HTTP/3, TLS Security & Network Diagnostics."]
      ], "Poriyaan AU Notes + GFG", [
        { label: "Poriyaan Computer Networks Notes", url: L.P_CN },
        { label: "GeeksforGeeks CN Tutorial", url: L.G_CN },
        { label: "AU R2025 CSE Curriculum PDF", url: L.CSE_PDF }
      ]),
      c("CS-SEM5-02", "Compiler Design", "Lexical Scanners, LL(1)/LR Parsers, Three-Address IR, Dataflow Analysis & Target Code Gen", "fas fa-terminal", L.P_COMP, "Aho, Lam, Sethi, Ullman, 'Compilers: Principles & Tools'", [
        ["Compiler Phases & Lexer", "Buffering, Regular Grammar Scanners & Error Recovery."],
        ["Top-Down & Bottom-Up", "Recursive Descent, Operator Precedence & LR Parsing Tables."],
        ["Intermediate Code", "Syntax Trees, Postfix, Quadruples & Triples."],
        ["Runtime & Optimization", "Activation Records, Peephole Optimization & Loop Invariance."]
      ], "Poriyaan AU Notes + GFG", [
        { label: "Poriyaan Compiler Design Notes", url: L.P_COMP },
        { label: "GeeksforGeeks Compiler Track", url: L.G_COMP },
        { label: "AU R2025 CSE Curriculum PDF", url: L.CSE_PDF }
      ]),
      c("CS-SEM5-03", "Cryptography and Cyber Security", "AES/DES Symmetric Ciphers, RSA/ECC Public-Key Crypto, SHA Hashing & Threat Defense", "fas fa-shield-halved", L.P_CRYPTO, "William Stallings, 'Cryptography and Network Security'", [
        ["Number Theory & Block Ciphers", "Euclidean Modulo, AES S-Box & Modes of Operation."],
        ["Asymmetric Cryptography", "RSA, Diffie-Hellman Key Exchange & Elliptic Curves."],
        ["Integrity & Certificates", "SHA-256, HMAC, Digital Signatures & X.509 PKI."],
        ["System & Web Security", "OWASP Top 10, Firewalls, IDS & Penetration Basics."]
      ], "Poriyaan AU Notes + GFG", [
        { label: "Poriyaan Cryptography Notes", url: L.P_CRYPTO },
        { label: "GeeksforGeeks Cryptography", url: L.G_CRYPTO },
        { label: "GeeksforGeeks Cyber Security", url: L.G_SEC },
        { label: "AU R2025 CSE Curriculum PDF", url: L.CSE_PDF }
      ]),
      c("CS-SEM5-04", "Artificial Intelligence and Machine Learning", "Heuristic Search, Probabilistic Reasoning, Supervised ML, Neural Nets & Evaluation", "fas fa-robot", L.P_AIML, "Russell & Norvig, 'Artificial Intelligence: A Modern Approach'", [
        ["Problem Solving Agents", "A* Search, Alpha-Beta Pruning & Constraint Satisfaction."],
        ["Uncertainty & Bayes Nets", "Bayesian Inference, Markov Models & Probabilistic ML."],
        ["Supervised Learning", "Regression, Decision Trees, SVM & Gradient Boosting."],
        ["Unsupervised & Neural Intro", "Clustering, PCA & Backpropagation Multi-Layer Perceptrons."]
      ], "Poriyaan AI/ML Notes + GFG", [
        { label: "Poriyaan AI & ML AU Notes", url: L.P_AIML },
        { label: "GeeksforGeeks AI Guide", url: L.G_AI },
        { label: "GeeksforGeeks ML Track", url: L.G_ML },
        { label: "AU R2025 CSE Curriculum PDF", url: L.CSE_PDF }
      ]),
      c("CS-SEM5-05", "Full stack Development", "HTML5/CSS3/React UI, Node/FastAPI Backend REST APIs, Auth & Cloud Databases", "fas fa-laptop-code", L.G_WEB, "MDN Web Docs & Full Stack Reference", [
        ["Modern Frontend UI", "Component Architectures, State & Client-Side Routing."],
        ["Backend & REST APIs", "Middleware, JWT Authentication & Rate Limiting."],
        ["Database Persistence", "Relational Schemas, MongoDB Aggregations & Migrations."],
        ["Build & Deployment", "Containerization, Env Secrets & CI Workflows."]
      ], "GeeksforGeeks Web & React", [
        { label: "GeeksforGeeks Full Stack Web", url: L.G_WEB },
        { label: "React Official Docs", url: L.REACT },
        { label: "AU R2025 CSE Curriculum PDF", url: L.CSE_PDF }
      ])
    ],
    sem6: [
      c("CS-SEM6-01", "Large Language Models", "Transformer Self-Attention, Pre-training, LoRA/QLoRA Fine-Tuning, RAG & Alignment", "fas fa-wand-magic-sparkles", L.HF_LLM, "HuggingFace LLM Course & Research Compendium", [
        ["Transformer Foundations", "Tokenization, Multi-Head Attention & Positional Encodings."],
        ["Pre-Training & Scaling", "GPT/Llama Decoders, Scaling Laws & Distributed Training."],
        ["Parameter-Efficient Tuning", "Instruction Tuning, LoRA, QLoRA & RLHF / DPO Alignment."],
        ["RAG & AI Agents", "Vector Databases, Dense Retrieval, Function Calling & Guardrails."]
      ], "HuggingFace LLM + GFG", [
        { label: "HuggingFace Open LLM Course", url: L.HF_LLM },
        { label: "GeeksforGeeks LLM Guide", url: L.G_LLM },
        { label: "AU R2025 CSE Curriculum PDF", url: L.CSE_PDF }
      ]),
      c("CS-SEM6-02", "Deep Learning", "Backpropagation, BatchNorm, CNNs, LSTM/GRU Sequence Models, Transformers & GANs", "fas fa-network-wired", L.G_DL, "Goodfellow, Bengio & Courville, 'Deep Learning'", [
        ["Neural Network Dynamics", "Activations, Adam Optimizer, Dropout & Batch Normalization."],
        ["Convolutional Vision", "Pooling, ResNet Skip Connections & Transfer Learning."],
        ["Sequence & Attention", "RNN, LSTM, Attention Mechanisms & Vision Transformers."],
        ["Generative Models", "Autoencoders, VAEs, GANs & Diffusion Overview."]
      ], "GeeksforGeeks Deep Learning", [
        { label: "GeeksforGeeks Deep Learning", url: L.G_DL },
        { label: "HuggingFace LLM Architecture", url: L.HF_LLM },
        { label: "AU R2025 CSE Curriculum PDF", url: L.CSE_PDF }
      ]),
      c("CS-SEM6-03", "Mobile App Development Laboratory", "Cross-Platform Flutter / Android Kotlin UI, Local Storage, REST APIs & App Deployment", "fas fa-mobile-screen-button", L.FLUTTER, "Google Developers Android & Flutter Documentation", [
        ["Mobile UI Layouts", "Responsive Widgets, Navigation Stacks & Material 3."],
        ["State & Device APIs", "Async Data Fetching, SQLite Offline Sync & Sensors."],
        ["Testing & Release", "Debugging Profilers, APK/AAB Signing & Store Guidelines."]
      ], "Flutter & Android Official", [
        { label: "Flutter Official Learn Path", url: L.FLUTTER },
        { label: "Android Kotlin Developer Courses", url: L.ANDROID },
        { label: "AU R2025 CSE Curriculum PDF", url: L.CSE_PDF }
      ]),
      c("CS-SEM6-PE", "Programme Electives II & III + Open Elective", "Specialized CSE Tracks, Industry-Oriented Course II & Self-Learning Module", "fas fa-layer-group", L.CSE_PDF, "Anna University R2025 CSE Electives Syllabus", [
        ["Core Electives II & III", "Cloud Architecture, Blockchain, Edge AI or High-Performance Computing."],
        ["Open Elective & Industry II", "Interdisciplinary Technical Modules & Capstone Prototyping."]
      ], "Official AU R2025 Curriculum", [
        { label: "Official AU R2025 CSE PDF", url: L.CSE_PDF },
        { label: "CAC R2025 Syllabus Index", url: L.CAC_PORTAL }
      ])
    ]
  },

  AIDS: {
    sem5: [
      c("AD-SEM5-01", "Optimisation Techniques", "Linear Programming, Simplex, Duality, Convex Gradient Descent & Metaheuristics", "fas fa-chart-line", L.G_OPT, "Stephen Boyd & Lieven Vandenberghe, 'Convex Optimization'", [
        ["Linear Programming", "Graphical Solution, Simplex Algorithm & Big-M Method."],
        ["Duality & Transportation", "Primal-Dual Theorems, Sensitivity & Assignment Problems."],
        ["Non-Linear & Convex", "KKT Conditions, Steepest Descent, Newton & Momentum."],
        ["Stochastic & Metaheuristics", "SGD Variants, Genetic Algorithms & Simulated Annealing."]
      ], "GFG Optimization & PuLP", [
        { label: "GFG Optimization for Data Science", url: L.G_OPT },
        { label: "GFG Linear Programming (PuLP)", url: L.G_LP },
        { label: "AU R2025 AI&DS Curriculum PDF", url: L.AIDS_PDF }
      ]),
      c("AD-SEM5-02", "Natural Language Processing", "Text Preprocessing, Language Models, POS/NER Tagging, Embeddings & Transformers", "fas fa-comments", L.G_NLP, "Jurafsky & Martin, 'Speech and Language Processing'", [
        ["Morphology & N-Grams", "Tokenization, Stemming, Lemmatization & Perplexity Smoothing."],
        ["Syntactic & Sequence Tagging", "HMM, CRF, Dependency Parsing & POS Tagging."],
        ["Word Semantics", "TF-IDF, Word2Vec, GloVe & Contextual Embeddings."],
        ["Neural NLP & QA", "Seq2Seq, BERT Encoders, Summarization & Sentiment Analysis."]
      ], "GFG NLP + HuggingFace", [
        { label: "GeeksforGeeks NLP Tutorial", url: L.G_NLP },
        { label: "HuggingFace LLM / NLP Course", url: L.HF_LLM },
        { label: "AU R2025 AI&DS Curriculum PDF", url: L.AIDS_PDF }
      ]),
      c("AD-SEM5-03", "Machine Learning", "Regression, Classification, Ensemble Boosting, Unsupervised Clustering & Feature Engineering", "fas fa-brain", L.G_ML, "Tom M. Mitchell, 'Machine Learning'", [
        ["Supervised Foundations", "Linear/Ridge/Lasso Models & Regularization."],
        ["Margin & Kernel Methods", "SVM Duals, RBF Kernels & Decision Boundary Math."],
        ["Ensembles & Trees", "Random Forest, Gradient Boosting & Feature Importance."],
        ["Dimensionality & Clustering", "PCA, LDA, t-SNE, GMM & Silhouette Validation."]
      ], "GFG ML & Poriyaan Notes", [
        { label: "GeeksforGeeks ML Track", url: L.G_ML },
        { label: "Poriyaan AI & ML AU Notes", url: L.P_AIML },
        { label: "AU R2025 AI&DS Curriculum PDF", url: L.AIDS_PDF }
      ]),
      c("AD-SEM5-04", "Computer Networks", "Layered Protocol Architecture, IP Addressing, Routing, TCP Congestion & Network Apps", "fas fa-network-wired", L.P_CN, "Kurose & Ross, 'Computer Networking'", [
        ["Protocol Stack & Media", "OSI vs TCP/IP, Ethernet Frames & Error Detection."],
        ["Network Layer Routing", "IPv4/IPv6 Subnetting, Distance Vector & Link State Routing."],
        ["Transport & Security", "TCP Congestion Windows, TLS Handshakes & DNS."]
      ], "Poriyaan AU Notes + GFG", [
        { label: "Poriyaan Computer Networks Notes", url: L.P_CN },
        { label: "GeeksforGeeks CN Tutorial", url: L.G_CN },
        { label: "AU R2025 AI&DS Curriculum PDF", url: L.AIDS_PDF }
      ]),
      c("AD-SEM5-05", "Internet of Things", "Connected Sensor Nodes, MQTT/CoAP Telemetry, Edge AI Inference & Cloud Dashboards", "fas fa-wifi", L.P_EIOT_CS, "Olivier Hersent et al., 'The Internet of Things'", [
        ["Hardware & Sensors", "ESP32/ARM MCUs, ADC Interfacing & Actuators."],
        ["IoT Protocols", "MQTT, CoAP, HTTP & Low-Power Wireless Stacks."],
        ["Edge Data Analytics", "Streaming Time-Series Pipelines & Cloud Visualization."]
      ], "Poriyaan IoT Notes + GFG", [
        { label: "Poriyaan Embedded & IoT Notes", url: L.P_EIOT_CS },
        { label: "GeeksforGeeks IoT Basics", url: L.G_IOT },
        { label: "AU R2025 AI&DS Curriculum PDF", url: L.AIDS_PDF }
      ])
    ],
    sem6: [
      c("AD-SEM6-01", "Compiler Design", "Lexical Analysis, Context-Free Grammars, LL/LR Parsing, IR & Code Optimization", "fas fa-code", L.P_COMP, "Aho, Lam, Sethi, Ullman, 'Compilers'", [
        ["Lexical Scanners", "Token Patterns, DFA Minimization & Symbol Tables."],
        ["Syntax Parsing", "Top-Down LL(1) & Bottom-Up LR Shift-Reduce Parsing."],
        ["IR & Code Generation", "Syntax-Directed Translation, Three-Address IR & Target Code."]
      ], "Poriyaan AU Notes + GFG", [
        { label: "Poriyaan Compiler Design Notes", url: L.P_COMP },
        { label: "GeeksforGeeks Compiler Track", url: L.G_COMP },
        { label: "AU R2025 AI&DS Curriculum PDF", url: L.AIDS_PDF }
      ]),
      c("AD-SEM6-02", "Deep Learning", "Deep Feedforward Nets, Regularization, CNNs, Recurrent Nets, Attention & Generative Models", "fas fa-brain", L.G_DL, "Francois Chollet, 'Deep Learning with Python'", [
        ["Optimization & Regularization", "AdamW, Dropout, BatchNorm & Weight Initialization."],
        ["Convolutional Networks", "Feature Maps, Transfer Learning & Object Detection."],
        ["Sequence & Transformers", "LSTM/GRU, Self-Attention & Pretrained Backbones."],
        ["Generative Architectures", "Autoencoders, GANs & Latent Diffusion Models."]
      ], "GeeksforGeeks Deep Learning", [
        { label: "GeeksforGeeks Deep Learning", url: L.G_DL },
        { label: "HuggingFace LLM Course", url: L.HF_LLM },
        { label: "AU R2025 AI&DS Curriculum PDF", url: L.AIDS_PDF }
      ]),
      c("AD-SEM6-03", "Image Processing", "Spatial/Frequency Enhancement, Morphological Ops, Image Segmentation & Compression", "fas fa-image", L.G_IP, "Gonzalez & Woods, 'Digital Image Processing'", [
        ["Digital Image Fundamentals", "Sampling, Quantization, Histograms & Spatial Filters."],
        ["Frequency Domain Filtering", "2D DFT/FFT, Ideal/Butterworth/Gaussian Filters."],
        ["Restoration & Morphology", "Noise Models, Wiener Filter, Erosion, Dilation & Opening."],
        ["Segmentation & Compression", "Thresholding, Region Growing, Watershed & JPEG/Huffman."]
      ], "GeeksforGeeks DIP & Vision", [
        { label: "GeeksforGeeks Image Processing", url: L.G_IP },
        { label: "GeeksforGeeks Computer Vision", url: L.G_CV },
        { label: "AU R2025 AI&DS Curriculum PDF", url: L.AIDS_PDF }
      ]),
      c("AD-SEM6-04", "UI/UX Design and Human Centered Design", "Design Thinking, Wireframing, Interactive Prototyping, Usability Testing & Inclusive Design", "fas fa-palette", L.G_UIUX, "Jeff Gothelf, 'Lean UX' & Material Design Guidelines", [
        ["User Research & Empathy", "Contextual Inquiry, User Flows & Mental Models."],
        ["Wireframes & Design Tokens", "Typography Scale, Color Contrast & Responsive Layouts."],
        ["Usability Evaluation", "Heuristic Walkthroughs, Prototype Testing & Accessibility."]
      ], "GFG UI/UX & Material 3", [
        { label: "GeeksforGeeks UI/UX Principles", url: L.G_UIUX },
        { label: "Material Design 3 Foundations", url: L.M3_UI },
        { label: "AU R2025 AI&DS Curriculum PDF", url: L.AIDS_PDF }
      ]),
      c("AD-SEM6-05", "Full Stack Development Laboratory", "End-to-End Web Apps with React Frontend, REST APIs, ML Model Serving & Database Integration", "fas fa-laptop-code", L.REACT, "React Official Docs & Full Stack Lab Manual", [
        ["Frontend Engineering", "Component State, Async Hooks & Interactive Data Dashboards."],
        ["Backend & Model APIs", "FastAPI/Node REST Endpoints, Auth & DB Persistence."],
        ["Containerized Delivery", "Docker Images, Environment Config & Deployment Checks."]
      ], "React Official & GFG Web", [
        { label: "React Official Learn Docs", url: L.REACT },
        { label: "GeeksforGeeks Web Dev Track", url: L.G_WEB },
        { label: "AU R2025 AI&DS Curriculum PDF", url: L.AIDS_PDF }
      ])
    ]
  },

  DS: {
    sem5: [
      c("DS-SEM5-01", "Text and Speech Analytics", "Document Topic Modeling, Opinion Mining, MFCC Audio Features, ASR & Neural TTS", "fas fa-microphone-lines", L.HF_AUDIO, "Jurafsky & Martin / HuggingFace Audio & Speech Course", [
        ["Text Mining & Vectorization", "TF-IDF, LDA Topic Modeling & Named Entity Recognition."],
        ["Sentiment & Discourse", "Aspect-Based Sentiment, Text Summarization & Question Answering."],
        ["Speech Signal Acoustics", "MFCC Extraction, Spectrograms, HMM & CTC Decoding."],
        ["Modern Speech Pipelines", "Whisper ASR, Speaker Diarization & Neural Voice Synthesis."]
      ], "HuggingFace Audio + GFG", [
        { label: "HuggingFace Audio & Speech Course", url: L.HF_AUDIO },
        { label: "GFG Speech Recognition Python", url: L.G_SPEECH },
        { label: "GeeksforGeeks NLP Tutorial", url: L.G_NLP },
        { label: "AU R2025 CSE(DS) Curriculum PDF", url: L.DS_PDF }
      ]),
      c("DS-SEM5-02", "Computer Networks", "TCP/IP Architecture, Routing Protocols, Congestion Management & Distributed Socket Links", "fas fa-network-wired", L.P_CN, "Kurose & Ross, 'Computer Networking'", [
        ["Network Architecture", "OSI vs TCP/IP, LAN Switching & Ethernet Protocols."],
        ["Routing & Transport", "IPv4/IPv6, OSPF, TCP Congestion & UDP Sockets."],
        ["Application Services", "DNS, HTTP/3, TLS & Distributed Data Transfers."]
      ], "Poriyaan AU Notes + GFG", [
        { label: "Poriyaan Computer Networks Notes", url: L.P_CN },
        { label: "GeeksforGeeks CN Tutorial", url: L.G_CN },
        { label: "AU R2025 CSE(DS) Curriculum PDF", url: L.DS_PDF }
      ]),
      c("DS-SEM5-03", "Bigdata Analytics", "HDFS Storage, MapReduce Paradigm, Apache Spark RDD/DataFrames, Hive & Kafka Streams", "fas fa-database", L.G_BIGDATA, "Tom White, 'Hadoop: The Definitive Guide' & Spark Docs", [
        ["Big Data Ecosystem", "5Vs, Distributed Storage & HDFS Block Replication."],
        ["MapReduce & YARN", "Mapper/Reducer Phases, Shuffle-Sort & Cluster Scheduling."],
        ["Spark & DataFrames", "In-Memory RDDs, Spark SQL, Catalyst Optimizer & MLlib."],
        ["NoSQL & Streaming", "HBase, Cassandra, Kafka Ingestion & Structured Streaming."]
      ], "GeeksforGeeks Big Data", [
        { label: "GeeksforGeeks Big Data Analytics", url: L.G_BIGDATA },
        { label: "Poriyaan Distributed Computing", url: L.P_DC },
        { label: "AU R2025 CSE(DS) Curriculum PDF", url: L.DS_PDF }
      ]),
      c("DS-SEM5-04", "Artificial Intelligence and Machine Learning", "State-Space Search, Bayesian Reasoning, Supervised Classifiers & Ensemble Modeling", "fas fa-robot", L.P_AIML, "Russell & Norvig + Alpaydin, 'AI & Machine Learning'", [
        ["Intelligent Agents & Search", "A*, Minimax, Alpha-Beta Pruning & Logic Inference."],
        ["Supervised ML", "Regression, Decision Trees, SVM & Hyperparameter Validation."],
        ["Ensemble & Neural Intro", "Random Forest, Gradient Boosting & Neural Networks."]
      ], "Poriyaan AI/ML Notes + GFG", [
        { label: "Poriyaan AI & ML AU Notes", url: L.P_AIML },
        { label: "GeeksforGeeks ML Track", url: L.G_ML },
        { label: "AU R2025 CSE(DS) Curriculum PDF", url: L.DS_PDF }
      ]),
      c("DS-SEM5-05", "Full stack Development", "Interactive Analytics Dashboards, REST APIs, Auth Security & Relational/NoSQL Backends", "fas fa-laptop-code", L.G_WEB, "MDN & Full Stack Engineering Handbook", [
        ["Modern Frontend", "React Components, State Flows & Interactive Charts."],
        ["APIs & Persistence", "Node/Python REST Services, JWT Auth & Database Modeling."],
        ["Production Delivery", "Testing Pipelines, Containers & Cloud Deployment."]
      ], "GFG Web & React Docs", [
        { label: "GeeksforGeeks Full Stack Web", url: L.G_WEB },
        { label: "React Official Docs", url: L.REACT },
        { label: "AU R2025 CSE(DS) Curriculum PDF", url: L.DS_PDF }
      ])
    ],
    sem6: [
      c("DS-SEM6-01", "Large Language Models", "Transformer Attention, Tokenizers, LoRA Fine-Tuning, RAG Vector Pipelines & Agents", "fas fa-wand-magic-sparkles", L.HF_LLM, "HuggingFace LLM Course & Foundation Model Guides", [
        ["Attention & Tokenization", "BPE Tokenizers, Self-Attention & Causal Decoding."],
        ["Fine-Tuning & Alignment", "Instruction Datasets, PEFT/LoRA, QLoRA & DPO."],
        ["RAG & Evaluation", "Embedding Retrieval, Prompt Engineering & Hallucination Evals."]
      ], "HuggingFace LLM + GFG", [
        { label: "HuggingFace Open LLM Course", url: L.HF_LLM },
        { label: "GeeksforGeeks LLM Guide", url: L.G_LLM },
        { label: "AU R2025 CSE(DS) Curriculum PDF", url: L.DS_PDF }
      ]),
      c("DS-SEM6-02", "Exploratory Data Analysis", "Data Cleaning, Outlier Detection, Univariate/Bivariate Stats, Time Series & Storytelling", "fas fa-magnifying-glass-chart", L.G_EDA, "John W. Tukey / Suresh Kumar Mukhiya, 'Hands-On EDA with Python'", [
        ["Data Wrangling & Quality", "Missing Imputation, Encoding, Scaling & Outlier Bounds."],
        ["Statistical Profiling", "Skewness, Kurtosis, Correlation Matrices & Chi-Square."],
        ["Multivariate & Time EDA", "Heatmaps, Pairplots, Decomposition & Seasonal Trends."]
      ], "GeeksforGeeks EDA Guide", [
        { label: "GeeksforGeeks EDA Track", url: L.G_EDA },
        { label: "GFG Optimization for Data Science", url: L.G_OPT },
        { label: "AU R2025 CSE(DS) Curriculum PDF", url: L.DS_PDF }
      ]),
      c("DS-SEM6-03", "Applied Statistics Laboratory with R Programming", "R Vectors/DataFrames, Hypothesis Tests, ANOVA, Chi-Square & Linear/Logistic Regression in R", "fas fa-chart-bar", L.T_R, "Garrett Grolemund & Hadley Wickham, 'R for Data Science'", [
        ["R Foundations & dplyr", "Dataframes, Tidyverse Verbs & ggplot2 Visualizations."],
        ["Inferential Testing", "t-Tests, Z-Tests, One/Two-Way ANOVA & Non-Parametric Tests."],
        ["Statistical Modeling", "Multiple Regression Diagnostics & Forecasting in R."]
      ], "TutorialsPoint R + GFG R", [
        { label: "TutorialsPoint R Programming", url: L.T_R },
        { label: "GeeksforGeeks R Language Track", url: L.G_R },
        { label: "AU R2025 CSE(DS) Curriculum PDF", url: L.DS_PDF }
      ])
    ]
  },

  ECE: {
    sem5: [
      c("EC-SEM5-01", "Climate Change and Sustainability", "Carbon Footprints, Green Electronics, E-Waste Circularity, Renewable Microgrids & SDG Policy", "fas fa-leaf", L.P_ESS, "G. Tyler Miller & AU R2025 Sustainability Curriculum", [
        ["Climate Science & Emissions", "Greenhouse Gases, Carbon Cycle & Global Warming Potentials."],
        ["Sustainable Engineering", "Green Semiconductor Fab, RoHS & E-Waste Recovery."],
        ["Clean Energy & SDG", "Solar/Wind Systems, Energy Audits & UN Sustainable Goals."]
      ], "Poriyaan ESS + Khan Academy", [
        { label: "Poriyaan Environmental & Sustainability", url: L.P_ESS },
        { label: "Khan Academy Climate Science", url: L.KHAN_CLIM },
        { label: "AU R2025 ECE Curriculum PDF", url: L.ECE_PDF }
      ]),
      c("EC-SEM5-02", "Introduction to Standards in Electronics and Communication", "IEEE 802.11/5G NR Specs, EMI/EMC Compliance, ISO Quality & Telecom Protocol Standards", "fas fa-certificate", L.IETF_STD, "IEEE Standards Association & ITU/3GPP Specifications", [
        ["Standardization Bodies", "IEEE, ITU-T, 3GPP, BIS & ISO Standards Lifecycle."],
        ["Wireless & Protocol Specs", "IEEE 802.11 Wi-Fi, Bluetooth SIG, 5G NR & USB-C."],
        ["Compliance & Safety", "FCC/CE EMI-EMC Limits, ESD & RoHS Testing."]
      ], "IETF/NIST Standards + AU R2025", [
        { label: "IETF Telecom & Protocol Standards", url: L.IETF_STD },
        { label: "NIST Engineering Standards", url: L.NIST_STD },
        { label: "Poriyaan Wireless Communication", url: L.P_WC },
        { label: "AU R2025 ECE Curriculum PDF", url: L.ECE_PDF }
      ]),
      c("EC-SEM5-03", "Linear Integrated Circuits", "Op-Amp Ideal/Practical Characteristics, Active Filters, 555 Timer, PLL & ADC/DAC Converters", "fas fa-wave-square", L.P_LIC_ECE, "Ramakant A. Gayakwad, 'Op-Amps and Linear Integrated Circuits'", [
        ["Differential Amplifiers & Op-Amp", "CMRR, Slew Rate, Inverting & Instrumentation Amps."],
        ["Signal & Wave Shaping", "Precision Rectifiers, Comparators & Schmitt Triggers."],
        ["Active Filters & Oscillators", "Butterworth Filters, RC Phase Shift & Wien Bridge."],
        ["Timers, PLL & Converters", "555 Astable/Monostable, 565 PLL, R-2R DAC & SAR ADC."]
      ], "Poriyaan AU Notes + TP", [
        { label: "Poriyaan ECE LIC Notes", url: L.P_LIC_ECE },
        { label: "TutorialsPoint LIC Course", url: L.T_LIC },
        { label: "AU R2025 ECE Curriculum PDF", url: L.ECE_PDF }
      ]),
      c("EC-SEM5-04", "Digital Signal Processing", "DFT/FFT Radix-2 Algorithms, IIR Butterworth/Chebyshev Filters, FIR Windowing & DSP Arch", "fas fa-signal", L.P_DSP, "Proakis & Manolakis, 'Digital Signal Processing'", [
        ["Discrete Fourier Transform", "DFT Properties, Circular Convolution & Radix-2 DIT/DIF FFT."],
        ["IIR Filter Design", "Impulse Invariant, Bilinear Transform & Realizations."],
        ["FIR Filter Design", "Linear Phase, Hamming/Hanning/Kaiser Windows & Lattice."],
        ["Finite Word Length & DSP", "Quantization Errors, Limit Cycles & TMS320 Architecture."]
      ], "Poriyaan AU Notes + TP", [
        { label: "Poriyaan DSP Notes", url: L.P_DSP },
        { label: "TutorialsPoint DSP Track", url: L.T_DSP },
        { label: "AU R2025 ECE Curriculum PDF", url: L.ECE_PDF }
      ]),
      c("EC-SEM5-05", "Computer Architecture and Organization", "MIPS/RISC-V Datapath, Pipelining, Cache Coherence, Virtual Memory & DMA Buses", "fas fa-microchip", L.G_COA, "Patterson & Hennessy, 'Computer Organization and Design'", [
        ["ISA & Arithmetic", "RISC Instructions, Booth Multiplication & IEEE-754 ALU."],
        ["Pipelining & Hazards", "5-Stage Pipeline, Data Forwarding & Branch Prediction."],
        ["Memory Hierarchy", "L1/L2 Cache Mapping, TLB & Virtual Memory."],
        ["I/O & Parallelism", "Interrupts, DMA Transfers & Multicore Coherence."]
      ], "GeeksforGeeks COA Track", [
        { label: "GeeksforGeeks COA Tutorial", url: L.G_COA },
        { label: "TutorialsPoint Microprocessor", url: L.T_MP },
        { label: "AU R2025 ECE Curriculum PDF", url: L.ECE_PDF }
      ]),
      c("EC-SEM5-06", "Linear Integrated Circuits Laboratory", "Op-Amp Applications, Instrumentation Amps, Active Filters, 555 Timers & SPICE Sim", "fas fa-flask", L.T_LIC, "Anna University R2025 ECE LIC Lab Manual", [
        ["Analog Op-Amp Experiments", "Summing, Differentiator, Integrator & Schmitt Trigger."],
        ["Filters, Oscillators & PLL", "Second-Order Active LPF/HPF, RC Phase Shift & 555 Timer."]
      ], "TutorialsPoint LIC + AU Notes", [
        { label: "TutorialsPoint LIC Lab Guide", url: L.T_LIC },
        { label: "Poriyaan LIC Notes", url: L.P_LIC_ECE },
        { label: "AU R2025 ECE Curriculum PDF", url: L.ECE_PDF }
      ]),
      c("EC-SEM5-07", "Digital Signal Processing Laboratory", "MATLAB/Python DFT/FFT Computation, FIR/IIR Filter Design & Real-Time TMS320 DSP Kits", "fas fa-wave-square", L.T_DSP, "Anna University R2025 ECE DSP Lab Manual", [
        ["Spectral Signal Analysis", "Linear/Circular Convolution, Radix-2 FFT & Windowing."],
        ["Filter & Processor Kits", "IIR Butterworth, FIR Design & TMS320 DSP Implementation."]
      ], "TutorialsPoint DSP + AU Notes", [
        { label: "TutorialsPoint DSP Guide", url: L.T_DSP },
        { label: "Poriyaan DSP Notes", url: L.P_DSP },
        { label: "AU R2025 ECE Curriculum PDF", url: L.ECE_PDF }
      ]),
      c("EC-SEM5-08", "Data Communication Networks", "OSI/TCP-IP Stack, Error Coding, MAC Protocols, IP Routing, Transport Congestion & Sockets", "fas fa-network-wired", L.P_CN, "Behrouz A. Forouzan, 'Data Communications and Networking'", [
        ["Physical & Data Link", "Line Coding, CRC/Hamming, Sliding Window ARQ & MAC."],
        ["Network Routing", "IPv4/IPv6 Subnetting, ARP, OSPF, BGP & Congestion."],
        ["Transport & Apps", "TCP Flow Control, UDP, DNS, HTTP & TLS Security."]
      ], "Poriyaan CN Notes + GFG", [
        { label: "Poriyaan Networks Notes", url: L.P_CN },
        { label: "GeeksforGeeks CN Tutorial", url: L.G_CN },
        { label: "AU R2025 ECE Curriculum PDF", url: L.ECE_PDF }
      ])
    ],
    sem6: [
      c("EC-SEM6-01", "Antenna Design", "Retarded Potentials, Half-Wave Dipoles, Linear Phased Arrays, Patch/Horn & Anechoic Tests", "fas fa-satellite-dish", L.T_ANT, "C.A. Balanis, 'Antenna Theory: Analysis and Design'", [
        ["Radiation Fundamentals", "Directivity, Gain, Effective Aperture & Friis Equation."],
        ["Wire & Linear Antennas", "Hertzian Dipole, Half-Wave Dipole & Monopole Image Theory."],
        ["Antenna Arrays", "Broadside, End-Fire, Binomial & Chebyshev Beamforming."],
        ["Microstrip & Aperture", "Rectangular Patch Feed Matching, Horn & Reflector Dishes."]
      ], "TutorialsPoint Antenna + RF", [
        { label: "TutorialsPoint Antenna Theory", url: L.T_ANT },
        { label: "TutorialsPoint Wireless Comm", url: L.T_WC },
        { label: "AU R2025 ECE Curriculum PDF", url: L.ECE_PDF }
      ]),
      c("EC-SEM6-02", "VLSI Design", "MOS Transistor Theory, CMOS Inverter VTC, Stick Diagrams, Logical Effort, SRAM & RTL", "fas fa-microchip", L.P_VLSI, "Weste & Harris, 'CMOS VLSI Design'", [
        ["MOS Physics & CMOS Logic", "Body Effect, Velocity Saturation, Noise Margins & Dynamic Power."],
        ["Combinational & Timing", "Elmore Delay, Logical Effort, Transmission Gates & Sizing."],
        ["Sequential & Memory", "Setup/Hold Skew, Clock Tree Synthesis, 6T SRAM & DRAM."],
        ["Verilog RTL & FPGA", "Carry-Lookahead Adders, Wallace Multipliers & DFT Scan."]
      ], "Poriyaan VLSI + TP VLSI", [
        { label: "Poriyaan VLSI & Chip Design", url: L.P_VLSI },
        { label: "TutorialsPoint VLSI Course", url: L.T_VLSI },
        { label: "AU R2025 ECE Curriculum PDF", url: L.ECE_PDF }
      ]),
      c("EC-SEM6-03", "Embedded Technology and IoT", "ARM Cortex-M Architecture, RTOS Task Scheduling, SPI/I2C/UART Buses, BLE & MQTT Cloud", "fas fa-microchip", L.P_EIOT_ECE, "Jonathan Valvano / Raj Kamal, 'Embedded Systems & IoT'", [
        ["ARM Cortex-M Core", "Thumb-2 ISA, NVIC Interrupts, Timers, PWM & DMA."],
        ["Serial Interfaces", "UART, I2C, SPI, CAN Bus & Low-Power Sleep Modes."],
        ["Real-Time OS", "FreeRTOS Tasks, Semaphores, Mutex Priority Inversion & Queues."],
        ["IoT Edge Protocols", "MQTT, CoAP, BLE/Wi-Fi Provisioning & Cloud Dashboards."]
      ], "Poriyaan AU Notes + TP", [
        { label: "Poriyaan Embedded & IoT ECE", url: L.P_EIOT_ECE },
        { label: "TutorialsPoint Embedded Systems", url: L.T_EMB },
        { label: "AU R2025 ECE Curriculum PDF", url: L.ECE_PDF }
      ]),
      c("EC-SEM6-04", "Embedded Technology and IoT Laboratory", "STM32/ESP32 Firmware Interfacing, I2C/SPI Sensors, FreeRTOS Tasks & MQTT Cloud Telemetry", "fas fa-plug", L.T_EMB, "Anna University R2025 Embedded & IoT Lab Manual", [
        ["MCU & Bus Experiments", "GPIO/PWM Dimming, UART/I2C/SPI Sensor Acquisition."],
        ["RTOS & Cloud IoT", "Multi-Task Scheduling & Wi-Fi MQTT Telemetry Publishing."]
      ], "TutorialsPoint Embedded + AU", [
        { label: "TutorialsPoint Embedded Lab", url: L.T_EMB },
        { label: "Poriyaan Embedded IoT Notes", url: L.P_EIOT_ECE },
        { label: "AU R2025 ECE Curriculum PDF", url: L.ECE_PDF }
      ]),
      c("EC-SEM6-05", "VLSI Design Laboratory", "Verilog RTL Synthesis, FPGA Bitstream Verification, CMOS Inverter Schematic & DRC Layout", "fas fa-layer-group", L.T_VLSI, "Anna University R2025 VLSI Design Lab Manual", [
        ["Verilog & FPGA Flow", "Adders, Multipliers, FSM Synthesis & Static Timing Checks."],
        ["Custom CMOS Layout", "Differential Amp/Inverter Spice Sims, DRC & LVS Checks."]
      ], "TutorialsPoint VLSI + AU Notes", [
        { label: "TutorialsPoint VLSI Lab Guide", url: L.T_VLSI },
        { label: "Poriyaan VLSI & Chip Design", url: L.P_VLSI },
        { label: "AU R2025 ECE Curriculum PDF", url: L.ECE_PDF }
      ])
    ]
  },

  EEE: {
    sem5: [
      c("EE-SEM5-01", "AC Machines", "Synchronous Generators/Motors, Three-Phase Induction Machines, Torque-Slip & Starting Methods", "fas fa-cog", L.P_EM2, "S.J. Chapman / D.P. Kothari & I.J. Nagrath, 'Electric Machines'", [
        ["Synchronous Generators", "Armature Reaction, EMF/MMF Regulation & Parallel Sync."],
        ["Synchronous Motors", "V-Curves, Inverted V-Curves, Hunting & Phase Advancers."],
        ["3-Phase Induction Motors", "Rotating Magnetic Field, Equivalent Circuit & Circle Diagram."],
        ["Starting & Speed Control", "Star-Delta, V/f Control, Rotor Resistance & BLDC Intro."]
      ], "Poriyaan AU Notes + LibreTexts", [
        { label: "Poriyaan Electrical Machines II", url: L.P_EM2 },
        { label: "LibreTexts Electrical Eng", url: L.EEE_LIB },
        { label: "AU R2025 EEE Curriculum PDF", url: L.EEE_PDF }
      ]),
      c("EE-SEM5-02", "Power System Analysis", "Per-Unit Impedance, Gauss-Seidel/Newton-Raphson Load Flow, Fault Studies & Swing Stability", "fas fa-bolt", L.P_PSA, "Hadi Saadat / D.P. Kothari, 'Power System Analysis'", [
        ["Single-Line & Per-Unit", "Y-Bus Formation, Base Change & Transformer Phase Shift."],
        ["Load Flow Studies", "Gauss-Seidel, Newton-Raphson & Fast Decoupled Methods."],
        ["Symmetrical & Unsymmetrical Faults", "Z-Bus Short Circuit, Sequence Networks (L-G, L-L, DLG)."],
        ["Power System Stability", "Swing Equation, Equal Area Criterion & Critical Clearing."]
      ], "Poriyaan PSA + LibreTexts", [
        { label: "Poriyaan Power System Analysis", url: L.P_PSA },
        { label: "LibreTexts Electrical Eng", url: L.EEE_LIB },
        { label: "AU R2025 EEE Curriculum PDF", url: L.EEE_PDF }
      ]),
      c("EE-SEM5-03", "Measurements and Instrumentation", "Error Statistics, AC/DC Bridges, Power Analyzers, Transducers & Digital Data Acquisition", "fas fa-gauge-high", L.P_MI, "A.K. Sawhney, 'Electrical & Electronic Measurements'", [
        ["Static & Dynamic Errors", "Accuracy, Precision, Loading Effects & Calibration."],
        ["Bridges & Wattmeters", "Wheatstone, Kelvin, Maxwell, Schering & 3-Phase Power."],
        ["Sensors & Transducers", "LVDT, Strain Gauge, RTD, Thermocouples & Hall Sensors."],
        ["Digital Meters & DAQ", "DMM, DSO Sampling, Instrument Transformers (CT/PT)."]
      ], "Poriyaan M&I + LibreTexts", [
        { label: "Poriyaan M&I AU Notes", url: L.P_MI },
        { label: "LibreTexts Electrical Eng", url: L.EEE_LIB },
        { label: "AU R2025 EEE Curriculum PDF", url: L.EEE_PDF }
      ]),
      c("EE-SEM5-04", "AC Machines Laboratory", "Load/No-Load Induction Motor Circle Diagrams, Alternator Regulation & V-Curve Sync Tests", "fas fa-fan", L.P_EM2, "Anna University R2025 AC Machines Lab Manual", [
        ["Alternator Tests", "OC/SC EMF, ZPF Slip Tests & Synchronization."],
        ["Induction Motor Lab", "No-Load, Blocked Rotor, Brake Load & Star-Delta Starting."]
      ], "Poriyaan EM-II + EEE PDF", [
        { label: "Poriyaan AC Machines Notes", url: L.P_EM2 },
        { label: "AU R2025 EEE Curriculum PDF", url: L.EEE_PDF }
      ]),
      c("EE-SEM5-05", "Control and Instrumentation Laboratory", "PID Closed-Loop Tuning, Bode/Root Locus MATLAB Analysis, Bridges & Sensor Signal Conditioning", "fas fa-sliders", L.T_CTRL, "Anna University R2025 Control & Instrumentation Lab", [
        ["Feedback Control Systems", "Transfer Function Modeling, PID Tuning & DC Servo Control."],
        ["Sensor & Bridge Conditioning", "LVDT/Thermocouple Bridges, Op-Amp Amps & Frequency Plots."]
      ], "TutorialsPoint Control + AU", [
        { label: "TutorialsPoint Control Systems", url: L.T_CTRL },
        { label: "Poriyaan Control Systems Notes", url: L.P_CS },
        { label: "Poriyaan Measurements Notes", url: L.P_MI },
        { label: "AU R2025 EEE Curriculum PDF", url: L.EEE_PDF }
      ])
    ],
    sem6: [
      c("EE-SEM6-01", "Electrical Machine Design", "Magnetic Circuit Constants, Specific Loadings, Stator/Rotor Sizing & Transformer Cooling", "fas fa-drafting-compass", L.EEE_LIB, "A.K. Sawhney, 'A Course in Electrical Machine Design'", [
        ["Magnetic & Thermal Circuits", "B-H Curve MMF Calculation, Heating/Cooling Curves & Insulation."],
        ["DC & Transformer Design", "Output Equation, Core Window Area, Yoke & Cooling Tubes."],
        ["Induction Machine Design", "D2L Sizing, Stator Slots, Squirrel-Cage Rotor Bars & Slip."],
        ["Synchronous Design", "SCR Ratio, Damper Winding & Finite Element CAD Checks."]
      ], "LibreTexts Electrical + AU PDF", [
        { label: "LibreTexts Electrical Eng", url: L.EEE_LIB },
        { label: "Poriyaan AC Machines Ref", url: L.P_EM2 },
        { label: "AU R2025 EEE Curriculum PDF", url: L.EEE_PDF }
      ]),
      c("EE-SEM6-02", "Microprocessors & Microcontrollers", "8085/8086 Architecture, 8051 Timers/Serial Interrupts, ARM Cortex Intro & Motor/LCD Interfacing", "fas fa-microchip", L.P_MPMC, "Muhammad Ali Mazidi, 'The 8051 Microcontroller & Embedded Systems'", [
        ["8085/8086 CPU Core", "ALU, Bus Timings, Addressing Modes & Assembly Routines."],
        ["8051 Microcontroller", "Special Function Registers, Timers, Counters & UART Serial."],
        ["Interrupts & Peripherals", "8255 PPI, 8253 Timer, ADC/DAC & Seven-Segment LCD."],
        ["Power Control Applications", "Stepper/DC Motor PWM Control & Relay Switching."]
      ], "Poriyaan AU Notes + TP", [
        { label: "Poriyaan MPMC AU Notes", url: L.P_MPMC },
        { label: "TutorialsPoint Microprocessor", url: L.T_MP },
        { label: "AU R2025 EEE Curriculum PDF", url: L.EEE_PDF }
      ]),
      c("EE-SEM6-03", "Power System Protection and Switch Gear", "Overcurrent/Distance/Differential Relays, SF6 & Vacuum Circuit Breakers & Arc Quenching", "fas fa-shield-bolt", L.P_PSW, "Badri Ram & D.N. Vishwakarma, 'Power System Protection'", [
        ["Protective Relays", "IDMT Overcurrent, Directional, Mho Distance & Numerical Relays."],
        ["Equipment Protection", "Merz-Price Transformer Differential, Generator & Busbar Schemes."],
        ["Circuit Breakers", "Arc Extinction Physics, Restriking Voltage, SF6, Vacuum & Air-Blast."],
        ["Insulation & Surge Arresters", "Lightning Arresters, Grounding Grids & IEC Standards."]
      ], "Poriyaan Protection + AU PDF", [
        { label: "Poriyaan Protection & Switchgear", url: L.P_PSW },
        { label: "Poriyaan Transmission Notes", url: L.P_TD },
        { label: "AU R2025 EEE Curriculum PDF", url: L.EEE_PDF }
      ]),
      c("EE-SEM6-04", "Introduction to Standards in Electrical Engineering", "IEC/IS/IEEE Power Apparatus Codes, Transformer Testing, Grid Interconnect & Safety Rules", "fas fa-certificate", L.NIST_STD, "IEEE / IEC / BIS Electrical Power Standards Compendium", [
        ["Grid & Apparatus Standards", "IEEE 1547 DER Interconnect, IEC 61850 & IS 2026."],
        ["Safety, Earthing & Audits", "IS 3043 Earthing Codes, Arc-Flash PPE & Harmonics IEEE 519."]
      ], "NIST Power Standards + EEE PDF", [
        { label: "NIST Electrical Standards Portal", url: L.NIST_STD },
        { label: "IETF Networked Grid Protocols", url: L.IETF_STD },
        { label: "AU R2025 EEE Curriculum PDF", url: L.EEE_PDF }
      ]),
      c("EE-SEM6-05", "Power Electronics", "SCR/IGBT/SiC Switches, Phase-Controlled Rectifiers, Buck-Boost Choppers & PWM Inverters", "fas fa-bolt", L.P_PE, "Muhammad H. Rashid, 'Power Electronics: Circuits & Devices'", [
        ["Power Semiconductor Devices", "SCR Turn-On/Commutation, Power MOSFET & IGBT Loss Modeling."],
        ["AC-DC Phase Rectifiers", "Single/Three-Phase Controlled Bridges & Power Factor."],
        ["DC-DC Switched Choppers", "Buck, Boost, Buck-Boost CCM/DCM & Isolated Flyback."],
        ["DC-AC PWM Inverters", "SPWM, SVPWM 3-Phase VSI & Harmonic THD Elimination."]
      ], "Poriyaan AU Notes + TP", [
        { label: "Poriyaan Power Electronics Notes", url: L.P_PE },
        { label: "TutorialsPoint Power Electronics", url: L.T_PE },
        { label: "AU R2025 EEE Curriculum PDF", url: L.EEE_PDF }
      ]),
      c("EE-SEM6-06", "Microprocessors & Microcontrollers Laboratory", "8085/8086 Assembly Programs, 8051 C Programming, Stepper Motor, ADC/DAC & LCD Interfacing", "fas fa-code", L.T_MP, "Anna University R2025 EEE MPMC Lab Manual", [
        ["Assembly & Arithmetic Kits", "16-Bit Arithmetic, Sorting, Code Conversion & Timers."],
        ["Hardware Interfacing", "ADC/DAC Waveform Gen, Keyboard Matrix & Stepper Drive."]
      ], "TutorialsPoint MP + Poriyaan", [
        { label: "TutorialsPoint Microprocessor", url: L.T_MP },
        { label: "Poriyaan MPMC Notes", url: L.P_MPMC },
        { label: "AU R2025 EEE Curriculum PDF", url: L.EEE_PDF }
      ]),
      c("EE-SEM6-07", "Power Electronics Laboratory", "SCR Gate Firing Circuits, Single-Phase Rectifier Waveforms, Buck/Boost Choppers & VSI PWM", "fas fa-plug", L.T_PE, "Anna University R2025 Power Electronics Lab Manual", [
        ["Gate Triggering & Rectifiers", "UJT/RC Triggering, Semi/Full Converters with R/RL Loads."],
        ["Choppers & Inverters", "MOSFET Buck/Boost Choppers, AC Voltage Controller & PWM VSI."]
      ], "TutorialsPoint PE + Poriyaan", [
        { label: "TutorialsPoint Power Electronics", url: L.T_PE },
        { label: "Poriyaan Power Electronics Notes", url: L.P_PE },
        { label: "AU R2025 EEE Curriculum PDF", url: L.EEE_PDF }
      ])
    ]
  },

  MECH: {
    sem5: [
      c("ME-SEM5-01", "Design of Machine Elements", "Combined Stress, Goodman/Soderberg Fatigue, Shafts, Keys, Welded Joints & Helical Springs", "fas fa-gears", L.P_DME, "V.B. Bhandari, 'Design of Machine Elements'", [
        ["Steady & Variable Stresses", "Principal Stresses, Theories of Failure & Goodman Fatigue."],
        ["Shafts & Couplings", "ASME Torsion-Bending Shaft Sizing, Rigid & Flange Couplings."],
        ["Temporary & Permanent Joints", "Bolted Eccentric Loading, Rivets & Transverse/Parallel Welds."],
        ["Springs & Flywheels", "Helical Compression/Leaf Springs & Energy Fluctuation."]
      ], "Poriyaan DME + LibreTexts", [
        { label: "Poriyaan Design Machine Elements", url: L.P_DME },
        { label: "LibreTexts Mechanical Eng", url: L.MECH_LIB },
        { label: "AU R2025 Mech Curriculum PDF", url: L.MECH_PDF }
      ]),
      c("ME-SEM5-02", "Manufacturing Processes – II", "Metal Cutting Mechanics, Merchant Circle, CNC Programming, Grinding & Non-Traditional Machining", "fas fa-industry", L.P_MT, "P.N. Rao, 'Manufacturing Technology Vol. 2'", [
        ["Theory of Metal Cutting", "Orthogonal Cutting, Chip Formation, Taylor Tool Life & Heat."],
        ["Turning, Milling & Grinding", "Turret Lathes, Indexing, Surface Finish & Honing/Lapping."],
        ["Gear & CNC Machining", "Gear Hobbing/Shaping, G-Code/M-Code Turning & Milling."],
        ["Unconventional Machining", "EDM, ECM, Ultrasonic, Laser Beam & Waterjet Cutting."]
      ], "Poriyaan Manufacturing + AU", [
        { label: "Poriyaan Manufacturing Tech Notes", url: L.P_MT },
        { label: "Poriyaan CIM & CNC Notes", url: L.P_CIM },
        { label: "AU R2025 Mech Curriculum PDF", url: L.MECH_PDF }
      ]),
      c("ME-SEM5-03", "Thermal Engineering – II", "Steam Nozzles, Impulse/Reaction Turbines, Multi-Stage Compressors & Refrigeration Cycles", "fas fa-fire", L.P_TE, "R.K. Rajput / P.K. Nag, 'Thermal Engineering'", [
        ["Steam Nozzles", "Convergent-Divergent Critical Pressure & Supersaturated Flow."],
        ["Steam Turbines", "Velocity/Pressure Compounding, Parsons Reaction Blading."],
        ["Gas Compressors", "Reciprocating Staging, Intercooling, Centrifugal & Axial Flow."],
        ["Refrigeration & Psychrometry", "VCRS, Bell-Coleman, Cooling Towers & HVAC Dehumidification."]
      ], "Poriyaan Thermal + LibreTexts", [
        { label: "Poriyaan Thermal Engineering", url: L.P_TE },
        { label: "LibreTexts Mechanical Eng", url: L.MECH_LIB },
        { label: "AU R2025 Mech Curriculum PDF", url: L.MECH_PDF }
      ]),
      c("ME-SEM5-04", "Measurements and Instrumentation", "Limits/Fits/GD&T, Comparators, Coordinate Measuring Machines (CMM), Laser & Sensor DAQ", "fas fa-ruler-combined", L.P_MM, "R.K. Jain, 'Engineering Metrology'", [
        ["Metrology Standards & Fits", "Line/End Standards, Taylor's Limit Gauges & Slip Gauges."],
        ["Optical & Precision Tools", "Autocollimators, Interferometry, Surface Roughness Ra."],
        ["Coordinate & Form Tests", "Gear Tooth Vernier, Thread Pitch & Bridge-Type CMM."],
        ["Force, Torque & Temp DAQ", "Dynamometers, Load Cells, Optical Pyrometers & PLC Sensors."]
      ], "Poriyaan Metrology + AU", [
        { label: "Poriyaan Metrology & Measurements", url: L.P_MM },
        { label: "LibreTexts Mechanical Eng", url: L.MECH_LIB },
        { label: "AU R2025 Mech Curriculum PDF", url: L.MECH_PDF }
      ])
    ],
    sem6: [
      c("ME-SEM6-01", "Design of Transmission Systems", "Flat/V-Belts, Roller Chains, Spur/Helical/Bevel/Worm Gear Tooth Stress & Gearbox Kinematics", "fas fa-cog", L.MECH_LIB, "T.J. Prabhu / V.B. Bhandari, 'Design of Transmission Systems'", [
        ["Flexible Drives", "Belt Tension Ratios, Centrifugal Stress, V-Belts & Chains."],
        ["Spur & Helical Gears", "Lewis Beam Strength, Buckingham Dynamic & Wear Loads."],
        ["Bevel & Worm Gearing", "Virtual Teeth, Thermal Dissipation & Crossed Helicals."],
        ["Multi-Speed Gearboxes", "Ray Diagrams, Structural Formulae & Friction Clutches."]
      ], "LibreTexts Mechanical + DME", [
        { label: "LibreTexts Mechanical Eng", url: L.MECH_LIB },
        { label: "Poriyaan Design Machine Elements", url: L.P_DME },
        { label: "AU R2025 Mech Curriculum PDF", url: L.MECH_PDF }
      ]),
      c("ME-SEM6-02", "Heat and Mass Transfer", "1D/2D Steady Conduction, Fins, Convection Nusselt Correlations, Heat Exchangers & Radiation", "fas fa-temperature-high", L.P_HMT, "J.P. Holman / C.P. Kothandaraman, 'Heat & Mass Transfer'", [
        ["Conduction & Extended Fins", "Fourier Law, Critical Radius of Insulation & Lumped Transient."],
        ["Convection Heat Transfer", "Boundary Layers, Reynolds/Prandtl/Nusselt Forced & Free Flow."],
        ["Phase Change & Exchangers", "Boiling/Condensation, LMTD & Effectiveness-NTU Methods."],
        ["Radiation & Mass Diffusion", "Planck/Stefan-Boltzmann Shields & Fick's Diffusion Law."]
      ], "Poriyaan HMT + LibreTexts", [
        { label: "Poriyaan Heat & Mass Transfer", url: L.P_HMT },
        { label: "LibreTexts Mechanical Eng", url: L.MECH_LIB },
        { label: "AU R2025 Mech Curriculum PDF", url: L.MECH_PDF }
      ]),
      c("ME-SEM6-03", "FEM applications in Mechanical Engineering", "1D Bar/Beam Stiffness, 2D Constant Strain Triangles, Isoparametric Quadrature & Thermal FEA", "fas fa-cubes", L.G_FEM, "Chandrupatla & Belegundu, 'Introduction to Finite Elements'", [
        ["Variational & Weighted Methods", "Rayleigh-Ritz Potential Energy & Galerkin Residuals."],
        ["1D Bar, Truss & Beam", "Global Stiffness Assembly, Penalty BCs & Node Reactions."],
        ["2D CST & Axisymmetric", "Plane Stress/Strain Elasticity Matrices & Jacobian."],
        ["Modal & Heat Transfer FEA", "Gauss Quadrature, Natural Frequencies & 1D/2D Conduction."]
      ], "GFG Boundary Value & LibreTexts", [
        { label: "GFG Finite Element / BVP Guide", url: L.G_FEM },
        { label: "LibreTexts Mechanical Eng", url: L.MECH_LIB },
        { label: "AU R2025 Mech Curriculum PDF", url: L.MECH_PDF }
      ]),
      c("ME-SEM6-04", "Power Generation Technologies", "Coal Rankine Plants, Gas-Steam Combined Cycles, Hydro/Nuclear & Solar/Wind Renewable Grids", "fas fa-solar-panel", L.T_RE, "P.K. Nag, 'Power Plant Engineering'", [
        ["Thermal & Combined Cycle", "FBC Boilers, Pulverized Coal, Gas Turbines & IGCC."],
        ["Nuclear & Hydro Power", "PWR/BWR Reactors, Pelton/Francis/Kaplan Pumped Storage."],
        ["Solar, Wind & Economics", "CSP/PV Arrays, Wind Aerodynamics & Load Factor Tariffs."]
      ], "TutorialsPoint Renewable + AU", [
        { label: "TutorialsPoint Renewable Energy", url: L.T_RE },
        { label: "Poriyaan Thermal Notes", url: L.P_TE },
        { label: "AU R2025 Mech Curriculum PDF", url: L.MECH_PDF }
      ]),
      c("ME-SEM6-05", "Computer Aided Modelling Laboratory", "Parametric 3D Part Sketching, Exploded Assemblies, GD&T Drafting & Basic FEA Verification", "fas fa-drafting-compass", L.T_CAD, "Anna University R2025 Mech CAD Modelling Manual", [
        ["3D Solid Modeling", "Revolved Shafts, Gear Blanks, Housing Castings & Fillets."],
        ["Assemblies & Drawings", "Screw Jack/Knuckle Joint Mates, BOM & GD&T Blueprints."]
      ], "TutorialsPoint Graphics + AU", [
        { label: "TutorialsPoint CAD & Graphics", url: L.T_CAD },
        { label: "AU R2025 Mech Curriculum PDF", url: L.MECH_PDF }
      ])
    ]
  },

  AUTO: {
    sem5: [
      c("AU-SEM5-01", "Automotive Powertrains", "Diaphragm Clutches, Synchromesh Gearboxes, CVT/DCT, EV Single-Speed Drives & HEV Architecture", "fas fa-car", L.MECH_LIB, "Kirpal Singh, 'Automobile Engineering Vol. 2'", [
        ["Clutches & Fluid Coupling", "Single/Multi-Plate Clutches, Diaphragm Springs & Dampers."],
        ["Manual & Auto Transmissions", "Constant/Synchromesh Gearsets, Planetary & Dual-Clutch DCT."],
        ["EV & Hybrid Drivetrains", "Series, Parallel, Power-Split HEV & BEV Reduction Boxes."],
        ["Drive Shafts & Differentials", "CV Joints, Epicyclic Rear Axles & Torque Vectoring."]
      ], "LibreTexts Mechanical + AU", [
        { label: "LibreTexts Mechanical Eng", url: L.MECH_LIB },
        { label: "AU R2025 Auto Curriculum PDF", url: L.AUTO_PDF }
      ]),
      c("AU-SEM5-02", "Vehicle Body Engineering", "Aerodynamic Drag Optimization, Car/Bus Crash Structures, Ergonomics H-Point & NVH Comfort", "fas fa-car-side", L.MECH_LIB, "J. Fenton, 'Handbook of Automotive Body Construction & Design'", [
        ["Body Typology & Ergonomics", "H-Point Visibility, Crumple Zones & Pedestrian Safety."],
        ["Vehicle Aerodynamics", "Drag/Lift Coefficients, Underbody Diffusers & Wind Tunnels."],
        ["Bus & Commercial Framing", "Integral Monocoque vs Ladder Chassis & Rollover Compliance."],
        ["Lightweight Composites & NVH", "AHSS Steels, Aluminum, CFRP & Cabin Acoustic Damping."]
      ], "LibreTexts Mechanical + AU", [
        { label: "LibreTexts Mechanical Eng", url: L.MECH_LIB },
        { label: "AU R2025 Auto Curriculum PDF", url: L.AUTO_PDF }
      ]),
      c("AU-SEM5-03", "Automotive Electrical and Electronics", "Starter/Alternators, BMS Battery Packs, ECU Fuel/Ignition Maps, CAN Bus & ADAS Sensors", "fas fa-bolt", L.P_MECH_IOT, "William B. Ribbens, 'Understanding Automotive Electronics'", [
        ["Charging & Starting", "AGM/Li-Ion Aux Systems, Brushless Alternators & Solenoids."],
        ["Engine ECU Control", "MAF, Lambda O2, Knock Sensors & MPFI/CRDI Fuel Injection."],
        ["EV Power & BMS", "Cell Voltage/Temp Balancing, Traction Inverters & DC-DC."],
        ["CAN Bus & ADAS", "CAN-FD Frames, ABS/ESP Stability, Radar & LiDAR Intro."]
      ], "Poriyaan Mechatronics + TP", [
        { label: "Poriyaan Mechatronics & IoT", url: L.P_MECH_IOT },
        { label: "TutorialsPoint Embedded/ECU", url: L.T_EMB },
        { label: "AU R2025 Auto Curriculum PDF", url: L.AUTO_PDF }
      ]),
      c("AU-SEM5-04", "Measurements and Instrumentation", "Precision Metrology Gauges, Engine Chassis Dynamometers, Emission Analyzers & DAQ Systems", "fas fa-gauge-high", L.P_MM, "R.K. Jain & Automotive Instrumentation Standards", [
        ["Metrology & Wheel Alignment", "Slip Gauges, Comparators & Laser Camber/Caster Checks."],
        ["Dynamometers & Torque", "Hydraulic/Eddy-Current Brake Dyno & Indicated Mean Pressure."],
        ["Emission & Vibration DAQ", "NDIR Exhaust Gas Analyzers, Knock Accelerometers & DAQ."]
      ], "Poriyaan M&I + Auto PDF", [
        { label: "Poriyaan Metrology & Measurements", url: L.P_MM },
        { label: "Poriyaan EEE Measurements", url: L.P_MI },
        { label: "AU R2025 Auto Curriculum PDF", url: L.AUTO_PDF }
      ])
    ],
    sem6: [
      c("AU-SEM6-01", "Automotive Transmission Design", "Tractive Effort Ratio Progression, Epicyclic Gearsets, Hydrodynamic Torque Converter & e-Axles", "fas fa-gears", L.MECH_LIB, "Harald Naunheimer, 'Automotive Transmissions'", [
        ["Gear Ratio Synthesis", "Rolling/Grade Resistance, Max Speed & Step Ratio Matching."],
        ["Torque Converters", "Pump, Turbine, Stator Blade Angles & Lock-Up Clutch."],
        ["Planetary Gearboxes", "Wilson, Simpson & Ravigneaux Gear Trains & Hydraulic Valves."],
        ["EV e-Axle Reduction", "High-RPM Helical Pinion Sizing & Integrated e-Motor Cooling."]
      ], "LibreTexts Mechanical + AU", [
        { label: "LibreTexts Mechanical Eng", url: L.MECH_LIB },
        { label: "Poriyaan DME Reference", url: L.P_DME },
        { label: "AU R2025 Auto Curriculum PDF", url: L.AUTO_PDF }
      ]),
      c("AU-SEM6-02", "Vehicle Dynamics", "Tire Slip Cornering Forces, Quarter-Car Ride Isolation, Understeer Gradient & ABS Braking", "fas fa-road", L.MECH_LIB, "Thomas D. Gillespie, 'Fundamentals of Vehicle Dynamics'", [
        ["Acceleration & Braking", "Dynamic Axle Load Transfer, Braking Efficiency & ABS Control."],
        ["Tire Mechanics", "Cornering Stiffness, Aligning Torque & Pacejka Magic Formula."],
        ["Suspension Ride Modes", "Quarter/Half-Car Bounce-Pitch, Damping Ratio & Comfort."],
        ["Steady-State Handling", "Understeer/Oversteer Gradients, Yaw Stability & Rollover."]
      ], "LibreTexts Mechanical + AU", [
        { label: "LibreTexts Mechanical Eng", url: L.MECH_LIB },
        { label: "AU R2025 Auto Curriculum PDF", url: L.AUTO_PDF }
      ]),
      c("AU-SEM6-03", "Finite Element Methods", "1D Truss/Beam Stiffness, 2D Shell Elements, BIW Chassis Modal Stiffness & Impact Overview", "fas fa-cubes", L.G_FEM, "Chandrupatla, 'Introduction to Finite Elements in Engineering'", [
        ["Matrix Stiffness Foundations", "Potential Energy Assembly, 1D Bars & Structural Trusses."],
        ["2D Shell & BIW Elements", "Triangular/Quad Plate Bending, Torsional Stiffness & Modal."],
        ["Crash & Thermal Intro", "Non-Linear Explicit Impact Overview & Brake Disc Thermal."]
      ], "GFG Finite Element + Auto PDF", [
        { label: "GFG Finite Element / BVP Guide", url: L.G_FEM },
        { label: "LibreTexts Mechanical Eng", url: L.MECH_LIB },
        { label: "AU R2025 Auto Curriculum PDF", url: L.AUTO_PDF }
      ]),
      c("AU-SEM6-04", "Engine Testing and Troubleshooting Laboratory", "Morse/Retardation Dyno Tests, Heat Balance Sheet, Exhaust Gas Analyzers & OBD-II Diagnostics", "fas fa-wrench", L.P_TE, "Anna University R2025 Automobile Lab Manual", [
        ["Engine Dyno & Heat Balance", "Brake Power, Friction Power Morse Test & SFC Maps."],
        ["OBD-II & Emission Tuning", "DTC Fault Scanning, Live Fuel Trim Logs & 5-Gas Analyzer."]
      ], "Poriyaan Thermal + Auto PDF", [
        { label: "Poriyaan Thermal Reference", url: L.P_TE },
        { label: "AU R2025 Auto Curriculum PDF", url: L.AUTO_PDF }
      ])
    ]
  },

  CIVIL: {
    sem5: [
      c("CE-SEM5-01", "Structural Analysis - I", "Slope-Deflection Method, Moment Distribution, Moving Load Influence Lines & Three-Hinged Arches", "fas fa-bridge", L.P_SA1, "R. Vaidyanathan & P. Perumal, 'Structural Analysis'", [
        ["Indeterminate Energy Theorems", "Consistent Deformation, Castigliano's & Pin-Jointed Trusses."],
        ["Slope-Deflection & Moment Dist.", "Continuous Beams, Sway Portal Frames & Carry-Over Factors."],
        ["Influence Line Diagrams", "Shear/BM Envelope Curves & Muller-Breslau Principle."],
        ["Arches & Suspension Cables", "Two/Three-Hinged Parabolic Arches & Stiffening Girders."]
      ], "Poriyaan SA-I + LibreTexts", [
        { label: "Poriyaan Structural Analysis I", url: L.P_SA1 },
        { label: "LibreTexts Civil Engineering", url: L.CIV_LIB },
        { label: "AU R2025 Civil Curriculum PDF", url: L.CIVIL_PDF }
      ]),
      c("CE-SEM5-02", "Foundation Engineering", "Borehole SPT Soil Exploration, Terzaghi Shallow Bearing Capacity, Rafts & Pile Groups", "fas fa-layer-group", L.P_FE, "K.R. Arora / B.M. Das, 'Principles of Foundation Engineering'", [
        ["Subsurface Exploration", "Trial Pits, Boreholes, SPT Correction & Cone Penetration."],
        ["Shallow Foundations", "Terzaghi/IS 6403 Bearing Capacity, Elastic & Consolidation Settlement."],
        ["Isolated, Combined & Raft", "Strap Footings, Rigid Mat/Raft Pressure Distribution."],
        ["Deep Pile & Earth Pressure", "Pile Group Efficiency, Negative Skin Friction & Sheet Piles."]
      ], "Poriyaan Foundation + LibreTexts", [
        { label: "Poriyaan Foundation Engineering", url: L.P_FE },
        { label: "LibreTexts Civil Engineering", url: L.CIV_LIB },
        { label: "AU R2025 Civil Curriculum PDF", url: L.CIVIL_PDF }
      ]),
      c("CE-SEM5-03", "Wastewater Engineering", "Sewer Design, BOD/COD Kinetics, Activated Sludge Reactors, Anaerobic Digesters & Reuse", "fas fa-water", L.P_WW, "S.K. Garg, 'Sewage Disposal and Air Pollution Engineering'", [
        ["Sewerage & Characteristics", "Self-Cleansing Velocity, Storm Sewers & Appurtenances."],
        ["Primary Wastewater Ops", "Grit Chambers, Screens, Equalization & Primary Settling."],
        ["Biological Treatment", "Activated Sludge ASP, Trickling Filters, UASB & SBR."],
        ["Sludge & Zero Discharge", "Anaerobic Biogas Digesters, Dewatering & Effluent Standards."]
      ], "Poriyaan Wastewater + LibreTexts", [
        { label: "Poriyaan Wastewater Engineering", url: L.P_WW },
        { label: "LibreTexts Civil Engineering", url: L.CIV_LIB },
        { label: "AU R2025 Civil Curriculum PDF", url: L.CIVIL_PDF }
      ]),
      c("CE-SEM5-04", "Design of Concrete Structures", "IS 456 Retaining Walls, Underground/Overhead Liquid Water Tanks, Staircases & Yield Line", "fas fa-building", L.P_RC, "Pillai & Menon / Varghese, 'Advanced Reinforced Concrete Design'", [
        ["Cantilever & Counterfort Walls", "Earth Pressure Sliding/Overturning Stability & Stem Steel."],
        ["IS 3370 Liquid Retaining Tanks", "Circular/Rectangular Underground & Intze Overhead Tanks."],
        ["Staircases & Flat Slabs", "Dog-Legged/Open-Well Staircases, Drop Panels & Capitals."],
        ["Yield Line & Prestressed Intro", "Equilibrium/Virtual Work Slab Analysis & Post-Tensioned Beams."]
      ], "Poriyaan Concrete Design", [
        { label: "Poriyaan RC Concrete Design", url: L.P_RC },
        { label: "LibreTexts Civil Engineering", url: L.CIV_LIB },
        { label: "AU R2025 Civil Curriculum PDF", url: L.CIVIL_PDF }
      ]),
      c("CE-SEM5-05", "Water and Wastewater Engineering Laboratory", "pH, Turbidity, Jar Test Coagulation, Dissolved Oxygen, BOD5, COD & Residual Chlorine Tests", "fas fa-flask", L.P_WW, "Anna University R2025 Environmental Eng Lab Manual", [
        ["Drinking Water Quality", "pH, Electrical Conductivity, Hardness, Chlorides & Jar Test."],
        ["Wastewater Load Tests", "Winkler DO, BOD5 Incubation, Reflux COD & Settleable Solids."]
      ], "Poriyaan Wastewater + AU PDF", [
        { label: "Poriyaan Water & Wastewater", url: L.P_WW },
        { label: "AU R2025 Civil Curriculum PDF", url: L.CIVIL_PDF }
      ]),
      c("CE-SEM5-06", "Soil Mechanics Laboratory", "Grain Size Sieve Analysis, Atterberg Limits, Proctor Compaction, Triaxial Shear & Consolidation", "fas fa-vial", L.P_FE, "Anna University R2025 Soil Mechanics Lab Manual", [
        ["Index & Compaction Tests", "Hydrometer/Sieve, Liquid/Plastic Limit & Standard Proctor."],
        ["Shear & Consolidation", "Direct Shear, Unconfined Compression (UCC) & Permeability."]
      ], "Poriyaan Foundation + AU PDF", [
        { label: "Poriyaan Foundation & Soil", url: L.P_FE },
        { label: "AU R2025 Civil Curriculum PDF", url: L.CIVIL_PDF }
      ])
    ],
    sem6: [
      c("CE-SEM6-01", "Structural Analysis - II", "Flexibility & Stiffness Matrix Methods, Multi-Storey Portal Approximate Analysis & FEA Beams", "fas fa-bridge", L.P_SA2, "Devdas Menon, 'Advanced Structural Analysis'", [
        ["Matrix Flexibility Method", "Redundant Selection, Compatibility & Thermal Load Effects."],
        ["Matrix Stiffness Method", "Global Stiffness Assembly for Continuous Beams & Frames."],
        ["Approximate Lateral Analysis", "Portal & Cantilever Methods for Wind/Seismic Frames."],
        ["Plastic & FEA Beam Intro", "Shape Factor, Collapse Load & Cable-Stayed Elements."]
      ], "Poriyaan SA-II + LibreTexts", [
        { label: "Poriyaan Structural Analysis II", url: L.P_SA2 },
        { label: "LibreTexts Civil Engineering", url: L.CIV_LIB },
        { label: "AU R2025 Civil Curriculum PDF", url: L.CIVIL_PDF }
      ]),
      c("CE-SEM6-02", "Design of Steel Structures", "IS 800 Limit State Bolted/Welded Connections, Tension/Compression Columns & Plate Girders", "fas fa-cubes", L.P_STEEL, "N. Subramanian, 'Design of Steel Structures'", [
        ["Connections (IS 800)", "HSFG Bolts, Bearing Bolts & Concentric/Eccentric Fillet Welds."],
        ["Tension Members", "Net Area Rupture, Block Shear & Gusset Plate Detailing."],
        ["Columns & Column Bases", "Buckling Curves, Laced/Battened Columns & Gusseted Bases."],
        ["Beams & Roof Trusses", "Lateral Torsional Buckling, Welded Plate Girder & Purlins."]
      ], "Poriyaan Steel + LibreTexts", [
        { label: "Poriyaan Steel Structural Elements", url: L.P_STEEL },
        { label: "LibreTexts Civil Engineering", url: L.CIV_LIB },
        { label: "AU R2025 Civil Curriculum PDF", url: L.CIVIL_PDF }
      ]),
      c("CE-SEM6-03", "Railways, Airports and Harbour Engineering", "Permanent Way Track Design, Runway Wind Rose Orientation, Taxiways & Coastal Breakwaters", "fas fa-plane", L.CIV_LIB, "S.C. Saxena & S.P. Arora / R. Srinivasan", [
        ["Railway Track Geometry", "Broad/Standard Gauges, Coning, Cant, Switches & Signalling."],
        ["Airport Engineering", "ICAO Runway Length Corrections, Wind Rose & Lighting Aids."],
        ["Harbour & Coastal Works", "Tides, Wave Forces, Rubble Mound Breakwaters & Dry Docks."]
      ], "LibreTexts Civil + AU PDF", [
        { label: "LibreTexts Civil Engineering", url: L.CIV_LIB },
        { label: "AU R2025 Civil Curriculum PDF", url: L.CIVIL_PDF }
      ]),
      c("CE-SEM6-04", "Project Management", "CPM/PERT Network Scheduling, Time-Cost Crashing, Resource Leveling, Earned Value & Contracts", "fas fa-diagram-project", L.G_PM, "K.K. Chitkara, 'Construction Project Management'", [
        ["Planning & Work Breakdown", "WBS, Bar Charts, Precedence Diagrams & Milestone Tracking."],
        ["CPM & PERT Scheduling", "Float Calculations, Beta Time Estimates & Cost Crashing."],
        ["Site Economics & Safety", "Resource Leveling, Earned Value (EVM), Tenders & ISO Safety."]
      ], "GFG Project Mgmt + AU PDF", [
        { label: "GeeksforGeeks Project Management", url: L.G_PM },
        { label: "AU R2025 Civil Curriculum PDF", url: L.CIVIL_PDF }
      ]),
      c("CE-SEM6-05", "Building and Structural Drawing Laboratory", "AutoCAD RC Retaining Walls, Overhead Water Tanks, Steel Roof Truss & Plate Girder Drawings", "fas fa-drafting-compass", L.T_CAD, "Anna University R2025 Civil Structural Drawing Lab Manual", [
        ["RCC Detailing CAD", "Bar Bending Schedules, Dog-Legged Stair & Counterfort Walls."],
        ["Steel Connection Drawings", "Built-Up Columns, Truss Gusset Joints & Bridge Plate Girders."]
      ], "TutorialsPoint CAD + Poriyaan", [
        { label: "TutorialsPoint CAD & Drafting", url: L.T_CAD },
        { label: "Poriyaan Steel Structures Ref", url: L.P_STEEL },
        { label: "AU R2025 Civil Curriculum PDF", url: L.CIVIL_PDF }
      ]),
      c("CE-SEM6-06", "Summer Internship", "Structural / Site Construction Survey Training Logbook, Field Report & Presentation", "fas fa-briefcase", L.CIV_LIB, "Anna University R2025 Civil Internship Guidelines", [
        ["Field Site Exposure", "Construction Supervision, Survey Data & Soil Lab Observations."],
        ["Technical Report & Viva", "Internship Summary, Drawings & Faculty Defense."]
      ], "LibreTexts Civil + AU PDF", [
        { label: "LibreTexts Civil Engineering", url: L.CIV_LIB },
        { label: "AU R2025 Civil Curriculum PDF", url: L.CIVIL_PDF }
      ])
    ]
  }
};

function renderSubjects() {
  container.innerHTML = "";

  const deptData = subjectData[currentDepartment];
  if (!deptData || !deptData[currentSemester]) {
    container.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding:40px; color:rgba(255,255,255,0.7);">No 3rd-year R2025 subjects found for ${currentDepartment} ${currentSemester.toUpperCase()}.</div>`;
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
    container.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding:40px; color:rgba(255,255,255,0.7); font-size:17px;"><i class="fas fa-search" style="font-size:28px; margin-bottom:12px; display:block; color:#38bdf8;"></i>No 3rd-year R2025 subjects match "${search.value}".</div>`;
  } else {
    filtered.forEach((subject, idx) => {
      const originalIndex = subjects.indexOf(subject);
      const themeCls = TY_THEMES[idx % TY_THEMES.length];
      const isDone = window.isAcadSubjectDone ? window.isAcadSubjectDone(TY_STORAGE_KEY, currentDepartment, currentSemester, subject.title) : false;
      const artHtml = window.getAcademicSubjectSvg ? window.getAcademicSubjectSvg(subject.title + " " + subject.desc, idx) : `<i class="${subject.icon}"></i>`;
      const safeTitle = subject.title.replace(/'/g, "\\'");

      container.innerHTML += `
        <article class="acad-subject-card ${themeCls}" style="animation-delay:${idx * 0.04}s">
          <div class="acad-card-sheen"></div>
          <button type="button" class="card-done-pill ${isDone ? "completed" : ""}" onclick="event.stopPropagation(); markThirdYearDone('${safeTitle}')">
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
    window.updateAcadProgressWidget(TY_STORAGE_KEY, subjects, currentDepartment, currentSemester, renderSubjects);
  }
}

function markThirdYearDone(title) {
  if (window.toggleAcadSubjectDone) {
    window.toggleAcadSubjectDone(TY_STORAGE_KEY, currentDepartment, currentSemester, title, renderSubjects);
  }
}

function openThirdYearProgressSummary() {
  const deptData = subjectData[currentDepartment];
  const subjects = (deptData && deptData[currentSemester]) || [];
  let doneCount = 0;
  const rows = subjects.map((s) => {
    const done = window.isAcadSubjectDone ? window.isAcadSubjectDone(TY_STORAGE_KEY, currentDepartment, currentSemester, s.title) : false;
    if (done) doneCount++;
    return `<div class="unit-card" style="display:flex;justify-content:space-between;align-items:center;">
      <span><strong style="color:#38bdf8;">${s.code || ""}</strong> &bull; ${s.title}</span>
      <span style="color:${done ? "#4ade80" : "#94a3b8"};font-weight:700;">${done ? "✓ Completed" : "In Queue"}</span>
    </div>`;
  }).join("");
  document.getElementById("modalDeptTag").innerHTML = `<i class="fas fa-chart-pie"></i> ${currentDepartment} &bull; R2025 &bull; ${currentSemester.toUpperCase()}`;
  document.getElementById("modalSubjectTitle").textContent = `${doneCount} / ${subjects.length} Subjects Completed`;
  document.getElementById("modalSubjectDesc").textContent = "Anna University Regulation 2025 3rd Year Course Progress.";
  document.getElementById("modalUnitsContent").innerHTML = rows;
  document.getElementById("modalLaunchBtn").onclick = () => closeSyllabusModal();
  document.getElementById("syllabusModal").classList.add("active");
}

function openSubject(page, title) {
  if (!page) return;
  if (title && window.isAcadSubjectDone && !window.isAcadSubjectDone(TY_STORAGE_KEY, currentDepartment, currentSemester, title)) {
    window.toggleAcadSubjectDone(TY_STORAGE_KEY, currentDepartment, currentSemester, title, renderSubjects);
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

sem5Btn.addEventListener("click", () => {
  currentSemester = "sem5";
  sem5Btn.classList.add("active");
  sem6Btn.classList.remove("active");
  renderSubjects();
});

sem6Btn.addEventListener("click", () => {
  currentSemester = "sem6";
  sem6Btn.classList.add("active");
  sem5Btn.classList.remove("active");
  renderSubjects();
});

search.addEventListener("input", renderSubjects);
search.addEventListener("keyup", renderSubjects);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeSyllabusModal();
  }
});

if (window.initAcadTheme) window.initAcadTheme();
if (window.initAcadParticles) window.initAcadParticles();
renderSubjects();
