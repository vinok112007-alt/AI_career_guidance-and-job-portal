/* =====================================================
   AIML PROJECTS DATA & CONTROLLER
   12 Comprehensive Real-World AI/ML Projects
===================================================== */

const aimlProjects = [
    {
        id: 1,
        title: "House Price Prediction & Valuation Model",
        category: "Machine Learning",
        subfield: "ml",
        difficulty: "Beginner",
        icon: "fa-house-chimney",
        iconTheme: "purple",
        duration: "1-2 Weeks",
        codingId: 47,
        codingCategory: "ml",
        datasetName: "California Housing Dataset (20,640 records)",
        datasetUrl: "https://www.kaggle.com/datasets/camnugent/california-housing-prices",
        description: "Implement Multivariate Linear Regression with feature scaling, cross-validation, and evaluate RMSE and R² score on housing features.",
        objective: "Understand feature correlation, gradient descent weight updates, outlier pruning, and regression evaluation metrics.",
        technologies: ["Python", "NumPy", "Pandas", "Scikit-Learn", "Matplotlib"],
        architecture: "Input Raw CSV -> Data Imputation & IQR Outlier Removal -> StandardScaler -> Ridge/Lasso Regression -> K-Fold CV -> RMSE Evaluation",
        steps: [
            "Load California housing dataset with Pandas and inspect feature distributions.",
            "Detect and remove missing values and high-leverage outliers using IQR.",
            "Perform train-test split (80-20) and apply StandardScaler feature normalization.",
            "Train Linear Regression model and compute Mean Squared Error (MSE) and R² score.",
            "Apply L2 Regularization (Ridge) to reduce multicollinearity among geographical coordinates.",
            "Generate scatter plot comparing predicted prices vs ground truth actual prices."
        ],
        deliverables: [
            "Trained regression model with R² > 0.81",
            "Residual plots proving homoscedasticity",
            "Modular Python script ready for automated scoring"
        ]
    },
    {
        id: 2,
        title: "Iris Flower Multiclass Classification",
        category: "Machine Learning",
        subfield: "ml",
        difficulty: "Beginner",
        icon: "fa-seedling",
        iconTheme: "green",
        duration: "1 Week",
        codingId: 51,
        codingCategory: "ml",
        datasetName: "UCI Fisher's Iris Dataset (150 samples, 4 features)",
        datasetUrl: "https://archive.ics.uci.edu/dataset/53/iris",
        description: "Explore multiclass classification using Logistic Regression and K-Nearest Neighbors with decision boundary visualization.",
        objective: "Master Sigmoid activation, Softmax cross-entropy, decision boundaries, and confusion matrix interpretation.",
        technologies: ["NumPy", "Scikit-Learn", "Seaborn", "Plotly"],
        architecture: "4 Botanical Features -> Min-Max Normalization -> Multinomial Logistic Regression -> Confusion Matrix & Macro F1-Score",
        steps: [
            "Perform pairplot visualization across Sepal and Petal dimensions using Seaborn.",
            "Scale continuous features to [0, 1] range via Min-Max Normalizer.",
            "Implement one-vs-rest multinomial Logistic Regression classifier.",
            "Evaluate model performance with Confusion Matrix and Classification Report.",
            "Plot 2D decision boundary mesh showing class frontiers.",
            "Compare accuracy against K-Nearest Neighbors (KNN with k=5)."
        ],
        deliverables: [
            "98%+ classification test accuracy",
            "Multi-class confusion matrix heatmap",
            "Decision boundary contour plot"
        ]
    },
    {
        id: 3,
        title: "Credit Card Fraud Anomaly Detection",
        category: "Machine Learning",
        subfield: "ml",
        difficulty: "Beginner",
        icon: "fa-credit-card",
        iconTheme: "pink",
        duration: "2 Weeks",
        codingId: 36,
        codingCategory: "data_prep",
        datasetName: "Kaggle European Cardholders Dataset (284,807 transactions, 0.17% fraud)",
        datasetUrl: "https://www.kaggle.com/datasets/mlg-ulb/creditcardfraud",
        description: "Detect highly imbalanced fraudulent credit transactions using SMOTE oversampling, Isolation Forests, and Random Forest.",
        objective: "Handle extreme class imbalance, tune precision-recall tradeoffs, and avoid the accuracy paradox.",
        technologies: ["Python", "Imbalanced-Learn", "Scikit-Learn", "XGBoost"],
        architecture: "Transaction Logs -> RobustScaler -> SMOTE Synthetic Sampling -> Random Forest -> Precision-Recall AUC Evaluation",
        steps: [
            "Examine class imbalance (492 frauds out of 284,807 transactions).",
            "Apply RobustScaler to transaction Amount and Time to handle extreme outliers.",
            "Use SMOTE (Synthetic Minority Over-sampling Technique) on training split only.",
            "Train Random Forest classifier with class_weight='balanced'.",
            "Calculate Area Under the Precision-Recall Curve (PR-AUC) instead of simple ROC-AUC.",
            "Calibrate decision threshold to maximize recall while maintaining high precision."
        ],
        deliverables: [
            "PR-AUC > 0.86 on unseen test data",
            "Precision-Recall tradeoff curve plot",
            "Feature importance analysis across PCA components"
        ]
    },
    {
        id: 4,
        title: "Student Academic Performance & EDA Dashboard",
        category: "Data Science & Pandas",
        subfield: "ml",
        difficulty: "Beginner",
        icon: "fa-chart-pie",
        iconTheme: "blue",
        duration: "1-2 Weeks",
        codingId: 31,
        codingCategory: "pandas",
        datasetName: "Higher Education Student Performance Dataset",
        datasetUrl: "https://archive.ics.uci.edu/dataset/697/predict+students+dropout+and+academic+success",
        description: "Build an exploratory data analysis dashboard analyzing student attendance, study habits, and semester GPA outcomes.",
        objective: "Master Pandas group-by aggregation, categorical encoding, hypothesis testing, and Streamlit dashboard layout.",
        technologies: ["Python", "Pandas", "Streamlit", "Plotly Express"],
        architecture: "Academic Database -> Pandas Pipeline -> Correlation Heatmap -> Streamlit Dashboard with Real-time Filters",
        steps: [
            "Ingest 4,000+ student academic records into Pandas DataFrame.",
            "Group records by study hours, previous GPA, and parental education.",
            "Compute correlation coefficients between attendance rate and final examination grade.",
            "Build interactive Streamlit web dashboard with dropdown filters.",
            "Implement Plotly boxplots to uncover grade distribution across demographic segments.",
            "Export summary findings and key predictive indicators."
        ],
        deliverables: [
            "Live interactive Streamlit application",
            "Automated PDF report generation",
            "Comprehensive EDA notebook"
        ]
    },
    {
        id: 5,
        title: "Plant Disease Detection using Deep CNNs",
        category: "Computer Vision & Deep Learning",
        subfield: "dl",
        difficulty: "Intermediate",
        icon: "fa-leaf",
        iconTheme: "green",
        duration: "2-3 Weeks",
        codingId: 73,
        codingCategory: "dl",
        datasetName: "PlantVillage Dataset (54,306 images, 38 crop disease classes)",
        datasetUrl: "https://www.kaggle.com/datasets/emmarex/plantdisease",
        description: "Train a Convolutional Neural Network on leaf imagery to classify 38 diseases with over 94% validation accuracy.",
        objective: "Learn 2D Convolution layers, MaxPooling, Data Augmentation, Transfer Learning with MobileNetV2, and PyTorch dataloaders.",
        technologies: ["PyTorch", "Torchvision", "CNN", "OpenCV", "PIL"],
        architecture: "RGB Images (224x224) -> RandomFlips/Rotations -> Conv2D + BatchNorm + ReLU -> MobileNetV2 Backbone -> Softmax Output",
        steps: [
            "Structure ImageFolder directory hierarchy into train, validation, and test splits.",
            "Implement Torchvision transform pipeline: Resize, RandomHorizontalFlip, ColorJitter, and Normalize.",
            "Build baseline 4-layer custom CNN in PyTorch with Conv2d, BatchNorm2d, and MaxPool2d.",
            "Train model using CrossEntropyLoss and Adam optimizer with cosine learning rate decay.",
            "Fine-tune pre-trained MobileNetV2 for faster mobile/edge inference.",
            "Evaluate test set with Top-1 and Top-5 accuracy and save optimal model weights (.pth)."
        ],
        deliverables: [
            "94.8% classification test accuracy",
            "TorchScript export for mobile deployment",
            "Confusion matrix across all 38 plant species"
        ]
    },
    {
        id: 6,
        title: "Customer Churn Prediction with XGBoost",
        category: "Machine Learning",
        subfield: "ml",
        difficulty: "Intermediate",
        icon: "fa-users-slash",
        iconTheme: "purple",
        duration: "2 Weeks",
        codingId: 56,
        codingCategory: "ml",
        datasetName: "Telco Telecom Customer Churn Dataset (7,043 customer accounts)",
        datasetUrl: "https://www.kaggle.com/datasets/blastchar/telco-customer-churn",
        description: "Predict customer cancellation probabilities using XGBoost gradient boosting with SHAP explainability values.",
        objective: "Understand boosting mechanics, hyperparameter optimization with Optuna, and explainable AI with SHAP.",
        technologies: ["Python", "XGBoost", "Optuna", "SHAP", "Scikit-Learn"],
        architecture: "Billing & Service Records -> One-Hot & Target Encoding -> Optuna Hyperparameter Search -> XGBoost Classifier -> SHAP Summary Plot",
        steps: [
            "Clean categorical features (tenure, contract type, payment method, monthly charges).",
            "Handle multi-collinear attributes and apply One-Hot Encoding.",
            "Utilize Optuna for automated Bayesian optimization of max_depth, learning_rate, and n_estimators.",
            "Train final XGBoost classifier with early stopping on validation loss.",
            "Generate SHAP force plots and beeswarm summary plots to reveal why individual users churn.",
            "Build customer retention scoring table assigning risk categories (High, Medium, Low)."
        ],
        deliverables: [
            "ROC-AUC > 0.85 on test cohort",
            "SHAP explainability feature ranking",
            "Actionable customer retention strategy report"
        ]
    },
    {
        id: 7,
        title: "Movie & Course Recommender System",
        category: "Machine Learning & RecSys",
        subfield: "ml",
        difficulty: "Intermediate",
        icon: "fa-film",
        iconTheme: "blue",
        duration: "2 Weeks",
        codingId: 86,
        codingCategory: "nlp",
        datasetName: "MovieLens 100K Dataset (100,000 ratings from 943 users on 1,682 movies)",
        datasetUrl: "https://grouplens.org/datasets/movielens/100k/",
        description: "Implement Collaborative Filtering using Cosine Similarity and Matrix Factorization (Truncated SVD / Neural Collaborative Filtering).",
        objective: "Learn sparse matrix representation, latent factor embeddings, cold-start mitigation, and Top-K recommendation metrics.",
        technologies: ["Python", "SciPy", "Surprise", "NumPy", "Pandas"],
        architecture: "User-Item Rating Matrix -> Truncated SVD Matrix Factorization -> Cosine Dot Product -> Top-K Item Ranking",
        steps: [
            "Construct sparse User-Item interaction matrix from raw rating logs.",
            "Implement item-item Cosine Similarity baseline recommender.",
            "Decompose user-item matrix using Truncated SVD into latent user and item factor matrices.",
            "Tune latent embedding dimension k=20 and regularization parameter.",
            "Calculate Precision@K and Mean Average Precision (MAP@10) on held-out test ratings.",
            "Handle cold-start new users using popular category backfill heuristics."
        ],
        deliverables: [
            "RMSE < 0.92 on MovieLens 100K",
            "Top-10 recommendation generation in < 5ms",
            "Interactive CLI / Web recommender widget"
        ]
    },
    {
        id: 8,
        title: "Sentiment Analysis of Product Reviews",
        category: "Natural Language Processing",
        subfield: "nlp",
        difficulty: "Intermediate",
        icon: "fa-comments",
        iconTheme: "pink",
        duration: "2 Weeks",
        codingId: 85,
        codingCategory: "nlp",
        datasetName: "Amazon Product Reviews Dataset (50,000 labeled reviews)",
        datasetUrl: "https://www.kaggle.com/datasets/snap/amazon-fine-food-reviews",
        description: "Clean textual reviews, extract TF-IDF n-grams, train Naive Bayes and fine-tune RoBERTa for fine-grained sentiment classification.",
        objective: "Master NLP text preprocessing (regex, tokenization, lemmatization, stop words), TF-IDF vectorization, and sentiment polarity scoring.",
        technologies: ["Python", "NLTK", "Scikit-Learn", "HuggingFace Transformers"],
        architecture: "Raw Text -> Regex Lowercasing & Lemmatization -> TF-IDF Bi-grams -> Logistic Regression / RoBERTa -> Sentiment Polarity",
        steps: [
            "Strip HTML tags, punctuation, and emojis using regex patterns.",
            "Apply word tokenization, stop-word removal, and WordNetLemmatizer via NLTK.",
            "Convert text corpus into TF-IDF feature matrix with (1, 2) n-gram range.",
            "Train Multinomial Naive Bayes and Logistic Regression baseline models.",
            "Fine-tune lightweight DistilRoBERTa model from Hugging Face for 3 epochs.",
            "Evaluate Precision, Recall, and F1-score across Positive, Neutral, and Negative classes."
        ],
        deliverables: [
            "F1-score > 0.91 on test reviews",
            "Word cloud of dominant positive vs negative descriptors",
            "Real-time review sentiment inference script"
        ]
    },
    {
        id: 9,
        title: "Full-Stack RAG Knowledge Base Chatbot",
        category: "Generative AI & LLMs",
        subfield: "genai",
        difficulty: "Advanced",
        icon: "fa-robot",
        iconTheme: "purple",
        duration: "3-4 Weeks",
        codingId: 99,
        codingCategory: "cv_genai",
        datasetName: "University Academic Regulations & Engineering Syllabus PDFs",
        datasetUrl: "https://github.com",
        description: "Embed university course PDFs with ChromaDB vector database and build an intelligent RAG assistant using LangChain and open LLMs.",
        objective: "Understand document chunking strategies, vector embeddings, similarity search, prompt engineering, and hallucination reduction.",
        technologies: ["LangChain", "ChromaDB", "FastAPI", "Hugging Face", "Streamlit"],
        architecture: "PDF Documents -> RecursiveCharacterTextSplitter -> BGE Embeddings -> ChromaDB Vector Store -> MMR Retrieval -> Llama-3 / Mistral LLM",
        steps: [
            "Parse university handbook PDFs using PyPDF and extract text headers.",
            "Chunk text into 500-token passages with 100-token sliding overlap.",
            "Generate dense vector representations using BAAI/bge-small-en-v1.5 embeddings.",
            "Store embeddings in local ChromaDB vector store with cosine index.",
            "Implement Maximal Marginal Relevance (MMR) retrieval to retrieve top-4 diverse chunks.",
            "Construct grounded system prompt with strict context constraints to prevent hallucinations.",
            "Serve chatbot via FastAPI streaming endpoints with a clean Streamlit chat UI."
        ],
        deliverables: [
            "Zero hallucination responses strictly grounded in PDF facts",
            "Sub-second vector retrieval latency (< 40ms)",
            "Complete source attribution with page numbers"
        ]
    },
    {
        id: 10,
        title: "AI Resume Matcher & ATS Keyword Optimizer",
        category: "NLP & Semantic Search",
        subfield: "nlp",
        difficulty: "Advanced",
        icon: "fa-file-invoice",
        iconTheme: "blue",
        duration: "2-3 Weeks",
        codingId: 91,
        codingCategory: "nlp",
        datasetName: "Curated Tech Job Descriptions & Resume Corpus",
        datasetUrl: "https://www.kaggle.com",
        description: "Calculate semantic similarity between student resumes and tech job descriptions using Sentence Transformers with skill gap analysis.",
        objective: "Master sentence embeddings, cosine similarity ranking, entity extraction with spaCy, and ATS scoring rubrics.",
        technologies: ["Sentence-Transformers", "spaCy", "PyPDF2", "FastAPI"],
        architecture: "Resume PDF -> spaCy Entity Recognition -> all-MiniLM-L6-v2 Embeddings -> Cosine Similarity -> Skill Gap & Keyword Suggestions",
        steps: [
            "Extract text from uploaded PDF/Word candidate resumes using pdfplumber.",
            "Extract technical skills, tools, and certifications using custom spaCy NER patterns.",
            "Generate 384-dimensional dense embeddings using Sentence-Transformers (all-MiniLM-L6-v2).",
            "Compute Cosine Similarity score between resume embedding and job description vector.",
            "Perform set difference analysis to highlight missing critical skills (e.g., Docker, PyTorch).",
            "Generate ATS Match Report with tailored keyword recommendations."
        ],
        deliverables: [
            "Accurate ATS percentage match score (0-100%)",
            "Identified missing skills list for immediate resume enhancement",
            "FastAPI microservice handling batch resume uploads"
        ]
    },
    {
        id: 11,
        title: "Real-Time Object Detection & Safety Monitor",
        category: "Computer Vision",
        subfield: "cv",
        difficulty: "Advanced",
        icon: "fa-video",
        iconTheme: "green",
        duration: "3 Weeks",
        codingId: 74,
        codingCategory: "dl",
        datasetName: "Construction Safety PPE Dataset (Hardhat, Vest, Boots)",
        datasetUrl: "https://www.kaggle.com",
        description: "Build a real-time computer vision system using YOLOv8 and OpenCV to detect worker safety violations on video feeds.",
        objective: "Understand object detection bounding boxes, Non-Maximum Suppression (NMS), IoU calculations, and real-time video streaming.",
        technologies: ["YOLOv8", "OpenCV", "PyTorch", "Ultralytics"],
        architecture: "Webcam / RTSP Stream -> OpenCV Frame Capture -> YOLOv8 Inference -> Non-Maximum Suppression -> Bounding Box Overlay & Alarm",
        steps: [
            "Annotate dataset images with LabelImg in YOLO txt format (class, x_center, y_center, width, height).",
            "Configure YOLOv8n yaml configuration specifying 3 classes: Helmet, Vest, Person.",
            "Train YOLOv8 on GPU for 50 epochs with Mosaic and MixUp augmentations.",
            "Evaluate Mean Average Precision (mAP@0.5 and mAP@0.5:0.95).",
            "Implement real-time OpenCV video stream processor running inference at 30+ FPS.",
            "Trigger automated alert warning when a worker is detected without protective gear."
        ],
        deliverables: [
            "mAP@0.5 > 0.88 across all safety gear classes",
            "Real-time 30+ FPS video detection inference",
            "Snapshot logging of detected safety violations"
        ]
    },
    {
        id: 12,
        title: "FastAPI Model Serving & Production ML Pipeline",
        category: "MLOps & Production AI",
        subfield: "genai",
        difficulty: "Advanced",
        icon: "fa-server",
        iconTheme: "pink",
        duration: "3 Weeks",
        codingId: 100,
        codingCategory: "cv_genai",
        datasetName: "Trained Machine Learning Model Artifacts & Schemas",
        datasetUrl: "https://fastapi.tiangolo.com",
        description: "Package a trained ML model into an asynchronous FastAPI REST API with Pydantic validation, Docker container, and health monitoring.",
        objective: "Master production ML deployment, model serialization (ONNX/Joblib), input validation, Docker multi-stage builds, and API documentation.",
        technologies: ["FastAPI", "Docker", "Pydantic", "ONNX Runtime", "Uvicorn"],
        architecture: "Client JSON Request -> Pydantic Schema Validation -> Asynchronous Endpoint -> ONNX Model Session -> JSON Response",
        steps: [
            "Serialize trained PyTorch / Scikit-Learn model into high-performance ONNX format.",
            "Define Pydantic request and response schemas with strict type and range validations.",
            "Build asynchronous FastAPI endpoints: /health, /predict, and /batch-predict.",
            "Add request timing middleware and exception handling for malformed inputs.",
            "Write multi-stage Dockerfile optimizing container image size to under 200MB.",
            "Test endpoint latency with locust / hey load testing tool for 100 concurrent requests."
        ],
        deliverables: [
            "Sub-15ms inference API response latency",
            "Interactive Swagger documentation at /docs",
            "Production-ready Docker container with automated healthcheck"
        ]
    }
];

