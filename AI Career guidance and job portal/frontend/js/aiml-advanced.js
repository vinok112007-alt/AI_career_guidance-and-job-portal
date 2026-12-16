/* =====================================================================
   AI & ML 3RD & 4TH YEAR ADVANCED HUB ENGINE (aiml-advanced.js)
   Renders AIML Internships, Real-Time ML/GenAI Projects, AI/ML DSA
   Concept Resources + Shared 200-Question DSA Lab & 52-Week Quick Quiz,
   and 4th-Year AI/ML Company Referrals & Placement Hub.
   ===================================================================== */

(function () {
  const VERIFIED_AIML_DSA_RESOURCES = [
    {
      title: "Arrays, Tensors, Prefix Sums & Sliding Window",
      level: "Core Pattern",
      desc: "Vectorized windowing, moving averages, prefix accumulators, and in-place tensor stride manipulation.",
      tags: ["O(n) Patterns", "Sliding Window", "Two Pointers"],
      links: [
        { label: "GFG Array Guide", url: "https://www.geeksforgeeks.org/array-data-structure/" },
        { label: "NeetCode Roadmap", url: "https://neetcode.io/roadmap" }
      ]
    },
    {
      title: "Priority Heaps, Top-K & Beam Search",
      level: "ML Inference Key",
      desc: "Min/Max heaps for Top-K token sampling, nearest-neighbor candidate pruning, and streaming median quantiles.",
      tags: ["Top-K Sampling", "Beam Search", "Heapq"],
      links: [
        { label: "GFG Heap Guide", url: "https://www.geeksforgeeks.org/heap-data-structure/" },
        { label: "VisuAlgo Animator", url: "https://visualgo.net/en" }
      ]
    },
    {
      title: "Trees, Tries, BPE Tokenization & K-D Trees",
      level: "Search & NLP",
      desc: "Prefix tries for fast tokenizer vocab lookup, decision tree splits, and K-D / Ball trees for KNN search.",
      tags: ["Trie Lookup", "Decision Trees", "BST / LCA"],
      links: [
        { label: "GFG Binary Trees", url: "https://www.geeksforgeeks.org/binary-tree-data-structure/" },
        { label: "GFG Trie Guide", url: "https://www.geeksforgeeks.org/trie-insert-and-search/" }
      ]
    },
    {
      title: "Graphs, Computation DAGs & Topological Sort",
      level: "Autograd & Pipelines",
      desc: "Reverse-mode autodiff topological ordering, Kahn's cycle checks for Airflow/Kubeflow DAGs, and Dijkstra/A*.",
      tags: ["Kahn's Toposort", "Autodiff DAG", "BFS / DFS"],
      links: [
        { label: "GFG Graph Algorithms", url: "https://www.geeksforgeeks.org/graph-data-structure-and-algorithms/" },
        { label: "NeetCode Graphs", url: "https://neetcode.io/roadmap" }
      ]
    },
    {
      title: "Dynamic Programming, Viterbi & Edit Distance",
      level: "NLP & Sequence Lab",
      desc: "Levenshtein edit distance, CTC/Viterbi decoding, LCS evaluation metrics (ROUGE-L), and Knapsack budgeting.",
      tags: ["Edit Distance", "Sequence DP", "Memoization"],
      links: [
        { label: "GFG Dynamic Prog", url: "https://www.geeksforgeeks.org/dynamic-programming/" },
        { label: "Complete DSA Track", url: "https://www.geeksforgeeks.org/dsa-tutorial-learn-data-structures-and-algorithms/" }
      ]
    },
    {
      title: "HashMaps, KV Cache, LSH & Vector Indexing",
      level: "LLM Systems",
      desc: "O(1) embedding cache lookup, Locality-Sensitive Hashing, Reservoir Sampling, and HNSW approximate neighbors.",
      tags: ["HashMaps", "LSH / HNSW", "Streaming"],
      links: [
        { label: "GFG Hashing Guide", url: "https://www.geeksforgeeks.org/hashing-data-structure/" },
        { label: "Faiss Vector Docs", url: "https://faiss.ai/" }
      ]
    }
  ];

  const REALTIME_AIML_PROJECTS = [
    {
      id: "rag-enterprise-copilot",
      category: "llm",
      title: "Enterprise Hybrid RAG Copilot (Dense + BM25 + Reranker)",
      badge: "GenAI + RAG",
      stack: ["Python", "FastAPI", "FAISS / Qdrant", "Cross-Encoder", "Streaming SSE"],
      summary: "Ingests technical PDFs, chunks with semantic overlap, fuses BM25 + vector retrieval, and streams cited answers.",
      architecture: "Ingestion Worker -> Embedding Encoder -> Qdrant HNSW + BM25 -> Cross-Encoder Reranker -> LLM SSE API",
      metrics: ["Recall@10 evaluation via RAGAS", "Citation grounding check", "Sub-600ms retrieval p95"],
      url: "https://python.langchain.com/docs/tutorials/rag/"
    },
    {
      id: "yolo-ppe-vision",
      category: "cv",
      title: "Real-Time YOLOv8 Edge Safety & PPE Compliance Detector",
      badge: "Computer Vision",
      stack: ["PyTorch", "Ultralytics YOLOv8", "OpenCV", "ONNX Runtime", "FastAPI WS"],
      summary: "Detects helmet/vest violations on RTSP camera feeds at 30+ FPS using quantized ONNX inference.",
      architecture: "RTSP Video Frame Queue -> Letterbox Preprocess -> YOLOv8 ONNX INT8 -> ByteTrack Tracker -> Alert Webhook",
      metrics: ["mAP@0.5 > 0.91 on validation split", "ONNX FP16/INT8 export", "Live WebSocket bounding boxes"],
      url: "https://docs.ultralytics.com/"
    },
    {
      id: "lora-domain-llm",
      category: "llm",
      title: "Domain Fine-Tuned QLoRA Assistant with vLLM Serving",
      badge: "LLM Fine-Tuning",
      stack: ["Hugging Face PEFT", "bitsandbytes 4-bit", "vLLM", "Weights & Biases", "Gradio"],
      summary: "4-bit QLoRA instruction tuning on curated domain Q&A pairs served with continuous batching via vLLM.",
      architecture: "Instruction JSONL Dataset -> QLoRA PEFT Trainer -> Merged Adapter Weights -> vLLM OpenAI-Compatible Endpoint",
      metrics: ["Eval loss & perplexity curves", "PagedAttention throughput", "Guardrail prompt filter"],
      url: "https://huggingface.co/docs/peft/index"
    },
    {
      id: "fraud-streaming-ml",
      category: "mlops",
      title: "Real-Time Payment Fraud & Anomaly Scoring Pipeline",
      badge: "Streaming ML",
      stack: ["XGBoost", "Scikit-learn", "FastAPI", "Redis Feature Store", "SHAP"],
      summary: "Scores financial transactions under 25ms using rolling velocity aggregates from Redis + SHAP explainability.",
      architecture: "Event Stream -> Redis Online Features (5m/1h velocity) -> Calibrated XGBoost -> SHAP Top Reasons",
      metrics: ["PR-AUC optimized for 0.8% positives", "PSI feature drift monitor", "Per-prediction SHAP reason codes"],
      url: "https://xgboost.readthedocs.io/en/stable/"
    },
    {
      id: "vit-medical-xai",
      category: "dl",
      title: "Medical Imaging Classifier with Vision Transformer + Grad-CAM",
      badge: "Deep Learning XAI",
      stack: ["PyTorch", "timm ViT", "Grad-CAM", "Albumentations", "TorchServe"],
      summary: "Classifies chest radiographs with calibrated confidence intervals and spatial Grad-CAM pathology heatmaps.",
      architecture: "DICOM/PNG Loader -> Albumentations -> Fine-tuned ViT-Base -> Grad-CAM Overlay -> Clinical Triage UI",
      metrics: ["AUROC 0.94 with TTA", "Expected Calibration Error < 0.04", "DICOM metadata sanitization"],
      url: "https://pytorch.org/vision/stable/index.html"
    },
    {
      id: "two-tower-recsys",
      category: "dl",
      title: "Two-Tower Neural Recommender with FAISS ANN Retrieval",
      badge: "RecSys Scale",
      stack: ["PyTorch", "FAISS IVF-PQ", "Feast", "Implicit ALS", "FastAPI"],
      summary: "Embeds users and items into shared cosine space for millisecond candidate retrieval + LightGBM re-ranking.",
      architecture: "User/Item Interaction Logs -> Two-Tower Contrastive Loss -> FAISS Index -> LightGBM Ranker -> Top-N Slate",
      metrics: ["NDCG@10 offline benchmark", "Cold-start metadata fallback", "Sub-15ms ANN lookup"],
      url: "https://faiss.ai/"
    },
    {
      id: "mlops-drift-platform",
      category: "mlops",
      title: "Automated CI/CD MLflow Registry & Concept Drift Platform",
      badge: "MLOps Production",
      stack: ["MLflow", "Evidently AI", "Docker", "GitHub Actions", "Prometheus"],
      summary: "Tracks experiments, runs automated shadow evaluations, detects KS/PSI data drift, and triggers retraining.",
      architecture: "Training Pipeline -> MLflow Model Registry (Staging/Prod) -> Canary Traffic -> Evidently Drift Detector -> Retrain Hook",
      metrics: ["Automated model card generation", "Latency & accuracy Prometheus gauges", "Zero-downtime model promotion"],
      url: "https://mlflow.org/docs/latest/index.html"
    },
    {
      id: "multimodal-sql-agent",
      category: "llm",
      title: "Autonomous Text-to-SQL & Analytics Chart Agent",
      badge: "AI Agents",
      stack: ["LangGraph", "DuckDB / PostgreSQL", "Pydantic", "FastAPI", "Chart.js"],
      summary: "Translates natural-language KPI questions into schema-validated read-only SQL with self-correction retries.",
      architecture: "User Query -> Schema Retriever -> LangGraph Planner -> Read-Only SQL Sandbox -> Chart Spec Synthesizer",
      metrics: ["Zero-write SQL AST validator", "Execution error self-repair loop", "Spider-style query accuracy suite"],
      url: "https://langchain-ai.github.io/langgraph/"
    }
  ];

  const AIML_INTERNSHIPS = [
    {
      id: "google-ml-intern",
      category: "research",
      company: "Google Research / DeepMind",
      role: "Research & Machine Learning Intern",
      track: "Research Labs",
      focus: "Large-scale representation learning, multimodal transformers, PyTorch / JAX & DSA coding rounds.",
      prepTags: ["JAX / PyTorch", "Top-K DSA", "Research Paper Impl"],
      applyUrl: "https://www.google.com/about/careers/applications/students/"
    },
    {
      id: "nvidia-dl-intern",
      category: "cv",
      company: "NVIDIA AI & Robotics",
      role: "Deep Learning / Computer Vision Intern",
      track: "CV & CUDA AI",
      focus: "TensorRT model optimization, vision transformers, synthetic simulation data & C++/Python kernels.",
      prepTags: ["PyTorch + ONNX", "TensorRT", "C++ / Python DSA"],
      applyUrl: "https://www.nvidia.com/en-us/about-nvidia/careers/university-recruiting/"
    },
    {
      id: "microsoft-ai-intern",
      category: "genai",
      company: "Microsoft India / Azure AI",
      role: "Applied Scientist & AI Engineering Intern",
      track: "GenAI & Cloud",
      focus: "LLM evaluation pipelines, Copilot RAG latency tuning, Azure ML & strong Graph/DP interview rounds.",
      prepTags: ["LLM Evaluation", "FastAPI + RAG", "Graphs & DP"],
      applyUrl: "https://careers.microsoft.com/v2/global/en/universityinternship"
    },
    {
      id: "amazon-as-intern",
      category: "research",
      company: "Amazon Science & ML",
      role: "Applied Scientist / Data Science Intern",
      track: "Applied Science",
      focus: "Recommendation ranking, demand forecasting, NLP entity resolution & Leadership + Coding interviews.",
      prepTags: ["Prob & Stats", "Ranking & RecSys", "Medium/Hard DSA"],
      applyUrl: "https://www.amazon.science/careers"
    },
    {
      id: "huggingface-open-ml",
      category: "genai",
      company: "Hugging Face Open-Source / Fellowship",
      role: "Open-Source LLM & Transformers Contributor",
      track: "GenAI Ecosystem",
      focus: "Contributing tokenizers, PEFT LoRA recipes, datasets, and reproducible benchmarks on GitHub.",
      prepTags: ["Transformers", "PEFT / QLoRA", "Open-Source PRs"],
      applyUrl: "https://huggingface.co/join"
    },
    {
      id: "adobe-research-intern",
      category: "cv",
      company: "Adobe Research India",
      role: "AI / Generative Vision Research Intern",
      track: "Multimodal CV",
      focus: "Diffusion models, controllable image/document editing, multimodal embeddings & paper prototyping.",
      prepTags: ["Diffusion / ViT", "PyTorch", "Math Foundations"],
      applyUrl: "https://research.adobe.com/careers/"
    },
    {
      id: "databricks-ml-intern",
      category: "mlops",
      company: "Databricks Engineering",
      role: "ML Platform & Data Intelligence Intern",
      track: "MLOps & Distributed",
      focus: "Distributed feature pipelines, MLflow tracking internals, vector search indexing & systems coding.",
      prepTags: ["Spark / Python", "MLflow", "Systems + DSA"],
      applyUrl: "https://www.databricks.com/company/careers/university-recruiting"
    },
    {
      id: "qualcomm-ai-intern",
      category: "mlops",
      company: "Qualcomm AI Research",
      role: "Edge AI Quantization & On-Device ML Intern",
      track: "Edge MLOps",
      focus: "INT8 post-training quantization, pruning transformers for Snapdragon NPUs & embedded C++/Python.",
      prepTags: ["Quantization", "ONNX / TFLite", "Arrays & Bitwise"],
      applyUrl: "https://www.qualcomm.com/company/careers/students-and-graduates"
    }
  ];

  const FOURTH_YEAR_AIML_REFERRALS = [
    {
      id: "ref-google-ai",
      company: "Google AI / DeepMind India",
      tier: "MAANG",
      roles: "AI/ML Software Engineer, Applied AI Engineer",
      dsaFocus: "Graphs, DP, Tries, Heaps + Clean C++/Python",
      mlFocus: "Transformer internals, RAG grounding, Offline/Online Eval metrics",
      packageFocus: "28 - 48+ LPA",
      checklist: [
        "180+ DSA problems (Graphs, DP, Trees, Heaps) under 35 min/problem",
        "End-to-end deployed GenAI or Vision system with latency/recall metrics",
        "Mock ML System Design (Search Ranking, YouTube Recs, RAG Safety)"
      ],
      careerUrl: "https://www.google.com/about/careers/applications/"
    },
    {
      id: "ref-nvidia",
      company: "NVIDIA (Deep Learning & Autonomous AI)",
      tier: "AI Hardware/Cloud",
      roles: "Deep Learning Systems Engineer, Perception ML Engineer",
      dsaFocus: "Arrays, Matrices, Concurrency, C++/Python Memory Layout",
      mlFocus: "CNN/ViT optimization, ONNX/TensorRT quantization, mixed precision",
      packageFocus: "24 - 42 LPA",
      checklist: [
        "Demonstrate FP16/INT8 inference benchmark speedup in a GitHub repo",
        "Strong C++ STL / Python algorithmic fundamentals",
        "Understand GPU memory bandwidth vs compute-bound bottlenecks"
      ],
      careerUrl: "https://www.nvidia.com/en-us/about-nvidia/careers/"
    },
    {
      id: "ref-microsoft-ai",
      company: "Microsoft India (Azure AI & Copilot)",
      tier: "MAANG",
      roles: "SDE-1 (ML Platform), Applied Scientist I",
      dsaFocus: "Trees, Sliding Window, BFS/DFS, Binary Search",
      mlFocus: "LLM orchestration, Vector DB retrieval, A/B testing & Drift alerts",
      packageFocus: "22 - 44 LPA",
      checklist: [
        "Solve medium LeetCode/GFG trees & graph patterns cleanly",
        "Deploy FastAPI + Vector Search project with automated pytest tests",
        "Prepare ML evaluation metrics (Precision@k, NDCG, Latency p95)"
      ],
      careerUrl: "https://careers.microsoft.com/"
    },
    {
      id: "ref-amazon-as",
      company: "Amazon Applied Science & ML",
      tier: "MAANG",
      roles: "ML Engineer / Applied Scientist",
      dsaFocus: "Heaps, Intervals, DP, Greedy + Leadership Principles",
      mlFocus: "Bias-variance, Regularization, XGBoost vs Deep Nets, RecSys",
      packageFocus: "24 - 45 LPA",
      checklist: [
        "Prepare 6 STAR stories mapped to Amazon Leadership Principles",
        "Know derivation/intuition of Logistic Regression, GBDT, Attention",
        "Clear 2 coding rounds with optimal time/space complexity"
      ],
      careerUrl: "https://www.amazon.jobs/en/teams/machine-learning-science"
    },
    {
      id: "ref-meta-ai",
      company: "Meta AI / Production Engineering ML",
      tier: "MAANG",
      roles: "ML Engineer (Ranking, Ads, Multimodal)",
      dsaFocus: "Fast implementation: 2 mediums in 40 mins + dry run",
      mlFocus: "Two-Tower Retrieval, Embedding Tables, Calibrated CTR Prediction",
      packageFocus: "30 - 50+ LPA",
      checklist: [
        "Time-box coding drills to 20 mins per Medium question without IDE hints",
        "Study high-scale ranking pipeline: Candidate Gen -> Pre-rank -> Rank",
        "Publish clean evaluation notebooks & model cards on GitHub"
      ],
      careerUrl: "https://www.metacareers.com/areas-of-work/artificial-intelligence"
    },
    {
      id: "ref-databricks",
      company: "Databricks (Data + GenAI)",
      tier: "AI Data Cloud",
      roles: "Software Engineer - ML Platform, Solutions Architect (AI)",
      dsaFocus: "HashMaps, Design Data Structures (LRU/LFU), Graphs",
      mlFocus: "Distributed training, MLflow lifecycle, RAG chunking & Spark ML",
      packageFocus: "26 - 44 LPA",
      checklist: [
        "Practice Thread-safe / Cache / Snapshot Data Structure design questions",
        "Build reproducible MLflow + Docker training & inference pipeline",
        "Understand Delta/Parquet data layout & vector index tradeoffs"
      ],
      careerUrl: "https://www.databricks.com/company/careers"
    },
    {
      id: "ref-snowflake",
      company: "Snowflake AI Research & Engineering",
      tier: "AI Data Cloud",
      roles: "ML Infrastructure Engineer, Data Cloud AI SDE",
      dsaFocus: "Concurrency, Trees, Tries, SQL + Python/C++ DSA",
      mlFocus: "Serverless inference scheduling, Feature Stores, LLM SQL agents",
      packageFocus: "24 - 40 LPA",
      checklist: [
        "Master Tree/Graph traversals and SQL analytical window functions",
        "Showcase Text-to-SQL or structured feature store engineering project",
        "Review latency & throughput tradeoffs in batch vs real-time scoring"
      ],
      careerUrl: "https://careers.snowflake.com/"
    },
    {
      id: "ref-adobe-research",
      company: "Adobe India (Firefly / Document AI)",
      tier: "Product AI",
      roles: "Machine Learning Engineer, Research Associate",
      dsaFocus: "DP, Strings, Sliding Window, Matrix Traversals",
      mlFocus: "OCR/Document Layout Understanding, Vision Transformers, Diffusion",
      packageFocus: "20 - 38 LPA",
      checklist: [
        "Showcase ViT / OCR / Grad-CAM CV project with error analysis",
        "Revise Linear Algebra (SVD, Eigenvalues, Cosine Similarity)",
        "Demonstrate clear model ablation comparisons in README"
      ],
      careerUrl: "https://www.adobe.com/careers.html"
    },
    {
      id: "ref-flipkart-ds",
      company: "Flipkart Data Science & Search ML",
      tier: "Product AI",
      roles: "Data Scientist I, ML Engineer (Search & Pricing)",
      dsaFocus: "Arrays, DP, Trees, Probability & SQL Puzzles",
      mlFocus: "Search intent classification, dynamic pricing, Cold-start RecSys",
      packageFocus: "18 - 32 LPA",
      checklist: [
        "Solve Probability & A/B testing hypothesis testing questions",
        "Walk through feature engineering & class imbalance fixes on tabular data",
        "Code clean Python algorithms + pandas/SQL transformations"
      ],
      careerUrl: "https://www.flipkartcareers.com/"
    },
    {
      id: "ref-qualcomm-ai",
      company: "Qualcomm AI Research (Edge & NPU)",
      tier: "AI Hardware/Cloud",
      roles: "AI/ML Systems Engineer (On-Device Inference)",
      dsaFocus: "Bit Manipulation, Arrays, Embedded C++ / Python DSA",
      mlFocus: "Quantization-Aware Training, LoRA compression, Model Pruning",
      packageFocus: "16 - 28 LPA",
      checklist: [
        "Explain symmetric vs asymmetric INT8 quantization math clearly",
        "Profile model FLOPs, parameter count, and ONNX runtime latency",
        "Solid grip on bitwise operations, pointers, and array memory layout"
      ],
      careerUrl: "https://www.qualcomm.com/company/careers"
    }
  ];

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  function showAimlModal(title, htmlBody) {
    let overlay = document.getElementById("aimlAdvModalOverlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "aimlAdvModalOverlay";
      overlay.className = "aiml-modal-overlay";
      overlay.innerHTML = `
        <div class="aiml-modal-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;gap:12px;">
            <h3 id="aimlAdvModalTitle" style="font-size:20px;color:#00d4ff;font-family:'Outfit',sans-serif;"></h3>
            <button type="button" id="aimlAdvModalClose" style="background:none;border:none;color:#fff;font-size:26px;cursor:pointer;line-height:1;">&times;</button>
          </div>
          <div id="aimlAdvModalBody"></div>
        </div>
      `;
      document.body.appendChild(overlay);
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) overlay.classList.remove("active");
      });
      overlay.querySelector("#aimlAdvModalClose").addEventListener("click", () => {
        overlay.classList.remove("active");
      });
    }
    overlay.querySelector("#aimlAdvModalTitle").textContent = title;
    overlay.querySelector("#aimlAdvModalBody").innerHTML = htmlBody;
    overlay.classList.add("active");
  }

  window.initAdvancedAimlHub = function ({ yearMode = "3rd" } = {}) {
    const isFourth = yearMode === "4th";
    const yrNum = isFourth ? "4" : "3";
    const internStoreKey = isFourth ? "aiml4th.internApplied" : "aiml3rd.internApplied";

    // 1. AIML Internships
    const internGrid = document.getElementById("aimlInternshipsGrid");
    const internFilters = document.getElementById("aimlInternFilters");
    let currentInternFilter = "all";

    function renderInternships() {
      if (!internGrid) return;
      const applied = new Set(loadJson(internStoreKey, []));
      const list = currentInternFilter === "all"
        ? AIML_INTERNSHIPS
        : AIML_INTERNSHIPS.filter((item) => item.category === currentInternFilter);

      internGrid.innerHTML = list.map((item) => {
        const isApplied = applied.has(item.id);
        return `
          <article class="aiml-glass-card">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                <span class="aiml-chip green">${item.track}</span>
                <span class="aiml-chip">${isFourth ? "PPO / Final Year" : "Summer / Pre-Final"}</span>
              </div>
              <h3>${item.company}</h3>
              <div style="font-size:12.5px;color:#00d4ff;font-weight:600;margin-bottom:8px;">${item.role}</div>
              <p>${item.focus}</p>
              <div class="aiml-chip-row">
                ${item.prepTags.map((t) => `<span class="aiml-chip purple">${t}</span>`).join("")}
              </div>
            </div>
            <div class="aiml-card-btn-row">
              <a href="${item.applyUrl}" target="_blank" rel="noopener noreferrer" class="aiml-btn-glow">
                <i class="fa-solid fa-up-right-from-square"></i> Official Portal
              </a>
              <button type="button" class="aiml-btn-outline ${isApplied ? "saved" : ""}" data-apply-intern="${item.id}">
                <i class="fa-solid ${isApplied ? "fa-check-double" : "fa-bookmark"}"></i>
                ${isApplied ? "Tracked / Applied" : "Track Application"}
              </button>
            </div>
          </article>
        `;
      }).join("");

      internGrid.querySelectorAll("[data-apply-intern]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-apply-intern");
          const set = new Set(loadJson(internStoreKey, []));
          if (set.has(id)) set.delete(id);
          else set.add(id);
          saveJson(internStoreKey, Array.from(set));
          renderInternships();
        });
      });
    }

    if (internFilters) {
      internFilters.querySelectorAll(".aiml-filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          internFilters.querySelectorAll(".aiml-filter-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          currentInternFilter = btn.getAttribute("data-cat") || "all";
          renderInternships();
        });
      });
    }
    renderInternships();

    // 2. Real-Time AI & ML Projects
    const projGrid = document.getElementById("aimlProjectsGrid");
    const projFilters = document.getElementById("aimlProjectFilters");
    let currentProjFilter = "all";

    function renderProjects() {
      if (!projGrid) return;
      const list = currentProjFilter === "all"
        ? REALTIME_AIML_PROJECTS
        : REALTIME_AIML_PROJECTS.filter((p) => p.category === currentProjFilter);

      projGrid.innerHTML = list.map((p) => `
        <article class="aiml-glass-card">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
              <span class="aiml-chip pink">${p.badge}</span>
              <i class="fa-solid fa-diagram-project" style="color:#00d4ff;"></i>
            </div>
            <h3>${p.title}</h3>
            <p>${p.summary}</p>
            <div class="aiml-chip-row">
              ${p.stack.map((s) => `<span class="aiml-chip">${s}</span>`).join("")}
            </div>
          </div>
          <div class="aiml-card-btn-row">
            <button type="button" class="aiml-btn-glow" data-proj-id="${p.id}">
              <i class="fa-solid fa-sitemap"></i> View Pipeline
            </button>
            <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="aiml-btn-outline">
              <i class="fa-solid fa-book-open"></i> Framework Docs
            </a>
          </div>
        </article>
      `).join("");

      projGrid.querySelectorAll("[data-proj-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const proj = REALTIME_AIML_PROJECTS.find((x) => x.id === btn.getAttribute("data-proj-id"));
          if (!proj) return;
          showAimlModal(proj.title, `
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px;">
              <span class="aiml-chip pink">${proj.badge}</span>
              ${proj.stack.map((s) => `<span class="aiml-chip">${s}</span>`).join("")}
            </div>
            <p style="font-size:14px;line-height:1.6;color:#cbd5e1;margin-bottom:14px;">${proj.summary}</p>
            <h4 style="color:#00d4ff;font-size:13.5px;margin-bottom:6px;">Production Architecture Flow</h4>
            <div class="aiml-code-pill">${proj.architecture}</div>
            <h4 style="color:#10b981;font-size:13.5px;margin:14px 0 8px;">Evaluation &amp; Engineering Milestones</h4>
            <ul style="padding-left:18px;font-size:13.5px;line-height:1.7;color:#e2e8f0;margin-bottom:16px;">
              ${proj.metrics.map((m) => `<li>${m}</li>`).join("")}
            </ul>
            <a href="${proj.url}" target="_blank" rel="noopener noreferrer" class="aiml-btn-glow">
              <i class="fa-solid fa-up-right-from-square"></i> Open Official Reference Docs
            </a>
          `);
        });
      });
    }

    if (projFilters) {
      projFilters.querySelectorAll(".aiml-filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          projFilters.querySelectorAll(".aiml-filter-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          currentProjFilter = btn.getAttribute("data-cat") || "all";
          renderProjects();
        });
      });
    }
    renderProjects();

    // 3. DSA Concept Resources + Shared 200-Question Lab & 52-Week Quick Interview Module
    const dsaConceptHost = document.getElementById("aimlDsaConceptsGrid");
    if (dsaConceptHost) {
      dsaConceptHost.innerHTML = VERIFIED_AIML_DSA_RESOURCES.map((item) => `
        <article class="aiml-glass-card">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span class="aiml-chip purple">${item.level}</span>
              <i class="fa-solid fa-code-branch" style="color:#00d4ff;"></i>
            </div>
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
            <div class="aiml-chip-row">${item.tags.map((t) => `<span class="aiml-chip">${t}</span>`).join("")}</div>
          </div>
          <div class="aiml-card-btn-row">
            ${item.links.map((lk, idx) => `
              <a href="${lk.url}" target="_blank" rel="noopener noreferrer" class="${idx === 0 ? "aiml-btn-glow" : "aiml-btn-outline"}">
                <i class="fa-solid fa-up-right-from-square"></i> ${lk.label}
              </a>
            `).join("")}
          </div>
        </article>
      `).join("");
    }

    const labHost = document.getElementById("aimlDsaLabContainer");
    if (labHost) {
      const dsaSolved = loadJson("dsa200.solved.v1", []);
      const wkScores = loadJson("dsaWeekly52.scores.v1", {});
      const solvedCount = Array.isArray(dsaSolved) ? dsaSolved.length : 0;
      const wkDoneCount = wkScores && typeof wkScores === "object" ? Object.keys(wkScores).length : 0;
      const dsaUrl = `../../../coding-practice/dsa-practice-lab.html?year=${yrNum}&domain=aiml`;
      const wkUrl = `../../../coding-practice/quick-dsa-weekly.html?year=${yrNum}&domain=aiml`;
      const mock12Url = `../../../coding-practice/mock-interview-weekly.html?domain=aiml`;
      const mockDoneMap = loadJson("careerGuide.mock12w.aiml.v1", {});
      const mockDoneCount = mockDoneMap && typeof mockDoneMap === "object" ? Object.keys(mockDoneMap).length : 0;

      labHost.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px;">
          <div>
            <h3 style="font-family:'Outfit',sans-serif;font-size:19px;color:#fff;margin-bottom:4px;">
              <i class="fa-solid fa-layer-group" style="color:#00d4ff;margin-right:8px;"></i>DSA Practice Lab &amp; ${isFourth ? "Mock Interview Modules" : "52-Week Quick Interview Modules"}
            </h3>
            <p style="font-size:13px;color:#94a3b8;">Launch the exact 200-problem topic-wise Python coding lab${isFourth ? ", 52-week Quick Interview suite, or 12-week timed AIML Mock Interview Test Questions." : " or the 52-week (2,600 unique non-repeating questions) interview suite tailored for AI &amp; ML interviews."}</p>
          </div>
          <span class="aiml-chip green">${isFourth ? "3 Interactive Modules" : "2 Interactive Modules"} • Real Backend Runner</span>
        </div>

        <div class="aiml-dsa-modules-grid">
          <article class="aiml-dsa-module-card" id="aimlModuleDsaLab" onclick="window.location.href='${dsaUrl}'">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
                <span class="aiml-chip"><i class="fa-solid fa-terminal"></i> 200 Coding Qns</span>
                <span class="aiml-chip green">${solvedCount}/200 Solved</span>
              </div>
              <h3 style="font-size:19px;color:#fff;margin-bottom:8px;">DSA Practice Lab</h3>
              <p style="font-size:13px;color:#cbd5e1;line-height:1.55;">
                Solve 200 interview coding problems across 10 core topics (20 problems/topic) with Topic-Wise tabs, sorting, FastAPI live code execution, and celebration feedback.
              </p>
              <div class="aiml-chip-row">
                <span class="aiml-chip purple">10 Topics × 20 Qns</span>
                <span class="aiml-chip">Backend Run &amp; Submit</span>
                <span class="aiml-chip amber">Test Case Verification</span>
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid rgba(56,189,248,0.18);">
              <span style="font-size:12px;color:#7dd3fc;font-weight:600;">Open DSA Practice Lab (200)</span>
              <a href="${dsaUrl}" onclick="event.stopPropagation()" class="aiml-btn-glow" style="padding:8px 14px;">
                <i class="fa-solid fa-arrow-right"></i> Launch Lab
              </a>
            </div>
          </article>

          <article class="aiml-dsa-module-card weekly" id="aimlModuleQuickInterview" onclick="window.location.href='${wkUrl}'">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
                <span class="aiml-chip purple"><i class="fa-solid fa-bolt"></i> 52 Weeks × 50 Qns</span>
                <span class="aiml-chip amber">${wkDoneCount}/52 Weeks Practiced</span>
              </div>
              <h3 style="font-size:19px;color:#fff;margin-bottom:8px;">Quick Interview Questions</h3>
              <p style="font-size:13px;color:#cbd5e1;line-height:1.55;">
                Drill 52 dedicated weekly sets of 50 strictly non-repeating DSA &amp; Technical Interview MCQs (2,600 unique questions total) with instant scoring and explanations.
              </p>
              <div class="aiml-chip-row">
                <span class="aiml-chip purple">52 Weekly Sets</span>
                <span class="aiml-chip green">50 Qns / Week</span>
                <span class="aiml-chip">2,600 Unique Questions</span>
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid rgba(139,92,246,0.22);">
              <span style="font-size:12px;color:#ddd6fe;font-weight:600;">Open 52-Week Interview Suite</span>
              <a href="${wkUrl}" onclick="event.stopPropagation()" class="aiml-btn-glow" style="padding:8px 14px;background:linear-gradient(135deg,#8b5cf6,#ec4899);">
                <i class="fa-solid fa-arrow-right"></i> Open 52 Weeks
              </a>
            </div>
          </article>

          ${isFourth ? `
          <article class="aiml-dsa-module-card weekly" id="aimlModuleMockTest12W" onclick="window.location.href='${mock12Url}'">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
                <span class="aiml-chip purple"><i class="fa-solid fa-stopwatch"></i> 12 Weeks × 20 Qns</span>
                <span class="aiml-chip green">${mockDoneCount}/12 Weeks Tested</span>
              </div>
              <h3 style="font-size:19px;color:#fff;margin-bottom:8px;">Mock Interview Test Question</h3>
              <p style="font-size:13px;color:#cbd5e1;line-height:1.55;">
                Timed 12-week AIML Mock Interview test dashboard (20 unique Qs/week • 20:00 timer) covering AI Agents, Python/ML, Deep Learning, GenAI/LLMs, MLOps &amp; HR rounds.
              </p>
              <div class="aiml-chip-row">
                <span class="aiml-chip purple">12 Weekly Tests</span>
                <span class="aiml-chip green">20 Min Timed</span>
                <span class="aiml-chip amber">240 Unique Qs</span>
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid rgba(139,92,246,0.22);">
              <span style="font-size:12px;color:#ddd6fe;font-weight:600;">Open 12-Week AIML Mock Test</span>
              <a href="${mock12Url}" onclick="event.stopPropagation()" class="aiml-btn-glow" style="padding:8px 14px;background:linear-gradient(135deg,#6366f1,#06b6d4);">
                <i class="fa-solid fa-arrow-right"></i> Start Week 1–12
              </a>
            </div>
          </article>
          ` : ""}
        </div>
      `;
    }

    // 4. 4th Year Extra: AI/ML Company Referrals & Placement Hub
    if (isFourth) {
      const refGrid = document.getElementById("aimlReferralsGrid");
      const refFilters = document.getElementById("aimlReferralFilters");
      const refSearch = document.getElementById("aimlReferralSearch");
      let currentTier = "all";
      let searchText = "";

      function renderReferrals() {
        if (!refGrid) return;
        const savedRefs = new Set(loadJson("aiml4th.referrals", []));
        const list = FOURTH_YEAR_AIML_REFERRALS.filter((c) => {
          const matchTier = currentTier === "all" || c.tier === currentTier;
          const q = searchText.trim().toLowerCase();
          const matchText = !q ||
            c.company.toLowerCase().includes(q) ||
            c.roles.toLowerCase().includes(q) ||
            c.mlFocus.toLowerCase().includes(q);
          return matchTier && matchText;
        });

        refGrid.innerHTML = list.map((c) => {
          const isSaved = savedRefs.has(c.id);
          return `
            <article class="aiml-glass-card">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                  <span class="aiml-chip pink">${c.tier}</span>
                  <span class="aiml-chip amber">${c.packageFocus}</span>
                </div>
                <h3>${c.company}</h3>
                <div style="font-size:12.5px;color:#00d4ff;font-weight:600;margin-bottom:8px;">${c.roles}</div>
                <p><strong style="color:#e2e8f0;">DSA Bar:</strong> ${c.dsaFocus}</p>
                <p style="margin-top:4px;"><strong style="color:#e2e8f0;">ML &amp; AI Depth:</strong> ${c.mlFocus}</p>
              </div>
              <div class="aiml-card-btn-row">
                <button type="button" class="aiml-btn-glow" data-ref-prep="${c.id}">
                  <i class="fa-solid fa-list-check"></i> Referral Prep
                </button>
                <a href="${c.careerUrl}" target="_blank" rel="noopener noreferrer" class="aiml-btn-outline">
                  <i class="fa-solid fa-up-right-from-square"></i> Careers
                </a>
                <button type="button" class="aiml-btn-outline ${isSaved ? "saved" : ""}" data-ref-save="${c.id}">
                  <i class="fa-solid ${isSaved ? "fa-check" : "fa-paper-plane"}"></i> ${isSaved ? "Target Saved" : "Save Target"}
                </button>
              </div>
            </article>
          `;
        }).join("");

        refGrid.querySelectorAll("[data-ref-save]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-ref-save");
            const set = new Set(loadJson("aiml4th.referrals", []));
            if (set.has(id)) set.delete(id);
            else set.add(id);
            saveJson("aiml4th.referrals", Array.from(set));
            renderReferrals();
          });
        });

        refGrid.querySelectorAll("[data-ref-prep]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const c = FOURTH_YEAR_AIML_REFERRALS.find((x) => x.id === btn.getAttribute("data-ref-prep"));
            if (!c) return;
            showAimlModal(`${c.company} — Referral Readiness Playbook`, `
              <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
                <span class="aiml-chip pink">${c.tier}</span>
                <span class="aiml-chip amber">${c.packageFocus}</span>
                <span class="aiml-chip green">${c.roles}</span>
              </div>
              <p style="font-size:13.5px;color:#cbd5e1;margin-bottom:10px;"><strong>DSA Interview Focus:</strong> ${c.dsaFocus}</p>
              <p style="font-size:13.5px;color:#cbd5e1;margin-bottom:14px;"><strong>AI / ML Round Focus:</strong> ${c.mlFocus}</p>
              <h4 style="color:#00d4ff;font-size:14px;margin-bottom:8px;">Checklist Before Asking for a Referral</h4>
              <ul style="padding-left:18px;font-size:13.5px;line-height:1.7;color:#e2e8f0;margin-bottom:18px;">
                ${c.checklist.map((item) => `<li>${item}</li>`).join("")}
              </ul>
              <a href="${c.careerUrl}" target="_blank" rel="noopener noreferrer" class="aiml-btn-glow">
                <i class="fa-solid fa-up-right-from-square"></i> Open ${c.company} Jobs Portal
              </a>
            `);
          });
        });
      }

      if (refFilters) {
        refFilters.querySelectorAll(".aiml-filter-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            refFilters.querySelectorAll(".aiml-filter-btn").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            currentTier = btn.getAttribute("data-tier") || "all";
            renderReferrals();
          });
        });
      }

      if (refSearch) {
        refSearch.addEventListener("input", () => {
          searchText = refSearch.value;
          renderReferrals();
        });
      }
      renderReferrals();
    }
  };
})();
