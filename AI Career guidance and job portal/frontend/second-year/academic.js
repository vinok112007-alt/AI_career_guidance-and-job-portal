/* =====================================================================
   2ND YEAR ANNA UNIVERSITY REGULATION 2025 SUBJECTS ENGINE (academic.js)
   Official R2025 Curriculum (Semester 3 & Semester 4) across:
   IT, CSE, AIDS, DS, ECE, EEE, MECH, AUTO, CIVIL
   Verified HTTP-200 Poriyaan R2025 Notes & Official AU CAC Links
   ===================================================================== */

let currentDepartment = "IT";
let currentSemester = "sem3";
let activeModalSubject = null;

const department = document.getElementById("department");
const sem3Btn = document.getElementById("sem3Btn");
const sem4Btn = document.getElementById("sem4Btn");
const search = document.getElementById("search");
const container = document.getElementById("subjectsContainer");

const SY_STORAGE_KEY = "acadProgress.secondYear.v1";
const SY_THEMES = ["theme-grad-blue", "theme-grad-purple", "theme-grad-teal", "theme-grad-amber"];

// Verified HTTP-200 Anna University R2025 Poriyaan Notes & Official Fallbacks
const R25_SEM34_NOTES = {
  // CS / IT / AIDS / DS
  MA25C14: "https://www.poriyaan.in/paper/discrete-mathematics-187/",
  CW25201: "https://www.poriyaan.in/paper/computer-organization-and-architecture-193/",
  CS25C08: "https://www.poriyaan.in/paper/data-structures-188/",
  CS25C07: "https://www.poriyaan.in/paper/object-oriented-programming--oops--142/",
  IT25301: "https://www.poriyaan.in/paper/web-technologies-195/",
  CS25C11: "https://www.poriyaan.in/paper/operating-systems-189/",
  CS25C10: "https://www.poriyaan.in/paper/object-oriented-software-engineering-191/",
  CS25C09: "https://www.poriyaan.in/paper/java-programming-190/",
  AD25C01: "https://www.poriyaan.in/paper/exploratory-data-analysis-192/",
  MA25C13: "https://www.poriyaan.in/paper/probability-and-statistics-198/",
  IT25401: "https://www.poriyaan.in/paper/standards-in-information-technology-243/",
  CS25C13: "https://www.poriyaan.in/paper/database-management-systems-234/",
  CS25C12: "https://www.poriyaan.in/paper/algorithms-235/",
  CS25C14: "https://www.poriyaan.in/paper/theory-of-computation-238/",
  CS25C15: "https://www.poriyaan.in/paper/standards-in-computer-science-236/",
  CS25C18: "https://www.poriyaan.in/paper/compiler-design-239/",
  AD25201: "https://www.poriyaan.in/paper/python-for-data-science-143/",
  AD25401: "https://www.poriyaan.in/paper/artificial-intelligence-essentials-240/",
  AD25402: "https://www.poriyaan.in/paper/data-privacy-and-security-241/",
  AD25403: "https://www.poriyaan.in/paper/standards-in-artificial-intelligence-242/",
  EN25C03: "https://www.poriyaan.in/paper/english-communication-skills-laboratory-i-196/",
  EN25C04: "https://www.poriyaan.in/paper/english-communication-skills-laboratory-ii-244/",
  SDC_1: "https://www.poriyaan.in/paper/skill-development-course-i-197/",
  SDC_2: "https://www.poriyaan.in/paper/skill-development-course-ii-245/",

  // ECE
  MA25C11: "https://www.poriyaan.in/paper/probability--statistical-and-random-processes-165/",
  EC25C04: "https://www.poriyaan.in/paper/signals-and-systems-166/",
  EC25C05: "https://www.poriyaan.in/paper/electronic-circuits-and-analysis-167/",
  EC25C06: "https://www.poriyaan.in/paper/electro-magnetic-fields-and-transmission-lines-168/",
  EC25C07: "https://www.poriyaan.in/paper/digital-system-design-169/",
  EC25C08: "https://www.poriyaan.in/paper/digital-system-design-laboratory-170/",
  EC25C09: "https://www.poriyaan.in/paper/electronic-circuits-laboratory-171/",
  EC25C10: "https://www.poriyaan.in/paper/microcontroller-and-peripheral-interfacing-206/",
  EC25C11: "https://www.poriyaan.in/paper/analog-and-digital-communication-207/",
  EC25C12: "https://www.poriyaan.in/paper/control-systems-208/",
  EC25401: "https://www.poriyaan.in/paper/artificial-intelligence-and-machine-learning-209/",
  EC25C13: "https://www.poriyaan.in/paper/analog-and-digital-communication-laboratory-210/",
  EC25C14: "https://www.poriyaan.in/paper/microcontroller-and-peripheral-interfacing-laboratory-211/",

  // EEE
  MA25C10: "https://www.poriyaan.in/paper/matrices-for-engineers-158/",
  EE25C10: "https://www.poriyaan.in/paper/electromagnetic-theory-159/",
  EE25301: "https://www.poriyaan.in/paper/digital-electronics-160/",
  EE25302: "https://www.poriyaan.in/paper/electric-circuit-analysis-161/",
  EE25C05: "https://www.poriyaan.in/paper/electronic-devices-and-circuits-162/",
  EE25303: "https://www.poriyaan.in/paper/electric-circuit-laboratory-163/",
  EE25C06: "https://www.poriyaan.in/paper/electronics-laboratory-164/",
  EE25401: "https://www.poriyaan.in/paper/transmission-and-distribution-199/",
  EE25C07: "https://www.poriyaan.in/paper/control-systems-200/",
  EE25C08: "https://www.poriyaan.in/paper/applied-data-science-201/",
  EE25402: "https://www.poriyaan.in/paper/dc-machines-and-transformers-202/",
  EE25C09: "https://www.poriyaan.in/paper/linear-integrated-circuits-203/",
  EE25403: "https://www.poriyaan.in/paper/dc-machines-and-transformers-laboratory-204/",
  EE25404: "https://www.poriyaan.in/paper/linear-integrated-circuits-laboratory-205/",

  // MECH & AUTO
  MA25C09: "https://www.poriyaan.in/paper/computational-differential-equations-172/",
  ME25C07: "https://www.poriyaan.in/paper/applied-engineering-mechanics-176/",
  ME25301: "https://www.poriyaan.in/paper/engineering-thermodynamics-177/",
  CE25C11: "https://www.poriyaan.in/paper/strength-of-materials-178/",
  ME25C08: "https://www.poriyaan.in/paper/metallurgy-and-materials-science-179/",
  EC25C17: "https://www.poriyaan.in/paper/embedded-systems-180/",
  CS25C16: "https://www.poriyaan.in/paper/applied-data-science-213/",
  ME25C09: "https://www.poriyaan.in/paper/kinematics-and-dynamics-of-machines-214/",
  CE25C12: "https://www.poriyaan.in/paper/fluid-mechanics-and-machinery-215/",
  ME25401: "https://www.poriyaan.in/paper/thermal-engineering-i-216/",
  ME25402: "https://www.poriyaan.in/paper/manufacturing-processes-i-217/",
  ME25C10: "https://www.poriyaan.in/paper/standards-in-mechanical-engineering-218/",
  AU_PDF: "https://cac.annauniv.edu/aidetails/afug_2025_fu/Mech/B.E.%20Automobile%20Engineering.pdf",
  THERMO_GFG: "https://www.geeksforgeeks.org/thermodynamics/",
  MANUF_BK: "https://www.brainkart.com/subject/Engineering-Mechanics_68/",

  // CIVIL
  CE25C02: "https://www.poriyaan.in/paper/fluid-mechanics-and-machinery-173/",
  AG25C01: "https://www.poriyaan.in/paper/engineering-geology-181/",
  CE25301: "https://www.poriyaan.in/paper/strength-of-materials-i-182/",
  CE25C03: "https://www.poriyaan.in/paper/surveying-and-geomatics-174/",
  CE25302: "https://www.poriyaan.in/paper/computer-aided-building-drawing-183/",
  CE25C04: "https://www.poriyaan.in/paper/surveying-and-geomatics-laboratory-175/",
  CE25401: "https://www.poriyaan.in/paper/strength-of-materials-ii-219/",
  CE25402: "https://www.poriyaan.in/paper/soil-mechanics-220/",
  CE25C05: "https://www.poriyaan.in/paper/water-supply-engineering-221/",
  CE25403: "https://www.poriyaan.in/paper/introduction-to-standards-in-civil-engineering-222/",
  CE25C06: "https://www.poriyaan.in/paper/concrete-technology-223/",
  CE25404: "https://www.poriyaan.in/paper/design-of-reinforced-cement-concrete-elements-224/",
  CE25405: "https://www.poriyaan.in/paper/highway-engineering-225/",
  CE25C07: "https://www.poriyaan.in/paper/fluid-mechanics-and-machinery-laboratory-226/"
};

function c(code, title, desc, icon, link, textbook, unitTopics, sourceName = "Poriyaan R2025 Notes") {
  return {
    code, title, desc, icon, link, sourceName, textbook,
    units: unitTopics.map((u, idx) => ({ num: `Module ${idx + 1}`, title: u[0], topics: u[1] }))
  };
}

// Common R2025 course definitions shared across branches
const COURSE_MA25C14 = c("MA25C14", "Discrete Mathematics", "Propositional Logic, Combinatorics, Graph Theory & Algebraic Structures", "fas fa-square-root-variable", R25_SEM34_NOTES.MA25C14, "Kenneth H. Rosen, 'Discrete Mathematics and its Applications'", [
  ["Logic & Proofs", "Propositional Logic, Equivalences, Predicates, Quantifiers & Mathematical Induction."],
  ["Combinatorics", "Counting, Pigeonhole Principle, Permutations, Recurrence Relations & Generating Functions."],
  ["Sets, Relations & Lattices", "Equivalence Relations, Partial Orderings, Hasse Diagrams, Lattices & Boolean Algebra."],
  ["Graph Theory", "Graphs, Isomorphism, Eulerian & Hamiltonian Paths, Graph Coloring & Trees."],
  ["Algebraic Structures", "Groups, Subgroups, Cosets, Lagrange's Theorem, Rings & Fields."]
]);

const COURSE_MA25C13 = c("MA25C13", "Probability and Statistics", "Random Variables, Distributions, Testing of Hypotheses & Design of Experiments", "fas fa-chart-area", R25_SEM34_NOTES.MA25C13, "S.C. Gupta & V.K. Kapoor, 'Fundamentals of Mathematical Statistics'", [
  ["Probability & Random Variables", "Discrete & Continuous Random Variables, Moments, MGF, Binomial, Poisson & Normal Distributions."],
  ["Two-Dimensional Random Variables", "Joint Distributions, Marginal & Conditional Distributions, Covariance, Correlation & Regression."],
  ["Testing of Hypotheses", "Large Sample z-tests, Small Sample t-test, F-test & Chi-Square Goodness-of-Fit."],
  ["Design of Experiments", "Analysis of Variance (ANOVA), One-Way & Two-Way Classification, RBD & Latin Square."],
  ["Statistical Quality Control", "Control Charts for Variables (X-bar, R) & Attributes (p, np, c charts)."]
]);

const COURSE_CS25C08 = c("CS25C08", "Data Structures", "ADTs, Lists, Stacks, Queues, Trees, AVL, Graphs, Searching & Hashing", "fas fa-sitemap", R25_SEM34_NOTES.CS25C08, "Mark Allen Weiss, 'Data Structures and Algorithm Analysis in C++'", [
  ["Linear Data Structures", "List ADT, Singly, Doubly & Circular Linked Lists & Polynomial Manipulation."],
  ["Stacks & Queues", "Stack Applications, Infix/Postfix Conversion, Circular Queue & Deque."],
  ["Trees & Priority Queues", "Binary Trees, Traversals, BST, AVL Rotation & Binary Heaps."],
  ["Graphs & Traversals", "BFS, DFS, Topological Ordering, Shortest Path & Minimum Spanning Trees."],
  ["Sorting & Hashing", "Quick, Merge, Radix Sort & Hash Tables (Chaining & Open Addressing)."]
]);

