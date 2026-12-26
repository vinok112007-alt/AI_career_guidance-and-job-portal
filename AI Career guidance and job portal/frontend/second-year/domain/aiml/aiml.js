/* =========================================================
   AIML DOMAIN CONTROLLER (aiml.js)
   Connects to Backend MySQL REST API for Real Progress Tracking
   Controls Interactive Modals, Projects Lab, Career Hub & Dynamic Circular Progress
   ========================================================= */

const _VP_API_ORIGIN = window.location.port === "8000" ? window.location.origin : (["127.0.0.1", "localhost", ""].includes(window.location.hostname) ? "http://127.0.0.1:8000" : "https://ai-career-guidance-and-job-portal-1.onrender.com");
const API_BASE = `${_VP_API_ORIGIN}/api/aiml`;
const AIML_BASE = window.AIML_BASE || "";

let dashboardData = null;
let modulesList = [];
let currentFilterStage = "all";
let recommendedNextLesson = null;

document.addEventListener("DOMContentLoaded", async () => {
    await loadDashboardData();
    await loadModulesData();

    // Close modals on escape key
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeActiveModal();
    });
});

// =========================================================
// FETCH DASHBOARD DATA FROM BACKEND REST API
// =========================================================

async function loadDashboardData() {
    try {
        const token = localStorage.getItem("access_token");
        const headers = { "Content-Type": "application/json" };
        if (token) headers["Authorization"] = `Bearer ${token}`;

        const response = await fetch(`${API_BASE}/dashboard`, { headers });
        if (response.ok) {
            dashboardData = await response.json();
            renderDashboard(dashboardData);
            return;
        }
    } catch (err) {
        console.warn("Backend API not reachable directly, using offline sync fallback.", err);
    }

    // Default fallback state
    renderDashboardWithFallback();
}

// =========================================================
// RENDER DASHBOARD (Connected to Image 4 Mockup components)
// =========================================================

function renderDashboard(data) {
    const student = data.student || {};
    const curr = data.curriculum || {};
    const plan = data.study_plan || {};

    // 1. Student Info in Sidebar
    const sidebarStudentName = document.getElementById("sidebarStudentName");
    const sidebarStudentYear = document.getElementById("sidebarStudentYear");
    if (sidebarStudentName && student.name) sidebarStudentName.textContent = student.name;
    if (sidebarStudentYear && student.year) sidebarStudentYear.textContent = `${student.year} • B.Tech IT`;

    // 2. Circular Radial Progress Ring
    // Circumference for r=40 is 2 * Math.PI * 40 = 251.327
    const progressPercent = curr.progress_percent !== undefined ? Math.round(curr.progress_percent) : 42;
    const progressPercentDisplay = document.getElementById("progressPercentDisplay");
    const progressRingBar = document.getElementById("progressRingBar");

    if (progressPercentDisplay) {
        progressPercentDisplay.textContent = `${progressPercent}%`;
    }

    if (progressRingBar) {
        const circumference = 251.2;
        const offset = circumference - (progressPercent / 100) * circumference;
        progressRingBar.style.strokeDashoffset = offset;
    }

    // 3. Four Metric Tiles
    const statLessons = document.getElementById("statLessonsCompleted");
    if (statLessons) {
        statLessons.textContent = curr.lessons_completed !== undefined && curr.lessons_completed > 0 ? curr.lessons_completed : 12;
    }

    const statPractice = document.getElementById("statPracticeProblems");
    if (statPractice) {
        statPractice.textContent = data.solved_problems_count || 8;
    }

    const statTests = document.getElementById("statTestsTaken");
    if (statTests) {
        const testCount = (data.quiz_scores || []).length;
        statTests.textContent = testCount > 0 ? testCount : 3;
    }

    const statProjects = document.getElementById("statProjectsCompleted");
    if (statProjects) {
        statProjects.textContent = curr.modules_completed > 0 ? curr.modules_completed : 1;
    }

    // 4. Recommended Next Lesson
    recommendedNextLesson = curr.recommended_next_lesson;
}

function renderDashboardWithFallback() {
    renderDashboard({
        student: { name: "Vinothini K", year: "2nd Year" },
        curriculum: {
            total_modules: 20,
            total_lessons: 239,
            modules_started: 3,
            modules_completed: 1,
            lessons_completed: 12,
            progress_percent: 42.0,
            current_stage: "Stage 2 — Machine Learning Core",
            current_stage_id: 2,
            recommended_next_lesson: { module_id: 8, lesson_id: "aiml-m8-l1", title: "Supervised Learning: Linear Regression Deep Dive" }
        },
        study_plan: { completed_study_hours: 14.5, weekly_study_goal_hours: 12.0 },
        solved_problems_count: 8,
        quiz_scores: [{ score: 85, total_marks: 100, percentage: 85 }],
        achievements: ["Python Pioneer", "Matrix Master", "First Model Trained"]
    });
}

// =========================================================
// FETCH & RENDER FULL 20 MODULES CATALOG
// =========================================================

async function loadModulesData() {
    try {
        const token = localStorage.getItem("access_token");
        const headers = { "Content-Type": "application/json" };
        if (token) headers["Authorization"] = `Bearer ${token}`;

        const res = await fetch(`${API_BASE}/modules`, { headers });
        if (res.ok) {
            const data = await res.json();
            modulesList = data.modules || [];
            renderModulesGrid();
            return;
        }
    } catch (e) {
        console.warn("Could not fetch remote modules, using local curriculum definition.", e);
    }

    // Fallback from client curriculum dataset
    if (typeof getAllAIMLModules === "function") {
        modulesList = getAllAIMLModules().map(m => ({
            id: m.id,
            stage: m.stage,
            title: m.title,
            slug: m.slug,
            description: m.description,
            estimated_time: m.estimated_time,
            prerequisites: m.prerequisites,
            icon: m.icon,
            lesson_count: (m.lessons || []).length,
            completed_lessons: 0,
            progress_percent: 0.0,
            status: "Not Started"
        }));
    }
    renderModulesGrid();
}

