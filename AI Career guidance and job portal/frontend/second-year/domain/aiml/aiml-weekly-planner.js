/* =========================================================
   AIML WEEKLY PLANNER CONTROLLER (aiml-weekly-planner.js)
   Connects to Backend MySQL REST API for Real Task Persistence
   ========================================================= */

const _VP_API_ORIGIN = window.location.port === "8000" ? window.location.origin : (["127.0.0.1", "localhost", ""].includes(window.location.hostname) ? "http://127.0.0.1:8000" : "https://ai-career-guidance-and-job-portal-1.onrender.com");
const API_BASE = `${_VP_API_ORIGIN}/api/aiml`;

let allPlannerTasks = [];
let activeDay = "Monday";
let currentWeekFilter = "all";

// 52-Week Curriculum Roadmap Definition
const WEEKS_DATA = [
    // Foundations (Weeks 1 - 13)
    { week: 1, category: "foundations", module_id: 1, title: "Python Environment & Core Types", desc: "Python interpreter, variables, basic operators, and type conversions.", icon: "fab fa-python", topics: ["Python 3", "Data Types", "Virtualenv"] },
    { week: 2, category: "foundations", module_id: 1, title: "Control Flow & Functions", desc: "Conditionals, decision boundaries, loops, and modular function definitions.", icon: "fas fa-code-branch", topics: ["If-Else", "Loops", "Functions"] },
    { week: 3, category: "foundations", module_id: 1, title: "Data Structures & Strings", desc: "Lists, tuples, sets, dictionaries, and text preprocessing methods.", icon: "fas fa-database", topics: ["Lists", "Dictionaries", "Sets"] },
    { week: 4, category: "foundations", module_id: 1, title: "Python OOP & Exception Handling", desc: "Classes, objects, encapsulation, and safe defensive programming.", icon: "fas fa-shield-halved", topics: ["OOP", "Classes", "Try-Except"] },
    { week: 5, category: "foundations", module_id: 2, title: "Arrays, Strings & Complexity", desc: "Array operations, string parsing algorithms, and Big-O complexity analysis.", icon: "fas fa-gauge-high", topics: ["Arrays", "Big-O", "Two-Pointers"] },
    { week: 6, category: "foundations", module_id: 2, title: "Stacks, Queues & Hash Maps", desc: "LIFO, FIFO pipelines, and constant time dictionary lookups.", icon: "fas fa-layer-group", topics: ["Stack", "Queue", "HashMap"] },
    { week: 7, category: "foundations", module_id: 2, title: "Searching & Sorting Algorithms", desc: "Binary search, merge sort, quicksort, and algorithmic trade-offs.", icon: "fas fa-arrow-down-a-z", topics: ["Binary Search", "Quicksort", "Divide & Conquer"] },
    { week: 8, category: "foundations", module_id: 2, title: "Recursion & Graph Traversal", desc: "Recursive problem solving, BFS and DFS fundamentals in graph theory.", icon: "fas fa-network-wired", topics: ["Recursion", "BFS", "DFS"] },
    { week: 9, category: "foundations", module_id: 3, title: "Vectors & Matrix Operations", desc: "Vector spaces, dot products, matrix multiplication, and geometric intuition.", icon: "fas fa-square-root-variable", topics: ["Vectors", "Matrices", "Dot Product"] },
    { week: 10, category: "foundations", module_id: 3, title: "Calculus & Gradient Descent", desc: "Derivatives, partial derivatives, gradients, and optimization intuition.", icon: "fas fa-arrow-trend-down", topics: ["Derivatives", "Gradients", "Optimization"] },
    { week: 11, category: "foundations", module_id: 3, title: "Probability & Bayes' Theorem", desc: "Sample spaces, conditional probability, Bayes' theorem, and ML priors.", icon: "fas fa-dice", topics: ["Probability", "Bayes Rule", "Distributions"] },
    { week: 12, category: "foundations", module_id: 4, title: "NumPy Vectorization", desc: "N-dimensional arrays, broadcasting, vector arithmetic, and linear algebra in code.", icon: "fas fa-table-cells", topics: ["NumPy", "Broadcasting", "Vectorization"] },
    { week: 13, category: "foundations", module_id: 4, title: "Pandas & Exploratory Data Analysis", desc: "DataFrames, aggregation, missing values, outliers, and statistical visualization.", icon: "fas fa-chart-line", topics: ["Pandas", "EDA", "Matplotlib"] },

    // Machine Learning (Weeks 14 - 28)
    { week: 14, category: "ml", module_id: 5, title: "Data Cleaning & Preprocessing", desc: "Handling nulls, duplicate removal, outlier IQR, and structured pipelines.", icon: "fas fa-broom", topics: ["Data Hygiene", "Imputation", "Outliers"] },
    { week: 15, category: "ml", module_id: 5, title: "Feature Scaling & Encoding", desc: "StandardScaler, MinMaxScaler, One-Hot Encoding, and avoiding data leakage.", icon: "fas fa-sliders", topics: ["Scaling", "One-Hot", "Data Leakage"] },
    { week: 16, category: "ml", module_id: 6, title: "Classical AI & State Spaces", desc: "Intelligent agents, state-space representations, and heuristic search.", icon: "fas fa-robot", topics: ["Agents", "State Space", "Heuristics"] },
    { week: 17, category: "ml", module_id: 6, title: "A* Algorithm & Knowledge Rep", desc: "Optimal pathfinding with A* and rule-based expert systems.", icon: "fas fa-route", topics: ["A* Algorithm", "Pathfinding", "Expert Systems"] },
    { week: 18, category: "ml", module_id: 7, title: "Machine Learning Foundations", desc: "Supervised vs unsupervised paradigms, target labels, and inference.", icon: "fas fa-gear", topics: ["Supervised", "Unsupervised", "Inference"] },
    { week: 19, category: "ml", module_id: 7, title: "Overfitting & Bias-Variance", desc: "Generalization error, cross-validation, baseline models, and experiment tracking.", icon: "fas fa-scale-balanced", topics: ["Bias-Variance", "K-Fold", "Overfitting"] },
    { week: 20, category: "ml", module_id: 8, title: "Linear & Multiple Regression", desc: "Ordinary Least Squares, feature weights, bias intercept, and assumptions.", icon: "fas fa-chart-line", topics: ["Linear Regression", "OLS", "Hypothesis"] },
    { week: 21, category: "ml", module_id: 8, title: "Regularization (Ridge & Lasso)", desc: "L1 and L2 penalty norms, preventing co-linearity, and R-squared evaluation.", icon: "fas fa-magnet", topics: ["Ridge", "Lasso", "RMSE"] },
    { week: 22, category: "ml", module_id: 9, title: "Logistic Regression & KNN", desc: "Sigmoid decision boundaries, K-Nearest Neighbors, and distance metrics.", icon: "fas fa-bezier-curve", topics: ["Logistic", "KNN", "Euclidean"] },
    { week: 23, category: "ml", module_id: 9, title: "Decision Trees & Random Forests", desc: "Information gain, Gini impurity, tree pruning, and bagging ensembles.", icon: "fas fa-tree", topics: ["Decision Trees", "Ensembles", "Random Forest"] },
    { week: 24, category: "ml", module_id: 9, title: "Support Vector Machines & Naive Bayes", desc: "Maximum margin hyperplanes, kernel trick, and conditional independence.", icon: "fas fa-grip-lines", topics: ["SVM", "Kernels", "Naive Bayes"] },
    { week: 25, category: "ml", module_id: 9, title: "Classification Metrics & ROC-AUC", desc: "Confusion matrix, Precision, Recall, F1-Score, and threshold tuning.", icon: "fas fa-check-double", topics: ["Confusion Matrix", "ROC-AUC", "F1-Score"] },
    { week: 26, category: "ml", module_id: 10, title: "K-Means & Hierarchical Clustering", desc: "Centroid optimization, elbow method, dendrograms, and cluster evaluation.", icon: "fas fa-circle-nodes", topics: ["K-Means", "Elbow Method", "Clusters"] },
    { week: 27, category: "ml", module_id: 10, title: "PCA Dimensionality Reduction", desc: "Eigenvectors, variance explained, high-dimensional projection, and anomalies.", icon: "fas fa-compress", topics: ["PCA", "Eigenvalues", "Anomaly Detection"] },
    { week: 28, category: "ml", module_id: 11, title: "Hyperparameter Tuning & Pipelines", desc: "GridSearchCV, RandomizedSearchCV, and Scikit-Learn Pipeline encapsulation.", icon: "fas fa-sliders", topics: ["GridSearch", "RandomSearch", "Pipelines"] },

    // Deep Learning & Modern AI (Weeks 29 - 42)
    { week: 29, category: "deep-learning", module_id: 12, title: "Perceptrons & Neural Networks", desc: "Artificial neurons, linear combinations, and multi-layer architectures.", icon: "fas fa-diagram-project", topics: ["Perceptron", "MLP", "Weights & Biases"] },
    { week: 30, category: "deep-learning", module_id: 12, title: "Activation Functions & Losses", desc: "ReLU, Sigmoid, Softmax, Tanh, Cross-Entropy Loss, and MSE computation.", icon: "fas fa-wave-square", topics: ["ReLU", "Softmax", "Cross-Entropy"] },
    { week: 31, category: "deep-learning", module_id: 12, title: "Backpropagation & Optimizers", desc: "Chain rule, computational graphs, SGD, Momentum, and Adam optimizer.", icon: "fas fa-rotate", topics: ["Backprop", "Chain Rule", "Adam Optimizer"] },
    { week: 32, category: "deep-learning", module_id: 13, title: "PyTorch Tensors & GPU CUDA", desc: "Tensor creation, device allocation (.to('cuda')), and tensor operations.", icon: "fas fa-fire-flame-curved", topics: ["PyTorch", "Tensors", "CUDA"] },
    { week: 33, category: "deep-learning", module_id: 13, title: "PyTorch Datasets & Training Loops", desc: "torch.utils.data.DataLoader, custom Dataset class, and the standard training loop.", icon: "fas fa-repeat", topics: ["DataLoader", "Custom Dataset", "Training Loop"] },
    { week: 34, category: "deep-learning", module_id: 14, title: "Computer Vision & Convolutions", desc: "Image arrays, color channels, kernels, convolution operations, and pooling.", icon: "fas fa-eye", topics: ["Image Arrays", "Kernels", "Pooling"] },
    { week: 35, category: "deep-learning", module_id: 14, title: "CNN Architectures & Augmentation", desc: "Deep CNNs, dropout, batch normalization, and data augmentation techniques.", icon: "fas fa-images", topics: ["CNN", "Dropout", "Augmentation"] },
    { week: 36, category: "deep-learning", module_id: 14, title: "Transfer Learning (ResNet)", desc: "Feature extraction, freezing base layers, and fine-tuning pre-trained models.", icon: "fas fa-share-nodes", topics: ["Transfer Learning", "ResNet", "Fine-Tuning"] },
    { week: 37, category: "deep-learning", module_id: 15, title: "NLP Fundamentals & Tokenization", desc: "Text normalization, stop words, stemming, lemmatization, and n-grams.", icon: "fas fa-language", topics: ["Tokenization", "Stopwords", "Lemmatization"] },
    { week: 38, category: "deep-learning", module_id: 15, title: "TF-IDF & Word Embeddings", desc: "Term frequency inverse document frequency, Word2Vec, and vector similarities.", icon: "fas fa-vector-square", topics: ["TF-IDF", "Word2Vec", "Cosine Similarity"] },
    { week: 39, category: "deep-learning", module_id: 15, title: "Transformers & Attention Mechanism", desc: "Self-attention intuition, query-key-value projections, and multi-head attention.", icon: "fas fa-brain", topics: ["Self-Attention", "Q-K-V", "Transformers"] },
    { week: 40, category: "deep-learning", module_id: 16, title: "Large Language Models & Tokens", desc: "Autoregressive generation, tokenization (BPE), context windows, and sampling temperature.", icon: "fas fa-wand-magic-sparkles", topics: ["LLM", "BPE Tokens", "Context Window"] },
    { week: 41, category: "deep-learning", module_id: 16, title: "Prompt Engineering & Structured Outputs", desc: "Zero-shot, few-shot prompting, JSON schema outputs, and instruction tuning.", icon: "fas fa-terminal", topics: ["Few-Shot", "JSON Mode", "System Prompts"] },
    { week: 42, category: "deep-learning", module_id: 16, title: "Vector Search & RAG Fundamentals", desc: "Text embeddings, cosine similarity, vector databases, and retrieval augmented generation.", icon: "fas fa-magnifying-glass-chart", topics: ["RAG", "Embeddings", "Vector DB"] },

    // Engineering & Capstone (Weeks 43 - 52)
    { week: 43, category: "engineering", module_id: 17, title: "Model Serving with FastAPI", desc: "Packaging trained models, serializing artifacts (.joblib, .pt), and writing REST endpoints.", icon: "fas fa-server", topics: ["FastAPI", "Model Serving", "Inference"] },
    { week: 44, category: "engineering", module_id: 17, title: "API Input Validation & Testing", desc: "Pydantic validation schemas, error handling, CORS headers, and integration tests.", icon: "fas fa-vial-circle-check", topics: ["Pydantic", "CORS", "API Testing"] },
    { week: 45, category: "engineering", module_id: 18, title: "Git Version Control for ML", desc: "Git branching strategies, tracking code vs large model weights, and .gitignore hygiene.", icon: "fab fa-git-alt", topics: ["Git", "Branches", "Model Weights"] },
    { week: 46, category: "engineering", module_id: 18, title: "Docker Containerization for AI", desc: "Writing Dockerfiles, installing CUDA dependencies, and packaging reproducible images.", icon: "fab fa-docker", topics: ["Docker", "Containerization", "Reproducibility"] },
    { week: 47, category: "engineering", module_id: 18, title: "MLOps & Model Drift Monitoring", desc: "Concept drift, data drift detection, logging predictions, and automated re-training triggers.", icon: "fas fa-boxes-packing", topics: ["Model Drift", "Monitoring", "Logging"] },
    { week: 48, category: "engineering", module_id: 19, title: "AI Ethics & Fairness Audits", desc: "Disparate impact, demographic parity, detecting dataset bias, and ethical compliance.", icon: "fas fa-scale-balanced", topics: ["Bias", "Fairness", "Ethical AI"] },
    { week: 49, category: "engineering", module_id: 19, title: "Explainable AI (SHAP & LIME)", desc: "Feature importances, Shapley values, local interpretability, and stakeholder transparency.", icon: "fas fa-magnifying-glass", topics: ["SHAP", "LIME", "Interpretability"] },
    { week: 50, category: "engineering", module_id: 20, title: "Capstone: Problem Definition & Data", desc: "Scoping an engineering problem, curating clean datasets, and establishing baseline metrics.", icon: "fas fa-bullseye", topics: ["Problem Framing", "Dataset Curation", "Baselines"] },
    { week: 51, category: "engineering", module_id: 20, title: "Capstone: Model Training & Evaluation", desc: "Training advanced neural/ML models, error analysis, hyperparameter tuning, and validation.", icon: "fas fa-microchip", topics: ["Training", "Validation", "Error Analysis"] },
    { week: 52, category: "engineering", module_id: 20, title: "Capstone: Deployment & Portfolio Viva", desc: "Deploying live API, writing professional GitHub README, and presenting project viva.", icon: "fas fa-trophy", topics: ["Deployment", "GitHub", "Viva Voce"] }
];

