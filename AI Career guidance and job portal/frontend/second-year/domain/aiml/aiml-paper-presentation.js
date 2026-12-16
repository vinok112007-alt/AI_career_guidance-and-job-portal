/**
 * AIML Paper Presentation and Capstone Studio Controller
 * Handles curated topics, paper editor, slide planner, rehearsal practice timer,
 * and viva voce preparation.
 */

const AIML_RESEARCH_TOPICS = [
  {
    id: 1,
    title: "Explainable AI (XAI) in Healthcare Diagnostic Predictions using LIME and SHAP",
    domain: "Explainable AI",
    level: "Intermediate",
    summary: "Applying Local Interpretable Model-agnostic Explanations (LIME) and SHAP values to neural network cardiovascular disease predictions to build physician trust.",
    problem_statement: "Deep learning models in clinical diagnosis operate as 'black boxes', causing low adoption by medical practitioners due to lack of diagnostic justification and interpretability.",
    proposed_methodology: "Train an ensemble XGBoost and Dense Neural Network on the UCI Heart Disease dataset. Compute SHapley Additive exPlanations (SHAP) and feature-importance attribution plots. Cross-validate feature rank against clinical cardiology guidelines.",
    mathematical_basis: "Shapley value calculation: phi_i(v) = sum_{S subseteq N \\ {i}} (|S|!(|N|-|S|-1)! / |N|!) * (v(S union {i}) - v(S)) ensuring efficiency, symmetry, and dummy axioms.",
    slide_deck_outline: [
      "1. Title Slide: Interpretable AI in Clinical Decision Support",
      "2. Clinical Motivation & The 'Black Box' Problem",
      "3. Literature Review: Traditional Clinical Risk Scores vs Deep Classifiers",
      "4. Mathematical Formulation of SHAP and Cooperative Game Theory",
      "5. Experimental Setup: UCI Heart Disease Dataset Preprocessing",
      "6. SHAP Force Plots & Physician Explanation Dashboards",
      "7. Model Evaluation: ROC-AUC vs Attribution Stability",
      "8. Conclusion, Clinical Limitations & Future Multi-Center Trials"
    ],
    viva_questions: [
      {
        q: "Why use SHAP over simple gradient-based saliency maps?",
        a: "SHAP provides theoretical guarantees of consistency and local accuracy based on cooperative game theory, ensuring attribution sums to the difference between prediction and expected base value."
      },
      {
        q: "What is the difference between local and global interpretability?",
        a: "Local interpretability explains a single patient's prediction (e.g. why Patient #402 was classified high-risk), while global interpretability reveals overall feature behavior across the entire population."
      }
    ],
    references: [
      "Lundberg & Lee, 'A Unified Approach to Interpreting Model Predictions', NeurIPS 2017 (arXiv:1705.07874)",
      "Ribeiro et al., 'Why Should I Trust You?: Explaining the Predictions of Any Classifier', ACM KDD 2016"
    ]
  },
  {
    id: 2,
    title: "Federated Learning for Privacy-Preserving Collaborative Medical Imaging",
    domain: "Computer Vision",
    level: "Advanced",
    summary: "Training distributed CNN models on multi-hospital chest X-ray datasets without centralizing sensitive patient healthcare records.",
    problem_statement: "Strict healthcare regulations (HIPAA/GDPR) prevent pooling medical image databases across hospitals, starving deep vision models of diverse training cohorts.",
    proposed_methodology: "Implement Federated Averaging (FedAvg) using PyTorch across simulated decentralized hospital nodes. Evaluate model convergence against non-IID class distributions with differential privacy noise injection.",
    mathematical_basis: "Federated Averaging weight update: w_{t+1} = sum_{k=1}^K (n_k / n) * w_{t+1}^k where n_k is node sample size and w^k are local gradient descent checkpoints.",
    slide_deck_outline: [
      "1. Title: Decentralized Federated Learning in Healthcare",
      "2. The Healthcare Data Silo Dilemma & HIPAA Regulations",
      "3. Federated Architecture: Central Aggregator vs Local Node Training",
      "4. Federated Averaging (FedAvg) Algorithm & Communication Cost",
      "5. Dataset: NIH Chest X-ray14 Non-IID Partitioning",
      "6. Handling Non-IID Skew and Straggling Hospital Nodes",
      "7. Empirical Validation: Centralized vs Federated Convergence Curves",
      "8. Viva Q&A & Future Horizon: Secure Enclaves & Homomorphic Encryption"
    ],
    viva_questions: [
      {
        q: "What is non-IID data and why is it dangerous in Federated Learning?",
        a: "Non-IID means local data distributions across hospitals are not independent and identically distributed (e.g. one hospital sees mostly pneumonia while another sees tuberculosis), causing local gradients to diverge from the global optimum."
      }
    ],
    references: [
      "McMahan et al., 'Communication-Efficient Learning of Deep Networks from Decentralized Data', AISTATS 2017 (arXiv:1602.05629)"
    ]
  },
  {
    id: 3,
    title: "Edge AI & Model Quantization: Deploying MobileNet on Low-Power IoT Nodes",
    domain: "Edge AI & IoT",
    level: "Beginner",
    summary: "Compressing high-performance Convolutional Neural Networks using 8-bit post-training quantization for real-time edge embedded vision systems.",
    problem_statement: "Modern deep neural networks require gigabytes of VRAM and high-wattage GPUs, making deployment on battery-powered edge hardware like Raspberry Pi or ESP32 infeasible.",
    proposed_methodology: "Fine-tune MobileNetV2 on an edge defect-inspection dataset. Apply TensorFlow Lite Post-Training Quantization (FP32 to INT8). Measure inference latency, memory footprint, and Top-1 accuracy trade-offs.",
    mathematical_basis: "Affine quantization mapping: q = round(r / S + Z), where r is real float value, S is scale factor, and Z is integer zero-point offset.",
    slide_deck_outline: [
      "1. Title: TinyML & Quantized Edge Inference",
      "2. Edge Computing Paradigm: Latency, Privacy, and Bandwidth",
      "3. MobileNet Depthwise Separable Convolutions",
      "4. Theory of Quantization: FP32 vs INT8 Numerical Representation",
      "5. Benchmark Setup on Raspberry Pi 4 vs Desktop CPU",
      "6. Results: 4x Footprint Reduction at <1% Accuracy Loss",
      "7. Energy Consumption & Battery Life Projections",
      "8. Summary & Practical Embedded Deployment Guidelines"
    ],
    viva_questions: [
      {
        q: "How does depthwise separable convolution reduce compute compared to standard conv?",
        a: "It breaks standard convolution into two stages: depthwise filtering (applying one filter per input channel) and pointwise combination (1x1 conv across channels), reducing compute by approximately (1/N + 1/D_k^2)."
      }
    ],
    references: [
      "Sandler et al., 'MobileNetV2: Inverted Residuals and Linear Bottlenecks', CVPR 2018 (arXiv:1801.04381)"
    ]
  },
  {
    id: 4,
    title: "Retrieval-Augmented Generation (RAG) Architecture for College Academic Queries",
    domain: "Generative AI & LLMs",
    level: "Intermediate",
    summary: "Building a grounded, hallucination-resistant academic assistant using LangChain, ChromaDB vector indexing, and local embedding models.",
    problem_statement: "Standard LLMs suffer from factual hallucination and possess zero knowledge of private institutional documents, syllabus guidelines, and college exam regulations.",
    proposed_methodology: "Chunk institutional PDF manuals using recursive character splitting. Embed text with sentence-transformers ('all-MiniLM-L6-v2') into a Chroma vector store. Implement cosine similarity top-k document retrieval and prompt grounding for an open-weights LLM.",
    mathematical_basis: "Cosine similarity in dense embedding space: cos(theta) = (u . v) / (||u|| * ||v||) where u is query vector and v is document chunk embedding vector.",
    slide_deck_outline: [
      "1. Title: Grounded Academic RAG Question-Answering",
      "2. LLM Hallucinations & The Need for External Memory",
      "3. The 3-Step RAG Pipeline: Ingestion, Retrieval, Generation",
      "4. Text Chunking Strategies: Fixed Size vs Semantic Paragraph Splitting",
      "5. Vector Database Indexing & HNSW Approximate Nearest Neighbors",
      "6. Prompt Conditioning: 'Answer strictly using the provided context'",
      "7. Evaluation using RAGAS: Faithfulness, Answer Relevance, Context Recall",
      "8. Live Demo Architecture & Cloud API Cost Mitigations"
    ],
    viva_questions: [
      {
        q: "What is context chunk overlap and why is it necessary?",
        a: "Chunk overlap (e.g. 100 characters between adjacent 500-character chunks) prevents breaking sentences or semantic context at chunk boundaries, ensuring that entity relationships are not lost."
      }
    ],
    references: [
      "Lewis et al., 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks', NeurIPS 2020 (arXiv:2005.11401)"
    ]
  },
  {
    id: 5,
    title: "Bias Mitigation and Fairness Auditing in Automated Resume Screening Systems",
    domain: "AI Ethics & Fairness",
    level: "Intermediate",
    summary: "Auditing gender and demographic bias in NLP applicant ranking models using Disparate Impact and Equalized Odds fairness metrics.",
    problem_statement: "Historical hiring datasets encode systemic demographic biases. Naive ML resume ranking perpetuates and amplifies discriminatory hiring practices.",
    proposed_methodology: "Evaluate a baseline TF-IDF + Logistic Regression screening model on public applicant resumes. Measure Demographic Parity Ratio and Equalized Odds. Apply re-weighting and adversarial debiasing to minimize demographic disparate impact while maintaining candidate skill ranking.",
    mathematical_basis: "Demographic Parity: P(Y_hat = 1 | A = 0) = P(Y_hat = 1 | A = 1) where A is protected attribute (e.g. gender) and Y_hat is acceptance prediction.",
    slide_deck_outline: [
      "1. Title: Algorithmic Fairness & Bias in AI Recruitment",
      "2. Real-World Case Studies of Recruitment AI Bias",
      "3. Fairness Definitions: Individual vs Group Fairness",
      "4. Metrics: Disparate Impact Ratio, Equalized Odds, Predictive Parity",
      "5. Debiasing Intervention Stages: Pre-processing, In-processing, Post-processing",
      "6. Experimental Findings: Mitigation Trade-offs against Accuracy",
      "7. Responsible AI Governance & EU AI Act Compliance",
      "8. Conclusion & Ethical Engineering Checklist"
    ],
    viva_questions: [
      {
        q: "Can fairness be achieved by simply dropping the gender column?",
        a: "No, this is known as 'fairness through unawareness'. Proxy variables (e.g. colleges attended, extracurricular activities, linguistic cues) still encode demographic attributes, leading models to reconstruct the sensitive attribute."
      }
    ],
    references: [
      "Hardt et al., 'Equality of Opportunity in Supervised Learning', NeurIPS 2016 (arXiv:1610.02413)"
    ]
  },
  {
    id: 6,
    title: "Multi-Modal Sentiment Analysis using Transformers & Audio-Visual Fusion",
    domain: "Natural Language Processing",
    level: "Advanced",
    summary: "Fusing text transcripts, acoustic prosody, and facial video embeddings using cross-attention transformers for nuanced emotion classification.",
    problem_statement: "Text-only sentiment models fail on sarcasm, irony, and subtle emotional cues that are readily conveyed through vocal pitch and facial expressions.",
    proposed_methodology: "Extract text embeddings via BERT, acoustic features via OpenSMILE, and facial action units via OpenFace on the CMU-MOSEI benchmark. Implement a cross-attention cross-modal transformer fusion layer.",
    mathematical_basis: "Scaled Dot-Product Attention: Attention(Q, K, V) = softmax((Q * K^T) / sqrt(d_k)) * V where Q is text query and K, V are video/audio key-value representations.",
    slide_deck_outline: [
      "1. Title: Multi-Modal Emotion Recognition & Fusion",
      "2. The Limits of Unimodal Sentiment Analysis",
      "3. Multi-Modal Modalities: Text, Prosodic Audio, Facial Dynamics",
      "4. Fusion Strategies: Early Concatenation vs Cross-Modal Attention",
      "5. Benchmark Evaluation on CMU-MOSEI Dataset",
      "6. Ablation Studies: Contribution of Each Modality",
      "7. Sarcasm Detection Case Study",
      "8. Future Extensions: Real-Time Customer Support Telephony"
    ],
    viva_questions: [
      {
        q: "What is the difference between early fusion and late fusion?",
        a: "Early fusion concatenates feature vectors at input time before classification, while late fusion trains independent models for each modality and aggregates their final probability distributions."
      }
    ],
    references: [
      "Tsai et al., 'Multimodal Transformer for Unaligned Multimodal Language Sequences', ACL 2019 (arXiv:1906.00295)"
    ]
  },
  {
    id: 7,
    title: "Automated Weed Detection in Precision Agriculture via YOLOv8 Transfer Learning",
    domain: "Computer Vision",
    level: "Beginner",
    summary: "Real-time object detection of agricultural crop weeds to enable targeted micro-herbicide spraying and reduce chemical runoff.",
    problem_statement: "Blanket herbicide spraying degrades soil microbiology and increases farmer operational costs; precision identification of weeds is essential.",
    proposed_methodology: "Fine-tune YOLOv8 nano on crop aerial drone imagery. Implement mosaic data augmentation and bounding box regression with Complete IoU (CIoU) loss. Optimize for Jetson Nano edge deployment.",
    mathematical_basis: "Complete IoU loss: L_CIoU = 1 - IoU + (rho^2(b, b_gt) / c^2) + alpha * v where v measures aspect ratio consistency.",
    slide_deck_outline: [
      "1. Title: Precision Agri-Vision via YOLOv8 Weed Detection",
      "2. Agricultural Chemical Runoff & Ecological Urgency",
      "3. YOLO Architecture Evolution: One-Stage Real-Time Detection",
      "4. Aerial Drone Field Dataset & Annotation Workflow",
      "5. Model Fine-Tuning & Mean Average Precision (mAP@50-95)",
      "6. Edge Hardware Test Bench: FPS & Wattage on NVIDIA Jetson",
      "7. Field Deployment Scenarios: Robotic Tractor Integration",
      "8. Conclusion & Sustainable Farming Impact"
    ],
    viva_questions: [
      {
        q: "What is the primary difference between one-stage and two-stage object detectors?",
        a: "Two-stage detectors (like Faster R-CNN) first generate region proposals and then classify them, which is accurate but slow. One-stage detectors (like YOLO) predict bounding boxes and class probabilities directly in a single forward pass, enabling real-time FPS."
      }
    ],
    references: [
      "Jocher et al., 'Ultralytics YOLOv8 Documentation and Benchmarks', 2023"
    ]
  },
  {
    id: 8,
    title: "Deepfake Audio Detection using Mel-Spectrogram Feature Maps and CNNs",
    domain: "Computer Vision",
    level: "Intermediate",
    summary: "Detecting AI-synthesized speech clones by transforming raw waveforms into Mel-frequency spectrograms and classifying frequency artifacts.",
    problem_statement: "High-fidelity text-to-speech diffusion and vocoder models are weaponized for voice phishing, CEO fraud, and automated disinformation campaigns.",
    proposed_methodology: "Process raw audio through Short-Time Fourier Transform (STFT) onto the Mel scale. Train a ResNet-18 classifier on the ASVspoof dataset to detect synthetic high-frequency phase inconsistencies.",
    mathematical_basis: "Mel-scale conversion: m = 2595 * log10(1 + f / 700) modeling human psychoacoustic frequency perception.",
    slide_deck_outline: [
      "1. Title: Deepfake Audio Forensics via Mel-Spectrograms",
      "2. The Threat Landscape of Neural Voice Cloning",
      "3. Digital Audio Signal Processing & Fourier Analysis",
      "4. Mel-Spectrogram Generation & Spectral Visual Representation",
      "5. Convolutional Feature Extraction on Audio Artifacts",
      "6. Experimental Validation on ASVspoof Benchmark",
      "7. Robustness against Audio Compression (MP3, WhatsApp)",
      "8. Defense Summary & Real-Time Call Screening"
    ],
    viva_questions: [
      {
        q: "Why do synthetic voices leave spectral artifacts?",
        a: "Neural vocoders (e.g. HiFi-GAN) often struggle to reproduce natural glottal pulses and subtle phase irregularities in high-frequency bands, resulting in telltale periodic checkerboard spectral patterns."
      }
    ],
    references: [
      "Yamagishi et al., 'ASVspoof 2021: Accelerating progress in spoofed speech detection', Computer Speech & Language 2021"
    ]
  }
];