// State
let activeProjects = [...aimlProjects];
let currentCategory = "all";

document.addEventListener("DOMContentLoaded", () => {
    createParticles();
    loadTheme();
    renderProjectCards(aimlProjects);

    // Read URL query parameters
    const urlParams = new URLSearchParams(window.location.search);
    const reqLevel = urlParams.get("level");
    const reqId = urlParams.get("id");

    if (reqLevel) {
        const diffFilter = document.getElementById("difficultyFilter");
        if (diffFilter) {
            diffFilter.value = reqLevel.charAt(0).toUpperCase() + reqLevel.slice(1);
            filterProjects();
        }
    }

    if (reqId) {
        const pId = parseInt(reqId);
        if (!isNaN(pId)) {
            setTimeout(() => {
                openProjectModal(pId);
            }, 300);
        }
    }

    // Filter event listeners
    document.getElementById("projectSearch")?.addEventListener("input", filterProjects);
    document.getElementById("difficultyFilter")?.addEventListener("change", filterProjects);
    document.getElementById("subfieldFilter")?.addEventListener("change", filterProjects);
    document.getElementById("resetFilterBtn")?.addEventListener("click", resetFilters);

    // Category pills
    document.querySelectorAll(".category-pill").forEach(pill => {
        pill.addEventListener("click", () => {
            document.querySelectorAll(".category-pill").forEach(p => p.classList.remove("active"));
            pill.classList.add("active");
            currentCategory = pill.dataset.category;
            filterProjects();
        });
    });

    // Modal Close
    document.getElementById("modalClose")?.addEventListener("click", closeProjectModal);
    document.getElementById("projectModalOverlay")?.addEventListener("click", (e) => {
        if (e.target.id === "projectModalOverlay") closeProjectModal();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeProjectModal();
    });
});