document.addEventListener("DOMContentLoaded", async () => {
    // Set default active day based on current date
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const todayName = days[new Date().getDay()];
    activeDay = todayName || "Monday";

    // Update active tab button
    updateActiveDayTabUI();

    // Default target date input to today
    const dateInput = document.getElementById("taskDateInput");
    if (dateInput) {
        dateInput.value = new Date().toISOString().split("T")[0];
    }

    await loadPlannerTasks();
    renderWeeksRoadmap();
});

// =========================================================
// FETCH TASKS FROM BACKEND
// =========================================================

async function loadPlannerTasks() {
    try {
        const token = localStorage.getItem("access_token");
        const headers = { "Content-Type": "application/json" };
        if (token) headers["Authorization"] = `Bearer ${token}`;

        const res = await fetch(`${API_BASE}/planner/tasks`, { headers });
        if (res.ok) {
            const data = await res.json();
            allPlannerTasks = data.tasks || [];
            updateStatsAndProgress();
            renderActiveDayTasks();
            return;
        }
    } catch (e) {
        console.warn("Backend planner API offline, using local persistent store.", e);
    }

    // LocalStorage fallback for offline resilience
    const local = localStorage.getItem("aimlPlannerTasks");
    allPlannerTasks = local ? JSON.parse(local) : generateDefaultTasks();
    updateStatsAndProgress();
    renderActiveDayTasks();
}