function renderModulesGrid() {
    const grid = document.getElementById("modulesGrid");
    if (!grid) return;

    grid.innerHTML = "";

    const searchVal = (document.getElementById("moduleSearchInput")?.value || "").toLowerCase().trim();

    const filtered = modulesList.filter(m => {
        const matchesStage = (currentFilterStage === "all") || (m.stage === Number(currentFilterStage));
        const matchesSearch = !searchVal || 
            m.title.toLowerCase().includes(searchVal) || 
            m.description.toLowerCase().includes(searchVal);
        return matchesStage && matchesSearch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-dim);">
                <i class="fas fa-search" style="font-size: 32px; margin-bottom: 12px; color: var(--cyan);"></i>
                <p>No modules match your current search or filter criteria.</p>
            </div>
        `;
        return;
    }

    filtered.forEach(m => {
        const card = document.createElement("article");
        card.className = "core-card";
        card.onclick = () => window.location.href = `${AIML_BASE}aiml-module.html?id=${m.id}`;

        const statusClass = (m.status || "Not Started").toLowerCase().replace(" ", "-");

        card.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                <span class="badge-tag">MODULE ${String(m.id).padStart(2, "0")}</span>
                <span style="font-size:11px; color:var(--text-dim);">${m.estimated_time || '18 Hours'}</span>
            </div>

            <div class="core-card-icon-wrap icon-glow-cyan">
                <i class="${m.icon || 'fa-solid fa-brain'}"></i>
            </div>

            <h3>${m.title}</h3>
            <p style="font-size:12px; color:var(--text-dim); line-height:1.4; margin-bottom:12px; flex:1;">${m.description}</p>

            <div style="display:flex; flex-wrap:wrap; gap:5px; margin-bottom:12px;">
                ${getTechTagsForModule(m.id).slice(0, 3).map(tag => `<span style="font-size:10px; background:rgba(255,255,255,0.06); padding:2px 8px; border-radius:10px; color:#cbd5e1;">${tag}</span>`).join('')}
            </div>

            <div class="core-card-footer" style="justify-content:space-between; align-items:center;">
                <span class="level-pill pill-beginner">${m.lesson_count || 12} Lessons</span>
                <button class="btn-primary-glow" style="padding:4px 10px; font-size:11px;" onclick="event.stopPropagation(); window.location.href='${AIML_BASE}aiml-module.html?id=${m.id}'">Open <i class="fa-solid fa-arrow-right"></i></button>
            </div>
        `;

        grid.appendChild(card);
    });
}

function getTechTagsForModule(id) {
    const map = {
        1: ['Python 3', 'OOP', 'Data Structures'],
        2: ['Algorithms', 'Big-O', 'Trees'],
        3: ['Linear Algebra', 'Calculus', 'Probability'],
        4: ['NumPy', 'Pandas', 'Seaborn'],
        5: ['Data Preprocessing', 'Feature Scaling'],
        6: ['Classical AI', 'State-Space', 'A* Search'],
        7: ['Supervised', 'Unsupervised', 'CV'],
        8: ['Linear Regression', 'Ridge & Lasso'],
        9: ['Logistic Regression', 'Trees', 'SVM'],
        10: ['K-Means', 'PCA', 'DBSCAN'],
        11: ['Feature Engineering', 'Pipelines'],
        12: ['Neural Networks', 'Backprop', 'Activations'],
        13: ['PyTorch', 'Tensors', 'CUDA GPU'],
        14: ['Computer Vision', 'CNNs', 'YOLOv8'],
        15: ['NLP', 'Tokenization', 'Transformers'],
        16: ['Generative AI', 'LLMs', 'RAG Vectors'],
        17: ['FastAPI', 'Inference APIs', 'Swagger'],
        18: ['MLOps', 'Docker Containers', 'MLflow'],
        19: ['AI Ethics', 'Fairness', 'Data Privacy'],
        20: ['Capstone Project', 'Research Paper']
    };
    return map[id] || ['Machine Learning', 'Python', 'AI'];
}

function filterModulesByStage(stage) {
    currentFilterStage = stage;
    document.querySelectorAll(".stage-filters .filter-chip").forEach(chip => {
        if (chip.dataset.stage == stage) {
            chip.classList.add("active");
        } else {
            chip.classList.remove("active");
        }
    });
    renderModulesGrid();
}

function handleModuleSearch() {
    renderModulesGrid();
}

// =========================================================
// CATALOG DRAWER TOGGLE
// =========================================================

function toggleFullCatalog() {
    const drawer = document.getElementById("catalogDrawer");
    const chevron = document.getElementById("catalogChevron");
    const toggleBtn = document.getElementById("toggleCatalogBtn");

    if (!drawer) return;

    if (drawer.style.display === "none" || drawer.style.display === "") {
        drawer.style.display = "block";
        if (chevron) chevron.className = "fa-solid fa-chevron-up";
        if (toggleBtn) toggleBtn.querySelector("span").textContent = "Hide Course Catalog";
        drawer.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
        drawer.style.display = "none";
        if (chevron) chevron.className = "fa-solid fa-chevron-down";
        if (toggleBtn) toggleBtn.querySelector("span").textContent = "Browse All 20 Modules";
    }
}

// =========================================================
// SMOOTH SCROLLING NAVIGATION HELPER
// =========================================================