let currentView = "dashboard";
let timerInterval = null;
let timerSeconds = 180;
let initialTimerSeconds = 180;
let isTimerRunning = false;

document.addEventListener("DOMContentLoaded", () => {
  initDatePill();
  initDashboardStats();
  initExploreGrid();
  initSlidePlannerDropdown();
  loadSavedPapers();
  loadDefaultSlidePlan();

  // Attach nav buttons
  document.querySelectorAll("[data-view]").forEach(btn => {
    btn.addEventListener("click", () => {
      switchView(btn.getAttribute("data-view"));
    });
  });

  // Attach search and filter events
  const searchInput = document.getElementById("topicSearch");
  if (searchInput) searchInput.addEventListener("input", filterTopics);

  const domainFilter = document.getElementById("domainFilter");
  if (domainFilter) domainFilter.addEventListener("change", filterTopics);

  const levelFilter = document.getElementById("levelFilter");
  if (levelFilter) levelFilter.addEventListener("change", filterTopics);

  // Theme toggle
  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("light-theme");
    });
  }
});

function initDatePill() {
  const pill = document.getElementById("todayDate");
  if (pill) {
    const now = new Date();
    pill.textContent = now.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }
}

/**
 * Switch active view tab
 */
function switchView(viewName) {
  currentView = viewName;

  // Update nav buttons
  document.querySelectorAll("[data-view]").forEach(btn => {
    if (btn.getAttribute("data-view") === viewName) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  // Hide all views
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));

  // Show target view
  const targetView = document.getElementById(`view-${viewName}`);
  if (targetView) targetView.classList.add("active");

  // Update topbar title
  const titleEl = document.getElementById("pageTitle");
  const titles = {
    dashboard: "Research Dashboard",
    explore: "Explore Topics",
    editor: "Paper Editor",
    planner: "Slide Planner",
    practice: "Practice Room",
    saved: "My Papers Library"
  };
  if (titleEl) titleEl.textContent = titles[viewName] || "Research Workspace";

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/**
 * Initialize dashboard cards & featured topics
 */
function initDashboardStats() {
  const saved = getStoredPapers();
  const sessions = getStoredSessions();

  document.getElementById("statPapers").textContent = saved.length;
  document.getElementById("savedCount").textContent = saved.length;
  document.getElementById("statSessions").textContent = sessions.length;
  document.getElementById("statTopics").textContent = AIML_RESEARCH_TOPICS.length;

  let totalSections = 0;
  saved.forEach(p => {
    if (p.abstract) totalSections++;
    if (p.problem) totalSections++;
    if (p.method) totalSections++;
    if (p.references) totalSections++;
  });
  document.getElementById("statSections").textContent = totalSections;

  // Featured 2 topics
  const featuredContainer = document.getElementById("featuredTopics");
  if (featuredContainer) {
    featuredContainer.innerHTML = AIML_RESEARCH_TOPICS.slice(0, 2).map(renderTopicCardHTML).join("");
  }

  // Recent papers
  const recentList = document.getElementById("recentPapersList");
  if (recentList) {
    if (saved.length === 0) {
      recentList.innerHTML = `<p style="color:var(--muted); padding:10px 0;">No active drafts yet. Choose a topic from Explore or start a fresh paper.</p>`;
    } else {
      recentList.innerHTML = saved.slice(0, 3).map(p => `
        <div style="background:var(--surface2); padding:14px; border-radius:12px; margin-bottom:10px; border:1px solid var(--border); display:flex; justify-content:space-between; align-items:center;">
          <div>
            <strong style="color:#fff; font-size:14px; display:block;">${p.title}</strong>
            <small style="color:var(--cyan);">${p.domain} • ${p.level}</small>
          </div>
          <button class="outline-btn" style="padding:6px 12px; font-size:12px;" onclick="loadPaperIntoEditor('${p.id}')">Edit</button>
        </div>
      `).join("");
    }
  }
}

/**
 * Render single topic card HTML
 */
function renderTopicCardHTML(topic) {
  return `
    <div class="topic-card">
      <div>
        <div class="topic-badge-row">
          <span class="topic-domain">${topic.domain}</span>
          <span class="topic-level">${topic.level}</span>
        </div>
        <h3>${topic.title}</h3>
        <p>${topic.summary}</p>
      </div>
      <div class="topic-card-actions">
        <button class="primary-btn" style="flex:1; font-size:12.5px; padding:8px 12px;" onclick="openTopicModal(${topic.id})">
          <i class="fas fa-eye"></i> View Details
        </button>
        <button class="outline-btn" style="font-size:12.5px; padding:8px 12px;" onclick="adoptTopicIntoEditor(${topic.id})">
          <i class="fas fa-plus"></i> Adopt Draft
        </button>
      </div>
    </div>
  `;
}

/**
 * Populate Explore Topics Grid
 */
function initExploreGrid() {
  const grid = document.getElementById("topicsGrid");
  if (!grid) return;
  grid.innerHTML = AIML_RESEARCH_TOPICS.map(renderTopicCardHTML).join("");
}

/**
 * Filter topics by search keyword, domain, and level
 */
function filterTopics() {
  const query = (document.getElementById("topicSearch")?.value || "").toLowerCase();
  const domain = document.getElementById("domainFilter")?.value || "all";
  const level = document.getElementById("levelFilter")?.value || "all";

  const filtered = AIML_RESEARCH_TOPICS.filter(t => {
    const matchesQuery = t.title.toLowerCase().includes(query) ||
      t.summary.toLowerCase().includes(query) ||
      t.domain.toLowerCase().includes(query);
    const matchesDomain = (domain === "all" || t.domain === domain);
    const matchesLevel = (level === "all" || t.level === level);
    return matchesQuery && matchesDomain && matchesLevel;
  });

  const grid = document.getElementById("topicsGrid");
  if (grid) {
    if (filtered.length === 0) {
      grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:40px; color:var(--muted);">No matching research topics found. Try different keywords.</div>`;
    } else {
      grid.innerHTML = filtered.map(renderTopicCardHTML).join("");
    }
  }
}

/**
 * Open full details modal for a topic
 */
function openTopicModal(topicId) {
  const t = AIML_RESEARCH_TOPICS.find(item => item.id === topicId);
  if (!t) return;

  const modalBody = document.getElementById("topicModalBody");
  modalBody.innerHTML = `
    <span class="topic-domain">${t.domain}</span>
    <span class="topic-level" style="margin-left:8px;">${t.level}</span>
    <h2 style="color:#fff; font-size:22px; margin:14px 0 10px 0; line-height:1.3;">${t.title}</h2>
    
    <div style="margin:20px 0;">
      <h4 style="color:var(--cyan); font-size:13px; text-transform:uppercase; letter-spacing:1px; margin-bottom:6px;">Problem Statement</h4>
      <p style="font-size:14px; color:var(--muted); line-height:1.6;">${t.problem_statement}</p>
    </div>

    <div style="margin:20px 0;">
      <h4 style="color:var(--cyan); font-size:13px; text-transform:uppercase; letter-spacing:1px; margin-bottom:6px;">Proposed Methodology</h4>
      <p style="font-size:14px; color:var(--muted); line-height:1.6;">${t.proposed_methodology}</p>
    </div>

    <div style="margin:20px 0;">
      <h4 style="color:var(--cyan); font-size:13px; text-transform:uppercase; letter-spacing:1px; margin-bottom:6px;">Mathematical Foundation</h4>
      <div style="background:rgba(0,0,0,0.3); border-radius:10px; padding:12px 16px; font-family:monospace; font-size:13px; color:#38bdf8;">
        ${t.mathematical_basis}
      </div>
    </div>

    <div style="margin:20px 0;">
      <h4 style="color:var(--cyan); font-size:13px; text-transform:uppercase; letter-spacing:1px; margin-bottom:8px;">Recommended Slide Deck (8 Slides)</h4>
      <ul style="list-style:none; padding-left:0; font-size:13.5px; color:var(--muted);">
        ${t.slide_deck_outline.map(s => `<li style="padding:4px 0;"><i class="fas fa-file-powerpoint" style="color:var(--orange); margin-right:8px;"></i> ${s}</li>`).join("")}
      </ul>
    </div>

    <div style="margin:20px 0;">
      <h4 style="color:var(--cyan); font-size:13px; text-transform:uppercase; letter-spacing:1px; margin-bottom:8px;">Sample Viva Voce Questions & Answers</h4>
      ${t.viva_questions.map(vq => `
        <div style="background:var(--surface2); border-radius:10px; padding:12px; margin-bottom:10px; border-left:3px solid var(--purple);">
          <strong style="color:#fff; font-size:13.5px; display:block; margin-bottom:4px;">Q: ${vq.q}</strong>
          <span style="color:var(--muted); font-size:13px; line-height:1.4;">A: ${vq.a}</span>
        </div>
      `).join("")}
    </div>

    <div style="margin:20px 0;">
      <h4 style="color:var(--cyan); font-size:13px; text-transform:uppercase; letter-spacing:1px; margin-bottom:6px;">Verified Literature Citations</h4>
      <ul style="padding-left:18px; font-size:12.5px; color:var(--muted);">
        ${t.references.map(r => `<li style="margin-bottom:4px;">${r}</li>`).join("")}
      </ul>
    </div>

    <div style="display:flex; justify-content:flex-end; gap:12px; margin-top:25px; border-top:1px solid rgba(255,255,255,0.1); padding-top:18px;">
      <button class="outline-btn" onclick="closeTopicModal()">Close</button>
      <button class="primary-btn" onclick="adoptTopicIntoEditor(${t.id})">
        <i class="fas fa-feather-alt"></i> Adopt into Editor
      </button>
    </div>
  `;

  document.getElementById("topicDetailModal").classList.remove("hidden");
}

function closeTopicModal() {
  document.getElementById("topicDetailModal").classList.add("hidden");
}

/**
 * Adopt a topic directly into the Paper Editor
 */
function adoptTopicIntoEditor(topicId) {
  closeTopicModal();
  const t = AIML_RESEARCH_TOPICS.find(item => item.id === topicId);
  if (!t) return;

  document.getElementById("paperId").value = "draft_" + Date.now();
  document.getElementById("paperTitle").value = t.title;
  document.getElementById("paperDomain").value = t.domain;
  document.getElementById("paperLevel").value = t.level;
  document.getElementById("paperAbstract").value = t.summary;
  document.getElementById("paperKeywords").value = t.domain + ", Machine Learning, Second Year Research";
  document.getElementById("paperProblem").value = t.problem_statement;
  document.getElementById("paperMethod").value = t.proposed_methodology;
  document.getElementById("paperReferences").value = t.references.join("\n");

  document.getElementById("draftStatusBadge").textContent = "TEMPLATE POPULATED";
  switchView("editor");
}

/**
 * Save paper form to localStorage
 */
function savePaper(e) {
  e.preventDefault();

  let id = document.getElementById("paperId").value;
  if (!id) id = "draft_" + Date.now();

  const paper = {
    id,
    title: document.getElementById("paperTitle").value.trim(),
    domain: document.getElementById("paperDomain").value,
    level: document.getElementById("paperLevel").value,
    abstract: document.getElementById("paperAbstract").value.trim(),
    keywords: document.getElementById("paperKeywords").value.trim(),
    problem: document.getElementById("paperProblem").value.trim(),
    method: document.getElementById("paperMethod").value.trim(),
    references: document.getElementById("paperReferences").value.trim(),
    savedAt: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
  };

  const papers = getStoredPapers();
  const existingIdx = papers.findIndex(p => p.id === id);
  if (existingIdx >= 0) {
    papers[existingIdx] = paper;
  } else {
    papers.unshift(paper);
  }

  localStorage.setItem("aiml_saved_papers", JSON.stringify(papers));
  document.getElementById("draftStatusBadge").textContent = "SAVED ✓";

  initDashboardStats();
  initSlidePlannerDropdown();
  loadSavedPapers();

  alert("Paper draft saved successfully into your local research repository!");
}

function resetEditorForm() {
  document.getElementById("paperForm").reset();
  document.getElementById("paperId").value = "";
  document.getElementById("draftStatusBadge").textContent = "NEW DRAFT";
  document.getElementById("paperPreviewPanel").style.display = "none";
}

function previewPaper() {
  const title = document.getElementById("paperTitle").value;
  const domain = document.getElementById("paperDomain").value;
  const abstract = document.getElementById("paperAbstract").value;
  const problem = document.getElementById("paperProblem").value;
  const method = document.getElementById("paperMethod").value;
  const references = document.getElementById("paperReferences").value;

  if (!title || !abstract) {
    alert("Please provide at least a Title and Abstract to preview.");
    return;
  }

  const preview = document.getElementById("previewContent");
  preview.innerHTML = `
    <h2 style="color:#fff; font-size:22px; margin-bottom:6px;">${title}</h2>
    <div style="font-size:12px; color:var(--cyan); margin-bottom:18px;">${domain} • Second-Year B.Tech Academic Paper</div>
    <div style="margin-bottom:15px;"><strong style="color:var(--cyan);">ABSTRACT:</strong> <p style="color:var(--muted); font-size:13.5px; margin-top:4px;">${abstract}</p></div>
    ${problem ? `<div style="margin-bottom:15px;"><strong style="color:var(--cyan);">1. PROBLEM STATEMENT:</strong> <p style="color:var(--muted); font-size:13.5px; margin-top:4px;">${problem}</p></div>` : ''}
    ${method ? `<div style="margin-bottom:15px;"><strong style="color:var(--cyan);">2. METHODOLOGY:</strong> <p style="color:var(--muted); font-size:13.5px; margin-top:4px;">${method}</p></div>` : ''}
    ${references ? `<div style="margin-bottom:15px;"><strong style="color:var(--cyan);">REFERENCES:</strong> <pre style="color:var(--muted); font-size:12px; margin-top:4px; white-space:pre-wrap;">${references}</pre></div>` : ''}
  `;

  document.getElementById("paperPreviewPanel").style.display = "block";
  document.getElementById("paperPreviewPanel").scrollIntoView({ behavior: "smooth" });
}

/**
 * Slide Planner Management
 */
let currentSlides = [];

function loadDefaultSlidePlan() {
  currentSlides = [
    { num: 1, title: "Title & Author Affiliation", content: "Project Name, Student Name, Roll No, Department of AI & Data Science" },
    { num: 2, title: "Problem Definition & Motivation", content: "Real-world bottleneck, failure of existing heuristics, clinical/industrial urgency" },
    { num: 3, title: "Literature Review & Prior Art", content: "Key related papers from arXiv/NeurIPS, baseline accuracy limitations" },
    { num: 4, title: "Proposed System Architecture", content: "Block diagram: Data pipeline -> Model layers -> Loss functions -> Inference" },
    { num: 5, title: "Mathematical & Algorithmic Formulation", content: "Core equations, optimization goal, gradient step, feature mapping" },
    { num: 6, title: "Experimental Results & Ablations", content: "ROC-AUC, Precision, Recall, confusion matrix, parameter count comparison" },
    { num: 7, title: "Viva Q&A & Technical Defense", content: "Addressing edge cases, bias mitigation, hardware constraints" },
    { num: 8, title: "Conclusion & Future Work", content: "Summary of contributions, open-source repository link, next research milestones" }
  ];
  renderSlides();
}

function renderSlides() {
  const container = document.getElementById("slidesContainer");
  if (!container) return;

  container.innerHTML = currentSlides.map((s, idx) => `
    <div class="panel" style="padding:18px 22px; display:flex; gap:16px; align-items:flex-start;">
      <div style="background:var(--surface2); border:1px solid var(--border); width:34px; height:34px; border-radius:10px; display:grid; place-items:center; font-weight:700; color:var(--cyan); flex-shrink:0;">
        ${idx + 1}
      </div>
      <div style="flex:1;">
        <input style="background:transparent; border:none; border-bottom:1px solid rgba(255,255,255,0.1); color:#fff; font-size:15px; font-weight:600; width:100%; margin-bottom:8px; padding-bottom:4px;" value="${s.title}" onchange="currentSlides[${idx}].title = this.value">
        <textarea style="background:var(--surface2); border:1px solid var(--border); border-radius:8px; width:100%; color:var(--muted); font-size:13px; padding:8px 12px;" rows="2" onchange="currentSlides[${idx}].content = this.value">${s.content}</textarea>
      </div>
      <button class="outline-btn" style="padding:6px 10px; color:#ef4444; border-color:rgba(239,68,68,0.3);" onclick="removeSlide(${idx})">
        <i class="fas fa-trash"></i>
      </button>
    </div>
  `).join("");
}

function addCustomSlide() {
  currentSlides.push({
    num: currentSlides.length + 1,
    title: `Slide ${currentSlides.length + 1}: Custom Topic`,
    content: "Add talking points, diagrams to show, or key equations here..."
  });
  renderSlides();
}

function removeSlide(idx) {
  currentSlides.splice(idx, 1);
  renderSlides();
}

function saveSlidePlan() {
  const draftId = document.getElementById("slideDraftSelect")?.value || "default";
  localStorage.setItem(`aiml_slides_${draftId}`, JSON.stringify(currentSlides));
  alert("Presentation slide deck saved successfully!");
}

function initSlidePlannerDropdown() {
  const select = document.getElementById("slideDraftSelect");
  if (!select) return;

  const papers = getStoredPapers();
  select.innerHTML = `<option value="default">General AIML Presentation Deck</option>` +
    papers.map(p => `<option value="${p.id}">${p.title}</option>`).join("");
}

function loadSlidePlanForDraft() {
  const draftId = document.getElementById("slideDraftSelect")?.value || "default";
  const saved = localStorage.getItem(`aiml_slides_${draftId}`);
  if (saved) {
    currentSlides = JSON.parse(saved);
    renderSlides();
  } else {
    loadDefaultSlidePlan();
  }
}

/**
 * Practice Room Rehearsal Timer
 */
function setTimerDuration(mins, btnEl) {
  clearInterval(timerInterval);
  isTimerRunning = false;
  timerSeconds = mins * 60;
  initialTimerSeconds = timerSeconds;

  document.querySelectorAll(".duration-options button").forEach(b => b.classList.remove("selected"));
  if (btnEl) btnEl.classList.add("selected");

  updateTimerDisplay();
  const startBtn = document.getElementById("startTimerBtn");
  if (startBtn) startBtn.innerHTML = '<i class="fas fa-play"></i> Start Rehearsal';
}

function updateTimerDisplay() {
  const m = Math.floor(timerSeconds / 60);
  const s = timerSeconds % 60;
  const disp = document.getElementById("timerDisplay");
  if (disp) {
    disp.textContent = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }
}

function toggleTimer() {
  const startBtn = document.getElementById("startTimerBtn");
  if (isTimerRunning) {
    clearInterval(timerInterval);
    isTimerRunning = false;
    startBtn.innerHTML = '<i class="fas fa-play"></i> Resume Rehearsal';
  } else {
    isTimerRunning = true;
    startBtn.innerHTML = '<i class="fas fa-pause"></i> Pause Timer';
    timerInterval = setInterval(() => {
      if (timerSeconds > 0) {
        timerSeconds--;
        updateTimerDisplay();
      } else {
        clearInterval(timerInterval);
        isTimerRunning = false;
        startBtn.innerHTML = '<i class="fas fa-redo"></i> Session Ended';
        alert("Time is up! Great rehearsal. Now fill out your post-session reflection.");
      }
    }, 1000);
  }
}

function resetTimer() {
  clearInterval(timerInterval);
  isTimerRunning = false;
  timerSeconds = initialTimerSeconds;
  updateTimerDisplay();
  const startBtn = document.getElementById("startTimerBtn");
  if (startBtn) startBtn.innerHTML = '<i class="fas fa-play"></i> Start Rehearsal';
}

function updateChecklistProgress() {
  const checkboxes = document.querySelectorAll("#checklistItems input[type='checkbox']");
  const checked = Array.from(checkboxes).filter(cb => cb.checked).length;
  const text = document.getElementById("checklistProgressText");
  if (text) {
    text.textContent = `${checked} of ${checkboxes.length} checkpoints satisfied`;
    if (checked === checkboxes.length) {
      text.style.color = "#10b981";
      text.textContent = `All ${checkboxes.length} checkpoints satisfied! Excellent preparation!`;
    } else {
      text.style.color = "var(--cyan)";
    }
  }
}

function savePracticeReflection() {
  const confidence = document.getElementById("reflectionConfidence")?.value || "3";
  const timing = document.getElementById("reflectionTiming")?.value || "On target";
  const notes = document.getElementById("reflectionNotes")?.value || "";

  const session = {
    id: Date.now(),
    confidence,
    timing,
    notes,
    recordedAt: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" })
  };

  const sessions = getStoredSessions();
  sessions.unshift(session);
  localStorage.setItem("aiml_practice_sessions", JSON.stringify(sessions));

  initDashboardStats();
  alert("Rehearsal reflection recorded into your research history!");
}

/**
 * Saved Papers Library
 */
function loadSavedPapers() {
  const container = document.getElementById("savedPapersGrid");
  if (!container) return;

  const papers = getStoredPapers();
  if (papers.length === 0) {
    container.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding:50px; color:var(--muted); background:var(--surface); border-radius:20px; border:1px solid var(--border);">
        <i class="fas fa-feather-alt" style="font-size:36px; color:var(--cyan); margin-bottom:12px; display:block;"></i>
        <h3 style="color:#fff; margin-bottom:6px;">No saved paper drafts yet</h3>
        <p style="font-size:13.5px; margin-bottom:18px;">Pick a topic from Explore or author your own original paper.</p>
        <button class="primary-btn" onclick="switchView('editor')">Start Draft</button>
      </div>
    `;
    return;
  }

  container.innerHTML = papers.map(p => `
    <div class="topic-card">
      <div>
        <div class="topic-badge-row">
          <span class="topic-domain">${p.domain}</span>
          <span class="topic-level">${p.level}</span>
        </div>
        <h3>${p.title}</h3>
        <p style="display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden;">${p.abstract}</p>
        <small style="color:var(--muted); font-size:11px;">Saved: ${p.savedAt || 'Recently'}</small>
      </div>
      <div class="topic-card-actions" style="margin-top:16px;">
        <button class="primary-btn" style="flex:1; font-size:12.5px;" onclick="loadPaperIntoEditor('${p.id}')">
          <i class="fas fa-edit"></i> Edit
        </button>
        <button class="outline-btn" style="color:#ef4444; border-color:rgba(239,68,68,0.3); font-size:12.5px;" onclick="deletePaper('${p.id}')">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    </div>
  `).join("");
}

function loadPaperIntoEditor(paperId) {
  const papers = getStoredPapers();
  const p = papers.find(item => item.id === paperId);
  if (!p) return;

  document.getElementById("paperId").value = p.id;
  document.getElementById("paperTitle").value = p.title || "";
  document.getElementById("paperDomain").value = p.domain || "Natural Language Processing";
  document.getElementById("paperLevel").value = p.level || "Intermediate";
  document.getElementById("paperAbstract").value = p.abstract || "";
  document.getElementById("paperKeywords").value = p.keywords || "";
  document.getElementById("paperProblem").value = p.problem || "";
  document.getElementById("paperMethod").value = p.method || "";
  document.getElementById("paperReferences").value = p.references || "";

  document.getElementById("draftStatusBadge").textContent = "EDITING DRAFT";
  switchView("editor");
}

function deletePaper(paperId) {
  if (!confirm("Are you sure you want to delete this paper draft?")) return;
  let papers = getStoredPapers();
  papers = papers.filter(p => p.id !== paperId);
  localStorage.setItem("aiml_saved_papers", JSON.stringify(papers));
  loadSavedPapers();
  initDashboardStats();
}

/**
 * Storage Helpers
 */
function getStoredPapers() {
  try {
    return JSON.parse(localStorage.getItem("aiml_saved_papers") || "[]");
  } catch (e) {
    return [];
  }
}

function getStoredSessions() {
  try {
    return JSON.parse(localStorage.getItem("aiml_practice_sessions") || "[]");
  } catch (e) {
    return [];
  }
}