function generateDefaultTasks() {
    const today = new Date().toISOString().split("T")[0];
    return [
        {
            id: 101,
            title: "Study Python Variables & Type Conversions (Module 1)",
            task_type: "theory",
            day_of_week: "Monday",
            priority: "high",
            status: "pending",
            planned_minutes: 45,
            actual_minutes: 0,
            target_date: today
        },
        {
            id: 102,
            title: "Solve Python Feature Vector Slicing Exercise",
            task_type: "coding",
            day_of_week: "Monday",
            priority: "medium",
            status: "pending",
            planned_minutes: 45,
            actual_minutes: 0,
            target_date: today
        },
        {
            id: 103,
            title: "Study Vector Dot Products & Matrix Multiplication (Module 3)",
            task_type: "theory",
            day_of_week: "Tuesday",
            priority: "high",
            status: "pending",
            planned_minutes: 60,
            actual_minutes: 0,
            target_date: today
        },
        {
            id: 104,
            title: "Study Supervised Learning & Bias-Variance Tradeoff (Module 7)",
            task_type: "theory",
            day_of_week: "Wednesday",
            priority: "high",
            status: "pending",
            planned_minutes: 50,
            actual_minutes: 0,
            target_date: today
        },
        {
            id: 105,
            title: "Implement NumPy Vectorized Linear Regression Pipeline",
            task_type: "coding",
            day_of_week: "Thursday",
            priority: "medium",
            status: "pending",
            planned_minutes: 60,
            actual_minutes: 0,
            target_date: today
        },
        {
            id: 106,
            title: "Weekly Topic Revision & Knowledge Check Self-Test",
            task_type: "revision",
            day_of_week: "Friday",
            priority: "medium",
            status: "pending",
            planned_minutes: 45,
            actual_minutes: 0,
            target_date: today
        },
        {
            id: 107,
            title: "Take Module 1 Python Programming Assessment Quiz",
            task_type: "quiz",
            day_of_week: "Saturday",
            priority: "high",
            status: "pending",
            planned_minutes: 30,
            actual_minutes: 0,
            target_date: today
        },
        {
            id: 108,
            title: "Sunday Weekly Review & Next-Week Milestone Planning",
            task_type: "revision",
            day_of_week: "Sunday",
            priority: "low",
            status: "pending",
            planned_minutes: 30,
            actual_minutes: 0,
            target_date: today
        }
    ];
}