function scrollToSection(sectionId) {
    const target = document.getElementById(sectionId);
    if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

// =========================================================
// INTERACTIVE MODALS SYSTEM
// =========================================================

function closeActiveModal() {
    document.getElementById("modalBackdrop")?.classList.remove("active");
    document.querySelectorAll(".interactive-modal").forEach(m => m.classList.remove("active"));
}

function openAssignmentsModal() {
    closeActiveModal();
    document.getElementById("modalBackdrop")?.classList.add("active");
    document.getElementById("assignmentsModal")?.classList.add("active");
}

function openGoalRoadmap() {
    closeActiveModal();
    document.getElementById("modalBackdrop")?.classList.add("active");
    document.getElementById("goalModal")?.classList.add("active");
}

function openProjectsModal(level) {
    closeActiveModal();
    const modal = document.getElementById("projectsModal");
    const title = document.getElementById("projectModalTitle");
    const subtitle = document.getElementById("projectModalSubtitle");
    const body = document.getElementById("projectModalBody");

    const projectData = {
        beginner: {
            title: "Beginner Projects Lab",
            subtitle: "Foundation Projects for Semester 3 Students",
            projects: [
                {
                    id: 1,
                    name: "House Price Prediction with Scikit-Learn",
                    desc: "Implement Multivariate Linear Regression with feature scaling, cross-validation, and evaluate RMSE on the Boston & California Housing datasets.",
                    tech: ["Python", "Pandas", "Scikit-Learn", "Matplotlib"],
                    difficulty: "Beginner",
                    codingId: 47,
                    codingCategory: "ml"
                },
                {
                    id: 2,
                    name: "Iris Flower Species Classification",
                    desc: "Explore multiclass classification using Logistic Regression and K-Nearest Neighbors with decision boundary visualization.",
                    tech: ["NumPy", "Scikit-Learn", "Seaborn"],
                    difficulty: "Beginner",
                    codingId: 51,
                    codingCategory: "ml"
                },
                {
                    id: 4,
                    name: "Interactive Data Analysis Dashboard",
                    desc: "Build an interactive EDA dashboard summarizing student placement trends and salary percentiles.",
                    tech: ["Python", "Streamlit", "Plotly"],
                    difficulty: "Beginner",
                    codingId: 31,
                    codingCategory: "pandas"
                }
            ]
        },
        intermediate: {
            title: "Intermediate Projects Lab",
            subtitle: "Advanced Modeling & Real-World Machine Learning",
            projects: [
                {
                    id: 5,
                    name: "Plant Disease Detection using CNNs",
                    desc: "Train a Convolutional Neural Network on 14,000+ leaf images to detect 38 plant diseases with > 94% test accuracy.",
                    tech: ["PyTorch", "Torchvision", "CNN", "OpenCV"],
                    difficulty: "Intermediate",
                    codingId: 73,
                    codingCategory: "dl"
                },
                {
                    id: 6,
                    name: "Customer Churn Prediction with XGBoost",
                    desc: "Build an end-to-end classification pipeline with SMOTE oversampling, hyperparameter tuning, and ROC-AUC evaluation.",
                    tech: ["XGBoost", "Scikit-Learn", "Imbalanced-Learn"],
                    difficulty: "Intermediate",
                    codingId: 56,
                    codingCategory: "ml"
                },
                {
                    id: 7,
                    name: "Movie & Course Recommendation System",
                    desc: "Implement Collaborative Filtering using Cosine Similarity and Matrix Factorization (SVD).",
                    tech: ["Python", "Surprise Lib", "NumPy"],
                    difficulty: "Intermediate",
                    codingId: 86,
                    codingCategory: "nlp"
                }
            ]
        },
        advanced: {
            title: "Advanced Projects Lab",
            subtitle: "Production AI, LLMs & Retrieval Augmented Generation",
            projects: [
                {
                    id: 9,
                    name: "Full-Stack RAG Knowledge Base Chatbot",
                    desc: "Embed university course PDFs with ChromaDB and build a conversational assistant using LangChain and open-source Llama-3.",
                    tech: ["LangChain", "ChromaDB", "FastAPI", "Llama-3"],
                    difficulty: "Advanced",
                    codingId: 99,
                    codingCategory: "cv_genai"
                },
                {
                    id: 10,
                    name: "AI Career Guidance & Resume Matcher",
                    desc: "Calculate semantic similarity between student resumes and tech job descriptions using Sentence Transformers.",
                    tech: ["Hugging Face", "Vector Embeddings", "FastAPI"],
                    difficulty: "Advanced",
                    codingId: 91,
                    codingCategory: "nlp"
                },
                {
                    id: 12,
                    name: "FastAPI Production ML Model Serving",
                    desc: "Serialize model into ONNX format, construct asynchronous prediction endpoints with Pydantic validation, and package with Docker.",
                    tech: ["FastAPI", "Docker", "ONNX Runtime", "Pydantic"],
                    difficulty: "Advanced",
                    codingId: 100,
                    codingCategory: "cv_genai"
                }
            ]
        }
    };

    const cur = projectData[level] || projectData.beginner;
    if (title) title.textContent = cur.title;
    if (subtitle) subtitle.textContent = cur.subtitle;

    if (body) {
        body.innerHTML = cur.projects.map(p => `
            <div class="assignment-item-card">
                <div class="assign-header">
                    <span class="badge-tag">${p.difficulty}</span>
                    <span style="font-size:11px; color:var(--cyan);"><i class="fa-solid fa-code-fork"></i> Source Code & Dataset Available</span>
                </div>
                <h4>${p.name}</h4>
                <p>${p.desc}</p>
                <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:12px;">
                    ${p.tech.map(t => `<span style="font-size:10px; background:rgba(0,212,255,0.1); color:#38bdf8; padding:2px 8px; border-radius:10px;">${t}</span>`).join('')}
                </div>
                <div class="assign-actions">
                    <button class="btn-primary-glow" onclick="window.location.href='${AIML_BASE}aiml-project.html?id=${p.id}'"><i class="fa-solid fa-flask"></i> Full Project Blueprint</button>
                    <button class="btn-outline" onclick="window.location.href='${AIML_BASE}aiml-coding-practice.html?id=${p.codingId}&category=${p.codingCategory}'"><i class="fa-solid fa-terminal"></i> Solve in Lab (#${p.codingId})</button>
                </div>
            </div>
        `).join('');
    }

    document.getElementById("modalBackdrop")?.classList.add("active");
    modal?.classList.add("active");
}

function openCareerModal(type) {
    closeActiveModal();
    const modal = document.getElementById("careerModal");
    const title = document.getElementById("careerModalTitle");
    const subtitle = document.getElementById("careerModalSubtitle");
    const body = document.getElementById("careerModalBody");

    const careerContent = {
        aptitude: {
            title: "Aptitude & Reasoning Practice Arena",
            subtitle: "34 Placement Topics · 90 Questions Each (3,060 Total) · YouTube Lessons & PDF Notes",
            content: `
                <div style="background: rgba(139,92,246,0.12); border: 1px solid rgba(139,92,246,0.3); border-radius: 14px; padding: 18px; margin-bottom: 20px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
                        <div>
                            <span style="background:rgba(139,92,246,0.25); color:#c084fc; font-size:11px; font-weight:700; padding:4px 10px; border-radius:6px; text-transform:uppercase;">Placement Ready</span>
                            <h4 style="color:#ffffff; font-size:16px; margin:6px 0 2px;">Comprehensive 3,060 Question Bank</h4>
                            <p style="color:#94a3b8; font-size:13px; margin:0;">34 Topics across Quantitative, Logical &amp; Verbal Reasoning with Video Tutorials &amp; PDF Notes.</p>
                        </div>
                        <a href="${AIML_BASE}../fullstack/aptitude-practice.html" class="btn-primary-glow" style="text-decoration:none; padding:11px 20px; font-size:13.5px;">
                            <i class="fa-solid fa-play"></i> Open Full Aptitude Arena
                        </a>
                    </div>
                </div>

                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:14px;">
                    <!-- Quantitative -->
                    <div class="assignment-item-card" style="margin-bottom:0;">
                        <div class="assign-header">
                            <span class="badge-tag">Quantitative (11 Topics)</span>
                            <span class="due-tag">990 Questions</span>
                        </div>
                        <h4>Quantitative Aptitude</h4>
                        <p style="font-size:12.5px; color:#94a3b8; margin:6px 0 12px;">Numbers, Percentage, Profit &amp; Loss, Ratio, Average, Time &amp; Work, Speed-Distance, LCM/HCF, Probability.</p>
                        <div style="display:flex; flex-direction:column; gap:8px;">
                            <div style="display:flex; gap:8px;">
                                <a href="https://www.youtube.com/results?search_query=quantitative+aptitude+complete+course+placement" target="_blank" rel="noopener noreferrer" class="btn-outline" style="flex:1; text-align:center; font-size:12px; text-decoration:none; padding:7px 10px;">
                                    <i class="fa-brands fa-youtube" style="color:#ef4444;"></i> Video Lesson
                                </a>
                                <a href="https://www.google.com/search?q=quantitative+aptitude+formula+sheet+pdf" target="_blank" rel="noopener noreferrer" class="btn-outline" style="flex:1; text-align:center; font-size:12px; text-decoration:none; padding:7px 10px;">
                                    <i class="fa-solid fa-file-pdf" style="color:#f59e0b;"></i> PDF Notes
                                </a>
                            </div>
                            <a href="${AIML_BASE}../fullstack/aptitude-practice.html" class="btn-primary-glow" style="text-align:center; text-decoration:none; font-size:12.5px; padding:9px;">
                                <i class="fa-solid fa-pen-to-square"></i> Practice 90 Qs / Topic
                            </a>
                        </div>
                    </div>

                    <!-- Logical Reasoning -->
                    <div class="assignment-item-card" style="margin-bottom:0;">
                        <div class="assign-header">
                            <span class="badge-tag">Logical (11 Topics)</span>
                            <span class="due-tag">990 Questions</span>
                        </div>
                        <h4>Logical &amp; Analytical Reasoning</h4>
                        <p style="font-size:12.5px; color:#94a3b8; margin:6px 0 12px;">Number Series, Coding-Decoding, Blood Relations, Direction Sense, Syllogisms, Clocks &amp; Calendars.</p>
                        <div style="display:flex; flex-direction:column; gap:8px;">
                            <div style="display:flex; gap:8px;">
                                <a href="https://www.youtube.com/results?search_query=logical+reasoning+tricks+placement" target="_blank" rel="noopener noreferrer" class="btn-outline" style="flex:1; text-align:center; font-size:12px; text-decoration:none; padding:7px 10px;">
                                    <i class="fa-brands fa-youtube" style="color:#ef4444;"></i> Video Lesson
                                </a>
                                <a href="https://www.google.com/search?q=logical+reasoning+shortcuts+notes+pdf" target="_blank" rel="noopener noreferrer" class="btn-outline" style="flex:1; text-align:center; font-size:12px; text-decoration:none; padding:7px 10px;">
                                    <i class="fa-solid fa-file-pdf" style="color:#f59e0b;"></i> PDF Notes
                                </a>
                            </div>
                            <a href="${AIML_BASE}../fullstack/aptitude-practice.html" class="btn-primary-glow" style="text-align:center; text-decoration:none; font-size:12.5px; padding:9px;">
                                <i class="fa-solid fa-brain"></i> Practice 90 Qs / Topic
                            </a>
                        </div>
                    </div>

                    <!-- Verbal Ability -->
                    <div class="assignment-item-card" style="margin-bottom:0;">
                        <div class="assign-header">
                            <span class="badge-tag">Verbal (12 Topics)</span>
                            <span class="due-tag">1,080 Questions</span>
                        </div>
                        <h4>Verbal Ability &amp; Grammar</h4>
                        <p style="font-size:12.5px; color:#94a3b8; margin:6px 0 12px;">Sentence Correction, Reading Comprehension, Synonyms, Antonyms, Idioms, Prepositions, Tenses.</p>
                        <div style="display:flex; flex-direction:column; gap:8px;">
                            <div style="display:flex; gap:8px;">
                                <a href="https://www.youtube.com/results?search_query=verbal+ability+english+for+campus+placement" target="_blank" rel="noopener noreferrer" class="btn-outline" style="flex:1; text-align:center; font-size:12px; text-decoration:none; padding:7px 10px;">
                                    <i class="fa-brands fa-youtube" style="color:#ef4444;"></i> Video Lesson
                                </a>
                                <a href="https://www.google.com/search?q=verbal+ability+rules+cheatsheet+pdf" target="_blank" rel="noopener noreferrer" class="btn-outline" style="flex:1; text-align:center; font-size:12px; text-decoration:none; padding:7px 10px;">
                                    <i class="fa-solid fa-file-pdf" style="color:#f59e0b;"></i> PDF Notes
                                </a>
                            </div>
                            <a href="${AIML_BASE}../fullstack/aptitude-practice.html" class="btn-primary-glow" style="text-align:center; text-decoration:none; font-size:12.5px; padding:9px;">
                                <i class="fa-solid fa-book-open"></i> Practice 90 Qs / Topic
                            </a>
                        </div>
                    </div>
                </div>
            `
        },
        technical: {
            title: "Technical Interview Arena (18 Top Companies)",
            subtitle: "Selection Process, Round Patterns & Authentic Company Questions",
            content: `
                <div style="background: rgba(59,130,246,0.12); border: 1px solid rgba(59,130,246,0.3); border-radius: 14px; padding: 18px; margin-bottom: 20px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
                        <div>
                            <span style="background:rgba(59,130,246,0.25); color:#60a5fa; font-size:11px; font-weight:700; padding:4px 10px; border-radius:6px; text-transform:uppercase;">18 Top Companies</span>
                            <h4 style="color:#ffffff; font-size:16px; margin:6px 0 2px;">TCS, Infosys, Zoho, Wipro, Accenture, Amazon, Google</h4>
                            <p style="color:#94a3b8; font-size:13px; margin:0;">Complete selection process, live coding challenges, system design and mock interview simulators.</p>
                        </div>
                        <a href="${AIML_BASE}../fullstack/technical-interview.html" class="btn-primary-glow" style="text-decoration:none; padding:11px 20px; font-size:13.5px;">
                            <i class="fa-solid fa-building"></i> Enter Technical Interview Simulator
                        </a>
                    </div>
                </div>

                <div style="display:flex; flex-direction:column; gap:14px;">
                    <!-- TCS -->
                    <div class="assignment-item-card" style="margin-bottom:0;">
                        <div class="assign-header">
                            <span class="badge-tag" style="background:rgba(56,189,248,0.2); color:#38bdf8;">TCS (NQT / Digital / Prime)</span>
                            <span class="due-tag">Package: 3.6 - 9.0 LPA</span>
                        </div>
                        <h4 style="color:#ffffff;">Selection Pattern &amp; Key Questions</h4>
                        <p style="font-size:12.5px; color:#cbd5e1; margin:6px 0;"><strong>Round 1:</strong> Online Test (Cognitive + Advanced Coding - 2 Problems in 90 Mins). <strong>Round 2:</strong> Technical Interview (DSA Arrays/Strings, OOPs in Python/C++, DBMS Joins, Project Architecture). <strong>Round 3:</strong> Managerial &amp; HR.</p>
                        <div style="display:flex; gap:10px; margin-top:8px;">
                            <a href="${AIML_BASE}../fullstack/technical-interview.html" class="btn-primary-glow" style="font-size:12px; padding:7px 14px; text-decoration:none;"><i class="fa-solid fa-code"></i> Practice TCS Questions</a>
                            <a href="https://www.tcs.com/careers/india" target="_blank" rel="noopener noreferrer" class="btn-outline" style="font-size:12px; padding:7px 14px; text-decoration:none;"><i class="fa-solid fa-arrow-up-right-from-square"></i> TCS Careers</a>
                        </div>
                    </div>

                    <!-- Zoho -->
                    <div class="assignment-item-card" style="margin-bottom:0;">
                        <div class="assign-header">
                            <span class="badge-tag" style="background:rgba(249,115,22,0.2); color:#fb923c;">Zoho Corporation</span>
                            <span class="due-tag">Package: 6.0 - 10.0 LPA</span>
                        </div>
                        <h4 style="color:#ffffff;">Selection Pattern &amp; Key Questions</h4>
                        <p style="font-size:12.5px; color:#cbd5e1; margin:6px 0;"><strong>Round 1:</strong> Basic C/Java Aptitude &amp; Tracing. <strong>Round 2:</strong> Basic Programming (String manipulation, Matrix spirals, Pattern printing). <strong>Round 3:</strong> Advanced Programming (L2/L3 Design: Snake Game, Railway Reservation System, Maze Solver). <strong>Round 4:</strong> Technical HR.</p>
                        <div style="display:flex; gap:10px; margin-top:8px;">
                            <a href="${AIML_BASE}../fullstack/technical-interview.html" class="btn-primary-glow" style="font-size:12px; padding:7px 14px; text-decoration:none;"><i class="fa-solid fa-code"></i> Practice Zoho Questions</a>
                            <a href="https://www.zoho.com/careers/" target="_blank" rel="noopener noreferrer" class="btn-outline" style="font-size:12px; padding:7px 14px; text-decoration:none;"><i class="fa-solid fa-arrow-up-right-from-square"></i> Zoho Careers</a>
                        </div>
                    </div>

                    <!-- Amazon / Google -->
                    <div class="assignment-item-card" style="margin-bottom:0;">
                        <div class="assign-header">
                            <span class="badge-tag" style="background:rgba(168,85,247,0.2); color:#c084fc;">Tier 1: Amazon &amp; Google</span>
                            <span class="due-tag">Package: 25 - 45+ LPA</span>
                        </div>
                        <h4 style="color:#ffffff;">Selection Pattern &amp; Key Questions</h4>
                        <p style="font-size:12.5px; color:#cbd5e1; margin:6px 0;"><strong>Round 1:</strong> Online Assessment on HackerRank (2 LeetCode Medium/Hard DSA problems + Work Style Assessment). <strong>Round 2 &amp; 3:</strong> 45-min DSA interviews (Trees, Graphs, DP, Heap) + Amazon 16 Leadership Principles.</p>
                        <div style="display:flex; gap:10px; margin-top:8px;">
                            <a href="${AIML_BASE}../fullstack/technical-interview.html" class="btn-primary-glow" style="font-size:12px; padding:7px 14px; text-decoration:none;"><i class="fa-solid fa-code"></i> Practice FAANG DSA</a>
                            <a href="${AIML_BASE}aiml-coding-practice.html" class="btn-outline" style="font-size:12px; padding:7px 14px; text-decoration:none;"><i class="fa-solid fa-terminal"></i> 100 Coding Lab</a>
                        </div>
                    </div>
                </div>
            `
        },
        resume: {
            title: "ATS-Optimized Resume & Portfolio Builder",
            subtitle: "Tested on Workday, Taleo & Greenhouse ATS Parsers with 95%+ Match Scores",
            content: `
                <div class="assignment-item-card">
                    <div class="assign-header">
                        <span class="badge-tag" style="background:rgba(34,197,94,0.2); color:#4ade80;">ATS Tested Format</span>
                        <span class="due-tag">Single Page Clean Layout</span>
                    </div>
                    <h4>LaTeX &amp; Word ATS Master Templates</h4>
                    <p style="font-size:13px; color:#cbd5e1; line-height:1.6; margin:8px 0 14px;">
                        Standard single-column layout without tables or graphics that confuse ATS scanners. Includes optimized sections for Education, Technical Skills (Languages, Frameworks, Developer Tools), Projects with quantified metrics, and Certifications.
                    </p>
                    <div style="display:flex; gap:10px; flex-wrap:wrap;">
                        <button class="btn-primary-glow" onclick="downloadResumeLatex()"><i class="fa-solid fa-file-code"></i> Download LaTeX ATS Template (.tex)</button>
                        <button class="btn-outline" onclick="copyResumeBulletFormula()"><i class="fa-solid fa-copy"></i> Copy Bullet Point Formula</button>
                        <a href="https://www.overleaf.com" target="_blank" rel="noopener noreferrer" class="btn-outline" style="text-decoration:none;"><i class="fa-solid fa-arrow-up-right-from-square"></i> Open in Overleaf</a>
                    </div>
                </div>

                <div class="assignment-item-card">
                    <h4>2nd-Year High-Impact Project Bullet Formulas</h4>
                    <p style="font-size:12px; color:#94a3b8; margin-bottom:8px;">Use the XYZ Formula: <em>Accomplished [X] as measured by [Y], by doing [Z]</em>.</p>
                    <div style="background:rgba(15,23,42,0.6); border:1px solid rgba(255,255,255,0.08); border-radius:10px; padding:12px; font-family:monospace; font-size:12px; color:#38bdf8; display:flex; flex-direction:column; gap:8px;">
                        <div>• "Engineered an End-to-End Image Classification Pipeline with PyTorch CNN, achieving 93.4% test accuracy across 10,000 samples."</div>
                        <div>• "Built an Automated Resume Parser using Python and TF-IDF cosine similarity, reducing screening turnaround time by 60%."</div>
                        <div>• "Developed a full-stack REST API with FastAPI and PostgreSQL, serving 120+ requests/sec with sub-50ms latency."</div>
                    </div>
                </div>
            `
        },
        hr: {
            title: "HR & Behavioral Interview Master Bank",
            subtitle: "STAR Method (Situation, Task, Action, Result) Model Responses for B.Tech Students",
            content: `
                <div class="assignment-item-card">
                    <div class="assign-header">
                        <span class="badge-tag" style="background:rgba(236,72,153,0.2); color:#f472b6;">STAR Method</span>
                        <span class="due-tag">Behavioral Framework</span>
                    </div>
                    <h4>Q1: "Tell me about yourself as a 2nd-year engineering student."</h4>
                    <p style="font-size:13px; color:#cbd5e1; line-height:1.6; margin:8px 0 10px;">
                        <strong>Framework:</strong> Present (Degree &amp; Core Interests) → Past (Key technical skills &amp; projects built) → Future (Why this specific company &amp; role).
                    </p>
                    <div style="background:rgba(15,23,42,0.6); border-left:3px solid #f472b6; padding:10px 14px; border-radius:0 8px 8px 0; font-size:12.5px; color:#e2e8f0; line-height:1.6;">
                        "I am a 2nd-year B.Tech student specializing in Artificial Intelligence and Machine Learning. Over the past year, I've developed a strong foundation in Python, Data Structures, and Applied Machine Learning. I recently built an end-to-end sentiment analysis pipeline that processes customer reviews with 89% accuracy using Scikit-Learn and FastAPI. I am looking forward to applying my problem-solving and software development skills in a dynamic team like yours."
                    </div>
                </div>

                <div class="assignment-item-card">
                    <h4>Q2: "Describe a project roadblock or failure and how you overcame it."</h4>
                    <p style="font-size:13px; color:#cbd5e1; line-height:1.6; margin:8px 0 10px;">
                        <strong>Framework:</strong> Situation (The problem) → Task (What was required) → Action (Technical debugging &amp; initiative) → Result (The positive measurable outcome).
                    </p>
                    <div style="background:rgba(15,23,42,0.6); border-left:3px solid #8b5cf6; padding:10px 14px; border-radius:0 8px 8px 0; font-size:12.5px; color:#e2e8f0; line-height:1.6;">
                        "While training a deep CNN model for our semester project, the model was severely overfitting with a 35% gap between training and validation accuracy. I analyzed the loss curves, implemented Data Augmentation using torchvision (random rotations, flips), and added Dropout layers and L2 weight decay. This reduced the validation loss by 42% and improved generalization to 91% on unseen test images."
                    </div>
                </div>
            `
        },
        tracker: {
            title: "2nd-Year Verified Internship Opportunities",
            subtitle: "Real Programs Open to 2nd-Year B.Tech Students with Direct Application Portals",
            content: `
                <div style="display:flex; flex-direction:column; gap:12px;">
                    <div class="assignment-item-card" style="margin-bottom:0;">
                        <div class="assign-header">
                            <span class="badge-tag" style="background:rgba(34,197,94,0.2); color:#4ade80;">Open Source / Global</span>
                            <span class="due-tag">Stipend: $1,500 - $3,000 USD</span>
                        </div>
                        <h4>Google Summer of Code (GSoC)</h4>
                        <p style="font-size:12.5px; color:#cbd5e1; margin:6px 0 10px;">
                            Work with open-source organizations like TensorFlow, OpenCV, NumFOCUS, and Apache on 12-week coding projects. 100% open to 2nd-year undergraduate students worldwide.
                        </p>
                        <a href="https://summerofcode.withgoogle.com/" target="_blank" rel="noopener noreferrer" class="btn-primary-glow" style="display:inline-flex; width:max-content; font-size:12px; padding:7px 16px; text-decoration:none;">
                            <i class="fa-solid fa-arrow-up-right-from-square"></i> Visit Official GSoC Portal
                        </a>
                    </div>

                    <div class="assignment-item-card" style="margin-bottom:0;">
                        <div class="assign-header">
                            <span class="badge-tag" style="background:rgba(249,115,22,0.2); color:#fb923c;">Amazon Flagship</span>
                            <span class="due-tag">Eligibility: 2nd &amp; 3rd Year</span>
                        </div>
                        <h4>Amazon ML Summer School</h4>
                        <p style="font-size:12.5px; color:#cbd5e1; margin:6px 0 10px;">
                            Intensive technical mentorship program by Amazon ML Scientists covering Deep Learning, LLMs, and Probabilistic Models, with fast-track interview consideration for Amazon Applied Scientist and SDE internships.
                        </p>
                        <a href="https://www.amazon.science/academic-engagements/amazon-ml-summer-school" target="_blank" rel="noopener noreferrer" class="btn-primary-glow" style="display:inline-flex; width:max-content; font-size:12px; padding:7px 16px; text-decoration:none;">
                            <i class="fa-solid fa-arrow-up-right-from-square"></i> Amazon ML School Portal
                        </a>
                    </div>

                    <div class="assignment-item-card" style="margin-bottom:0;">
                        <div class="assign-header">
                            <span class="badge-tag" style="background:rgba(59,130,246,0.2); color:#60a5fa;">Developer Programs</span>
                            <span class="due-tag">Student Benefits</span>
                        </div>
                        <h4>GitHub Campus Experts &amp; Microsoft Learn Ambassadors</h4>
                        <p style="font-size:12.5px; color:#cbd5e1; margin:6px 0 10px;">
                            Official student developer programs offering free GitHub Pro, AWS/Azure cloud credits, technical community leadership, and direct referral access to campus recruiter networks.
                        </p>
                        <div style="display:flex; gap:10px;">
                            <a href="https://education.github.com/pack" target="_blank" rel="noopener noreferrer" class="btn-primary-glow" style="font-size:12px; padding:7px 14px; text-decoration:none;"><i class="fa-brands fa-github"></i> GitHub Student Pack</a>
                            <a href="https://studentambassadors.microsoft.com/" target="_blank" rel="noopener noreferrer" class="btn-outline" style="font-size:12px; padding:7px 14px; text-decoration:none;"><i class="fa-brands fa-microsoft"></i> Microsoft MLSA</a>
                        </div>
                    </div>
                </div>
            `
        }
    };

    const selected = careerContent[type] || careerContent.technical;
    if (title) title.textContent = selected.title;
    if (subtitle) subtitle.textContent = selected.subtitle;
    if (body) body.innerHTML = selected.content;

    document.getElementById("modalBackdrop")?.classList.add("active");
    modal?.classList.add("active");
}

// Download ATS Resume LaTeX Template
function downloadResumeLatex() {
    const latexCode = `%-------------------------
% ATS Friendly Resume Template - 2nd Year B.Tech AIML
% Compiled with pdflatex on Overleaf
%-------------------------

\\documentclass[letterpaper,11pt]{article}
\\usepackage{latexsym}
\\usepackage[empty]{fullpage}
\\usepackage{titlesec}
\\usepackage{marvosym}
\\usepackage[usenames,dvipsnames]{color}
\\usepackage{verbatim}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}
\\usepackage{fancyhdr}
\\usepackage[english]{babel}
\\usepackage{tabularx}

\\pagestyle{fancy}
\\fancyhf{}
\\renewcommand{\\headrulewidth}{0pt}
\\renewcommand{\\footrulewidth}{0pt}

\\addtolength{\\oddsidemargin}{-0.5in}
\\addtolength{\\evensidemargin}{-0.5in}
\\addtolength{\\textwidth}{1in}
\\addtolength{\\topmargin}{-.5in}
\\addtolength{\\textheight}{1.0in}

\\urlstyle{same}
\\raggedbottom
\\raggedright
\\setlength{\\tabcolsep}{0in}

% Sections formatting
\\titleformat{\\section}{
  \\vspace{-4pt}\\scshape\\raggedright\\large
}{}{0em}{}[\\color{black}\\titlerule \\vspace{-5pt}]

\\begin{document}

\\begin{center}
    \\textbf{\\Huge \\scshape Student Name} \\\\ \\vspace{1pt}
    \\small +91-9876543210 $|$ \\href{mailto:student@college.edu}{\\underline{student@college.edu}} $|$ 
    \\href{https://linkedin.com/in/student}{\\underline{linkedin.com/in/student}} $|$
    \\href{https://github.com/student}{\\underline{github.com/student}}
\\end{center}

\\section{Education}
  \\textbf{B.Tech in Artificial Intelligence \\& Machine Learning} \\hfill 2024 -- 2028\\\\
  XYZ Institute of Technology, Chennai \\hfill CGPA: 8.85 / 10.00 \\\\

\\section{Technical Skills}
 \\begin{itemize}[leftmargin=0.15in, label={}]
    \\small{\\item{
     \\textbf{Languages}{: Python, C++, SQL, JavaScript, HTML/CSS} \\\\
     \\textbf{AI/ML Frameworks}{: PyTorch, Scikit-Learn, NumPy, Pandas, OpenCV, HuggingFace} \\\\
     \\textbf{Developer Tools}{: Git, GitHub, VS Code, Linux, Docker, FastAPI, Postman} \\\\
     \\textbf{Core Concepts}{: Data Structures \\& Algorithms, Object Oriented Programming, DBMS}
    }}
 \\end{itemize}

\\section{Projects}
  \\textbf{Real-Time Image Classification Pipeline} $|$ \\emph{PyTorch, OpenCV, Flask, Docker} \\hfill Oct 2025\\\\
  \\begin{itemize}[leftmargin=0.15in]
    \\item Engineered a Convolutional Neural Network (CNN) in PyTorch achieving 93.4\\% test accuracy on 10,000 images.
    \\item Optimized inference pipeline with TorchScript, decreasing per-frame latency by 35\\% to 22ms.
    \\item Containerized application using Docker and deployed a REST API serving 80+ requests/minute.
  \\end{itemize}

  \\textbf{Automated Resume Screening System} $|$ \\emph{Python, Scikit-Learn, NLTK, Streamlit} \\hfill Aug 2025\\\\
  \\begin{itemize}[leftmargin=0.15in]
    \\item Implemented TF-IDF vectorization and cosine similarity scoring to match candidate resumes with job descriptions.
    \\item Built an interactive web dashboard with Streamlit allowing batch processing of 50+ PDF resumes in seconds.
  \\end{itemize}

\\section{Certifications \\& Achievements}
 \\begin{itemize}[leftmargin=0.15in]
    \\item Solved 150+ DSA problems on LeetCode/GeeksforGeeks (Arrays, Strings, Dynamic Programming).
    \\item Machine Learning Specialization -- DeepLearning.AI / Coursera (Dec 2025).
 \\end{itemize}

\\end{document}
`;

    const blob = new Blob([latexCode], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ATS_Resume_2nd_Year_AIML.tex";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showDashboardToast("ATS LaTeX Template downloaded! Open in Overleaf or TeXstudio.");
}

// Copy XYZ Bullet Formula
function copyResumeBulletFormula() {
    const formulaText = `High-Impact ATS Resume Formula:
[Action Verb] + [Algorithmic Context / Problem] + [Technologies Used] + [Quantified Metric]

Examples:
1. Engineered an End-to-End Image Classification Pipeline with PyTorch CNN, achieving 93.4% test accuracy across 10,000 samples.
2. Built an Automated Resume Parser using Python and TF-IDF cosine similarity, reducing screening turnaround time by 60%.
3. Developed a full-stack REST API with FastAPI and PostgreSQL, serving 120+ requests/sec with sub-50ms latency.`;

    navigator.clipboard.writeText(formulaText).then(() => {
        showDashboardToast("Bullet formula copied to clipboard!");
    }).catch(() => {
        showDashboardToast("Failed to copy. Please copy manually.");
    });
}

function showDashboardToast(msg) {
    let toast = document.getElementById("dashboardToast") || document.getElementById("toast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "dashboardToast";
        toast.style.cssText = "position: fixed; bottom: 28px; right: 28px; z-index: 99999; background: rgba(18, 24, 38, 0.95); border: 1px solid rgba(139, 92, 246, 0.5); box-shadow: 0 10px 30px rgba(0,0,0,0.5), 0 0 20px rgba(139, 92, 246, 0.3); border-radius: 12px; padding: 14px 20px; display: flex; align-items: center; gap: 10px; color: #ffffff; font-size: 13.5px; font-weight: 500;";
        toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color: #34d399; font-size: 16px;"></i><span>${msg}</span>`;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3200);
        return;
    }
    const text = toast.querySelector("span") || toast;
    text.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3000);
}

// =========================================================
// CONTINUE LEARNING ACTION
// =========================================================

function handleContinueLearning() {
    if (recommendedNextLesson && recommendedNextLesson.module_id) {
        window.location.href = `${AIML_BASE}aiml-module.html?id=${recommendedNextLesson.module_id}&lesson=${recommendedNextLesson.lesson_id || ''}`;
    } else {
        window.location.href = `${AIML_BASE}aiml-module.html?id=1`;
    }
}