const COURSE_CS25C11 = c("CS25C11", "Operating Systems", "Processes, Threads, CPU Scheduling, Deadlocks, Paging & File Systems", "fas fa-terminal", R25_SEM34_NOTES.CS25C11, "Silberschatz, Galvin & Gagne, 'Operating System Concepts'", [
  ["OS & Process Concepts", "System Calls, Process States, PCB, Context Switch & Inter-Process Communication."],
  ["CPU Scheduling", "Threads, FCFS, SJF, Priority, Round Robin & Multilevel Feedback Queues."],
  ["Synchronization & Deadlocks", "Semaphores, Mutex, Monitors, Deadlock Prevention & Banker's Algorithm."],
  ["Memory Management", "Paging, Segmentation, Demand Paging, Virtual Memory & Page Replacement."],
  ["I/O & File Systems", "File Allocation Methods, Free Space Management & Disk Scheduling (SCAN/C-SCAN)."]
]);

const COURSE_CS25C09 = c("CS25C09", "Java Programming", "OOP in Java, Interfaces, Exceptions, Multithreading & Collections Framework", "fab fa-java", R25_SEM34_NOTES.CS25C09, "Herbert Schildt, 'Java: The Complete Reference'", [
  ["Java & Class Design", "JVM, Classes, Constructors, Packages, Wrapper Classes & Nested Classes."],
  ["Inheritance & Interfaces", "Overriding, Abstract Classes, Functional Interfaces, Lambda Expressions."],
  ["Exceptions & Generics", "Exception Handling Hierarchy, Generic Classes, Bounded Types & Assertions."],
  ["Multithreading", "Thread States, Synchronization, Executor Framework & Concurrent Utilities."],
  ["Collections & JavaFX/Streams", "List, Set, Map, Stream API, File I/O & Database Connectivity (JDBC)."]
]);

const COURSE_CS25C13 = c("CS25C13", "Database Management Systems", "ER Models, Relational Algebra, SQL, Normalization, ACID & NoSQL", "fas fa-database", R25_SEM34_NOTES.CS25C13, "Abraham Silberschatz, Korth & Sudarshan, 'Database System Concepts'", [
  ["ER & Relational Modeling", "3-Schema Architecture, EER Diagrams, Mapping Rules & Relational Algebra."],
  ["SQL Programming", "DDL/DML Queries, Joins, Nested Subqueries, Views & Stored Procedures."],
  ["Normalization Theory", "Functional Dependencies, 1NF, 2NF, 3NF, BCNF & Lossless Join Decomposition."],
  ["Transactions & Recovery", "ACID Properties, Serializability, Two-Phase Locking, WAL & Recovery."],
  ["Indexing & NoSQL", "B+ Trees, Hashing, Distributed Databases & Document/Key-Value Stores."]
]);

const COURSE_CS25C12 = c("CS25C12", "Algorithms", "Asymptotic Analysis, Divide & Conquer, Greedy, Dynamic Programming & NP-Complete", "fas fa-code-branch", R25_SEM34_NOTES.CS25C12, "Cormen, Leiserson, Rivest & Stein (CLRS), 'Introduction to Algorithms'", [
  ["Asymptotic Analysis", "Big-O, Theta, Omega Notations, Recurrence Relations & Master Theorem."],
  ["Divide & Conquer", "Binary Search, Merge Sort, Quick Sort & Strassen's Matrix Multiplication."],
  ["Dynamic Programming & Greedy", "Knapsack, LCS, Optimal BST, Dijkstra & Huffman Coding."],
  ["Backtracking & Branch-Bound", "N-Queens, Subset Sum, Hamiltonian Cycle & Traveling Salesperson."],
  ["NP-Completeness", "P, NP, NP-Hard, NP-Complete Reductions & Approximation Algorithms."]
]);

const COURSE_MA25C09 = c("MA25C09", "Computational Differential Equations", "Partial Differential Equations, Fourier Series, Boundary Value Problems & Numerical Methods", "fas fa-wave-square", R25_SEM34_NOTES.MA25C09, "B.S. Grewal, 'Higher Engineering Mathematics'", [
  ["Partial Differential Equations", "Formation, Lagrange Linear Equations, Homogeneous & Non-Homogeneous PDEs."],
  ["Fourier Series & Boundary Problems", "Dirichlet Conditions, Half-Range Sine/Cosine Series & Applications."],
  ["Wave & Heat Equations", "One-Dimensional Wave Equation, 1D & 2D Steady State Heat Conduction."],
  ["Numerical ODE Solvers", "Taylor Series, Euler, Modified Euler, Runge-Kutta 4th Order & Predictor-Corrector."],
  ["Finite Difference PDEs", "Bender-Schmidt Heat Equation & Crank-Nicolson Implicit Scheme."]
]);