// =========================================================
// RENDER ACTIVE DAY TASKS
// =========================================================

function renderActiveDayTasks() {
    const grid = document.getElementById("tasksGrid");
    if (!grid) return;

    grid.innerHTML = "";

    const dayTasks = allPlannerTasks.filter(t => t.day_of_week === activeDay);

    if (dayTasks.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px; background: rgba(255,255,255,0.03); border-radius: 18px; border: 1px dashed var(--border-card);">
                <i class="fas fa-calendar-plus" style="font-size: 32px; color: var(--cyan); margin-bottom: 12px;"></i>
                <p style="color: var(--text-muted); font-size: 14px;">No tasks scheduled for ${activeDay} yet.</p>
                <button class="btn-primary" style="margin-top: 14px;" onclick="openAddTaskModal()">
                    <i class="fas fa-plus"></i> Add ${activeDay} Task
                </button>
            </div>
        `;
        return;
    }

    dayTasks.forEach(t => {
        const isCompleted = t.status === "completed";
        const card = document.createElement("div");
        card.className = `task-card ${isCompleted ? 'completed' : ''}`;

        card.innerHTML = `
            <div>
                <div class="task-card-header">
                    <span class="task-type-badge type-${t.task_type || 'theory'}">${t.task_type || 'Theory'}</span>
                    <span class="priority-badge priority-${t.priority || 'medium'}">
                        <i class="fas fa-circle-exclamation"></i> ${(t.priority || 'Medium').toUpperCase()}
                    </span>
                </div>

                <h3>${t.title}</h3>
                ${t.notes ? `<p style="font-size: 12px; color: var(--text-dim); margin-top: 6px;">${t.notes}</p>` : ''}
            </div>

            <div class="task-meta-row">
                <span><i class="fas fa-clock"></i> ${t.planned_minutes || 45} mins</span>
                
                <div class="task-actions">
                    <button class="task-btn-toggle" onclick="toggleTaskCompletion(${t.id})">
                        <i class="fas ${isCompleted ? 'fa-rotate-left' : 'fa-check'}"></i> ${isCompleted ? 'Undo' : 'Complete'}
                    </button>
                    <button class="task-btn-delete" title="Delete Task" onclick="deleteTask(${t.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;

        grid.appendChild(card);
    });
}