function renderProjectCards(list) {
    const grid = document.getElementById("projectGrid");
    const countEl = document.getElementById("visibleCount");
    if (!grid) return;

    if (countEl) countEl.textContent = list.length;
    grid.innerHTML = "";

    if (list.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; color: var(--muted);">
                <i class="fa-solid fa-folder-open" style="font-size: 40px; margin-bottom: 12px; opacity: 0.5;"></i>
                <h3 style="color: #fff; margin-bottom: 8px;">No Projects Match Your Search</h3>
                <p>Try clearing filters or search for another keyword like "CNN", "Regression", or "RAG".</p>
                <button class="primary-btn" onclick="resetFilters()" style="margin-top: 16px;">Reset All Filters</button>
            </div>
        `;
        return;
    }

    list.forEach(p => {
        const card = document.createElement("article");
        card.className = "project-card";
        card.innerHTML = `
            <div>
                <div class="project-top">
                    <div class="project-icon-box ${p.iconTheme}">
                        <i class="fa-solid ${p.icon}"></i>
                    </div>
                    <span class="difficulty-badge ${p.difficulty}">${p.difficulty}</span>
                </div>
                <h3>${p.title}</h3>
                <p>${p.description}</p>
                <div class="tech-tags">
                    ${p.technologies.map(t => `<span class="tech-tag">${t}</span>`).join('')}
                </div>
            </div>
            <div>
                <div class="project-meta-row">
                    <span><i class="fa-regular fa-clock"></i> ${p.duration}</span>
                    <span><i class="fa-solid fa-layer-group"></i> ${p.category}</span>
                </div>
                <div class="project-card-actions">
                    <button class="btn-details" onclick="openProjectModal(${p.id})">
                        <i class="fa-solid fa-circle-info"></i> Blueprint
                    </button>
                    <button class="btn-build" onclick="window.location.href='aiml-coding-practice.html?id=${p.codingId}&category=${p.codingCategory}'">
                        <i class="fa-solid fa-terminal"></i> Solve in Lab
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function filterProjects() {
    const search = document.getElementById("projectSearch")?.value.toLowerCase().trim() || "";
    const difficulty = document.getElementById("difficultyFilter")?.value || "all";
    const subfield = document.getElementById("subfieldFilter")?.value || "all";

    const filtered = aimlProjects.filter(p => {
        const matchesSearch = p.title.toLowerCase().includes(search) || 
                              p.description.toLowerCase().includes(search) || 
                              p.technologies.some(t => t.toLowerCase().includes(search));

        const matchesDiff = difficulty === "all" || p.difficulty === difficulty;
        const matchesSubfield = subfield === "all" || p.subfield === subfield;
        const matchesCat = currentCategory === "all" || p.subfield === currentCategory;

        return matchesSearch && matchesDiff && matchesSubfield && matchesCat;
    });

    renderProjectCards(filtered);
}

function resetFilters() {
    const search = document.getElementById("projectSearch");
    const diff = document.getElementById("difficultyFilter");
    const sub = document.getElementById("subfieldFilter");
    if (search) search.value = "";
    if (diff) diff.value = "all";
    if (sub) sub.value = "all";

    document.querySelectorAll(".category-pill").forEach(p => p.classList.remove("active"));
    document.querySelector('.category-pill[data-category="all"]')?.classList.add("active");
    currentCategory = "all";

    renderProjectCards(aimlProjects);
}

function openProjectModal(id) {
    const project = aimlProjects.find(p => p.id === id);
    if (!project) return;

    const overlay = document.getElementById("projectModalOverlay");
    const modalBody = document.getElementById("modalBody");
    if (!overlay || !modalBody) return;

    modalBody.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:16px;">
            <div>
                <span class="difficulty-badge ${project.difficulty}">${project.difficulty} • ${project.category}</span>
                <h2 style="font-size:24px; font-weight:800; color:#fff; margin:10px 0 6px;">${project.title}</h2>
                <p style="font-size:14px; color:var(--muted);">${project.description}</p>
            </div>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:12px; margin-bottom:16px;">
            <div class="modal-info-box">
                <h4><i class="fa-solid fa-bullseye"></i> Objective</h4>
                <p style="font-size:12.5px; color:#cbd5e1; line-height:1.5;">${project.objective}</p>
            </div>
            <div class="modal-info-box">
                <h4><i class="fa-solid fa-database"></i> Verified Dataset</h4>
                <p style="font-size:12.5px; color:#cbd5e1; line-height:1.5;">${project.datasetName}</p>
                <a href="${project.datasetUrl}" target="_blank" rel="noopener noreferrer" style="font-size:11px; color:#38bdf8; text-decoration:none; display:inline-flex; align-items:center; gap:4px; margin-top:4px;">
                    Download Dataset <i class="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
            </div>
            <div class="modal-info-box">
                <h4><i class="fa-solid fa-clock"></i> Duration & Stack</h4>
                <p style="font-size:12.5px; color:#cbd5e1; line-height:1.5;"><strong>${project.duration}</strong> • ${project.technologies.join(", ")}</p>
            </div>
        </div>

        <div class="modal-info-box">
            <h4><i class="fa-solid fa-sitemap"></i> Architecture & Data Pipeline</h4>
            <div style="background:rgba(15,23,42,0.7); border:1px solid rgba(255,255,255,0.08); border-radius:10px; padding:10px 14px; font-family:monospace; font-size:12px; color:#38bdf8; margin-top:6px;">
                ${project.architecture}
            </div>
        </div>

        <div class="modal-info-box">
            <h4><i class="fa-solid fa-list-check"></i> Step-by-Step Implementation Guide</h4>
            <div style="margin-top:10px;">
                ${project.steps.map((step, idx) => `
                    <div class="build-step-item">
                        <div class="step-num-pill">${idx + 1}</div>
                        <p style="font-size:13px; color:#e2e8f0; line-height:1.6; margin:0;">${step}</p>
                    </div>
                `).join('')}
            </div>
        </div>

        <div class="modal-info-box">
            <h4><i class="fa-solid fa-award"></i> Key Deliverables</h4>
            <ul style="list-style:none; padding:0; margin:6px 0 0; display:flex; flex-direction:column; gap:6px;">
                ${project.deliverables.map(d => `<li style="font-size:12.5px; color:#cbd5e1;">• ${d}</li>`).join('')}
            </ul>
        </div>

        <div class="modal-action-bar">
            <button class="primary-btn" onclick="window.location.href='aiml-coding-practice.html?id=${project.codingId}&category=${project.codingCategory}'">
                <i class="fa-solid fa-terminal"></i> Open Core Algorithm in Lab (#${project.codingId})
            </button>
            <a href="${project.datasetUrl}" target="_blank" rel="noopener noreferrer" class="secondary-btn">
                <i class="fa-solid fa-download"></i> Get Dataset Files
            </a>
            <button class="secondary-btn" onclick="closeProjectModal()">
                Close
            </button>
        </div>
    `;

    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeProjectModal() {
    const overlay = document.getElementById("projectModalOverlay");
    if (overlay) overlay.classList.remove("active");
    document.body.style.overflow = "";
}

function createParticles() {
    const container = document.getElementById("particles");
    if (!container) return;
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement("span");
        particle.className = "particle";
        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDuration = (8 + Math.random() * 12) + "s";
        particle.style.animationDelay = Math.random() * 8 + "s";
        particle.style.opacity = 0.2 + Math.random() * 0.4;
        container.appendChild(particle);
    }
}

function loadTheme() {
    const themeBtn = document.getElementById("themeButton");
    const saved = localStorage.getItem("aimlTheme");
    if (saved === "light") {
        document.body.classList.add("light");
        if (themeBtn) themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }

    themeBtn?.addEventListener("click", () => {
        document.body.classList.toggle("light");
        const isLight = document.body.classList.contains("light");
        localStorage.setItem("aimlTheme", isLight ? "light" : "dark");
        themeBtn.innerHTML = `<i class="fa-solid fa-${isLight ? 'sun' : 'moon'}"></i>`;
    });
}