const subjectData = {
  IT: {
    sem3: [
      COURSE_MA25C14,
      c("CW25201", "Computer Organization and Architecture", "Instruction Sets, ALU Design, Pipelining, Cache & Virtual Memory", "fas fa-microchip", R25_SEM34_NOTES.CW25201, "David A. Patterson & John L. Hennessy, 'Computer Organization & Design'", [
        ["Computer Evolution & Instructions", "MIPS/RISC-V Instruction Formats, Addressing Modes & Assembly."],
        ["Arithmetic & ALU", "Booth's Multiplication, Division Algorithms & IEEE-754 Floating Point."],
        ["Processor & Pipelining", "Datapath Design, 5-Stage Pipeline, Data/Control Hazards & Forwarding."],
        ["Memory Hierarchy", "SRAM, DRAM, Cache Mapping Schemes & Virtual Memory TLB."],
        ["I/O & Parallelism", "Interrupts, DMA Controllers, Multi-Core & GPU Basics."]
      ]),
      COURSE_CS25C08,
      c("CS25C07", "Object Oriented Programming", "Classes, Objects, Inheritance, Polymorphism, Templates & File I/O", "fas fa-cube", R25_SEM34_NOTES.CS25C07, "E. Balagurusamy, 'Object Oriented Programming'", [
        ["OOP Paradigms & Classes", "Encapsulation, Constructors, Destructors & Operator Overloading."],
        ["Inheritance & Polymorphism", "Virtual Functions, Late Binding & Abstract Base Classes."],
        ["Templates & Generic Programming", "Function & Class Templates, Standard Template Library."],
        ["Exception & File Handling", "Try-Catch Blocks, Sequential & Random Access Files."],
        ["Design Patterns Intro", "Singleton, Factory & UML Modeling Overview."]
      ]),
      c("IT25301", "Web Technologies", "HTML5, CSS3, Modern JavaScript, DOM, Node.js, React & REST APIs", "fas fa-globe", R25_SEM34_NOTES.IT25301, "Jon Duckett, 'Web Design with HTML, CSS, JavaScript'", [
        ["HTML5 & Responsive CSS3", "Semantic Tags, Flexbox, CSS Grid & Accessibility Standards."],
        ["JavaScript & Async DOM", "ES6+, Promises, Fetch API, Event Loop & Client Storage."],
        ["Frontend Components", "React Components, Hooks, State & Component Routing."],
        ["Backend & REST Services", "Node.js, Express Routing, Middleware, Authentication (JWT)."],
        ["Security & Deployment", "CORS, XSS Prevention, Cloud Hosting & CI/CD Basics."]
      ]),
      c("EN25C03", "English Communication Skills Laboratory – I", "Phonetics, Listening Fluency, Group Discussions & Oral Confidence", "fas fa-microphone", R25_SEM34_NOTES.EN25C03, "Meenakshi Raman & Sangeeta Sharma, 'Technical Communication'", [
        ["Phonetics & Articulation", "Pronunciation, Intonation, Stress Patterns & Listening Comprehension."],
        ["Group Discussions", "Structured Argumentation, Body Language & Moderator Roles."],
        ["Professional Presentations", "Visual Aids, Delivery Clarity & Q&A Handling."]
      ])
    ],
    sem4: [
      COURSE_MA25C13,
      c("IT25401", "Standards in Information Technology", "ISO/IEC 27001, W3C Web Standards, Cloud Interoperability & Accessibility", "fas fa-certificate", R25_SEM34_NOTES.IT25401, "ISO/IEC & IEEE Standards Reference Compendium", [
        ["IT Governance Standards", "ISO/IEC 27001 Information Security & Quality Audits."],
        ["Web & Data Standards", "W3C WCAG Accessibility, HTTP/REST & OpenAPI Specs."],
        ["Cloud & Network Compliance", "GDPR Data Compliance, NIST Frameworks & Cloud Standards."]
      ]),
      COURSE_CS25C13,
      COURSE_CS25C09,
      COURSE_CS25C11,
      c("EN25C04", "English Communication Skills Laboratory – II", "Resume Crafting, Mock Interviews, Workplace Etiquette & SOP Writing", "fas fa-comments", R25_SEM34_NOTES.EN25C04, "Technical Interview & Workplace Communication Workbook", [
        ["Technical Interview Prep", "HR & Technical Storytelling, Behavioral Framing."],
        ["Mock Interview Lab", "Peer & Faculty Panel Simulations with Feedback."],
        ["Resume & SOP Drafting", "ATS-Friendly Resumes, Cover Letters & Emails."]
      ])
    ]
  },

  CSE: {
    sem3: [
      COURSE_MA25C14,
      COURSE_CS25C11,
      c("CS25C10", "Object Oriented Software Engineering", "SDLC, Agile, UML Diagrams, Design Patterns & Software Testing", "fas fa-diagram-project", R25_SEM34_NOTES.CS25C10, "Roger S. Pressman & Ian Sommerville, 'Software Engineering'", [
        ["Software Process & Agile", "SDLC Models, Scrum, Kanban, DevOps & Requirements Elicitation."],
        ["System Modeling & UML", "Use Case, Class, Sequence, Statechart & Activity Diagrams."],
        ["Architectural & Design Patterns", "MVC, Microservices, Creational & Behavioral GoF Patterns."],
        ["Software Testing & QA", "Unit, Integration, White/Black-Box Testing & Automated CI."],
        ["Project Management & Metrics", "COCOMO, Effort Estimation, Risk Tracking & Maintenance."]
      ]),
      COURSE_CS25C08,
      COURSE_CS25C09,
      c("EN25C03", "English Communication Skills Laboratory – I", "Group Discussion, Oral Presentations & Listening Skills", "fas fa-microphone", R25_SEM34_NOTES.EN25C03, "Technical Communication Lab Manual", [
        ["Listening & Speaking", "Pronunciation, Public Speaking & Active Listening."],
        ["Group Discussions", "Analytical Speaking, Consensus Building & Fluency."],
        ["Technical Presentations", "Slide Structure, Storytelling & Handling Questions."]
      ])
    ],
    sem4: [
      COURSE_MA25C13,
      COURSE_CS25C12,
      c("CS25C14", "Theory of Computation", "Finite Automata, Regular Expressions, CFG, Pushdown Automata & Turing Machines", "fas fa-project-diagram", R25_SEM34_NOTES.CS25C14, "Michael Sipser, 'Introduction to the Theory of Computation'", [
        ["Finite Automata", "DFA, NFA, Epsilon-NFA, Equivalence & Myhill-Nerode Theorem."],
        ["Regular Expressions", "Pumping Lemma for Regular Languages & Closure Properties."],
        ["Context-Free Grammars", "Parse Trees, Ambiguity, CNF, GNF & Pushdown Automata."],
        ["Turing Machines", "Turing Completeness, Variants & Church-Turing Thesis."],
        ["Undecidability", "Halting Problem, Rice's Theorem, P, NP & Post Correspondence."]
      ]),
      c("CS25C15", "Standards in Computer Science", "IEEE Software Standards, Open-Source Licensing, API & Safety Standards", "fas fa-certificate", R25_SEM34_NOTES.CS25C15, "IEEE & ISO Software Engineering Standards Guide", [
        ["Coding & Documentation Standards", "ISO/IEC 25010 Software Quality & IEEE SRS Specs."],
        ["Open-Source & Security", "MIT/GPL/Apache Licensing, OWASP Top 10 Compliance."],
        ["Ethical & AI Standards", "ACM Code of Ethics, Data Governance & Safety Assurance."]
      ]),
      c("AD25201", "Python for Data Science", "NumPy, Pandas DataFrames, Visualization & Statistical Computing in Python", "fab fa-python", R25_SEM34_NOTES.AD25201, "Jake VanderPlas, 'Python Data Science Handbook'", [
        ["Python Data Ecosystem", "Comprehensions, Generators, Functional Tools & Environments."],
        ["NumPy Computing", "N-D Arrays, Vectorized Operations, Broadcasting & Linear Algebra."],
        ["Pandas Data Wrangling", "Series, DataFrames, Cleaning, Merging, GroupBy & Time Series."],
        ["Data Visualization", "Matplotlib, Seaborn Plots & Multi-Facet Analytics."],
        ["Intro Modeling", "Scikit-Learn Pipelines, Train/Test Splits & Regression."]
      ]),
      COURSE_CS25C13,
      c("EN25C04", "English Communication Skills Laboratory – II", "Resume Crafting, Mock Interviews, Workplace Etiquette & SOP Writing", "fas fa-comments", R25_SEM34_NOTES.EN25C04, "Technical Interview & Workplace Communication Workbook", [
        ["Technical Interview Prep", "HR & Technical Storytelling, Behavioral Framing."],
        ["Mock Interview Lab", "Peer & Faculty Panel Simulations with Feedback."],
        ["Resume & SOP Drafting", "ATS-Friendly Resumes, Cover Letters & Emails."]
      ])
    ]
  },

  AIDS: {
    sem3: [
      COURSE_MA25C14,
      COURSE_CS25C08,
      COURSE_CS25C09,
      c("AD25C01", "Exploratory Data Analysis", "Data Cleaning, Univariate/Multivariate Analysis, Feature Engineering & Dashboards", "fas fa-chart-line", R25_SEM34_NOTES.AD25C01, "Hadley Wickham, 'R for Data Science' / Suresh Mukhiya, 'Hands-On EDA with Python'", [
        ["EDA Foundations", "Data Types, Distributions, Skewness, Kurtosis & Visual Summary."],
        ["Data Cleaning & Imputation", "Missing Values, Outliers (IQR/Z-Score) & Normalization."],
        ["Univariate & Bivariate EDA", "Histograms, Boxplots, Scatterplots & Correlation Heatmaps."],
        ["Feature Engineering", "One-Hot Encoding, PCA Dimensionality Reduction & Scaling."],
        ["Time Series & Storytelling", "Trend/Seasonality Decomposition & Interactive Dashboards."]
      ]),
      COURSE_CS25C11,
      c("EN25C03", "English Communication Skills Laboratory – I", "Group Discussion, Oral Presentations & Listening Skills", "fas fa-microphone", R25_SEM34_NOTES.EN25C03, "Technical Communication Lab Manual", [
        ["Active Listening", "Academic Lecture Comprehension & Pronunciation Drills."],
        ["Group Discussions", "Technical Debates, Collaboration & Summarizing."],
        ["Presentations", "Explaining Data Visualizations Clearly to Stakeholders."]
      ])
    ],
    sem4: [
      COURSE_MA25C13,
      COURSE_CS25C12,
      c("AD25401", "Artificial Intelligence Essentials", "Intelligent Agents, Search Algorithms, CSP, Knowledge Representation & Reasoning", "fas fa-brain", R25_SEM34_NOTES.AD25401, "Stuart Russell & Peter Norvig, 'Artificial Intelligence: A Modern Approach'", [
        ["Intelligent Agents & Environments", "PEAS Specs, Informed vs Uninformed Search (BFS, A*)."],
        ["Adversarial Search & CSPs", "Minimax, Alpha-Beta Pruning, Backtracking & Arc Consistency."],
        ["Knowledge Representation", "Propositional & First-Order Logic, Resolution & Ontologies."],
        ["Reasoning Under Uncertainty", "Bayesian Belief Networks, Markov Models & Inference."],
        ["Planning & ML Foundations", "Classical Planning, MDP Introduction & Ethical AI."]
      ]),
      c("AD25402", "Data Privacy and Security", "Anonymization, Differential Privacy, GDPR Compliance & Secure Data Pipelines", "fas fa-shield-halved", R25_SEM34_NOTES.AD25402, "Cynthia Dwork & Aaron Roth, 'Algorithmic Foundations of Differential Privacy'", [
        ["Data Privacy Fundamentals", "PII Classification, GDPR/DPDP Act & Access Controls."],
        ["Privacy-Preserving Models", "k-Anonymity, l-Diversity, t-Closeness & Data Masking."],
        ["Differential Privacy & Crypto", "Laplace Noise Mechanisms, Hashing & Zero-Knowledge Proofs."],
        ["Database & Cloud Security", "SQL Injection Defense, Role-Based Access & Encryption-at-Rest."],
        ["AI Security & Auditing", "Adversarial Inputs, Data Poisoning & Federated Learning."]
      ]),
      c("AD25403", "Standards in Artificial Intelligence", "ISO/IEC 42001 AI Management, Fairness Audits, Model Cards & Explainability", "fas fa-certificate", R25_SEM34_NOTES.AD25403, "ISO/IEC AI Management System & IEEE Ethically Aligned Design", [
        ["AI Governance Frameworks", "ISO/IEC 42001, EU AI Act Risk Tiers & Accountability."],
        ["Fairness & Bias Mitigation", "Disparate Impact, Demographic Parity & Model Card Transparency."],
        ["Safety & Explainability", "XAI Standards, Robustness Verification & Audit Trails."]
      ]),
      COURSE_CS25C13,
      c("EN25C04", "English Communication Skills Laboratory – II", "Resume Crafting, Mock Interviews, Workplace Etiquette & SOP Writing", "fas fa-comments", R25_SEM34_NOTES.EN25C04, "Technical Interview & Workplace Communication Workbook", [
        ["Technical Interview Prep", "HR & Technical Storytelling, Behavioral Framing."],
        ["Mock Interview Lab", "Peer & Faculty Panel Simulations with Feedback."],
        ["Resume & SOP Drafting", "ATS-Friendly Resumes, Cover Letters & Emails."]
      ])
    ]
  },

  DS: {
    sem3: [
      COURSE_MA25C14,
      c("CS25C10", "Object Oriented Software Engineering", "SDLC, Agile, UML Modeling, GoF Patterns & Software Testing", "fas fa-diagram-project", R25_SEM34_NOTES.CS25C10, "Roger S. Pressman, 'Software Engineering: A Practitioner's Approach'", [
        ["Agile Process", "Scrum, Sprint Planning & Requirement Specification."],
        ["UML & Architecture", "Use Cases, Class/Sequence Models & Layered Architecture."],
        ["Design Patterns", "Creational, Structural & Behavioral Patterns."],
        ["Testing & CI", "Unit, Integration & Regression Test Automation."],
        ["Metrics & Maintenance", "Complexity Metrics, Risk Assessment & DevOps Basics."]
      ]),
      COURSE_CS25C08,
      COURSE_CS25C09,
      COURSE_CS25C11,
      c("EN25C03", "English Communication Skills Laboratory – I", "Group Discussion, Oral Presentations & Technical Communication", "fas fa-microphone", R25_SEM34_NOTES.EN25C03, "Technical Communication Manual", [
        ["Listening & Phonetics", "Pronunciation, Intonation & Comprehension Drills."],
        ["Group Discussions", "Structuring Technical Arguments & Teamwork."],
        ["Oral Presentations", "Explaining Technical Architectures Effectively."]
      ])
    ],
    sem4: [
      COURSE_MA25C13,
      COURSE_CS25C12,
      c("CS25C18", "Compiler Design", "Lexical Analysis, Parsers (LL/LR), Syntax-Directed Translation & Code Optimization", "fas fa-cogs", R25_SEM34_NOTES.CS25C18, "Aho, Lam, Sethi & Ullman, 'Compilers: Principles, Techniques, and Tools'", [
        ["Lexical Analysis", "Compiler Phases, Lexemes, Regular Expressions & Finite Automata."],
        ["Syntax Analysis", "CFG, Top-Down LL(1), Bottom-Up SLR/LALR Parsers."],
        ["Intermediate Code Gen", "Syntax Trees, Three-Address Code & Type Checking."],
        ["Run-Time Environments", "Activation Records, Stack Allocation & Heap Storage."],
        ["Optimization & Code Gen", "Peephole Optimization, DAGs, Liveness & Register Allocation."]
      ]),
      c("CS25C15", "Standards in Computer Science", "IEEE Software Standards, Open-Source Licensing & Security Compliance", "fas fa-certificate", R25_SEM34_NOTES.CS25C15, "IEEE & ISO Software Standards Handbook", [
        ["Software Quality Specs", "ISO/IEC 25010 & IEEE Design Documentation."],
        ["Security Compliance", "OWASP Guidelines & Open-Source Governance."],
        ["Ethics & Data Integrity", "ACM Code & Responsible Data Pipelines."]
      ]),
      COURSE_CS25C13,
      c("AD25201", "Python for Data Science", "NumPy Arrays, Pandas Manipulation, Visualization & Modeling Pipelines", "fab fa-python", R25_SEM34_NOTES.AD25201, "Jake VanderPlas, 'Python Data Science Handbook'", [
        ["Python Foundations", "Functions, Generators & Scientific Libraries."],
        ["NumPy & Vectors", "Multidimensional Arrays, Masking & Matrix Algebra."],
        ["Pandas Analytics", "DataFrames, Joins, Pivots & Time Series."],
        ["Data Visualization", "Matplotlib & Seaborn Statistical Charts."],
        ["Modeling Basics", "Linear Models & Scikit-Learn Evaluation."]
      ]),
      c("EN25C04", "English Communication Skills Laboratory – II", "Resume Crafting, Mock Interviews, Workplace Etiquette & SOP Writing", "fas fa-comments", R25_SEM34_NOTES.EN25C04, "Technical Interview & Workplace Communication Workbook", [
        ["Technical Interview Prep", "HR & Technical Storytelling, Behavioral Framing."],
        ["Mock Interview Lab", "Peer & Faculty Panel Simulations with Feedback."],
        ["Resume & SOP Drafting", "ATS-Friendly Resumes, Cover Letters & Emails."]
      ])
    ]
  },

  ECE: {
    sem3: [
      c("MA25C11", "Probability, Statistical and Random Processes", "Random Variables, Correlation, Spectral Density & Random Processes", "fas fa-square-root-variable", R25_SEM34_NOTES.MA25C11, "Peyton Z. Peebles, 'Probability, Random Variables and Random Signal Principles'", [
        ["Probability & Random Variables", "Axioms, Bayes Theorem, CDF, PDF & Standard Distributions."],
        ["2D Random Variables", "Joint Densities, Independence, Central Limit Theorem."],
        ["Random Processes", "WSS Processes, Ergodicity, Poisson & Markov Chains."],
        ["Correlation & Spectral Density", "Autocorrelation, Cross-Correlation & Wiener-Khinchin Theorem."],
        ["Linear Systems with Noise", "Impulse Response, Power Spectral Density & White Noise."]
      ]),
      c("EC25C04", "Signals and Systems", "Continuous & Discrete Signals, Fourier, Laplace & Z-Transforms", "fas fa-wave-square", R25_SEM34_NOTES.EC25C04, "Alan V. Oppenheim & Alan S. Willsky, 'Signals and Systems'", [
        ["Classification of Signals & Systems", "Energy/Power, Periodic Signals, LTI System Properties."],
        ["Continuous-Time Analysis", "Fourier Series, Fourier Transform & Laplace Transform."],
        ["LTI Continuous Systems", "Differential Equations, Frequency Response & Bode Plots."],
        ["Discrete-Time Signals", "DTFT, Sampling Theorem & Z-Transform ROC."],
        ["LTI Discrete Systems", "Difference Equations, Block Diagrams & Stability."]
      ]),
      c("EC25C05", "Electronic Circuits and Analysis", "BJT/MOSFET Biasing, Small-Signal Amplifiers, Feedback & Oscillators", "fas fa-microchip", R25_SEM34_NOTES.EC25C05, "Adel S. Sedra & Kenneth C. Smith, 'Microelectronic Circuits'", [
        ["Biasing of BJT & MOSFET", "DC Load Line, Operating Point Stability & Current Mirrors."],
        ["Small-Signal Amplifiers", "CE/CS Amplifiers, Frequency Response & Miller Theorem."],
        ["Differential & Multistage", "Differential Pair, CMRR & Cascode Stages."],
        ["Feedback Amplifiers", "Four Topologies, Stability Margins & Phase Compensation."],
        ["Oscillators & Power Amps", "RC Phase Shift, Wien Bridge, Crystal & Class AB Stages."]
      ]),
      c("EC25C06", "Electro Magnetic Fields and Transmission Lines", "Vector Calculus, Electrostatics, Maxwell Equations, Waveguides & Smith Chart", "fas fa-broadcast-tower", R25_SEM34_NOTES.EC25C06, "Matthew N.O. Sadiku, 'Elements of Electromagnetics'", [
        ["Electrostatics", "Coulomb's Law, Gauss's Law, Divergence & Boundary Conditions."],
        ["Magnetostatics", "Biot-Savart, Ampere's Law, Inductance & Magnetic Forces."],
        ["Maxwell Equations & Waves", "Faraday Law, Displacement Current & Plane Wave Propagation."],
        ["Guided Waves", "Parallel Plate & Rectangular Waveguides, TE/TM Modes."],
        ["Transmission Lines", "Characteristic Impedance, VSWR, Stub Matching & Smith Chart."]
      ]),
      c("EC25C07", "Digital System Design", "Boolean Minimization, Combinational MSI, Synchronous FSMs & HDL Design", "fas fa-microchip", R25_SEM34_NOTES.EC25C07, "M. Morris Mano & Michael D. Ciletti, 'Digital Design'", [
        ["Boolean Algebra & K-Maps", "SOP/POS Minimization, Quine-McCluskey & Verilog Intro."],
        ["Combinational Logic", "Adders, Comparators, MUX, Encoders & PLA Design."],
        ["Synchronous Sequential Circuits", "Flip-Flops, Mealy/Moore State Reduction & Counters."],
        ["Asynchronous Logic", "Hazards, Race Conditions & Fundamental Mode Circuits."],
        ["Memory & Programmable Devices", "ROM, SRAM, CPLD & FPGA Architectures."]
      ]),
      c("EC25C08", "Digital System Design Laboratory", "Gate Implementation, Adders, Counters, Shift Registers & Verilog Testbenches", "fas fa-laptop-code", R25_SEM34_NOTES.EC25C08, "Anna University R2025 ECE Lab Manual", [
        ["Combinational Realization", "Adders, MUX, Parity Generators & Code Converters."],
        ["Sequential Circuits", "Mod-N Counters, Shift Registers & Sequence Detectors."],
        ["HDL Simulation", "Verilog Behavioral/Structural Modeling & Synthesis."]
      ]),
      c("EC25C09", "Electronic Circuits Laboratory", "Amplifier Frequency Response, Oscillators & Differential Stage Simulation", "fas fa-bolt", R25_SEM34_NOTES.EC25C09, "Anna University R2025 ECE Circuits Lab Manual", [
        ["Amplifier Characterization", "CE & CS Gain-Bandwidth Measurements."],
        ["Feedback & Oscillators", "RC/LC Oscillator Frequency Stability Testing."],
        ["SPICE Verification", "Multisim / LTspice Transient & AC Sweep."]
      ]),
      c("EN25C03", "English Communication Skills Laboratory – I", "Phonetics, Listening Fluency, Group Discussions & Oral Confidence", "fas fa-microphone", R25_SEM34_NOTES.EN25C03, "Technical Communication Lab Manual", [
        ["Phonetics & Articulation", "Pronunciation, Intonation & Listening Comprehension."],
        ["Group Discussions", "Structured Argumentation & Presentations."]
      ])
    ],
    sem4: [
      c("EC25C10", "Microcontroller and Peripheral Interfacing", "8051 / ARM Cortex-M Architecture, Timers, Interrupts, ADC, SPI, I2C & UART", "fas fa-microchip", R25_SEM34_NOTES.EC25C10, "Muhammad Ali Mazidi, 'The 8051 Microcontroller and Embedded Systems'", [
        ["Microcontroller Architecture", "CPU Core, Memory Organization, Registers & Addressing Modes."],
        ["Assembly & Embedded C", "Instruction Set, Bit Manipulation & I/O Port Programming."],
        ["Timers, Counters & Interrupts", "PWM Generation, ISR Vectors & Priority Scheduling."],
        ["Serial Communication", "UART, SPI, I2C Protocols & Interfacing Diagrams."],
        ["Real-World Interfacing", "ADC/DAC, LCD, Keypad, Stepper & DC Motor Drives."]
      ]),
      c("EC25C11", "Analog and Digital Communication", "AM, FM, PCM, ASK/FSK/PSK, Information Theory & Channel Coding", "fas fa-tower-cell", R25_SEM34_NOTES.EC25C11, "Simon Haykin, 'Communication Systems'", [
        ["Amplitude Modulation", "DSB-SC, SSB, VSB Modulation & Superheterodyne Receivers."],
        ["Angle Modulation", "FM & PM Spectra, Bandwidth (Carson's Rule) & Demodulation."],
        ["Pulse & Waveform Coding", "Sampling, Quantization, PCM, DPCM & Delta Modulation."],
        ["Digital Modulation", "ASK, PSK, QPSK, QAM Constellations & Bit Error Rate."],
        ["Information Theory", "Entropy, Channel Capacity, Huffman & Convolutional Coding."]
      ]),
      c("EC25C12", "Control Systems", "Transfer Functions, Time/Frequency Response, Root Locus, Bode & State Space", "fas fa-sliders", R25_SEM34_NOTES.EC25C12, "I.J. Nagrath & M. Gopal, 'Control Systems Engineering'", [
        ["System Modeling", "Open/Closed Loop, Transfer Functions, Block & Signal Flow Graphs."],
        ["Time Response Analysis", "Step Response, Steady-State Errors & PID Controllers."],
        ["Frequency Response", "Bode Plots, Polar Plots, Gain & Phase Margins."],
        ["Stability & Compensators", "Routh-Hurwitz, Root Locus, Nyquist & Lead-Lag Design."],
        ["State Space Analysis", "State Variables, Controllability & Observability."]
      ]),
      c("EC25401", "Artificial Intelligence and Machine Learning", "Supervised/Unsupervised ML, Neural Networks & Edge AI Deployment on ECE Hardware", "fas fa-brain", R25_SEM34_NOTES.EC25401, "Tom M. Mitchell, 'Machine Learning'", [
        ["AI Search & Regression", "Linear/Logistic Regression, Gradient Descent & Evaluation."],
        ["Classification Models", "Decision Trees, SVM, Naive Bayes & Random Forests."],
        ["Unsupervised & Clustering", "k-Means, Hierarchical Clustering & PCA Feature Compression."],
        ["Neural Networks Basics", "Perceptron, Backpropagation, CNN Overview."],
        ["Edge AI Applications", "Signal Denoising, TinyML Inference & Sensor Classification."]
      ]),
      c("EC25C13", "Analog and Digital Communication Laboratory", "AM/FM Modulation, Sampling, ASK/FSK/PSK & SDR/MATLAB Simulations", "fas fa-signal", R25_SEM34_NOTES.EC25C13, "Anna University R2025 ECE Communication Lab Manual", [
        ["Analog Modulation Lab", "AM & FM Modulation Index Measurement."],
        ["PCM & Line Coding", "Sampling, NRZ/Manchester Coding & TDM."],
        ["Digital Carrier Labs", "BPSK/QPSK BER & Constellation Analysis."]
      ]),
      c("EC25C14", "Microcontroller and Peripheral Interfacing Laboratory", "Embedded C Programming, ADC Sensor Acquisition, PWM & Serial Protocols", "fas fa-keyboard", R25_SEM34_NOTES.EC25C14, "Anna University R2025 Microcontroller Lab Manual", [
        ["GPIO & Timer Labs", "LED Patterns, Keypad Scan & PWM Speed Control."],
        ["Sensor ADC Interface", "Temperature/Ultrasonic Acquisition via UART."],
        ["SPI / I2C Displays", "Real-Time Clock & OLED/LCD Interfacing."]
      ]),
      c("EN25C04", "English Communication Skills Laboratory – II", "Resume Crafting, Mock Interviews, Workplace Etiquette & SOP Writing", "fas fa-comments", R25_SEM34_NOTES.EN25C04, "Technical Interview & Workplace Communication Workbook", [
        ["Technical Interview Prep", "HR & Technical Storytelling, Behavioral Framing."],
        ["Resume & SOP Drafting", "ATS-Friendly Resumes, Cover Letters & Panel Prep."]
      ])
    ]
  },

  EEE: {
    sem3: [
      c("MA25C10", "Matrices for Engineers", "Eigenvalues, Diagonalization, Quadratic Forms & Matrix Exponential for Systems", "fas fa-square-root-variable", R25_SEM34_NOTES.MA25C10, "B.S. Grewal, 'Higher Engineering Mathematics'", [
        ["System of Equations", "Rank, Consistency, Gauss-Jordan & LU Decomposition."],
        ["Eigenvalues & Diagonalization", "Cayley-Hamilton Theorem, Similarity Transform & Powers."],
        ["Orthogonal & Quadratic Forms", "Gram-Schmidt Orthogonalization & Canonical Reduction."],
        ["SVD & Least Squares", "Singular Value Decomposition & Pseudoinverse."],
        ["Matrix Exponential", "Solution of Linear Differential State Equations e^(At)."]
      ]),
      c("EE25C10", "Electromagnetic Theory", "Vector Calculus, Electrostatics, Magnetostatics, Maxwell Equations & EM Waves", "fas fa-magnet", R25_SEM34_NOTES.EE25C10, "William H. Hayt & John A. Buck, 'Engineering Electromagnetics'", [
        ["Vector Coordinates", "Cartesian, Cylindrical, Spherical, Curl & Divergence."],
        ["Electrostatics", "Gauss Law, Electric Potential, Capacitance & Dielectrics."],
        ["Magnetostatics", "Biot-Savart, Ampere Law, Magnetic Flux & Inductance."],
        ["Electrodynamics", "Faraday Law, Displacement Current & Maxwell Equations."],
        ["Electromagnetic Waves", "Uniform Plane Waves, Poynting Theorem & Skin Depth."]
      ]),
      c("EE25301", "Digital Electronics", "Number Systems, Combinational/Sequential Logic, Counters, Memories & Logic Families", "fas fa-microchip", R25_SEM34_NOTES.EE25301, "A. Anand Kumar, 'Fundamentals of Digital Circuits'", [
        ["Number Systems & Gates", "Binary/BCD/Gray Codes, TTL & CMOS Logic Families."],
        ["Combinational Circuits", "K-Map Simplification, Adders, MUX & Magnitude Comparators."],
        ["Synchronous Sequential Logic", "SR/JK/D/T Flip-Flops, Counters & Shift Registers."],
        ["Asynchronous Circuits", "Race Conditions, Cycles & Hazard-Free Design."],
        ["Memory & PLD", "RAM, ROM, PLA, PAL & FPGA Building Blocks."]
      ]),
      c("EE25302", "Electric Circuit Analysis", "Network Theorems, Resonance, Transient Analysis & Three-Phase Coupled Circuits", "fas fa-bolt", R25_SEM34_NOTES.EE25302, "Charles K. Alexander & Matthew N.O. Sadiku, 'Fundamentals of Electric Circuits'", [
        ["Basic Circuits & Nodal/Mesh", "Kirchhoff Laws, Dependent Sources & Mesh/Nodal Equations."],
        ["Network Theorems", "Thevenin, Norton, Superposition, Reciprocity & Max Power."],
        ["Resonance & Coupled Circuits", "Series/Parallel RLC, Quality Factor, Dot Convention."],
        ["Transient Response", "RL, RC & RLC DC/AC Step Response via Laplace."],
        ["Three-Phase Balanced/Unbalanced", "Star/Delta Connections & Two-Wattmeter Power Measurement."]
      ]),
      c("EE25C05", "Electronic Devices and Circuits", "PN Diodes, BJT, FET/MOSFET Amplifiers, Oscillators & Power Supplies", "fas fa-plug-circle-bolt", R25_SEM34_NOTES.EE25C05, "Robert L. Boylestad & Louis Nashelsky, 'Electronic Devices and Circuit Theory'", [
        ["Semiconductor Diodes", "PN Junction, Zener Regulators, Rectifiers & Filters."],
        ["BJT Characteristics", "CB/CE/CC Configurations & Hybrid Small-Signal Model."],
        ["FET & MOSFET", "JFET/MOSFET Pinch-Off, Transconductance & Biasing."],
        ["Amplifiers & Feedback", "Multistage Coupling, Voltage/Current Feedback Topologies."],
        ["Power Devices & Oscillators", "SCR, TRIAC Intro, RC/LC Sinusoidal Oscillators."]
      ]),
      c("EE25303", "Electric Circuit Laboratory", "Verification of Theorems, Three-Phase Power, RLC Transient & Resonance Labs", "fas fa-wave-square", R25_SEM34_NOTES.EE25303, "Anna University R2025 EEE Lab Manual", [
        ["Network Theorem Verification", "Thevenin, Norton & Maximum Power Transfer Testing."],
        ["Resonance & Transient", "Q-Factor Bandwidth & Oscilloscope Step Response."],
        ["3-Phase Measurements", "Star/Delta Two-Wattmeter Method."]
      ]),
      c("EE25C06", "Electronics Laboratory", "Diode/Zener Rectifiers, BJT/FET Characteristics & Amplifier Frequency Response", "fas fa-microchip", R25_SEM34_NOTES.EE25C06, "Anna University R2025 EEE Electronics Lab Manual", [
        ["Device Characteristics", "V-I Curves for PN, Zener, BJT & MOSFET."],
        ["Rectifiers & Regulators", "Full-Wave Bridge Ripple & Zener Regulation."],
        ["Amplifier Lab", "Single-Stage CE Frequency Gain Response."]
      ])
    ],
    sem4: [
      COURSE_MA25C13,
      c("EE25401", "Transmission and Distribution", "AC/DC Distribution, Line Constants, Sag/Tension, Insulators & Cables", "fas fa-tower-cell", R25_SEM34_NOTES.EE25401, "C.L. Wadhwa, 'Electrical Power Systems'", [
        ["Transmission Architecture", "AC vs HVDC, Grid Structure, Smart Grid Basics."],
        ["Line Parameters", "Inductance, Capacitance, GMR/GMD & Bundle Conductors."],
        ["Performance of Lines", "Short, Medium & Long Line ABCD Constants, Ferranti Effect."],
        ["Insulators & Underground Cables", "String Efficiency, Grading & Thermal Characteristics."],
        ["Mechanical Design & Sub-Stations", "Sag, Tension, Earthing & Busbar Configurations."]
      ]),
      c("EE25C07", "Control Systems", "Transfer Functions, Time/Frequency Response, Root Locus, Nyquist & State Space", "fas fa-sliders", R25_SEM34_NOTES.EE25C07, "I.J. Nagrath & M. Gopal, 'Control Systems Engineering'", [
        ["System Modeling", "Mechanical/Electrical Analogies & Signal Flow Graphs."],
        ["Time Domain Analysis", "Order Systems, Error Constants & PID Tuning."],
        ["Frequency Domain", "Bode, Polar Plots & Stability Margins."],
        ["Stability & Compensators", "Routh Criteria, Root Locus & Lead-Lag Compensation."],
        ["State Space Design", "Controllability, Observability & State Feedback."]
      ]),
      c("EE25C08", "Applied Data Science", "Power Load Data Analytics, Predictive Maintenance, Regression & Time-Series ML", "fas fa-chart-line", R25_SEM34_NOTES.EE25C08, "Python for Electrical Data Analytics Guide", [
        ["Data Prep & Cleaning", "Smart Meter & Sensor Data Handling with Pandas."],
        ["Exploratory Load Analysis", "Demand Curves, Outlier Detection & Feature Extraction."],
        ["Supervised Forecasting", "Load & Solar Output Prediction with Regression/Trees."],
        ["Fault Classification", "Clustering & Anomaly Detection for Grid Sensors."],
        ["Model Deployment", "Model Evaluation Metrics & Visualization Dashboards."]
      ]),
      c("EE25402", "DC Machines and Transformers", "Magnetic Circuits, Single/Three-Phase Transformers, DC Generators & Motors", "fas fa-gear", R25_SEM34_NOTES.EE25402, "P.S. Bimbhra, 'Electrical Machinery'", [
        ["Magnetic Circuits", "B-H Curve, Hysteresis, Eddy Currents & Energy Conversion."],
        ["Transformers", "EMF Equation, Equivalent Circuit, OC/SC Tests & Efficiency."],
        ["Three-Phase Transformers", "Vector Groups, Scott Connection & Parallel Operation."],
        ["DC Generators", "Construction, Armature Reaction, Commutation & Characteristics."],
        ["DC Motors", "Torque-Speed Curves, Starters, Speed Control & Swinburne Test."]
      ]),
      c("EE25C09", "Linear Integrated Circuits", "Op-Amp Applications, Active Filters, 555 Timer, PLL, ADC/DAC & Voltage Regulators", "fas fa-microchip", R25_SEM34_NOTES.EE25C09, "D. Roy Choudhury & Shail B. Jain, 'Linear Integrated Circuits'", [
        ["IC Fabrication & Op-Amp Core", "Differential Stage, Current Mirrors & Slew Rate."],
        ["Op-Amp Applications", "Instrumentation Amp, Precision Rectifiers & Comparators."],
        ["Active Filters & Oscillators", "Butterworth Low/High/Bandpass, Wien Bridge."],
        ["Timers & PLL", "IC 555 Monostable/Astable, 565 PLL & Frequency Multiplier."],
        ["Data Converters & Regulators", "R-2R DAC, SAR/Flash ADC, LM78xx & SMPS ICs."]
      ]),
      c("EE25403", "DC Machines and Transformers Laboratory", "Load Tests, Swinburne, Hopkinson & Transformer Efficiency Testing", "fas fa-wrench", R25_SEM34_NOTES.EE25403, "Anna University R2025 EEE Machines Lab Manual", [
        ["Transformer Labs", "OC/SC Test & Sumpner Back-to-Back Test."],
        ["DC Generator Curves", "OCC & External Load Characteristics."],
        ["DC Motor Control", "Swinburne Test & Speed Regulation."]
      ]),
      c("EE25404", "Linear Integrated Circuits Laboratory", "Op-Amp Adder/Filters, 555 Timer, Phase-Locked Loop & ADC Circuit Verification", "fas fa-microchip", R25_SEM34_NOTES.EE25404, "Anna University R2025 EEE LIC Lab Manual", [
        ["Op-Amp Math & Filters", "Integrator, Differentiator & 2nd-Order Filters."],
        ["555 & Waveform Gen", "Astable PWM & Schmitt Trigger."],
        ["Data Conversion", "R-2R Ladder DAC & IC723 Voltage Regulation."]
      ])
    ]
  },

  MECH: {
    sem3: [
      COURSE_MA25C09,
      c("ME25C07", "Applied Engineering Mechanics", "3D Statics, Friction, Virtual Work, Rigid Body Kinematics & Energy Methods", "fas fa-cogs", R25_SEM34_NOTES.ME25C07, "F.P. Beer & E.R. Johnston, 'Vector Mechanics for Engineers'", [
        ["3D Equilibrium", "Couples, Moments in Space & Equivalent Force Systems."],
        ["Friction & Trusses", "Belt, Wedge, Screw Jack Friction & Truss Method of Sections."],
        ["Moment of Inertia", "Parallel/Perpendicular Axis Theorems, Principal Moments."],
        ["Dynamics of Rigid Bodies", "Translation, Fixed-Axis Rotation & General Plane Motion."],
        ["Work, Energy & Impulse", "Conservation of Momentum, Impact & Virtual Work."]
      ]),
      c("ME25301", "Engineering Thermodynamics", "First & Second Laws, Entropy, Properties of Pure Substances & Gas Power Cycles", "fas fa-fire", R25_SEM34_NOTES.ME25301, "P.K. Nag, 'Engineering Thermodynamics'", [
        ["Basic Concepts & First Law", "Zeroth Law, Work, Heat, Steady Flow Energy Equation."],
        ["Second Law & Entropy", "Kelvin-Planck, Clausius Statements, Carnot Cycle & Availability."],
        ["Pure Substances & Steam", "Phase Diagrams, Mollier Chart, Dryness Fraction & Rankine Intro."],
        ["Ideal & Real Gases", "Equations of State, Compressibility Factor & Maxwell Relations."],
        ["Thermodynamic Relations", "Clapeyron Equation, Joule-Thomson Coefficient & Mixtures."]
      ]),
      c("CE25C11", "Strength of Materials", "Stress-Strain, Bending Moment, Torsion of Shafts, Deflection & Thin Cylinders", "fas fa-ruler-combined", R25_SEM34_NOTES.CE25C11, "R.K. Bansal / S.S. Rattan, 'Strength of Materials'", [
        ["Simple Stresses & Strains", "Elastic Constants, Composite Bars, Thermal Stresses & Mohr's Circle."],
        ["Shear Force & Bending Moment", "Cantilever, Simply Supported & Overhanging Beams."],
        ["Stresses in Beams", "Theory of Pure Bending, Shear Stress Distribution & Section Modulus."],
        ["Torsion & Springs", "Circular Shafts, Power Transmission & Helical Springs."],
        ["Deflection & Pressure Vessels", "Double Integration, Macaulay Method & Thin/Thick Cylinders."]
      ]),
      c("ME25C08", "Metallurgy and Materials Science", "Phase Diagrams, Heat Treatment, Ferrous/Non-Ferrous Alloys & Composites", "fas fa-atom", R25_SEM34_NOTES.ME25C08, "William D. Callister, 'Materials Science and Engineering'", [
        ["Crystal Structure & Alloys", "Iron-Carbon Equilibrium Diagram, Eutectic & Eutectoid Reactions."],
        ["Heat Treatment", "Annealing, Normalizing, Quenching, Tempering & TTT Diagrams."],
        ["Ferrous & Non-Ferrous", "Tool Steels, Cast Irons, Aluminum, Titanium & Superalloys."],
        ["Non-Metallic & Composites", "Polymers, Engineering Ceramics, FRP & Metal Matrix Composites."],
        ["Mechanical Testing", "Tensile, Hardness (Rockwell/Brinell), Impact, Creep & Fatigue."]
      ]),
      c("EC25C17", "Embedded Systems", "Microcontroller Basics, Sensors, Actuators, PWM Control & Mechatronics Interfacing", "fas fa-microchip", R25_SEM34_NOTES.EC25C17, "Raj Kamal, 'Embedded Systems: Architecture, Programming and Design'", [
        ["Embedded Hardware", "MCU Selection, Memory Map, Clocking & Watchdog Timers."],
        ["Embedded C & I/O", "Registers, Bitwise Logic, Interrupts & Real-Time Loops."],
        ["Sensors & Signal Conditioning", "Strain Gauges, Thermocouples, Encoders & ADC Filtering."],
        ["Actuator Drives", "H-Bridge DC Drives, Stepper Motors, Servos & Relay Interfacing."],
        ["Communication Buses", "UART, I2C, SPI & Automotive CAN Overview."]
      ]),
      c("EN25C03", "English Communication Skills Laboratory – I", "Phonetics, Listening Fluency, Group Discussions & Oral Confidence", "fas fa-microphone", R25_SEM34_NOTES.EN25C03, "Technical Communication Lab Manual", [
        ["Phonetics & Articulation", "Pronunciation, Intonation & Listening Comprehension."],
        ["Group Discussions", "Structured Argumentation & Technical Presentations."]
      ])
    ],
    sem4: [
      c("CS25C16", "Applied Data Science", "Manufacturing Data Analytics, Predictive Maintenance, Regression & Statistical Modeling", "fas fa-chart-line", R25_SEM34_NOTES.CS25C16, "Engineering Data Analytics with Python", [
        ["Industrial Data Wrangling", "Sensor Stream Cleaning, Normalization & Pandas Operations."],
        ["Exploratory Analytics", "Control Charts, Defect Correlations & Heatmaps."],
        ["Regression & Prediction", "Tool Wear Estimation & Multiple Linear Regression."],
        ["Classification Models", "Machine Fault Detection Using Trees & SVM."],
        ["Model Evaluation", "Cross-Validation, Confusion Matrix & Dashboards."]
      ]),
      c("ME25C09", "Kinematics and Dynamics of Machines", "Planar Mechanisms, Velocity/Acceleration, Cams, Gears, Flywheels & Balancing", "fas fa-cogs", R25_SEM34_NOTES.ME25C09, "S.S. Rattan, 'Theory of Machines'", [
        ["Mechanisms & Inversions", "Grashof's Law, Velocity & Acceleration Polygons."],
        ["Cams & Followers", "Displacement Diagrams (SHM, Cycloidal) & Cam Profiles."],
        ["Gears & Gear Trains", "Involute Profiles, Epicyclic Gear Trains & Torque Ratio."],
        ["Force Analysis & Flywheels", "Turning Moment Diagrams & Coefficient of Fluctuation."],
        ["Balancing & Vibrations", "Static/Dynamic Rotor Balancing & Natural Frequency."]
      ]),
      c("CE25C12", "Fluid Mechanics and Machinery", "Fluid Statics, Bernoulli Theorem, Boundary Layer, Turbines & Centrifugal Pumps", "fas fa-water", R25_SEM34_NOTES.CE25C12, "R.K. Bansal, 'A Textbook of Fluid Mechanics and Hydraulic Machines'", [
        ["Fluid Properties & Statics", "Viscosity, Pascal Law, Manometry & Buoyancy."],
        ["Fluid Kinematics & Dynamics", "Continuity, Euler & Bernoulli Equations, Venturimeter."],
        ["Flow Through Pipes", "Darcy-Weisbach, Minor Losses & Boundary Layer Separation."],
        ["Hydraulic Turbines", "Pelton Wheel, Francis & Kaplan Turbines, Cavitation."],
        ["Hydraulic Pumps", "Centrifugal & Reciprocating Pumps, Characteristic Curves."]
      ]),
      c("ME25401", "Thermal Engineering – I", "Air Standard Cycles, IC Engine Testing, Steam Nozzles, Turbines & Compressors", "fas fa-fire-flame-curved", R25_SEM34_NOTES.ME25401, "R.K. Rajput, 'Thermal Engineering'", [
        ["Air Standard Cycles", "Otto, Diesel, Dual & Brayton Cycle Efficiency Analysis."],
        ["IC Engines & Combustion", "SI vs CI Knocking, Carburetion, MPFI & Morse Test."],
        ["Steam Nozzles & Turbines", "Critical Pressure Ratio, Impulse & Reaction Staging."],
        ["Air Compressors", "Single/Multi-Stage Reciprocating & Rotary Compressors."],
        ["Refrigeration Basics", "Vapor Compression COP & Psychrometry."]
      ]),
      c("ME25402", "Manufacturing Processes – I", "Sand Casting, Arc/Gas Welding, Metal Forming, Sheet Metal & Plastic Molding", "fas fa-industry", R25_SEM34_NOTES.ME25402, "Serope Kalpakjian & Steven R. Schmid, 'Manufacturing Engineering and Technology'", [
        ["Metal Casting Processes", "Patterns, Gating Systems, Die & Investment Casting."],
        ["Joining & Welding", "SMAW, TIG, MIG, Spot Welding & Weld Defects."],
        ["Bulk Deformation", "Forging, Rolling, Extrusion & Wire Drawing Mechanics."],
        ["Sheet Metal Forming", "Blanking, Piercing, Bending & Deep Drawing Dies."],
        ["Polymer Processing", "Injection, Blow Molding & Thermoforming Methods."]
      ]),
      c("ME25C10", "Standards in Mechanical Engineering", "ISO Tolerances, GD&T, ASME Boiler Codes, ASTM Testing & Quality Systems", "fas fa-certificate", R25_SEM34_NOTES.ME25C10, "ISO / ASME Mechanical Engineering Standards Reference", [
        ["Metrology & GD&T", "ISO Limits, Fits, Tolerances & Geometric Dimensioning."],
        ["Safety & Pressure Codes", "ASME Boiler & Pressure Vessel Design Guidelines."],
        ["Material & Quality Standards", "ASTM Material Standards & ISO 9001 Quality Auditing."]
      ]),
      c("EN25C04", "English Communication Skills Laboratory – II", "Resume Crafting, Mock Interviews, Workplace Etiquette & SOP Writing", "fas fa-comments", R25_SEM34_NOTES.EN25C04, "Technical Interview & Workplace Communication Workbook", [
        ["Technical Interview Prep", "HR & Technical Storytelling, Behavioral Framing."],
        ["Resume & SOP Drafting", "ATS-Friendly Resumes, Cover Letters & Panel Prep."]
      ])
    ]
  },

  AUTO: {
    sem3: [
      COURSE_MA25C09,
      c("AU25301", "Automotive Engines", "SI & CI Engine Cycles, Valve Timing, Fuel Injection, Cooling & Lubrication", "fas fa-car", R25_SEM34_NOTES.THERMO_GFG, "V. Ganesan, 'Internal Combustion Engines'", [
        ["Engine Cycles & Geometry", "4-Stroke vs 2-Stroke Kinematics, Port/Valve Timing Diagrams."],
        ["Fuel Supply & Ignition", "GDI, CRDI Injectors, Electronic Ignition & ECU Maps."],
        ["Combustion Chambers", "Flame Propagation, Detonation, Diesel Knock & Swirl."],
        ["Supercharging & Turbocharging", "Wastegate Control, Intercoolers & Performance Curves."],
        ["Cooling & Lubrication", "Liquid Cooling Loops, Thermostats, SAE Oils & Additive Systems."]
      ], "Engineering Thermodynamics & AU R2025"),
      c("ME25C11", "Applied Thermodynamics", "Steam Cycles, Compressors, Heat Exchangers & Automotive HVAC Psychrometrics", "fas fa-fire", R25_SEM34_NOTES.ME25301, "P.K. Nag, 'Engineering Thermodynamics'", [
        ["Laws & Ideal Cycles", "First/Second Law Analysis for Automotive Power Cycles."],
        ["Air Compressors & Blowers", "Volumetric Efficiency, Intercooling & Scroll Compressors."],
        ["Vapor Power & Heat Recovery", "Rankine Cycle & Exhaust Waste Heat Recovery Concepts."],
        ["Refrigeration Cycles", "Automotive Vapor Compression R134a / R1234yf Systems."],
        ["Psychrometry & Cabin HVAC", "Sensible Heating, Dehumidification & Cabin Load Estimation."]
      ]),
      c("CE25C11", "Strength of Materials", "Chassis Stress-Strain, Beam Bending, Axle Torsion & Suspension Spring Design", "fas fa-ruler-combined", R25_SEM34_NOTES.CE25C11, "R.K. Bansal, 'Strength of Materials'", [
        ["Stresses & Mohr's Circle", "Principal Stresses in Chassis Brackets & Axles."],
        ["Bending in Beams", "Chassis Side-Member SFD, BMD & Section Modulus."],
        ["Torsion & Drive Shafts", "Propeller Shaft Torque Shear & Angle of Twist."],
        ["Helical & Leaf Springs", "Suspension Deflection & Stiffness Formulas."],
        ["Columns & Thin Shells", "Euler Buckling for Connecting Rods & Pressure Tanks."]
      ]),
      c("ME25C12", "Manufacturing Processes", "Casting Engine Blocks, Forging Crankshafts, Machining, Welding & CNC", "fas fa-industry", R25_SEM34_NOTES.ME25402, "P.N. Rao, 'Manufacturing Technology'", [
        ["Casting & Foundry", "Cylinder Block Sand Casting & Die-Cast Alloy Pistons."],
        ["Forming & Forging", "Closed-Die Crankshaft Forging & Hydroforming Frames."],
        ["Welding Automation", "Robotic Spot Welding of BIW Chassis & Laser Joining."],
        ["Machining & Tooling", "Turning, Milling, Grinding & CNC G-Code Generation."],
        ["Additive & Surface Finish", "Rapid Prototyping & Honing/Superfinishing of Cylinders."]
      ]),
      c("EC25C17", "Embedded Systems", "Automotive ECUs, Sensors, Actuators, PWM Injection & CAN Interfacing", "fas fa-microchip", R25_SEM34_NOTES.EC25C17, "Raj Kamal, 'Embedded Systems'", [
        ["Automotive Microcontrollers", "32-bit MCU Architecture, Timers & Real-Time Interrupts."],
        ["Automotive Sensors", "Crank Position, Lambda O2, MAF, TPS & Wheel Speed."],
        ["Power Actuators", "Solenoid Injectors, Throttle Motor & Fan PWM Drives."],
        ["In-Vehicle Networks", "CAN 2.0B, LIN Bus & OBD-II Diagnostic Messaging."],
        ["RTOS & Safety Concepts", "Watchdogs, Fail-Safe Modes & ISO 26262 Intro."]
      ]),
      c("EN25C03", "English Communication Skills Laboratory – I", "Phonetics, Listening Fluency, Group Discussions & Oral Confidence", "fas fa-microphone", R25_SEM34_NOTES.EN25C03, "Technical Communication Lab Manual", [
        ["Phonetics & Articulation", "Pronunciation, Intonation & Listening Comprehension."],
        ["Group Discussions", "Structured Argumentation & Technical Presentations."]
      ])
    ],
    sem4: [
      c("ME25C09", "Kinematics and Dynamics of Machines", "Slider-Crank Mechanisms, Cams, Differential Gears & Engine Balancing", "fas fa-cogs", R25_SEM34_NOTES.ME25C09, "S.S. Rattan, 'Theory of Machines'", [
        ["Planar Mechanisms", "Four-Bar & Slider-Crank Velocity/Acceleration."],
        ["Valve Cams & Followers", "Cam Profile Synthesis for High-Speed Engines."],
        ["Gears & Differentials", "Epicyclic Automatic Transmission & Differential Trains."],
        ["Inertia Forces & Flywheels", "Turning Moment Fluctuations in Multi-Cylinder Engines."],
        ["Engine Balancing & NVH", "Primary/Secondary Unbalanced Forces & Torsional Vibration."]
      ]),
      c("CE25C12", "Fluid Mechanics and Machinery", "Vehicle Aerodynamics Drag, Pipe Losses, Hydraulic Pumps & Torque Converters", "fas fa-water", R25_SEM34_NOTES.CE25C12, "R.K. Bansal, 'Fluid Mechanics'", [
        ["Fluid Statics & Kinematics", "Hydraulic Brakes, Master Cylinder Pressure & Flow."],
        ["Bernoulli & Pipe Flow", "Coolant Circuit Friction Losses & Pump Sizing."],
        ["External Aerodynamics", "Boundary Layer, Drag Coefficient Cd & Lift Reduction."],
        ["Fluid Coupling & Torque Converters", "Hydrodynamic Power Transmission Efficiency."],
        ["Pumps & Compressors", "Gear Oil Pumps, Coolant Pumps & Hydraulic Actuators."]
      ]),
      c("CS25C16", "Applied Data Science", "Vehicle Telemetry Analytics, Predictive Fault Diagnostics & Drive-Cycle ML", "fas fa-chart-line", R25_SEM34_NOTES.CS25C16, "Python Telemetry & Data Analytics", [
        ["CAN Telemetry Prep", "Cleaning Real-Time Speed, RPM & Battery Data Logs."],
        ["Drive-Cycle EDA", "WLTP/UDDS Fuel/Energy Correlation Plots."],
        ["Predictive Maintenance", "Regression for Brake & Battery SoH Degradation."],
        ["Diagnostic Classification", "Detecting Engine Misfire & Sensor Anomalies."],
        ["Dashboards", "Fleet Performance Metrics & Visualization."]
      ]),
      c("AU25C01", "Automotive Chassis", "Vehicle Frame Layout, Steering Geometry, Suspension, Axles & ABS Braking", "fas fa-car-side", R25_SEM34_NOTES.AU_PDF, "Kirpal Singh, 'Automobile Engineering Vol. 1'", [
        ["Frame & Body Structures", "Ladder, Monocoque Chassis, Subframes & Crash Zones."],
        ["Front Axle & Steering", "Ackermann Geometry, Castor/Camber/Toe & Electric Power Steering."],
        ["Driveline & Rear Axles", "Half-Float, Full-Float Axles & Constant Velocity Joints."],
        ["Suspension Systems", "MacPherson Strut, Double Wishbone, Air & Active Suspension."],
        ["Braking & Wheels", "Disc/Drum Hydraulics, Brake Booster, ABS, EBD & ESC."],
      ], "Anna Univ R2025 Syllabus PDF"),
      c("AU25C02", "Automotive Fuels, Lubricants and Coolants", "Octane/Cetane Ratings, Biofuels, Hydrogen, Synthetic Oils & Thermal Fluids", "fas fa-gas-pump", R25_SEM34_NOTES.THERMO_GFG, "R.K. Rajput / SAE Fuels & Lubricants Handbook", [
        ["Conventional Fuels", "Refining, Volatility, Octane/Cetane & Knock Indices."],
        ["Alternative & Green Fuels", "Ethanol Blends, Biodiesel, CNG, Hydrogen & e-Fuels."],
        ["Combustion Stoichiometry", "Air-Fuel Ratio, Equivalence Ratio & Exhaust Calorimetry."],
        ["Lubrication & SAE Grades", "Hydrodynamic vs Boundary Films, Viscosity Index & Additives."],
        ["Engine & EV Coolants", "Ethylene Glycol Formulations & Dielectric Battery Coolants."]
      ], "Thermodynamics & AU R2025"),
      c("AU25401", "Automotive Pollution and Control", "NOx/CO/PM Formation, Three-Way Catalysts, DPF, SCR & BS-VI/Euro-7 Norms", "fas fa-leaf", R25_SEM34_NOTES.AU_PDF, "B.P. Pundir, 'Engine Emissions: Pollutant Formation and Advances in Control'", [
        ["Pollutant Formation", "NOx, CO, Unburnt HC, Soot & Crankcase/Evaporative Emissions."],
        ["Gasoline Emission Control", "Closed-Loop Lambda Sensor & 3-Way Catalytic Converters."],
        ["Diesel After-Treatment", "EGR, Diesel Particulate Filter (DPF) & SCR AdBlue Systems."],
        ["Measurements & Chassis Dyno", "NDIR, Chemiluminescence, Opacity & Drive-Cycle Testing."],
        ["Zero-Emission Transition", "BS-VI / Euro-7 Standards, EV Well-to-Wheel Savings."]
      ], "Anna Univ R2025 Syllabus PDF"),
      c("AU25402", "Standards in Automobile Engineering", "AIS/CMVR Homologation, ISO 26262 Functional Safety & NCAP Crash Testing", "fas fa-certificate", R25_SEM34_NOTES.AU_PDF, "ARAI / AIS Automotive Industry Standards", [
        ["Vehicle Homologation", "CMVR Regulations, AIS Codes & Type Approval Testing."],
        ["Crash & Safety Standards", "Global NCAP / Bharat NCAP Frontal & Side Impact Specs."],
        ["Functional & EV Safety", "ISO 26262 ASIL Levels & AIS-156 Battery Safety."]
      ], "Anna Univ R2025 Syllabus PDF"),
      c("EN25C04", "English Communication Skills Laboratory – II", "Resume Crafting, Mock Interviews, Workplace Etiquette & SOP Writing", "fas fa-comments", R25_SEM34_NOTES.EN25C04, "Technical Interview & Workplace Communication Workbook", [
        ["Technical Interview Prep", "HR & Technical Storytelling, Behavioral Framing."],
        ["Resume & SOP Drafting", "ATS-Friendly Resumes, Cover Letters & Panel Prep."]
      ])
    ]
  },

  CIVIL: {
    sem3: [
      COURSE_MA25C09,
      c("CE25C02", "Fluid Mechanics and Machinery", "Hydrostatics, Bernoulli Dynamics, Pipe Losses, Open Channels & Hydraulic Pumps", "fas fa-water", R25_SEM34_NOTES.CE25C02, "R.K. Bansal, 'Fluid Mechanics and Hydraulic Machines'", [
        ["Fluid Statics", "Pressure Measurement, Hydrostatic Forces on Submerged Gates & Stability."],
        ["Kinematics & Bernoulli", "Streamlines, Venturimeter, Orifice Meter & Momentum Equation."],
        ["Pipe Flow Losses", "Laminar vs Turbulent, Moody Chart & Pipes in Series/Parallel."],
        ["Open Channel Flow", "Chezy/Manning Formulas, Most Economical Sections & Hydraulic Jump."],
        ["Hydraulic Machines", "Impulse/Reaction Turbines, Centrifugal Pumps & Cavitation."]
      ]),
      c("AG25C01", "Engineering Geology", "Physical Geology, Mineralogy, Igneous/Sedimentary Rocks & Earthquake Hazards", "fas fa-mountain", R25_SEM34_NOTES.AG25C01, "Parbin Singh, 'Engineering and General Geology'", [
        ["General Geology & Plate Tectonics", "Earth Structure, Weathering, Landforms & Seismic Zones."],
        ["Mineralogy", "Crystal Symmetry, Quartz, Feldspar, Mica & Clay Minerals."],
        ["Petrology", "Igneous, Sedimentary & Metamorphic Engineering Properties."],
        ["Structural Geology", "Dip, Strike, Folds, Faults, Joints & Geological Maps."],
        ["Site Investigation", "Dams, Tunnels, Reservoirs, Landslide Mitigation & GIS."],
      ]),
      c("CE25301", "Strength of Materials I", "Axial Stresses, Mohr's Circle, Shear Force, Bending Moment & Torsion", "fas fa-ruler-combined", R25_SEM34_NOTES.CE25301, "R.K. Bansal / S.S. Rattan, 'Strength of Materials'", [
        ["Simple Stresses & Strains", "Thermal Stress, Poisson Ratio & Principal Stresses/Mohr Circle."],
        ["SFD & BMD", "Point Loads, UDL, UVL & Point of Contraflexure."],
        ["Bending & Shear in Beams", "Neutral Axis, Flexural Equation & Shear Stress Profiles."],
        ["Torsion of Shafts", "Power Transmitted, Solid/Hollow Shafts & Helical Springs."],
        ["Two-Dimensional Trusses", "Member Forces in Roof & Bridge Trusses."]
      ]),
      c("CE25C03", "Surveying and Geomatics", "Chain/Compass Surveying, Theodolite Traversing, Leveling, Total Station & GPS", "fas fa-compass", R25_SEM34_NOTES.CE25C03, "B.C. Punmia, 'Surveying Vol. 1 & 2'", [
        ["Chain & Compass Surveying", "Principles, Bearings, Local Attraction & Traversing Corrections."],
        ["Leveling & Contouring", "Dumpy/Auto Level, Rise & Fall Method, Areas & Volumes."],
        ["Theodolite & Tacheometry", "Horizontal/Vertical Angles, Stadia Constants & Trigonometry."],
        ["Curves & Total Station", "Simple Horizontal Curves, EDM & Electronic Total Station."],
        ["Modern Geomatics", "GNSS/GPS Positioning, Drone Photogrammetry & LiDAR Intro."]
      ]),
      c("CE25302", "Computer-aided Building Drawing", "AutoCAD Plan, Elevation, Sectional Views & Residential/Industrial Layouts", "fas fa-drafting-compass", R25_SEM34_NOTES.CE25302, "IS 962 & National Building Code Drafting Guide", [
        ["Architectural Standards", "Building Bylaws, Setbacks, FSI & Room Orientation."],
        ["Residential Plans", "Load-Bearing & Framed Building Floor Plans, Elevations."],
        ["Sectional Detailing", "Staircases, Lintels, Footings, Doors & Plumbing Symbols."]
      ]),
      c("CE25C04", "Surveying and Geomatics Laboratory", "Theodolite Traverse, Auto-Level Contouring & Total Station Area Layout", "fas fa-location-crosshairs", R25_SEM34_NOTES.CE25C04, "Anna University R2025 Civil Surveying Lab Manual", [
        ["Compass & Leveling Field", "Closed Traverse Adjustment & Longitudinal Section."],
        ["Theodolite Heights", "Determination of Heights & Inaccessible Distances."],
        ["Total Station & GPS", "Digital Boundary Stakeout & Topo Mapping."]
      ]),
      c("EN25C03", "English Communication Skills Laboratory – I", "Phonetics, Listening Fluency, Group Discussions & Oral Confidence", "fas fa-microphone", R25_SEM34_NOTES.EN25C03, "Technical Communication Lab Manual", [
        ["Phonetics & Articulation", "Pronunciation, Intonation & Listening Comprehension."],
        ["Group Discussions", "Structured Argumentation & Technical Presentations."]
      ])
    ],
    sem4: [
      c("CE25401", "Strength of Materials II", "Beam Deflection, Indeterminate Propped/Fixed Beams, Columns & Unsymmetrical Bending", "fas fa-bridge", R25_SEM34_NOTES.CE25401, "S.S. Bhavikatti, 'Strength of Materials'", [
        ["Deflection of Beams", "Double Integration, Macaulay & Conjugate Beam Methods."],
        ["Indeterminate Beams", "Fixed, Propped Cantilever & Continuous Beams (Clapeyron)."],
        ["Strain Energy & Virtual Work", "Castigliano Theorems & Deflection of Trusses."],
        ["Columns & Struts", "Euler & Rankine Buckling Loads for End Conditions."],
        ["Advanced Theories of Failure", "Maximum Principal Stress/Shear Theories & Curved Beams."]
      ]),
      c("CE25402", "Soil Mechanics", "Phase Relations, Permeability, Consolidation, Shear Strength & Slope Stability", "fas fa-layer-group", R25_SEM34_NOTES.CE25402, "K.R. Arora, 'Soil Mechanics and Foundation Engineering'", [
        ["Index Properties & Classification", "Void Ratio, Porosity, Atterberg Limits & IS Classification."],
        ["Permeability & Seepage", "Darcy Law, Falling Head Test, Flow Nets & Quicksand."],
        ["Compaction & Consolidation", "Standard/Modified Proctor Test & Terzaghi 1D Consolidation."],
        ["Shear Strength", "Mohr-Coulomb Envelope, Direct Shear, Triaxial & Vane Tests."],
        ["Slope Stability", "Infinite & Finite Slopes, Swedish Slip Circle & Factor of Safety."]
      ]),
      c("CE25C05", "Water Supply Engineering", "Population Forecasting, Water Quality, Treatment Plants, Coagulation & Distribution", "fas fa-faucet-drip", R25_SEM34_NOTES.CE25C05, "S.K. Garg, 'Water Supply Engineering'", [
        ["Demand & Intakes", "Forecasting Methods, River/Reservoir Intakes & Conduit Design."],
        ["Quality Standards", "Physical/Chemical/Biological Parameters & BIS Drinking Specs."],
        ["Water Treatment Units", "Aeration, Coagulation, Flocculation, Sedimentation & Filtration."],
        ["Disinfection & Softening", "Chlorination, Breakpoint, Ion Exchange & RO Basics."],
        ["Distribution Networks", "Dead-End, Grid-Iron Systems, Hardy-Cross & Overhead Tanks."]
      ]),
      c("CE25403", "Introduction to Standards in Civil Engineering", "IS 456 Concrete Code, IS 800 Steel Code, IRC Highway & NBC Safety Codes", "fas fa-certificate", R25_SEM34_NOTES.CE25403, "BIS IS Codes Compendium for Civil Engineers", [
        ["Structural Design Codes", "IS 456 Limit State Philosophy, IS 1893 Earthquake Loads."],
        ["Material & Construction Codes", "IS 10262 Mix Design & NBC Fire/Green Building Norms."],
        ["Transport & Site Safety", "IRC Highway Geometry & OSHA/IS Construction Safety."]
      ]),
      c("CE25C06", "Concrete Technology", "Cement Hydration, Aggregates, Admixtures, IS 10262 Mix Design & Special Concretes", "fas fa-cubes", R25_SEM34_NOTES.CE25C06, "M.S. Shetty, 'Concrete Technology'", [
        ["Constituent Materials", "Cement Types, Bogue Compounds, Grading & Water Specs."],
        ["Chemical & Mineral Admixtures", "Plasticizers, Fly Ash, GGBS & Silica Fume Roles."],
        ["Fresh & Hardened Concrete", "Slump, Compacting Factor, Cube Strength, Creep & Shrinkage."],
        ["Mix Design", "IS 10262 Proportioning Step-by-Step Worked Examples."],
        ["Special Concretes & NDT", "SCC, Fiber Reinforced, High-Strength & Rebound Hammer/UPV."]
      ]),
      c("CE25404", "Design of Reinforced Cement Concrete Elements", "IS 456 Limit State Design of Beams, Shear, Slabs, Columns & Isolated Footings", "fas fa-building", R25_SEM34_NOTES.CE25404, "Pillai & Menon, 'Reinforced Concrete Design'", [
        ["Design Philosophies", "Working Stress vs Limit State, Stress-Strain Curves of Steel/Concrete."],
        ["Singly & Doubly Reinforced Beams", "Moment of Resistance, Flanged T/L Beams."],
        ["Shear, Torsion & Bond", "Shear Stirrups, Development Length & Serviceability Checks."],
        ["One-Way & Two-Way Slabs", "IS 456 Torsion Reinforcement & Cantilever Slabs."],
        ["Columns & Footings", "Axially/Eccentrically Loaded Short Columns & Pad Footings."]
      ]),
      c("CE25405", "Highway Engineering", "Geometric Design, Bituminous Materials, Flexible/Rigid Pavements & Maintenance", "fas fa-road", R25_SEM34_NOTES.CE25405, "S.K. Khanna & C.E.G. Justo, 'Highway Engineering'", [
        ["Highway Planning & Alignment", "IRC Classification, Surveys & Camber/Sight Distance."],
        ["Geometric Design", "Horizontal Curves, Superelevation, Transition & Vertical Curves."],
        ["Highway Materials & Testing", "Aggregate Impact/Abrasion, Bitumen Penetration & Marshall Stability."],
        ["Flexible & Rigid Pavements", "IRC:37 CBR Method, Westergaard Wheel Load & Expansion Joints."],
        ["Traffic & Maintenance", "Pavement Failures, Overlays, Drainage & Intelligent Transport."]
      ]),
      c("CE25C07", "Fluid Mechanics and Machinery Laboratory", "Venturi/Orifice Calibration, Pipe Friction, Pelton Turbine & Centrifugal Pump Tests", "fas fa-faucet", R25_SEM34_NOTES.CE25C07, "Anna University R2025 Civil Hydraulics Lab Manual", [
        ["Flow Metering Labs", "Discharge Coefficient of Venturi & Orifice Meters."],
        ["Pipe Friction & Losses", "Darcy Friction Factor f vs Reynolds Number."],
        ["Turbine & Pump Efficiency", "Characteristics Curves for Pelton, Francis & Centrifugal Pumps."]
      ]),
      c("EN25C04", "English Communication Skills Laboratory – II", "Resume Crafting, Mock Interviews, Workplace Etiquette & SOP Writing", "fas fa-comments", R25_SEM34_NOTES.EN25C04, "Technical Interview & Workplace Communication Workbook", [
        ["Technical Interview Prep", "HR & Technical Storytelling, Behavioral Framing."],
        ["Resume & SOP Drafting", "ATS-Friendly Resumes, Cover Letters & Panel Prep."]
      ])
    ]
  }
};