// =========================================================
// TAB SELECTION & FOCUS UPDATE
// =========================================================

function selectDayTab(day) {
    activeDay = day;
    updateActiveDayTabUI();
    renderActiveDayTasks();
}

function updateActiveDayTabUI() {
    document.querySelectorAll(".day-tab-btn").forEach(btn => {
        if (btn.dataset.day === activeDay) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });

    const dayFocusMap = {
        "Monday": {
            title: "Monday Focus: Python Programming & Coding Practice",
            desc: "Focus on Python core syntax, list comprehensions, data structures, and problem-solving exercises."
        },
        "Tuesday": {
            title: "Tuesday Focus: Mathematics & Statistics for AI",
            desc: "Study linear algebra, vector dot products, matrices, gradients, and probability distributions."
        },
        "Wednesday": {
            title: "Wednesday Focus: Machine Learning Core Concepts",
            desc: "Understand supervised learning, bias-variance tradeoff, and regression/classification mechanics."
        },
        "Thursday": {
            title: "Thursday Focus: Practical Implementation & Notebooks",
            desc: "Implement algorithms in code, practice NumPy vectorization, and build clean data preprocessing pipelines."
        },
        "Friday": {
            title: "Friday Focus: Coding Exercises & Weekly Revision",
            desc: "Review edge cases, code quality, algorithm complexity, and complete pending module tasks."
        },
        "Saturday": {
            title: "Saturday Focus: Mini Project, Quiz & Assessment",
            desc: "Take the module assessment quiz and work on your semester mini-project milestone."
        },
        "Sunday": {
            title: "Sunday Focus: Weekly Review & Next-Week Planning",
            desc: "Review your completed study hours, clear backlog items, and set goals for the coming week in your planner."
        }
    };

    const focus = dayFocusMap[activeDay] || dayFocusMap["Monday"];
    document.getElementById("activeDayFocusTitle").textContent = focus.title;
    document.getElementById("activeDayFocusDesc").textContent = focus.desc;

    const todayDate = new Date().toISOString().split("T")[0];
    document.getElementById("activeDayDateBadge").textContent = `Scheduled Day: ${activeDay}`;
}

