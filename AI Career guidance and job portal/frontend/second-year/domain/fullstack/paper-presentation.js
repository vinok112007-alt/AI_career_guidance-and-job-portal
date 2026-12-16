
"use strict";

(() => {
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];

  const STORAGE_KEY = "paperStudio_v1";
  const THEME_KEY = "paperStudioTheme";

  const domains = [
    "Artificial Intelligence",
    "Web Development",
    "Cybersecurity",
    "Cloud Computing",
    "Internet of Things",
    "Data Science",
    "Software Engineering",
    "Blockchain"
  ];

  const topics = [
    {
      id: "ai-education",
      title: "AI-Powered Personalized Learning",
      domain: "Artificial Intelligence",
      level: "Intermediate",
      icon: "🧠",
      tags: ["AI", "Education", "Machine Learning"],
      description: "Explore how AI systems can adapt learning materials and feedback to individual student needs.",
      problem: "Students have different learning speeds and learning preferences. A single learning approach may not support every student equally.",
      method: "Study adaptive learning approaches, define evaluation criteria, compare available educational tools and design a prototype if appropriate.",
      objectives: ["Study personalized learning approaches", "Identify useful learner feedback", "Evaluate limitations and privacy concerns"],
      questions: ["How can a system adapt learning content?", "How can learning outcomes be evaluated?", "What fairness and privacy issues arise?"]
    },
    {
      id: "smart-agriculture",
      title: "IoT-Based Smart Agriculture Monitoring",
      domain: "Internet of Things",
      level: "Intermediate",
      icon: "🌱",
      tags: ["IoT", "Agriculture", "Sensors"],
      description: "Research sensor-based monitoring of soil and environmental conditions to support farming decisions.",
      problem: "Manual field observation can make frequent monitoring difficult, especially across large farming areas.",
      method: "Review soil and weather sensors, design a sensor-to-dashboard architecture and evaluate readings using a small prototype or suitable dataset.",
      objectives: ["Identify relevant environmental measurements", "Design a monitoring architecture", "Consider connectivity, cost and reliability"],
      questions: ["Which sensors are suitable?", "How are readings transmitted?", "How should missing or inaccurate readings be handled?"]
    },
    {
      id: "phishing",
      title: "Phishing Detection Using Machine Learning",
      domain: "Cybersecurity",
      level: "Intermediate",
      icon: "🛡️",
      tags: ["Security", "Machine Learning", "Classification"],
      description: "Investigate approaches to identifying suspicious links and messages, including their limitations.",
      problem: "Phishing attempts use deceptive links and messages to trick users into revealing sensitive information.",
      method: "Review public research and lawful benchmark datasets, establish evaluation metrics and compare selected classification approaches.",
      objectives: ["Review common phishing indicators", "Compare precision and recall", "Discuss false positives and changing attack patterns"],
      questions: ["What features can help identify phishing?", "Why is recall important?", "How can a model become outdated?"]
    },
    {
      id: "cloud-native",
      title: "Cloud-Native Application Architecture",
      domain: "Cloud Computing",
      level: "Intermediate",
      icon: "☁️",
      tags: ["Cloud", "Microservices", "DevOps"],
      description: "Study deployment, scalability, monitoring and resilience in cloud-native applications.",
      problem: "Applications must remain maintainable and reliable as demand, dependencies and deployment complexity increase.",
      method: "Compare monolithic and microservice architectures using documented examples, then design a sample application architecture.",
      objectives: ["Understand deployment options", "Explore monitoring and scaling", "Assess operational trade-offs"],
      questions: ["When are microservices useful?", "How does horizontal scaling work?", "What are the costs and trade-offs?"]
    },
    {
      id: "web-accessibility",
      title: "Accessible and Inclusive Web Design",
      domain: "Web Development",
      level: "Beginner",
      icon: "🌐",
      tags: ["HTML", "CSS", "Accessibility"],
      description: "Explore techniques for making websites more usable with keyboards, assistive technology and different screen sizes.",
      problem: "Poor contrast, missing labels and inaccessible navigation can prevent people from using websites effectively.",
      method: "Review accessibility guidelines, audit a sample page and document improvements using keyboard tests and automated tools.",
      objectives: ["Identify common accessibility issues", "Improve semantic HTML", "Evaluate keyboard and screen-reader usability"],
      questions: ["Why are semantic elements important?", "How can forms be made accessible?", "What are the limits of automated audits?"]
    },
    {
      id: "green-software",
      title: "Green Software and Energy-Efficient Computing",
      domain: "Software Engineering",
      level: "Intermediate",
      icon: "♻️",
      tags: ["Sustainability", "Software", "Energy"],
      description: "Investigate ways software design and infrastructure choices can reduce energy use and unnecessary computing.",
      problem: "Software workloads consume resources, but their energy and environmental impacts are not always measured during development.",
      method: "Review measurement approaches, define a repeatable workload and compare performance and energy-related indicators where reliable measurements are available.",
      objectives: ["Identify resource-intensive operations", "Explore efficient algorithms", "Discuss measurement limitations"],
      questions: ["How can resource use be measured?", "What is the performance trade-off?", "How can results be reproduced?"]
    },
    {
      id: "blockchain-supply",
      title: "Blockchain for Supply Chain Traceability",
      domain: "Blockchain",
      level: "Advanced",
      icon: "🔗",
      tags: ["Blockchain", "Supply Chain", "Data Integrity"],
      description: "Evaluate whether shared ledgers can improve traceability and auditability in selected supply chains.",
      problem: "Supply chain participants may maintain disconnected records, making reconciliation and traceability challenging.",
      method: "Map the participants and data flow, compare a shared ledger with a conventional database and analyze governance and cost.",
      objectives: ["Map supply chain events", "Compare data architectures", "Identify trust and privacy limitations"],
      questions: ["When is a blockchain justified?", "How is incorrect input handled?", "Who governs the network?"]
    },
    {
      id: "data-visualization",
      title: "Interactive Data Visualization for Decision Support",
      domain: "Data Science",
      level: "Beginner",
      icon: "📊",
      tags: ["Data", "Dashboards", "Visualization"],
      description: "Study how chart selection and interactive dashboards help people understand structured data.",
      problem: "Large tables and poorly chosen charts can make patterns and important comparisons difficult to understand.",
      method: "Choose a documented dataset, build a dashboard with suitable charts and evaluate usability with a defined checklist.",
      objectives: ["Choose appropriate chart types", "Improve data readability", "Document data quality limitations"],
      questions: ["When should a line chart be used?", "How can visual distortion be avoided?", "How should missing data be shown?"]
    },
    {
      id: "api-security",
      title: "Secure REST API Design for Web Applications",
      domain: "Web Development",
      level: "Intermediate",
      icon: "🔐",
      tags: ["REST API", "Authentication", "Backend"],
      description: "Research authentication, authorization, validation, rate limiting and secure API error handling.",
      problem: "Insecure API endpoints may expose data or allow actions that the requesting user should not perform.",
      method: "Review established security guidance and assess a sample API against authentication, authorization, validation and logging requirements.",
      objectives: ["Separate authentication from authorization", "Identify input validation risks", "Design safer error responses"],
      questions: ["Why is server-side validation needed?", "How should access control work?", "What information should errors avoid exposing?"]
    },
    {
      id: "digital-twin",
      title: "Digital Twins for Smart Manufacturing",
      domain: "Internet of Things",
      level: "Advanced",
      icon: "🏭",
      tags: ["IoT", "Simulation", "Industry"],
      description: "Explore digital representations of physical equipment and how sensor data can support monitoring.",
      problem: "Equipment monitoring and maintenance planning can be difficult when operational information is incomplete or delayed.",
      method: "Review digital-twin architectures and propose a demonstrator connecting a simulated asset, sample telemetry and a visualization interface.",
      objectives: ["Map physical and digital components", "Identify relevant sensor data", "Discuss model accuracy and maintenance"],
      questions: ["What distinguishes a digital twin from a static model?", "How is data synchronized?", "What happens when sensor data is wrong?"]
    },
    {
      id: "database-performance",
      title: "Database Query Optimization Techniques",
      domain: "Software Engineering",
      level: "Intermediate",
      icon: "🗄️",
      tags: ["SQL", "Indexing", "Performance"],
      description: "Compare query plans, indexing choices and query structure using a controlled database experiment.",
      problem: "Inefficient queries can increase response times and resource consumption as datasets grow.",
      method: "Create a reproducible dataset, record baseline query plans and compare performance after selected optimizations.",
      objectives: ["Understand query plans", "Evaluate indexing trade-offs", "Record repeatable benchmarks"],
      questions: ["How does an index help?", "Why can an index slow writes?", "How should performance comparisons be controlled?"]
    },
    {
      id: "privacy-preserving",
      title: "Privacy-Preserving Data Analysis",
      domain: "Data Science",
      level: "Advanced",
      icon: "🔎",
      tags: ["Privacy", "Data", "Responsible AI"],
      description: "Study methods that reduce exposure of personal information during analytics and machine learning.",
      problem: "Data analysis can create value but may also expose sensitive information if data is collected or shared carelessly.",
      method: "Compare data minimization, aggregation and selected privacy-preserving approaches using established literature and defined threat models.",
      objectives: ["Define a privacy threat model", "Compare privacy and utility", "Document assumptions and limitations"],
      questions: ["What is data minimization?", "How can anonymization fail?", "What trade-offs affect model utility?"]
    }
  ];

  function readStore() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        papers: Array.isArray(parsed.papers) ? parsed.papers : [],
        sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
        slides: parsed.slides && typeof parsed.slides === "object" ? parsed.slides : {}
      };
    } catch {
      return { papers: [], sessions: [], slides: {} };
    }
  }

  let store = readStore();
  let activeView = "dashboard";
  let timerDuration = 5 * 60;
  let timerRemaining = timerDuration;
  let timerHandle = null;
  let timerRunning = false;
  let toastHandle = null;

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      updateStats();
      return true;
    } catch {
      notify("Unable to save. Browser storage may be full or disabled.");
      return false;
    }
  }

  function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }

  function notify(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastHandle);
    toastHandle = setTimeout(() => toast.classList.remove("show"), 2800);
  }

  function id() {
    return globalThis.crypto?.randomUUID?.() ||
      "paper-" + Date.now() + "-" + Math.random().toString(36).slice(2, 9);
  }

  function dateLabel(date = new Date()) {
    return date.toLocaleDateString(undefined, {
      day: "numeric", month: "short", year: "numeric"
    });
  }

  function getPaper(paperId) {
    return store.papers.find(paper => paper.id === paperId);
  }

  function fillSelect(select, options, firstLabel) {
    if (!select) return;
    const current = select.value;
    select.innerHTML = `<option value="">${escapeHTML(firstLabel)}</option>` +
      options.map(value => `<option value="${escapeHTML(value)}">${escapeHTML(value)}</option>`).join("");
    if (options.includes(current)) select.value = current;
  }

  function initSelects() {
    ["#domainFilter", "#paperDomain", "#savedDomainFilter"].forEach(selector => {
      const select = $(selector);
      if (!select) return;
      const first = selector === "#paperDomain" ? "Choose a domain" : "All domains";
      select.innerHTML = (selector === "#paperDomain" ? "" : `<option value="all">All domains</option>`) +
        domains.map(domain => `<option value="${escapeHTML(domain)}">${escapeHTML(domain)}</option>`).join("");
      if (selector === "#paperDomain") select.value = "";
      else select.value = "all";
    });
  }

  function updateStats() {
    $("#savedCount").textContent = store.papers.length;
    $("#statPapers").textContent = store.papers.length;
    $("#statSessions").textContent = store.sessions.length;
    $("#statTopics").textContent = topics.length;

    const completed = store.papers.reduce((sum, paper) => {
      return sum + ["abstract", "problem", "method", "references"].filter(key =>
        String(paper[key] || "").trim().length > 0
      ).length;
    }, 0);

    $("#statSections").textContent = completed;
  }

  function showView(viewName) {
    const allowed = ["dashboard", "explore", "editor", "planner", "practice", "saved"];
    if (!allowed.includes(viewName)) return;

    activeView = viewName;
    $$(".view").forEach(view => view.classList.toggle("active", view.id === `view-${viewName}`));
    $$(".nav-item[data-view]").forEach(button => button.classList.toggle("active", button.dataset.view === viewName));

    const titles = {
      dashboard: "Dashboard",
      explore: "Explore Topics",
      editor: "Paper Editor",
      planner: "Slide Planner",
      practice: "Practice Room",
      saved: "My Papers"
    };

    $("#pageTitle").textContent = titles[viewName];
    $("#sidebar").classList.remove("open");

    if (viewName === "dashboard") renderDashboard();
    if (viewName === "explore") renderTopics();
    if (viewName === "saved") renderSaved();
    if (viewName === "planner") refreshPlannerSelect();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderFeatured() {
    $("#featuredTopics").innerHTML = topics.slice(0, 4).map(topic => `
      <button class="featured-item" data-topic="${escapeHTML(topic.id)}">
        <span class="topic-icon">${topic.icon}</span>
        <strong>${escapeHTML(topic.title)}</strong>
        <small>${escapeHTML(topic.domain)}</small>
      </button>
    `).join("");
  }

  function renderRecent() {
    const recent = [...store.papers].sort((a, b) =>
      new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0)
    ).slice(0, 4);

    $("#recentPapers").innerHTML = recent.length ? recent.map(paper => `
      <div class="recent-item">
        <span class="recent-symbol">▤</span>
        <div class="recent-text">
          <strong>${escapeHTML(paper.title)}</strong>
          <small>${escapeHTML(paper.domain)} · Updated ${escapeHTML(paper.updatedAt ? dateLabel(new Date(paper.updatedAt)) : "recently")}</small>
        </div>
        <button data-edit="${escapeHTML(paper.id)}" aria-label="Edit paper">↗</button>
      </div>
    `).join("") : `
      <div class="empty-inline">No saved papers yet.<br>Create your first research draft.</div>
    `;
  }

  function renderDashboard() {
    renderFeatured();
    renderRecent();
    updateStats();
  }

  function topicCard(topic, savedMode = false) {
    const saved = store.papers.some(paper => paper.topicId === topic.id);
    return `
      <article class="topic-card">
        <div class="topic-card-top">
          <span class="topic-icon">${topic.icon}</span>
          <span class="pill">${escapeHTML(topic.level)}</span>
        </div>
        <h3>${escapeHTML(topic.title)}</h3>
        <p>${escapeHTML(topic.description)}</p>
        <div class="topic-meta">${escapeHTML(topic.domain)} · ${topic.tags.map(escapeHTML).join(" · ")}</div>
        <div class="card-actions">
          <button class="outline-btn" data-topic="${escapeHTML(topic.id)}">Explore</button>
          <button class="primary-btn" data-start-topic="${escapeHTML(topic.id)}">Use topic ↗</button>
          ${savedMode ? "" : `<button class="icon-btn ${saved ? "saved" : ""}" data-save-topic="${escapeHTML(topic.id)}" aria-label="Save topic" title="Save as paper draft">${saved ? "✓" : "♡"}</button>`}
        </div>
      </article>
    `;
  }

  function renderTopics() {
    const query = ($("#topicSearch").value || "").trim().toLowerCase();
    const domain = $("#domainFilter").value;
    const level = $("#levelFilter").value;

    const filtered = topics.filter(topic => {
      const content = [topic.title, topic.domain, topic.description, ...topic.tags].join(" ").toLowerCase();
      return content.includes(query) &&
        (domain === "all" || topic.domain === domain) &&
        (level === "all" || topic.level === level);
    });

    $("#topicGrid").innerHTML = filtered.map(topic => topicCard(topic)).join("");
    $("#topicResultCount").textContent = `${filtered.length} topic${filtered.length === 1 ? "" : "s"}`;
    $("#noTopics").classList.toggle("hidden", filtered.length !== 0);
  }

  function renderSaved() {
    const query = ($("#savedSearch").value || "").trim().toLowerCase();
    const domain = $("#savedDomainFilter").value;

    const filtered = store.papers.filter(paper =>
      [paper.title, paper.domain, paper.abstract, paper.keywords].join(" ").toLowerCase().includes(query) &&
      (domain === "all" || paper.domain === domain)
    );

    $("#savedGrid").innerHTML = filtered.map(paper => `
      <article class="topic-card">
        <div class="topic-card-top"><span class="topic-icon">📄</span><span class="pill">${escapeHTML(paper.level || "Beginner")}</span></div>
        <h3>${escapeHTML(paper.title)}</h3>
        <p>${escapeHTML((paper.abstract || "No abstract added yet.").slice(0, 200))}${(paper.abstract || "").length > 200 ? "…" : ""}</p>
        <div class="topic-meta">${escapeHTML(paper.domain)} · Updated ${escapeHTML(paper.updatedAt ? dateLabel(new Date(paper.updatedAt)) : "recently")}</div>
        <div class="card-actions">
          <button class="primary-btn" data-edit="${escapeHTML(paper.id)}">Edit</button>
          <button class="outline-btn" data-plan="${escapeHTML(paper.id)}">Plan slides</button>
          <button class="icon-btn" data-export="${escapeHTML(paper.id)}" title="Export paper notes">↓</button>
          <button class="icon-btn" data-delete="${escapeHTML(paper.id)}" title="Delete paper">×</button>
        </div>
      </article>
    `).join("");

    $("#savedEmpty").classList.toggle("hidden", filtered.length !== 0);
  }

  function openTopic(topicId) {
    const topic = topics.find(item => item.id === topicId);
    if (!topic) return;

    $("#topicModalContent").innerHTML = `
      <span class="topic-icon">${topic.icon}</span>
      <span class="pill">${escapeHTML(topic.domain)} · ${escapeHTML(topic.level)}</span>
      <h2>${escapeHTML(topic.title)}</h2>
      <p>${escapeHTML(topic.description)}</p>
      <h3>Research problem to investigate</h3>
      <p>${escapeHTML(topic.problem)}</p>
      <h3>Possible methodology</h3>
      <p>${escapeHTML(topic.method)}</p>
      <h3>Suggested objectives</h3>
      <ul>${topic.objectives.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul>
      <h3>Questions to explore</h3>
      <ul>${topic.questions.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul>
      <p><strong>Research reminder:</strong> These are starting suggestions, not verified research findings. Find reliable sources, record citations and only report results supported by your work.</p>
      <div class="button-row">
        <button class="primary-btn" data-start-topic="${escapeHTML(topic.id)}">Use this topic ↗</button>
        <button class="outline-btn" data-save-topic="${escapeHTML(topic.id)}">Save as draft</button>
      </div>
    `;

    $("#topicModal").classList.remove("hidden");
  }

  function blankPaper(topic = null) {
    $("#paperForm").reset();
    $("#paperId").value = "";
    $("#draftStatus").textContent = "NEW DRAFT";
    $("#paperDomain").value = topic ? topic.domain : "";
    $("#paperTitle").value = topic ? topic.title : "";
    $("#paperLevel").value = topic ? topic.level : "Beginner";
    $("#paperAbstract").value = "";
    $("#paperKeywords").value = topic ? topic.tags.join(", ") : "";
    $("#paperProblem").value = topic ? topic.problem : "";
    $("#paperMethod").value = topic ? topic.method : "";
    $("#paperReferences").value = "";
    $("#abstractCount").textContent = "0";
    $("#paperPreview").classList.add("hidden");
    showView("editor");
  }

  function startFromTopic(topicId) {
    const topic = topics.find(item => item.id === topicId);
    if (!topic) return;

    const existing = store.papers.find(paper => paper.topicId === topic.id);
    $("#topicModal").classList.add("hidden");

    if (existing) {
      editPaper(existing.id);
      notify("Existing draft opened.");
      return;
    }

    blankPaper(topic);
  }

  function saveTopic(topicId) {
    const topic = topics.find(item => item.id === topicId);
    if (!topic) return;

    const existing = store.papers.find(paper => paper.topicId === topic.id);
    if (existing) {
      notify("This topic already has a saved draft.");
      return;
    }

    const paper = {
      id: id(),
      topicId: topic.id,
      title: topic.title,
      domain: topic.domain,
      level: topic.level,
      abstract: "",
      keywords: topic.tags.join(", "),
      problem: topic.problem,
      method: topic.method,
      references: "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    store.papers.unshift(paper);
    persist();
    renderTopics();
    renderSaved();
    renderDashboard();
    refreshPlannerSelect();
    $("#topicModal").classList.add("hidden");
    notify("Topic saved to My Papers.");
  }

  function editPaper(paperId) {
    const paper = getPaper(paperId);
    if (!paper) return;

    $("#paperId").value = paper.id;
    $("#paperTitle").value = paper.title || "";
    $("#paperDomain").value = paper.domain || "";
    $("#paperLevel").value = paper.level || "Beginner";
    $("#paperAbstract").value = paper.abstract || "";
    $("#paperKeywords").value = paper.keywords || "";
    $("#paperProblem").value = paper.problem || "";
    $("#paperMethod").value = paper.method || "";
    $("#paperReferences").value = paper.references || "";
    $("#abstractCount").textContent = ($("#paperAbstract").value || "").length;
    $("#draftStatus").textContent = "EDITING DRAFT";
    $("#paperPreview").classList.add("hidden");
    showView("editor");
  }

  function collectPaper() {
    return {
      id: $("#paperId").value || id(),
      title: $("#paperTitle").value.trim(),
      domain: $("#paperDomain").value,
      level: $("#paperLevel").value,
      abstract: $("#paperAbstract").value.trim(),
      keywords: $("#paperKeywords").value.trim(),
      problem: $("#paperProblem").value.trim(),
      method: $("#paperMethod").value.trim(),
      references: $("#paperReferences").value.trim()
    };
  }

  function savePaper(event) {
    event.preventDefault();
    const paper = collectPaper();

    if (!paper.title || !paper.domain || !paper.abstract) {
      notify("Please complete the required fields.");
      return;
    }

    const existing = getPaper(paper.id);
    paper.topicId = existing?.topicId || null;
    paper.createdAt = existing?.createdAt || new Date().toISOString();
    paper.updatedAt = new Date().toISOString();

    if (existing) {
      const index = store.papers.findIndex(item => item.id === paper.id);
      store.papers[index] = paper;
    } else {
      store.papers.unshift(paper);
    }

    if (!persist()) return;

    $("#paperId").value = paper.id;
    $("#draftStatus").textContent = "SAVED ✓";
    renderDashboard();
    renderSaved();
    renderTopics();
    refreshPlannerSelect();
    notify("Paper saved successfully in this browser.");
  }

  function previewPaper() {
    const paper = collectPaper();
    $("#previewContent").innerHTML = `
      <h3>${escapeHTML(paper.title || "Untitled paper")}</h3>
      <p><strong>Domain:</strong> ${escapeHTML(paper.domain || "Not selected")} · ${escapeHTML(paper.level)}</p>
      <h3>Abstract</h3><p class="preview-content">${escapeHTML(paper.abstract || "No abstract entered.")}</p>
      <h3>Keywords</h3><p class="preview-content">${escapeHTML(paper.keywords || "No keywords entered.")}</p>
      <h3>Problem statement</h3><p class="preview-content">${escapeHTML(paper.problem || "Not entered.")}</p>
      <h3>Methodology</h3><p class="preview-content">${escapeHTML(paper.method || "Not entered.")}</p>
      <h3>References</h3><p class="preview-content">${escapeHTML(paper.references || "No references entered. Add sources you actually consulted.")}</p>
    `;
    $("#paperPreview").classList.remove("hidden");
    $("#paperPreview").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const defaultSlides = () => [
    { title: "Title and Introduction", notes: "Paper title, presenter details and a brief overview." },
    { title: "Background and Motivation", notes: "Introduce the context and explain why the topic matters." },
    { title: "Problem Statement", notes: "Define the specific problem and the gap you want to investigate." },
    { title: "Objectives and Scope", notes: "List the goals, research questions and boundaries." },
    { title: "Related Work", notes: "Summarize relevant published work and compare its approaches." },
    { title: "Proposed Methodology", notes: "Explain the design, tools, data and evaluation plan." },
    { title: "System Architecture / Design", notes: "Add a clear architecture diagram or workflow where relevant." },
    { title: "Results and Discussion", notes: "Present only measured or source-supported results. Label planned work as expected." },
    { title: "Limitations and Future Work", notes: "Discuss constraints, risks and possible improvements." },
    { title: "Conclusion and References", notes: "Summarize key takeaways and credit the sources used." }
  ];

  function refreshPlannerSelect(selectedId = null) {
    const select = $("#plannerPaper");
    const previous = selectedId || select.value;
    select.innerHTML = store.papers.length
      ? store.papers.map(paper => `<option value="${escapeHTML(paper.id)}">${escapeHTML(paper.title)}</option>`).join("")
      : `<option value="">Save a paper first</option>`;

    if (previous && getPaper(previous)) select.value = previous;
    renderSlides();
  }

  function currentPaperId() {
    return $("#plannerPaper").value;
  }

  function getSlides(paperId) {
    if (!paperId) return [];
    if (!Array.isArray(store.slides[paperId])) {
      store.slides[paperId] = defaultSlides();
    }
    return store.slides[paperId];
  }

  function renderSlides() {
    const paperId = currentPaperId();
    const paper = getPaper(paperId);
    const slides = getSlides(paperId);

    if (!paper) {
      $("#slideList").innerHTML = `<div class="empty-state"><h3>No paper selected</h3><p>Create and save a paper before planning slides.</p><button class="primary-btn" data-go="editor">Create Paper</button></div>`;
      $("#slideProgress").style.width = "0%";
      $("#slideProgressText").textContent = "0 slides";
      return;
    }

    $("#slideList").innerHTML = slides.map((slide, index) => `
      <article class="slide-card">
        <div class="slide-card-head">
          <span class="slide-number">${String(index + 1).padStart(2, "0")}</span>
          <strong>Presentation slide ${index + 1}</strong>
          <button type="button" data-remove-slide="${index}" title="Remove slide" aria-label="Remove slide ${index + 1}">×</button>
        </div>
        <div class="slide-fields">
          <input data-slide-title="${index}" maxlength="160" aria-label="Slide ${index + 1} title" value="${escapeHTML(slide.title || "")}" placeholder="Slide title">
          <textarea data-slide-notes="${index}" maxlength="1500" rows="3" aria-label="Slide ${index + 1} notes" placeholder="Key points to explain...">${escapeHTML(slide.notes || "")}</textarea>
        </div>
      </article>
    `).join("");

    $("#slideProgress").style.width = `${Math.min(slides.length / 15 * 100, 100)}%`;
    $("#slideProgressText").textContent = `${slides.length} slide${slides.length === 1 ? "" : "s"} in this outline`;
  }

  function syncSlidesFromUI() {
    const paperId = currentPaperId();
    if (!paperId) return;

    const slides = getSlides(paperId);
    slides.forEach((slide, index) => {
      const titleInput = $(`[data-slide-title="${index}"]`);
      const notesInput = $(`[data-slide-notes="${index}"]`);
      if (titleInput) slide.title = titleInput.value;
      if (notesInput) slide.notes = notesInput.value;
    });
  }

  function saveSlides() {
    const paperId = currentPaperId();
    if (!paperId) {
      notify("Create and save a paper first.");
      return;
    }

    syncSlidesFromUI();
    if (persist()) notify("Slide plan saved.");
  }

  function addSlide() {
    const paperId = currentPaperId();
    if (!paperId) {
      notify("Create and save a paper before adding slides.");
      return;
    }

    syncSlidesFromUI();
    const slides = getSlides(paperId);

    if (slides.length >= 30) {
      notify("Maximum 30 slides per outline.");
      return;
    }

    slides.push({
      title: `New slide ${slides.length + 1}`,
      notes: ""
    });

    persist();
    renderSlides();
  }

  function removeSlide(index) {
    const paperId = currentPaperId();
    const slides = getSlides(paperId);
    if (index < 0 || index >= slides.length) return;

    if (!confirm(`Remove slide ${index + 1}?`)) return;
    slides.splice(index, 1);
    persist();
    renderSlides();
  }

  function resetSlides() {
    const paperId = currentPaperId();
    if (!paperId) {
      notify("Create and save a paper first.");
      return;
    }

    if (!confirm("Reset this paper's slide outline to the starter template?")) return;
    store.slides[paperId] = defaultSlides();
    persist();
    renderSlides();
    notify("Starter slide outline restored.");
  }

  function exportPaper(paperId) {
    const paper = getPaper(paperId);
    if (!paper) return;

    const slides = store.slides[paperId] || [];
    const content = [
      paper.title,
      "=".repeat(Math.min(paper.title.length, 60)),
      "",
      `Domain: ${paper.domain}`,
      `Difficulty: ${paper.level}`,
      "",
      "ABSTRACT",
      paper.abstract,
      "",
      "KEYWORDS",
      paper.keywords,
      "",
      "PROBLEM STATEMENT",
      paper.problem,
      "",
      "METHODOLOGY",
      paper.method,
      "",
      "REFERENCES",
      paper.references,
      "",
      "SLIDE OUTLINE",
      ...slides.flatMap((slide, index) => [
        `${index + 1}. ${slide.title}`,
        slide.notes,
        ""
      ]),
      "",
      "Exported from Paper Studio. Verify all research claims and references."
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${paper.title.replace(/[^\w-]+/g, "-").slice(0, 70) || "paper"}.txt`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    notify("Paper notes exported as a text file.");
  }

  function deletePaper(paperId) {
    const paper = getPaper(paperId);
    if (!paper) return;

    if (!confirm(`Delete "${paper.title}" and its slide plan? This cannot be undone.`)) return;

    store.papers = store.papers.filter(item => item.id !== paperId);
    delete store.slides[paperId];
    persist();
    renderSaved();
    renderDashboard();
    renderTopics();
    refreshPlannerSelect();
    notify("Paper deleted.");
  }

  function updateAbstractCount() {
    $("#abstractCount").textContent = $("#paperAbstract").value.length;
  }

  function updateChecklist() {
    const boxes = $$("#practiceChecklist input[type=checkbox]");
    const done = boxes.filter(box => box.checked).length;
    $("#checkCount").textContent = `${done}/${boxes.length} complete`;
    $("#checkProgress").style.width = `${boxes.length ? done / boxes.length * 100 : 0}%`;
  }

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(remaining).padStart(2, "0")}`;
  }

  function updateTimer() {
    $("#timerDisplay").textContent = formatTime(timerRemaining);
    const progress = timerDuration ? (timerDuration - timerRemaining) / timerDuration * 100 : 0;
    $("#timerProgress").style.width = `${progress}%`;
  }

  function stopTimer() {
    clearInterval(timerHandle);
    timerHandle = null;
    timerRunning = false;
    $("#timerStart").textContent = "▶ Start";
  }

  function resetTimer() {
    stopTimer();
    timerRemaining = timerDuration;
    $("#timerStatus").textContent = "Ready when you are";
    updateTimer();
  }

  function toggleTimer() {
    if (timerRunning) {
      stopTimer();
      $("#timerStatus").textContent = "Paused — take your time";
      return;
    }

    if (timerRemaining <= 0) {
      timerRemaining = timerDuration;
    }

    timerRunning = true;
    $("#timerStart").textContent = "Ⅱ Pause";
    $("#timerStatus").textContent = "Practice in progress...";

    timerHandle = setInterval(() => {
      timerRemaining -= 1;
      updateTimer();

      if (timerRemaining <= 0) {
        stopTimer();
        timerRemaining = 0;
        updateTimer();
        $("#timerStatus").textContent = "Time is up! Review your performance.";
        notify("Practice timer complete!");
      }
    }, 1000);
  }

  function savePractice() {
    const checks = $$("#practiceChecklist input[type=checkbox]");
    const completed = checks.filter(box => box.checked).length;

    store.sessions.push({
      id: id(),
      date: new Date().toISOString(),
      durationMinutes: Math.round((timerDuration - timerRemaining) / 60),
      targetMinutes: timerDuration / 60,
      checklistCompleted: completed,
      checklistTotal: checks.length,
      confidence: Number($("#confidence").value),
      wentWell: $("#wentWell").value.trim(),
      improveNext: $("#improveNext").value.trim()
    });

    if (!persist()) {
      store.sessions.pop();
      return;
    }

    $("#wentWell").value = "";
    $("#improveNext").value = "";
    notify("Practice reflection saved.");
  }

  function initTheme() {
    let theme = "dark";
    try {
      theme = localStorage.getItem(THEME_KEY) || "dark";
    } catch { /* Continue with the default theme. */ }

    document.body.classList.toggle("light-theme", theme === "light");
    $("#themeIcon").textContent = theme === "light" ? "☾" : "☼";
  }

  function toggleTheme() {
    const light = document.body.classList.toggle("light-theme");
    try {
      localStorage.setItem(THEME_KEY, light ? "light" : "dark");
    } catch { /* Theme still changes for this page session. */ }

    $("#themeIcon").textContent = light ? "☾" : "☼";
    notify(light ? "Light theme enabled." : "Dark theme enabled.");
  }

  function initParticles() {
    const canvas = $("#particles");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const particleCount = Math.min(65, Math.floor(window.innerWidth / 22));

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.8 + .5,
        vx: (Math.random() - .5) * .24,
        vy: (Math.random() - .5) * .24
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const light = document.body.classList.contains("light-theme");
      const color = light ? "80, 85, 155" : "151, 141, 255";

      particles.forEach((particle, i) => {
        if (!reducedMotion) {
          particle.x += particle.vx;
          particle.y += particle.vy;
          if (particle.x < 0 || particle.x > width) particle.vx *= -1;
          if (particle.y < 0 || particle.y > height) particle.vy *= -1;
        }

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color},.55)`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const other = particles[j];
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 85) {
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(${color},${.09 * (1 - distance / 85)})`;
            ctx.stroke();
          }
        }
      });

      if (!reducedMotion) requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener("resize", resize);
  }

  // Navigation
  $$(".nav-item[data-view]").forEach(button => {
    button.addEventListener("click", () => showView(button.dataset.view));
  });

  $$("[data-go]").forEach(button => {
    button.addEventListener("click", () => showView(button.dataset.go));
  });

  $("#createTop").addEventListener("click", () => blankPaper());
  $("#themeToggle").addEventListener("click", toggleTheme);
  $("#menuToggle").addEventListener("click", () => $("#sidebar").classList.toggle("open"));

  // Topic library
  $("#topicSearch").addEventListener("input", renderTopics);
  $("#domainFilter").addEventListener("change", renderTopics);
  $("#levelFilter").addEventListener("change", renderTopics);
  $("#savedSearch").addEventListener("input", renderSaved);
  $("#savedDomainFilter").addEventListener("change", renderSaved);

  // Event delegation for dynamic cards and modal actions.
  document.addEventListener("click", event => {
    const target = event.target.closest("button");
    if (!target) return;

    if (target.dataset.topic) {
      openTopic(target.dataset.topic);
      return;
    }

    if (target.dataset.startTopic) {
      startFromTopic(target.dataset.startTopic);
      return;
    }

    if (target.dataset.saveTopic) {
      saveTopic(target.dataset.saveTopic);
      return;
    }

    if (target.dataset.edit) {
      editPaper(target.dataset.edit);
      return;
    }

    if (target.dataset.plan) {
      showView("planner");
      refreshPlannerSelect(target.dataset.plan);
      return;
    }

    if (target.dataset.export) {
      exportPaper(target.dataset.export);
      return;
    }

    if (target.dataset.delete) {
      deletePaper(target.dataset.delete);
      return;
    }

    if (target.dataset.removeSlide !== undefined) {
      syncSlidesFromUI();
      removeSlide(Number(target.dataset.removeSlide));
    }
  });

  // Paper editor
  $("#paperForm").addEventListener("submit", savePaper);
  $("#paperAbstract").addEventListener("input", updateAbstractCount);
  $("#previewPaper").addEventListener("click", previewPaper);
  $("#closePreview").addEventListener("click", () => $("#paperPreview").classList.add("hidden"));

  // Slide planner
  $("#plannerPaper").addEventListener("change", renderSlides);
  $("#slideList").addEventListener("change", event => {
    if (event.target.matches("[data-slide-title], [data-slide-notes]")) {
      syncSlidesFromUI();
      persist();
    }
  });
  $("#addSlide").addEventListener("click", addSlide);
  $("#saveSlides").addEventListener("click", saveSlides);
  $("#resetSlides").addEventListener("click", resetSlides);

  // Practice timer
  $$("[data-minutes]").forEach(button => {
    button.addEventListener("click", () => {
      if (timerRunning) {
        notify("Pause the timer before changing duration.");
        return;
      }

      $$("[data-minutes]").forEach(item => item.classList.toggle("selected", item === button));
      timerDuration = Number(button.dataset.minutes) * 60;
      timerRemaining = timerDuration;
      $("#timerStatus").textContent = "Ready when you are";
      updateTimer();
    });
  });

  $("#timerStart").addEventListener("click", toggleTimer);
  $("#timerReset").addEventListener("click", resetTimer);
  $$("#practiceChecklist input").forEach(box => box.addEventListener("change", updateChecklist));
  $("#savePractice").addEventListener("click", savePractice);

  // Modal controls
  $("#closeTopicModal").addEventListener("click", () => $("#topicModal").classList.add("hidden"));
  $("#topicModal").addEventListener("click", event => {
    if (event.target === $("#topicModal")) $("#topicModal").classList.add("hidden");
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") $("#topicModal").classList.add("hidden");
  });

  // Initialize the page.
  initSelects();
  initTheme();
  initParticles();
  $("#todayDate").textContent = dateLabel();
  renderDashboard();
  renderTopics();
  renderSaved();
  refreshPlannerSelect();
  updateChecklist();
  updateTimer();
})();