function renderSubjects() {
  container.innerHTML = "";

  const deptData = subjectData[currentDepartment];
  if (!deptData || !deptData[currentSemester]) {
    container.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding:40px; color:rgba(255,255,255,0.7);">No R2025 subjects found for ${currentDepartment} ${currentSemester.toUpperCase()}.</div>`;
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
    container.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding:40px; color:rgba(255,255,255,0.7); font-size:17px;"><i class="fas fa-search" style="font-size:28px; margin-bottom:12px; display:block; color:#38bdf8;"></i>No 2nd-year R2025 subjects match "${search.value}".</div>`;
  } else {
    filtered.forEach((subject, idx) => {
      const originalIndex = subjects.indexOf(subject);
      const themeCls = SY_THEMES[idx % SY_THEMES.length];
      const isDone = window.isAcadSubjectDone ? window.isAcadSubjectDone(SY_STORAGE_KEY, currentDepartment, currentSemester, subject.title) : false;
      const artHtml = window.getAcademicSubjectSvg ? window.getAcademicSubjectSvg(subject.title + " " + subject.desc, idx) : `<i class="${subject.icon}"></i>`;
      const safeTitle = subject.title.replace(/'/g, "\\'");

      container.innerHTML += `
        <article class="acad-subject-card ${themeCls}" style="animation-delay:${idx * 0.04}s">
          <div class="acad-card-sheen"></div>
          <button type="button" class="card-done-pill ${isDone ? "completed" : ""}" onclick="event.stopPropagation(); markSecondYearDone('${safeTitle}')">
            <i class="fa-solid ${isDone ? "fa-check-circle" : "fa-circle"}"></i> ${isDone ? "Done" : (subject.code || "Track")}
          </button>
          <button type="button" class="card-dots-btn" title="View 5-Unit R2025 Syllabus" onclick="event.stopPropagation(); openSyllabusModal('${currentDepartment}', '${currentSemester}', ${originalIndex})">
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
    window.updateAcadProgressWidget(SY_STORAGE_KEY, subjects, currentDepartment, currentSemester, renderSubjects);
  }
}

function markSecondYearDone(title) {
  if (window.toggleAcadSubjectDone) {
    window.toggleAcadSubjectDone(SY_STORAGE_KEY, currentDepartment, currentSemester, title, renderSubjects);
  }
}

function openSecondYearProgressSummary() {
  const deptData = subjectData[currentDepartment];
  const subjects = (deptData && deptData[currentSemester]) || [];
  let doneCount = 0;
  const rows = subjects.map((s) => {
    const done = window.isAcadSubjectDone ? window.isAcadSubjectDone(SY_STORAGE_KEY, currentDepartment, currentSemester, s.title) : false;
    if (done) doneCount++;
    return `<div class="unit-card" style="display:flex;justify-content:space-between;align-items:center;">
      <span><strong style="color:#38bdf8;">${s.code || ""}</strong> &bull; ${s.title}</span>
      <span style="color:${done ? "#4ade80" : "#94a3b8"};font-weight:700;">${done ? "✓ Completed" : "In Queue"}</span>
    </div>`;
  }).join("");
  document.getElementById("modalDeptTag").innerHTML = `<i class="fas fa-chart-pie"></i> ${currentDepartment} &bull; R2025 &bull; ${currentSemester.toUpperCase()}`;
  document.getElementById("modalSubjectTitle").textContent = `${doneCount} / ${subjects.length} Subjects Completed`;
  document.getElementById("modalSubjectDesc").textContent = "Anna University Regulation 2025 2nd Year Course Progress.";
  document.getElementById("modalUnitsContent").innerHTML = rows;
  document.getElementById("modalLaunchBtn").onclick = () => closeSyllabusModal();
  document.getElementById("syllabusModal").classList.add("active");
}

function openSubject(page, title) {
  if (!page) return;
  if (title && window.isAcadSubjectDone && !window.isAcadSubjectDone(SY_STORAGE_KEY, currentDepartment, currentSemester, title)) {
    window.toggleAcadSubjectDone(SY_STORAGE_KEY, currentDepartment, currentSemester, title, renderSubjects);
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

  if (subject.units && subject.units.length > 0) {
    unitsHtml += `<h4 style="font-size: 14px; color: #38bdf8; margin-bottom: 12px; text-transform: uppercase; letter-spacing: 0.5px;"><i class="fas fa-layer-group" style="margin-right: 6px;"></i> R2025 Module Breakdown (${subject.sourceName || "Poriyaan R2025"})</h4>`;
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
        <strong style="color: #38bdf8; display: block; margin-bottom: 4px;"><i class="fas fa-book"></i> Prescribed Regulation 2025 Textbook:</strong>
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

sem3Btn.addEventListener("click", () => {
  currentSemester = "sem3";
  sem3Btn.classList.add("active");
  sem4Btn.classList.remove("active");
  renderSubjects();
});

sem4Btn.addEventListener("click", () => {
  currentSemester = "sem4";
  sem4Btn.classList.add("active");
  sem3Btn.classList.remove("active");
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