// =========================================================
// TOGGLE TASK COMPLETION
// =========================================================

async function toggleTaskCompletion(taskId) {
    try {
        const token = localStorage.getItem("access_token");
        const headers = { "Content-Type": "application/json" };
        if (token) headers["Authorization"] = `Bearer ${token}`;

        const res = await fetch(`${API_BASE}/planner/tasks/${taskId}/toggle`, {
            method: "POST",
            headers
        });

        if (res.ok) {
            const data = await res.json();
            const task = allPlannerTasks.find(t => t.id === taskId);
            if (task) {
                task.status = data.status;
                task.actual_minutes = (data.status === "completed") ? task.planned_minutes : 0;
            }
        }
    } catch (e) {
        console.warn("Backend toggle offline, updating locally.", e);
        const task = allPlannerTasks.find(t => t.id === taskId);
        if (task) {
            task.status = (task.status === "completed") ? "pending" : "completed";
            task.actual_minutes = (task.status === "completed") ? task.planned_minutes : 0;
        }
    }

    saveLocalTasks();
    updateStatsAndProgress();
    renderActiveDayTasks();
}

// =========================================================
// DELETE TASK
// =========================================================

async function deleteTask(taskId) {
    if (!confirm("Are you sure you want to remove this study task?")) return;

    try {
        const token = localStorage.getItem("access_token");
        const headers = { "Content-Type": "application/json" };
        if (token) headers["Authorization"] = `Bearer ${token}`;

        await fetch(`${API_BASE}/planner/tasks/${taskId}`, {
            method: "DELETE",
            headers
        });
    } catch (e) {
        console.warn("Backend delete offline, removing locally.", e);
    }

    allPlannerTasks = allPlannerTasks.filter(t => t.id !== taskId);
    saveLocalTasks();
    updateStatsAndProgress();
    renderActiveDayTasks();
}

// =========================================================
// CREATE TASK MODAL
// =========================================================

function openAddTaskModal() {
    document.getElementById("taskDayInput").value = activeDay;
    document.getElementById("addTaskModal").classList.add("active");
}

function closeAddTaskModal() {
    document.getElementById("addTaskModal").classList.remove("active");
}

async function submitCreateTask() {
    const title = document.getElementById("taskTitleInput").value.trim();
    if (!title) {
        alert("Please enter a task title.");
        return;
    }

    const task_type = document.getElementById("taskTypeInput").value;
    const priority = document.getElementById("taskPriorityInput").value;
    const day_of_week = document.getElementById("taskDayInput").value;
    const planned_minutes = parseInt(document.getElementById("taskDurationInput").value, 10) || 45;
    const target_date = document.getElementById("taskDateInput").value || new Date().toISOString().split("T")[0];
    const notes = document.getElementById("taskNotesInput").value.trim();

    const payload = {
        title,
        task_type,
        priority,
        day_of_week,
        planned_minutes,
        target_date,
        notes
    };

    try {
        const token = localStorage.getItem("access_token");
        const headers = { "Content-Type": "application/json" };
        if (token) headers["Authorization"] = `Bearer ${token}`;

        const res = await fetch(`${API_BASE}/planner/tasks`, {
            method: "POST",
            headers,
            body: JSON.stringify(payload)
        });

        if (res.ok) {
            const data = await res.json();
            payload.id = data.task_id;
            payload.status = "pending";
            allPlannerTasks.push(payload);
        }
    } catch (e) {
        console.warn("Backend create task offline, saving locally.", e);
        payload.id = Date.now();
        payload.status = "pending";
        allPlannerTasks.push(payload);
    }

    saveLocalTasks();
    closeAddTaskModal();
    document.getElementById("taskTitleInput").value = "";
    document.getElementById("taskNotesInput").value = "";

    activeDay = day_of_week;
    updateActiveDayTabUI();
    updateStatsAndProgress();
    renderActiveDayTasks();
}

// =========================================================
// PREFERENCES & SCHEDULE CUSTOMIZATION
// =========================================================

function openPreferencesModal() {
    document.getElementById("preferencesModal").classList.add("active");
}

function closePreferencesModal() {
    document.getElementById("preferencesModal").classList.remove("active");
}

async function savePreferencesAndGenerate() {
    const hours = parseFloat(document.getElementById("prefHoursInput").value) || 2.0;
    const preferred_time = document.getElementById("prefTimeInput").value;
    const personal_goals = document.getElementById("prefGoalsInput").value;
    const exam_dates = document.getElementById("prefExamsInput").value;

    const payload = {
        available_days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        hours_per_day: hours,
        preferred_time,
        personal_goals,
        exam_dates
    };

    try {
        const token = localStorage.getItem("access_token");
        const headers = { "Content-Type": "application/json" };
        if (token) headers["Authorization"] = `Bearer ${token}`;

        await fetch(`${API_BASE}/preferences`, {
            method: "POST",
            headers,
            body: JSON.stringify(payload)
        });
    } catch (e) {
        console.warn("Preferences save offline.", e);
    }

    closePreferencesModal();
    alert("Study preferences saved! Your personalized weekly study targets have been updated.");
    updateStatsAndProgress();
}

// =========================================================
// STATS & PROGRESS CALCULATION
// =========================================================

function updateStatsAndProgress() {
    const completed = allPlannerTasks.filter(t => t.status === "completed").length;
    const total = allPlannerTasks.length;
    const pending = total - completed;

    const completedMinutes = allPlannerTasks
        .filter(t => t.status === "completed")
        .reduce((sum, t) => sum + (t.actual_minutes || t.planned_minutes || 0), 0);

    const hoursLogged = (completedMinutes / 60).toFixed(1);
    const xp = completed * 50;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

    document.getElementById("statCompletedTasks").textContent = completed;
    document.getElementById("statPendingTasks").textContent = pending;
    document.getElementById("statLoggedHours").textContent = `${hoursLogged} hrs`;
    document.getElementById("statPlannerXP").textContent = `${xp} XP`;

    document.getElementById("weeklyProgressFill").style.width = `${percent}%`;
    document.getElementById("weeklyProgressText").textContent = `${percent}% Weekly Tasks Completed (${completed}/${total})`;

    const feedbackEl = document.getElementById("feedbackMessage");
    if (completed === 0) {
        feedbackEl.textContent = "Start your week by completing your Monday Python study task!";
    } else if (percent < 50) {
        feedbackEl.textContent = "Great momentum! Keep following your daily schedule focus.";
    } else if (percent < 100) {
        feedbackEl.textContent = "Over halfway through your weekly milestones! Finish strong.";
    } else {
        feedbackEl.textContent = "Outstanding work! All scheduled weekly study tasks completed. 🎉";
    }
}

function saveLocalTasks() {
    localStorage.setItem("aimlPlannerTasks", JSON.stringify(allPlannerTasks));
}

// =========================================================
// 52-WEEK ROADMAP RENDER & FILTER
// =========================================================

function renderWeeksRoadmap() {
    const grid = document.getElementById("weeksRoadmapGrid");
    if (!grid) return;

    grid.innerHTML = "";

    const searchVal = (document.getElementById("weekSearchInput")?.value || "").toLowerCase().trim();

    const filtered = WEEKS_DATA.filter(w => {
        const matchesCategory = (currentWeekFilter === "all") || (w.category === currentWeekFilter);
        const matchesSearch = !searchVal ||
            w.title.toLowerCase().includes(searchVal) ||
            w.desc.toLowerCase().includes(searchVal) ||
            w.topics.some(t => t.toLowerCase().includes(searchVal)) ||
            w.week.toString().includes(searchVal);
        return matchesCategory && matchesSearch;
    });

    filtered.forEach(w => {
        const card = document.createElement("article");
        card.className = "week-card";
        card.onclick = () => window.location.href = `aiml-module.html?id=${w.module_id}`;

        card.innerHTML = `
            <div>
                <div class="week-top">
                    <span class="week-num">WEEK ${String(w.week).padStart(2, "0")}</span>
                    <i class="${w.icon}" style="color: var(--cyan); font-size: 18px;"></i>
                </div>

                <h3>${w.title}</h3>
                <p>${w.desc}</p>

                <div class="week-topics-tags">
                    ${w.topics.map(t => `<span class="week-topic-tag">${t}</span>`).join("")}
                </div>
            </div>

            <button class="week-btn" onclick="event.stopPropagation(); window.location.href='aiml-module.html?id=${w.module_id}'">
                Open Module ${w.module_id} <i class="fas fa-arrow-right"></i>
            </button>
        `;

        grid.appendChild(card);
    });
}

function filterWeeks(category) {
    currentWeekFilter = category;
    document.querySelectorAll(".chip-btn").forEach(btn => {
        if (btn.dataset.filter === category) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });
    renderWeeksRoadmap();
}

function handleWeekSearch() {
    renderWeeksRoadmap();
}
