/* =====================================================================
   DATA SCIENCE & ANALYTICS 3RD & 4TH YEAR ADVANCED ENGINE
   Based on the 12-Module Third Year + Final Year Roadmap:
   - Interactive 12-Module Track (progress tracker + quizzes + resource links)
   - Data Analyst vs Data Scientist Career Path Selector
   - Interactive Python Playground (/api/code/run) + Daily Challenge Widget
   - 6 Core Hands-On Projects + GitHub Project Submission + Certificate Preview
   - DSA Concept Resources + Shared 200 DSA Coding Lab & 52W Quick Quiz
   - Data Science & Analyst Internships + Job Roles Hub
   - 4th Year Exclusive: Data Science & Analytics Company Referrals Hub
   ===================================================================== */

(function () {
  const ROADMAP_12_MODULES = [
    {
      id: 1,
      num: "01",
      stage: "Third Year • Foundation",
      cat: "foundation",
      title: "Programming Fundamentals (Python)",
      topics: ["Python Basics & Data Types", "Control Flow & Functions", "Lists, Tuples, Sets, Dicts", "File Handling, OOP & Exceptions"],
      lessons: 8,
      resLabel: "W3Schools Python",
      resUrl: "https://www.w3schools.com/python/"
    },
    {
      id: 2,
      num: "02",
      stage: "Third Year • Core Math",
      cat: "foundation",
      title: "Mathematics & Statistics for Data Science",
      topics: ["Mean, Median, Variance, Std Dev", "Probability & Bayes Theorem", "Normal Distribution & Covariance", "Hypothesis Testing & Linear Algebra"],
      lessons: 9,
      resLabel: "Khan Academy Stats",
      resUrl: "https://www.khanacademy.org/math/statistics-probability"
    },
    {
      id: 3,
      num: "03",
      stage: "Third Year • Databases",
      cat: "foundation",
      title: "SQL & Database Management",
      topics: ["MySQL / PostgreSQL DBMS", "SELECT, WHERE, GROUP BY, ORDER BY", "INNER / LEFT / RIGHT Joins & Subqueries", "CTEs, Window Functions & DB Design"],
      lessons: 9,
      resLabel: "SQLBolt Interactive",
      resUrl: "https://sqlbolt.com/"
    },
    {
      id: 4,
      num: "04",
      stage: "Third Year • Analytics",
      cat: "analytics",
      title: "Data Analysis with Python (NumPy & Pandas)",
      topics: ["NumPy Arrays & Vectorization", "Pandas Series & DataFrames", "Filtering, Sorting & GroupBy Aggregation", "Missing Values, Cleaning & Full EDA"],
      lessons: 9,
      resLabel: "Kaggle Pandas",
      resUrl: "https://www.kaggle.com/learn/pandas"
    },
    {
      id: 5,
      num: "05",
      stage: "Third Year • Visuals",
      cat: "analytics",
      title: "Data Visualization & Storytelling",
      topics: ["Matplotlib & Seaborn Charts", "Plotly Interactive Plots", "Bar, Line, Histograms & Scatter", "Correlation Heatmaps & Data Storytelling"],
      lessons: 8,
      resLabel: "Seaborn Tutorials",
      resUrl: "https://seaborn.pydata.org/tutorial.html"
    },
    {
      id: 6,
      num: "06",
      stage: "Third Year • BI Dashboards",
      cat: "analytics",
      title: "Business Intelligence & Dashboards",
      topics: ["Advanced Excel & Pivot Tables", "Power Query Transformations", "Power BI & DAX Fundamentals", "Executive KPIs & Tableau Basics"],
      lessons: 9,
      resLabel: "Microsoft Power BI",
      resUrl: "https://learn.microsoft.com/en-us/training/powerplatform/power-bi"
    },
    {
      id: 7,
      num: "07",
      stage: "Final Year • ML Core",
      cat: "ml",
      title: "Machine Learning Fundamentals",
      topics: ["Supervised vs Unsupervised ML", "Linear & Logistic Regression", "Decision Trees & Random Forest", "KNN, K-Means & Scikit-learn"],
      lessons: 10,
      resLabel: "Scikit-learn Docs",
      resUrl: "https://scikit-learn.org/stable/user_guide.html"
    },
    {
      id: 8,
      num: "08",
      stage: "Final Year • ML Ops",
      cat: "ml",
      title: "Advanced Machine Learning & Eval",
      topics: ["Feature Engineering & Selection", "Cross Validation & Hyperparameter Tuning", "Confusion Matrix, Precision, Recall & F1", "Model Packaging & Serving Basics"],
      lessons: 10,
      resLabel: "Kaggle Intro to ML",
      resUrl: "https://www.kaggle.com/learn/intro-to-machine-learning"
    },
    {
      id: 9,
      num: "09",
      stage: "Final Year • Big Data",
      cat: "ml",
      title: "Big Data & Data Engineering",
      topics: ["Big Data & Hadoop Fundamentals", "Apache Spark & PySpark", "ETL vs ELT Pipelines", "Data Warehousing & Data Lakes"],
      lessons: 8,
      resLabel: "PySpark Docs",
      resUrl: "https://spark.apache.org/docs/latest/api/python/index.html"
    },
    {
      id: 10,
      num: "10",
      stage: "Final Year • Specialization",
      cat: "ml",
      title: "Advanced Data Science (Time Series & NLP)",
      topics: ["Time Series Forecasting", "Natural Language Processing & Text Analytics", "Recommendation Systems", "Neural Networks (TensorFlow / PyTorch)"],
      lessons: 8,
      resLabel: "Hugging Face Learn",
      resUrl: "https://huggingface.co/learn"
    },
    {
      id: 11,
      num: "11",
      stage: "Final Year • Deployment",
      cat: "career",
      title: "Tools, Git & Model Deployment",
      topics: ["Jupyter, Google Colab & VS Code", "Git & GitHub Version Control", "Streamlit Analytical Apps", "Flask / FastAPI & Cloud Basics"],
      lessons: 8,
      resLabel: "Streamlit Docs",
      resUrl: "https://docs.streamlit.io/"
    },
    {
      id: 12,
      num: "12",
      stage: "Final Year • Placement",
      cat: "career",
      title: "Career & Placement Preparation",
      topics: ["Analyst & DS ATS Resume Building", "SQL, Python & Stats Interview Qs", "ML & Business Case Studies", "Mock Interviews & GitHub Portfolio"],
      lessons: 10,
      resLabel: "Kaggle Learn Hub",
      resUrl: "https://www.kaggle.com/learn"
    }
  ];

  const ROADMAP_6_PROJECTS = [
    {
      id: "ds-proj-01",
      num: "Project 01",
      cat: "bi",
      title: "Sales Analytics Dashboard",
      stack: ["Excel", "SQL", "Power BI", "DAX"],
      highlights: ["Sales performance tracking", "MoM revenue & margin analysis", "Top product & regional insights"],
      architecture: "Raw Sales CSV -> Power Query Clean + SQL Aggregations -> Star Schema -> Power BI DAX Measures & Executive KPI Page",
      url: "https://learn.microsoft.com/en-us/training/powerplatform/power-bi"
    },
    {
      id: "ds-proj-02",
      num: "Project 02",
      cat: "analytics",
      title: "Student Performance Analysis",
      stack: ["Python", "Pandas", "Seaborn", "Scikit-learn"],
      highlights: ["Subject-wise marks distribution", "Attendance vs score correlation", "Final grade prediction model"],
      architecture: "CSV Ingestion -> Missing Value Imputation -> GroupBy Cohort Metrics -> Seaborn Pairplots -> Ridge Regression Baseline",
      url: "https://www.kaggle.com/learn/pandas"
    },
    {
      id: "ds-proj-03",
      num: "Project 03",
      cat: "ml",
      title: "Customer Segmentation (RFM + K-Means)",
      stack: ["Python", "Pandas", "Scikit-learn", "Plotly"],
      highlights: ["RFM (Recency, Frequency, Monetary)", "Buying behavior clustering", "Elbow + Silhouette k selection"],
      architecture: "Transaction Logs -> RFM Feature Table -> StandardScaler -> K-Means Clustering -> Marketing Persona Dashboard",
      url: "https://scikit-learn.org/stable/modules/clustering.html#k-means"
    },
    {
      id: "ds-proj-04",
      num: "Project 04",
      cat: "analytics",
      title: "Healthcare Data & Hypothesis Analysis",
      stack: ["Python", "SciPy", "Statistics", "Matplotlib"],
      highlights: ["Clinical trend exploration", "Two-sample t-test & Chi-Square", "Confidence intervals & statistical insights"],
      architecture: "Patient Cohort Cleaning -> Stratified Sampling -> SciPy Hypothesis Validation -> Clinical Risk Visualization Report",
      url: "https://www.khanacademy.org/math/statistics-probability"
    },
    {
      id: "ds-proj-05",
      num: "Project 05",
      cat: "ml",
      title: "House Price Prediction Pipeline",
      stack: ["Python", "Scikit-learn", "Random Forest", "Streamlit"],
      highlights: ["One-hot + target encoding", "Cross-validation RMSE tuning", "Live price estimation UI"],
      architecture: "Housing Features -> ColumnTransformer Pipeline -> Random Forest GridSearchCV -> Joblib Export -> Streamlit Form App",
      url: "https://scikit-learn.org/stable/modules/ensemble.html"
    },
    {
      id: "ds-proj-06",
      num: "Project 06",
      cat: "bi",
      title: "E-Commerce Full-Stack Analytics",
      stack: ["SQL", "Python", "Power BI", "Cohort Retention"],
      highlights: ["Funnel conversion & drop-off", "Cohort retention matrix", "Interactive customer behavior BI dashboard"],
      architecture: "Orders + Events DB -> SQL CTE Funnel + Cohort Queries -> Python Anomaly Check -> Interactive Power BI Report",
      url: "https://sqlbolt.com/"
    }
  ];

  const VERIFIED_DS_DSA_RESOURCES = [
    {
      title: "Arrays, Prefix Sums & Moving Averages",
      level: "Time Series & Analytics",
      desc: "Rolling 7-day sales windows, sliding-window anomalies, prefix revenue sums, and subarray aggregations.",
      tags: ["Sliding Window", "Prefix Sums", "Two Pointers"],
      links: [
        { label: "GFG Array Guide", url: "https://www.geeksforgeeks.org/array-data-structure/" },
        { label: "NeetCode Roadmap", url: "https://neetcode.io/roadmap" }
      ]
    },
    {
      title: "HashMaps, Counting & Join Algorithms",
      level: "SQL & ETL Internals",
      desc: "Frequency maps (value_counts internals), Two-Sum lookups, group-by bucketing, and hash-join memory tuning.",
      tags: ["HashMaps", "GroupBy Logic", "O(1) Lookup"],
      links: [
        { label: "GFG Hashing Guide", url: "https://www.geeksforgeeks.org/hashing-data-structure/" },
        { label: "SQLBolt Joins", url: "https://sqlbolt.com/" }
      ]
    },
    {
      title: "Sorting, Merge Intervals & Order Statistics",
      level: "Quantiles & Ranking",
      desc: "Median-of-streams, Quickselect Top-K, DENSE_RANK ties handling, and merging active session intervals.",
      tags: ["Sorting & Rank", "Merge Intervals", "Median Stream"],
      links: [
        { label: "GFG Sorting Algos", url: "https://www.geeksforgeeks.org/sorting-algorithms/" },
        { label: "GFG Intervals", url: "https://www.geeksforgeeks.org/merging-intervals/" }
      ]
    },
    {
      title: "Heaps & Priority Queues (Top-K Queries)",
      level: "Recommendation & BI",
      desc: "Maintaining Top-K highest-revenue SKUs, K-closest data points (KNN), and streaming percentile estimators.",
      tags: ["Min/Max Heap", "Top-K Items", "Streaming"],
      links: [
        { label: "GFG Heap Guide", url: "https://www.geeksforgeeks.org/heap-data-structure/" },
        { label: "VisuAlgo Animator", url: "https://visualgo.net/en" }
      ]
    },
    {
      title: "Trees, Decision Splits & Hierarchies",
      level: "ML Trees & Org Data",
      desc: "Recursive BST/DFS traversals, Gini split search intuition, organizational SQL hierarchy trees & Tries.",
      tags: ["Tree DFS/BFS", "Decision Splits", "Recursion"],
      links: [
        { label: "GFG Binary Trees", url: "https://www.geeksforgeeks.org/binary-tree-data-structure/" },
        { label: "Sklearn Trees", url: "https://scikit-learn.org/stable/modules/tree.html" }
      ]
    },
    {
      title: "Graphs, ETL DAGs & Dynamic Programming",
      level: "Pipelines & Placements",
      desc: "Topological sort for Airflow/dbt dependencies, cohort reachability graphs, edit distance & knapsack budgeting.",
      tags: ["DAG Toposort", "Edit Distance", "DP Optimization"],
      links: [
        { label: "GFG Graphs", url: "https://www.geeksforgeeks.org/graph-data-structure-and-algorithms/" },
        { label: "GFG Dynamic Prog", url: "https://www.geeksforgeeks.org/dynamic-programming/" }
      ]
    }
  ];

  const DAILY_DATA_CHALLENGES = [
    {
      id: "dc-py",
      category: "Python Challenge",
      q: "Which Pandas method computes group-wise mean while keeping the original row index alignment so it can be assigned directly back as a new DataFrame column?",
      options: [
        "df.groupby('dept')['salary'].transform('mean')",
        "df.groupby('dept')['salary'].describe()",
        "df.sort_values('dept').unique()",
        "df.dropna(axis=1)"
      ],
      ans: 0,
      exp: "`groupby(...).transform('mean')` broadcasts each group's summary back to every row's original index."
    },
    {
      id: "dc-sql",
      category: "SQL Window Challenge",
      q: "You need the 2nd highest distinct salary per department without skipping ranks when ties occur. Which window function should you use inside a CTE?",
      options: [
        "ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC)",
        "DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC)",
        "COUNT(*) OVER (ORDER BY dept)",
        "LAG(salary, 2) OVER (ORDER BY salary)"
      ],
      ans: 1,
      exp: "`DENSE_RANK()` assigns consecutive ranks (1, 2, 2, 3 -> rank 2 is always the 2nd highest value without gaps)."
    },
    {
      id: "dc-stats",
      category: "Statistics Challenge",
      q: "In an A/B test on conversion rate, you obtain p-value = 0.018 at significance level alpha = 0.05. What is the statistical decision?",
      options: [
        "Accept the null hypothesis immediately",
        "Reject the null hypothesis — the difference is statistically significant at 95% confidence",
        "Increase alpha to 0.50",
        "Claim 98.2% zero causal variance"
      ],
      ans: 1,
      exp: "Since p (0.018) < alpha (0.05), we reject H0 and conclude the observed uplift is statistically significant."
    }
  ];

  const DS_INTERNSHIPS = [
    {
      id: "ds-int-flipkart",
      category: "analyst",
      company: "Flipkart Analytics & Business Intelligence",
      role: "Business / Data Analyst Intern",
      track: "E-Commerce BI",
      focus: "SQL funnel attribution, supply-chain KPI dashboards in Power BI, A/B experimentation & Python EDA.",
      prepTags: ["Advanced SQL", "Power BI / Excel", "Business Case Study"],
      applyUrl: "https://www.flipkartcareers.com/"
    },
    {
      id: "ds-int-amazon",
      category: "analyst",
      company: "Amazon Business Intelligence Engineering",
      role: "BIE / Data Analyst Intern",
      track: "Cloud BI & SQL",
      focus: "Redshift/Snowflake star schemas, QuickSight dashboards, cohort LTV metrics & SQL/DSA coding.",
      prepTags: ["Window Functions", "Dimensional Modeling", "Leadership + SQL"],
      applyUrl: "https://www.amazon.jobs/en/teams/business-intelligence"
    },
    {
      id: "ds-int-microsoft",
      category: "ds",
      company: "Microsoft Data & Applied Science",
      role: "Data Scientist / Data Engineering Intern",
      track: "Data Science & ML",
      focus: "Product telemetry modeling, churn forecasting, causal inference & Python DSA coding interviews.",
      prepTags: ["Python + Pandas", "Hypothesis Testing", "Trees & Arrays DSA"],
      applyUrl: "https://careers.microsoft.com/v2/global/en/universityinternship"
    },
    {
      id: "ds-int-fractal",
      category: "ds",
      company: "Fractal Analytics & Tiger Analytics",
      role: "Junior Data Scientist / Analyst Intern",
      track: "Pure Analytics",
      focus: "CPG demand forecasting, market-mix modeling, guestimates & clean EDA storytelling.",
      prepTags: ["Scikit-learn", "Regression & RF", "Case Guesstimates"],
      applyUrl: "https://fractal.ai/careers/"
    },
    {
      id: "ds-int-swiggy",
      category: "de",
      company: "Swiggy / Zomato Data Platform",
      role: "Data Analyst & PySpark Data Engineering Intern",
      track: "Real-Time Data",
      focus: "ETA delivery latency tracking, surge pricing analytics, Spark ETL pipelines & SQL optimization.",
      prepTags: ["PySpark ETL", "SQL Optimization", "Geo Analytics"],
      applyUrl: "https://careers.swiggy.com/"
    },
    {
      id: "ds-int-kaggle",
      category: "ds",
      company: "Kaggle Competitions & Open Data Fellowships",
      role: "Tabular ML & Analytics Competitor",
      track: "Portfolio Growth",
      focus: "Building reproducible cross-validated XGBoost/LightGBM notebooks & public EDA kernels.",
      prepTags: ["Feature Eng", "Cross-Validation", "Public Portfolio"],
      applyUrl: "https://www.kaggle.com/competitions"
    }
  ];

  const FOURTH_YEAR_DS_REFERRALS = [
    {
      id: "ds-ref-amazon",
      company: "Amazon India (BIE & Data Science)",
      tier: "MAANG",
      roles: "Business Intelligence Engineer I, Data Analyst, Data Scientist",
      dsaFocus: "Arrays, HashMaps, Top-K Heaps + Complex SQL Window Queries",
      dsFocus: "Star schema design, metric root-cause drops, A/B testing, STAR LP rounds",
      packageFocus: "18 - 36 LPA",
      checklist: [
        "Solve 30+ multi-join & CTE SQL problems (sessionization, rolling 7-day average)",
        "Prepare 2 end-to-end BI/ML dashboards with quantified business impact",
        "Practice Amazon Ownership & Dive Deep behavioral stories"
      ],
      careerUrl: "https://www.amazon.jobs/"
    },
    {
      id: "ds-ref-flipkart",
      company: "Flipkart Analytics & Data Science",
      tier: "Product Analytics",
      roles: "Business Analyst, Data Scientist I, BI Developer",
      dsaFocus: "SQL Window Functions, Pandas transformations, Probability puzzles",
      dsFocus: "E-commerce funnel conversion, dynamic pricing, cohort retention",
      packageFocus: "16 - 30 LPA",
      checklist: [
        "Solve metric diagnosis case ('Cart conversion dropped 8% yesterday — why?')",
        "Master RFM customer segmentation & tree-based churn models",
        "Practice clean Python coding & SQL ranking queries"
      ],
      careerUrl: "https://www.flipkartcareers.com/"
    },
    {
      id: "ds-ref-microsoft",
      company: "Microsoft Data & AI / Power BI Teams",
      tier: "MAANG",
      roles: "Data Scientist I, Data Engineer I, Analytics Consultant",
      dsaFocus: "Trees, Sliding Window, HashMaps + SQL Query Performance",
      dsFocus: "Power BI DAX modeling, hypothesis testing, ML evaluation metrics",
      packageFocus: "20 - 38 LPA",
      checklist: [
        "Build one Power BI DAX project with star schema & time intelligence",
        "Complete 150+ Medium DSA problems cleanly in Python",
        "Review ROC-AUC vs PR-AUC under severe class imbalance"
      ],
      careerUrl: "https://careers.microsoft.com/"
    },
    {
      id: "ds-ref-google",
      company: "Google Product Analyst & Data Science",
      tier: "MAANG",
      roles: "Product Analyst, Quantitative UX / Data Scientist",
      dsaFocus: "Arrays, Strings, Probability, Experimentation SQL",
      dsFocus: "Experiment design (novelty effect, p-hacking, SRM checks), BigQuery SQL",
      packageFocus: "24 - 42 LPA",
      checklist: [
        "Explain Sample Ratio Mismatch (SRM) and multiple-testing correction",
        "Write clean BigQuery-style analytical SQL without correlated slowdowns",
        "Practice structured product metric framing (North Star + Guardrail metrics)"
      ],
      careerUrl: "https://www.google.com/about/careers/applications/"
    },
    {
      id: "ds-ref-fractal",
      company: "Fractal Analytics & Tiger Analytics",
      tier: "Pure Analytics",
      roles: "Data Scientist, Senior Business Analyst, Decision Scientist",
      dsaFocus: "Python Pandas wrangling, SQL joins, Statistics & Guesstimates",
      dsFocus: "Forecasting (ARIMA/Prophet), XGBoost interpretability (SHAP), ROI storytelling",
      packageFocus: "10 - 18 LPA",
      checklist: [
        "Walk smoothly through linear/logistic regression assumptions & VIF",
        "Practice 5 structured market-sizing guesstimates",
        "Prepare SQL cohort + Python EDA walkthrough on a real retail dataset"
      ],
      careerUrl: "https://fractal.ai/careers/"
    },
    {
      id: "ds-ref-musigma",
      company: "Mu Sigma & ZS Associates Analytics",
      tier: "Consulting Analytics",
      roles: "Decision Scientist, Business Technology Solutions Associate",
      dsaFocus: "Aptitude, SQL aggregation queries, Case guesstimates",
      dsFocus: "Healthcare/retail KPIs, hypothesis testing, clear client storytelling",
      packageFocus: "8 - 15 LPA",
      checklist: [
        "Practice structured MECE business case breakdown",
        "Master Excel pivots, SQL joins/subqueries & basic Python visualizations",
        "Show clear chart storytelling ('So What?' business insight)"
      ],
      careerUrl: "https://www.zs.com/careers"
    },
    {
      id: "ds-ref-swiggy",
      company: "Swiggy / Zomato Data Science",
      tier: "Product Analytics",
      roles: "Business Analyst, Data Scientist (Pricing / ETA), Data Engineer",
      dsaFocus: "Sliding Window, Intervals, Heaps + Complex SQL",
      dsFocus: "marketplace supply-demand KPIs, geospatial clustering, PySpark",
      packageFocus: "16 - 28 LPA",
      checklist: [
        "Analyze marketplace two-sided balance metrics (order SLA vs rider utilization)",
        "Demonstrate a Spark / ETL or Streamlit interactive analytics app",
        "Clear timed SQL + Python coding assessment"
      ],
      careerUrl: "https://careers.swiggy.com/"
    },
    {
      id: "ds-ref-razorpay",
      company: "Razorpay / PhonePe Data Analytics",
      tier: "Product Analytics",
      roles: "Data Analyst, Risk Data Scientist, Analytics Engineer",
      dsaFocus: "HashMaps, Prefix Sums, Window SQL + Data Modeling",
      dsFocus: "Payment success-rate funnel, fraud anomaly metrics, dbt/Snowflake ETL",
      packageFocus: "15 - 26 LPA",
      checklist: [
        "Explain precision vs recall tradeoff in payment risk blocking",
        "Write window queries detecting consecutive failed merchant attempts",
        "Deploy a clean interactive analytics portfolio repo with README screenshots"
      ],
      careerUrl: "https://razorpay.com/jobs/"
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

  function showDsModal(title, htmlBody) {
    let overlay = document.getElementById("dsAdvModalOverlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "dsAdvModalOverlay";
      overlay.className = "ds-adv-modal-overlay";
      overlay.innerHTML = `
        <div class="ds-adv-modal-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;gap:12px;">
            <h3 id="dsAdvModalTitle" style="font-size:20px;color:#00d9ff;font-family:'Outfit',sans-serif;"></h3>
            <button type="button" id="dsAdvModalClose" style="background:none;border:none;color:#fff;font-size:26px;cursor:pointer;line-height:1;">&times;</button>
          </div>
          <div id="dsAdvModalBody"></div>
        </div>
      `;
      document.body.appendChild(overlay);
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) overlay.classList.remove("active");
      });
      overlay.querySelector("#dsAdvModalClose").addEventListener("click", () => {
        overlay.classList.remove("active");
      });
    }
    overlay.querySelector("#dsAdvModalTitle").textContent = title;
    overlay.querySelector("#dsAdvModalBody").innerHTML = htmlBody;
    overlay.classList.add("active");
  }

  function getApiBases() {
    const host = window.location.hostname || "";
    const isLocal = host === "127.0.0.1" || host === "localhost" || host === "" || window.location.protocol === "file:";
    if (!isLocal) return ["https://ai-career-guidance-and-job-portal-1.onrender.com"];
    const out = [];
    if (window.location.port === "8000") out.push(window.location.origin);
    if (!out.includes("http://127.0.0.1:8000")) out.push("http://127.0.0.1:8000");
    if (!out.includes("http://localhost:8000")) out.push("http://localhost:8000");
    return out;
  }

  window.initAdvancedDataScienceHub = function ({ yearMode = "3rd" } = {}) {
    const isFourth = yearMode === "4th";
    const yrNum = isFourth ? "4" : "3";
    const modDoneKey = `ds${yrNum}.modulesDone.v1`;
    const internKey = `ds${yrNum}.internApplied.v1`;
    const subProjKey = `ds${yrNum}.submittedProjects.v1`;

    // 1. 12 Structured Roadmap Modules (Interactive Tracker + Docs)
    const modGrid = document.getElementById("ds12ModulesGrid");
    const modFilters = document.getElementById("ds12ModulesFilters");
    const modProgressPill = document.getElementById("ds12ModulesProgressText");
    let modCat = "all";

    function render12Modules() {
      if (!modGrid) return;
      const doneSet = new Set(loadJson(modDoneKey, []));
      if (modProgressPill) {
        modProgressPill.textContent = `${doneSet.size}/12 Modules Completed`;
      }
      const list = modCat === "all" ? ROADMAP_12_MODULES : ROADMAP_12_MODULES.filter((m) => m.cat === modCat);
      modGrid.innerHTML = list.map((m) => {
        const isDone = doneSet.has(m.id);
        return `
          <article class="ds-glass-card">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                <span class="ds-chip ${isDone ? "emerald" : "purple"}">Module ${m.num} • ${m.stage}</span>
                <span class="ds-chip">${m.lessons} Lessons</span>
              </div>
              <h3>${m.title}</h3>
              <ul style="padding-left:18px;font-size:12.5px;color:#cbd5e1;line-height:1.55;margin-top:6px;">
                ${m.topics.map((t) => `<li>${t}</li>`).join("")}
              </ul>
            </div>
            <div class="ds-card-btn-row">
              <button type="button" class="ds-btn-multi" data-mod-toggle="${m.id}">
                <i class="fa-solid ${isDone ? "fa-circle-check" : "fa-check"}"></i>
                ${isDone ? "Completed" : "Mark Complete"}
              </button>
              <a href="${m.resUrl}" target="_blank" rel="noopener noreferrer" class="ds-btn-outline">
                <i class="fa-solid fa-up-right-from-square"></i> ${m.resLabel}
              </a>
            </div>
          </article>
        `;
      }).join("");

      modGrid.querySelectorAll("[data-mod-toggle]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = Number(btn.getAttribute("data-mod-toggle"));
          const set = new Set(loadJson(modDoneKey, []));
          if (set.has(id)) set.delete(id);
          else set.add(id);
          saveJson(modDoneKey, Array.from(set));
          render12Modules();
        });
      });
    }

    if (modFilters) {
      modFilters.querySelectorAll(".ds-filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          modFilters.querySelectorAll(".ds-filter-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          modCat = btn.getAttribute("data-cat") || "all";
          render12Modules();
        });
      });
    }
    render12Modules();

    // Certificate Preview Generator
    const certBtn = document.getElementById("dsCertificateBtn");
    if (certBtn) {
      certBtn.addEventListener("click", () => {
        const doneCount = loadJson(modDoneKey, []).length;
        const projCount = loadJson(subProjKey, []).length;
        const studentName = document.getElementById("sidebarStudentName")?.textContent || `${yrNum}rd/4th Year Student`;
        const ready = doneCount >= 4 || projCount >= 1;
        showDsModal("Data Science & Analytics Certificate Readiness", `
          <div style="padding:20px;border-radius:14px;background:linear-gradient(135deg,rgba(0,217,255,0.14),rgba(0,245,160,0.12),rgba(139,92,246,0.16));border:1px solid rgba(0,245,160,0.4);text-align:center;margin-bottom:16px;">
            <i class="fa-solid fa-certificate" style="font-size:38px;color:#00f5a0;margin-bottom:8px;"></i>
            <h4 style="font-size:18px;color:#fff;margin-bottom:4px;">Certificate of Specialization Preview</h4>
            <p style="font-size:13px;color:#cbd5e1;">Issued to <strong style="color:#67e8f9;">${studentName}</strong> for ${isFourth ? "Final Year" : "3rd Year"} Data Science &amp; Analytics Track</p>
            <div style="display:flex;justify-content:center;gap:12px;margin-top:12px;flex-wrap:wrap;">
              <span class="ds-chip emerald">${doneCount}/12 Modules Completed</span>
              <span class="ds-chip purple">${projCount} Project Repos Submitted</span>
            </div>
          </div>
          <p style="font-size:13px;color:#cbd5e1;line-height:1.6;">
            ${ready
              ? "Milestone reached! Complete remaining modules & keep your GitHub projects linked for placement verification."
              : "Complete at least 4 modules or submit 1 hands-on project GitHub link below to unlock Verified Placement Readiness status."}
          </p>
        `);
      });
    }

    // 2. Data Analyst vs Data Scientist Path Selector
    const analystBox = document.getElementById("dsTrackAnalyst");
    const scientistBox = document.getElementById("dsTrackScientist");
    const trackSavedKey = `ds${yrNum}.chosenTrack.v1`;
    function syncTrackChoice(choice) {
      if (!analystBox || !scientistBox) return;
      analystBox.classList.toggle("active-choice", choice === "analyst");
      scientistBox.classList.toggle("active-choice", choice === "scientist");
      localStorage.setItem(trackSavedKey, choice);
    }
    const savedTrack = localStorage.getItem(trackSavedKey) || (isFourth ? "scientist" : "analyst");
    syncTrackChoice(savedTrack);
    document.getElementById("chooseAnalystBtn")?.addEventListener("click", () => syncTrackChoice("analyst"));
    document.getElementById("chooseScientistBtn")?.addEventListener("click", () => syncTrackChoice("scientist"));

    // 3. Hands-On 6 Projects + Interactive GitHub Project Submission
    const projGrid = document.getElementById("ds6ProjectsGrid");
    const projFilters = document.getElementById("ds6ProjectsFilters");
    let projCat = "all";

    function render6Projects() {
      if (!projGrid) return;
      const list = projCat === "all" ? ROADMAP_6_PROJECTS : ROADMAP_6_PROJECTS.filter((p) => p.cat === projCat);
      projGrid.innerHTML = list.map((p) => `
        <article class="ds-glass-card">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
              <span class="ds-chip emerald">${p.num}</span>
              <i class="fa-solid fa-chart-area" style="color:#00d9ff;"></i>
            </div>
            <h3>${p.title}</h3>
            <ul style="padding-left:18px;font-size:12.5px;color:#cbd5e1;line-height:1.55;margin-top:6px;">
              ${p.highlights.map((h) => `<li>${h}</li>`).join("")}
            </ul>
            <div class="ds-chip-row">
              ${p.stack.map((s) => `<span class="ds-chip">${s}</span>`).join("")}
            </div>
          </div>
          <div class="ds-card-btn-row">
            <button type="button" class="ds-btn-multi" data-ds-proj="${p.id}">
              <i class="fa-solid fa-sitemap"></i> View Blueprint
            </button>
            <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="ds-btn-outline">
              <i class="fa-solid fa-book-open"></i> Guide
            </a>
          </div>
        </article>
      `).join("");

      projGrid.querySelectorAll("[data-ds-proj]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const proj = ROADMAP_6_PROJECTS.find((x) => x.id === btn.getAttribute("data-ds-proj"));
          if (!proj) return;
          showDsModal(`${proj.num}: ${proj.title}`, `
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px;">
              ${proj.stack.map((s) => `<span class="ds-chip emerald">${s}</span>`).join("")}
            </div>
            <h4 style="color:#00d9ff;font-size:13.5px;margin-bottom:6px;">End-to-End Analytics Pipeline</h4>
            <div class="ds-code-pill">${proj.architecture}</div>
            <h4 style="color:#00f5a0;font-size:13.5px;margin:14px 0 8px;">Key Deliverables</h4>
            <ul style="padding-left:18px;font-size:13.5px;line-height:1.7;color:#e2e8f0;margin-bottom:16px;">
              ${proj.highlights.map((h) => `<li>${h}</li>`).join("")}
            </ul>
            <a href="${proj.url}" target="_blank" rel="noopener noreferrer" class="ds-btn-multi">
              <i class="fa-solid fa-up-right-from-square"></i> Open Official Reference
            </a>
          `);
        });
      });
    }

    if (projFilters) {
      projFilters.querySelectorAll(".ds-filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          projFilters.querySelectorAll(".ds-filter-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          projCat = btn.getAttribute("data-cat") || "all";
          render6Projects();
        });
      });
    }
    render6Projects();

    // Project GitHub Repo Submission Tracker
    const subInput = document.getElementById("dsProjGithubUrl");
    const subSelect = document.getElementById("dsProjSelect");
    const subBtn = document.getElementById("dsProjSubmitBtn");
    const subListHost = document.getElementById("dsSubmittedProjectsList");

    function renderSubmittedProjects() {
      if (!subListHost) return;
      const items = loadJson(subProjKey, []);
      if (items.length === 0) {
        subListHost.innerHTML = '<span style="font-size:12px;color:#94a3b8;">No project GitHub links submitted yet.</span>';
        return;
      }
      subListHost.innerHTML = items.map((it, i) => `
        <span class="ds-chip emerald">
          <i class="fa-brands fa-github"></i> ${it.project}: <a href="${it.url}" target="_blank" rel="noopener noreferrer" style="color:#fff;text-decoration:underline;">Repo #${i + 1}</a>
        </span>
      `).join("");
    }
    if (subBtn && subInput && subSelect) {
      subBtn.addEventListener("click", () => {
        const url = subInput.value.trim();
        if (!url || !url.startsWith("http")) {
          if (subListHost) subListHost.innerHTML = '<span style="color:#fda4af;font-size:12px;">Enter a valid https:// GitHub or Colab URL first.</span>';
          return;
        }
        const items = loadJson(subProjKey, []);
        items.unshift({ project: subSelect.value, url });
        saveJson(subProjKey, items.slice(0, 6));
        subInput.value = "";
        renderSubmittedProjects();
      });
    }
    renderSubmittedProjects();

    // 4. Interactive Python Playground (Backend /api/code/run) + Daily Challenge
    const pyRunBtn = document.getElementById("dsRunPlaygroundBtn");
    const pyEditor = document.getElementById("dsPlaygroundCode");
    const pyConsole = document.getElementById("dsPlaygroundOut");

    if (pyRunBtn && pyEditor && pyConsole) {
      pyRunBtn.addEventListener("click", async () => {
        pyConsole.textContent = "Running Python script on FastAPI backend...";
        const code = pyEditor.value;
        let ran = false;
        for (const base of getApiBases()) {
          try {
            const resp = await fetch(`${base}/api/code/run`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ language: "python", code, stdin: "" })
            });
            if (!resp.ok) continue;
            const data = await resp.json();
            const out = (data.stdout || data.output || "").trim();
            const err = (data.stderr || data.error || "").trim();
            pyConsole.textContent = err ? `Error:\n${err}\n${out}` : (out || "(Program exited with no output)");
            ran = true;
            break;
          } catch (_) {}
        }
        if (!ran) {
          pyConsole.textContent = "Backend server on :8000 unreachable. Start uvicorn to run live Python code.";
        }
      });
    }

    const dailyHost = document.getElementById("dsDailyChallengeBox");
    let dailyIdx = 0;
    function renderDailyChallenge() {
      if (!dailyHost) return;
      const item = DAILY_DATA_CHALLENGES[dailyIdx % DAILY_DATA_CHALLENGES.length];
      dailyHost.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
          <span class="ds-chip amber"><i class="fa-solid fa-fire"></i> ${item.category}</span>
          <button type="button" id="dsNextDailyBtn" class="ds-btn-outline" style="padding:5px 10px;font-size:11.5px;">Next Challenge →</button>
        </div>
        <p style="font-size:13.5px;color:#fff;font-weight:600;line-height:1.5;margin-bottom:12px;">${item.q}</p>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${item.options.map((opt, idx) => `
            <button type="button" class="ds-btn-outline" data-dc-opt="${idx}" style="justify-content:flex-start;text-align:left;font-family:'Fira Code',monospace;font-size:12px;">
              ${String.fromCharCode(65 + idx)}. ${opt}
            </button>
          `).join("")}
        </div>
        <div id="dsDailyFeedback" style="margin-top:10px;font-size:12.5px;color:#94a3b8;">Select an option to check your answer.</div>
      `;
      dailyHost.querySelector("#dsNextDailyBtn").addEventListener("click", () => {
        dailyIdx = (dailyIdx + 1) % DAILY_DATA_CHALLENGES.length;
        renderDailyChallenge();
      });
      dailyHost.querySelectorAll("[data-dc-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const picked = Number(btn.getAttribute("data-dc-opt"));
          const fb = dailyHost.querySelector("#dsDailyFeedback");
          if (picked === item.ans) {
            btn.classList.add("saved");
            fb.innerHTML = `<span style="color:#6ee7b7;font-weight:700;">Correct!</span> ${item.exp}`;
          } else {
            fb.innerHTML = `<span style="color:#fda4af;font-weight:700;">Not quite.</span> ${item.exp}`;
          }
        });
      });
    }
    renderDailyChallenge();

    // 5. DSA Concepts + Shared 200 Coding Lab & 52W Quick Interview
    const dsaConceptHost = document.getElementById("dsDsaConceptsGrid");
    if (dsaConceptHost) {
      dsaConceptHost.innerHTML = VERIFIED_DS_DSA_RESOURCES.map((item) => `
        <article class="ds-glass-card">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span class="ds-chip purple">${item.level}</span>
              <i class="fa-solid fa-code-branch" style="color:#00d9ff;"></i>
            </div>
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
            <div class="ds-chip-row">${item.tags.map((t) => `<span class="ds-chip">${t}</span>`).join("")}</div>
          </div>
          <div class="ds-card-btn-row">
            ${item.links.map((lk, idx) => `
              <a href="${lk.url}" target="_blank" rel="noopener noreferrer" class="${idx === 0 ? "ds-btn-multi" : "ds-btn-outline"}">
                <i class="fa-solid fa-up-right-from-square"></i> ${lk.label}
              </a>
            `).join("")}
          </div>
        </article>
      `).join("");
    }

    const labHost = document.getElementById("dsDsaLabContainer");
    if (labHost) {
      const dsaSolved = loadJson("dsa200.solved.v1", []);
      const wkScores = loadJson("dsaWeekly52.scores.v1", {});
      const solvedCount = Array.isArray(dsaSolved) ? dsaSolved.length : 0;
      const wkDoneCount = wkScores && typeof wkScores === "object" ? Object.keys(wkScores).length : 0;
      const dsaUrl = `../../../coding-practice/dsa-practice-lab.html?year=${yrNum}&domain=datascience`;
      const wkUrl = `../../../coding-practice/quick-dsa-weekly.html?year=${yrNum}&domain=datascience`;

      labHost.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px;">
          <div>
            <h3 style="font-family:'Outfit',sans-serif;font-size:19px;color:#fff;margin-bottom:4px;">
              <i class="fa-solid fa-layer-group" style="color:#00d9ff;margin-right:8px;"></i>DSA Practice Lab (200) &amp; 52-Week Quick Interview Modules
            </h3>
            <p style="font-size:13px;color:#94a3b8;">Practice 200 topic-wise DSA coding questions in Python/Java/C and 52 weekly sets (2,600 unique interview questions) with multicolor interactive launchers.</p>
          </div>
          <span class="ds-chip emerald">2 Interactive Modules • Backend Runner</span>
        </div>

        <div class="ds-dsa-modules-grid">
          <article class="ds-dsa-module-card" id="dsModuleDsaLab" onclick="window.location.href='${dsaUrl}'">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
                <span class="ds-chip"><i class="fa-solid fa-terminal"></i> 200 Coding Qns</span>
                <span class="ds-chip emerald">${solvedCount}/200 Solved</span>
              </div>
              <h3 style="font-size:19px;color:#fff;margin-bottom:8px;">DSA Practice Lab</h3>
              <p style="font-size:13px;color:#cbd5e1;line-height:1.55;">
                200 placement coding problems across 10 core topics with FastAPI live code execution and automated test-case verification.
              </p>
              <div class="ds-chip-row">
                <span class="ds-chip purple">10 Topics × 20 Qns</span>
                <span class="ds-chip">Python / Java / C</span>
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid rgba(56,189,248,0.2);">
              <span style="font-size:12px;color:#67e8f9;font-weight:600;">Open DSA Practice Lab</span>
              <a href="${dsaUrl}" onclick="event.stopPropagation()" class="ds-btn-multi" style="padding:8px 14px;">
                <i class="fa-solid fa-arrow-right"></i> Launch Lab
              </a>
            </div>
          </article>

          <article class="ds-dsa-module-card weekly" id="dsModuleQuickInterview" onclick="window.location.href='${wkUrl}'">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
                <span class="ds-chip purple"><i class="fa-solid fa-bolt"></i> 52 Weeks × 50 Qns</span>
                <span class="ds-chip amber">${wkDoneCount}/52 Weeks Practiced</span>
              </div>
              <h3 style="font-size:19px;color:#fff;margin-bottom:8px;">Quick Interview Questions</h3>
              <p style="font-size:13px;color:#cbd5e1;line-height:1.55;">
                52 dedicated weekly sets of 50 strictly non-repeating DSA &amp; Technical Interview MCQs (2,600 unique questions total).
              </p>
              <div class="ds-chip-row">
                <span class="ds-chip purple">52 Weekly Sets</span>
                <span class="ds-chip emerald">2,600 Unique Questions</span>
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid rgba(139,92,246,0.24);">
              <span style="font-size:12px;color:#ddd6fe;font-weight:600;">Open 52-Week Quiz</span>
              <a href="${wkUrl}" onclick="event.stopPropagation()" class="ds-btn-multi" style="padding:8px 14px;">
                <i class="fa-solid fa-arrow-right"></i> Open 52 Weeks
              </a>
            </div>
          </article>
        </div>
      `;
    }

    // 6. Internships
    const internGrid = document.getElementById("dsInternshipsGrid");
    const internFilters = document.getElementById("dsInternFilters");
    let internCat = "all";

    function renderInternships() {
      if (!internGrid) return;
      const applied = new Set(loadJson(internKey, []));
      const list = internCat === "all" ? DS_INTERNSHIPS : DS_INTERNSHIPS.filter((i) => i.category === internCat);
      internGrid.innerHTML = list.map((item) => {
        const isApplied = applied.has(item.id);
        return `
          <article class="ds-glass-card">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                <span class="ds-chip emerald">${item.track}</span>
                <span class="ds-chip">${isFourth ? "PPO / Final Year" : "Summer / Pre-Final"}</span>
              </div>
              <h3>${item.company}</h3>
              <div style="font-size:12.5px;color:#00d9ff;font-weight:600;margin-bottom:8px;">${item.role}</div>
              <p>${item.focus}</p>
              <div class="ds-chip-row">${item.prepTags.map((t) => `<span class="ds-chip purple">${t}</span>`).join("")}</div>
            </div>
            <div class="ds-card-btn-row">
              <a href="${item.applyUrl}" target="_blank" rel="noopener noreferrer" class="ds-btn-multi">
                <i class="fa-solid fa-up-right-from-square"></i> Official Portal
              </a>
              <button type="button" class="ds-btn-outline ${isApplied ? "saved" : ""}" data-apply-intern="${item.id}">
                <i class="fa-solid ${isApplied ? "fa-check-double" : "fa-bookmark"}"></i>
                ${isApplied ? "Tracked" : "Track Apply"}
              </button>
            </div>
          </article>
        `;
      }).join("");

      internGrid.querySelectorAll("[data-apply-intern]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-apply-intern");
          const set = new Set(loadJson(internKey, []));
          if (set.has(id)) set.delete(id);
          else set.add(id);
          saveJson(internKey, Array.from(set));
          renderInternships();
        });
      });
    }

    if (internFilters) {
      internFilters.querySelectorAll(".ds-filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          internFilters.querySelectorAll(".ds-filter-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          internCat = btn.getAttribute("data-cat") || "all";
          renderInternships();
        });
      });
    }
    renderInternships();

    // 7. 4th Year Exclusive: Data Science & Analytics Company Referrals Hub
    if (isFourth) {
      const refGrid = document.getElementById("dsReferralsGrid");
      const refFilters = document.getElementById("dsReferralFilters");
      const refSearch = document.getElementById("dsReferralSearch");
      let currentTier = "all";
      let searchText = "";

      function renderReferrals() {
        if (!refGrid) return;
        const saved = new Set(loadJson("ds4th.referrals.v1", []));
        const list = FOURTH_YEAR_DS_REFERRALS.filter((c) => {
          const matchTier = currentTier === "all" || c.tier === currentTier;
          const q = searchText.trim().toLowerCase();
          const matchText = !q || c.company.toLowerCase().includes(q) || c.roles.toLowerCase().includes(q) || c.dsFocus.toLowerCase().includes(q);
          return matchTier && matchText;
        });

        refGrid.innerHTML = list.map((c) => {
          const isSaved = saved.has(c.id);
          return `
            <article class="ds-glass-card">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                  <span class="ds-chip pink">${c.tier}</span>
                  <span class="ds-chip amber">${c.packageFocus}</span>
                </div>
                <h3>${c.company}</h3>
                <div style="font-size:12.5px;color:#00d9ff;font-weight:600;margin-bottom:8px;">${c.roles}</div>
                <p><strong style="color:#e2e8f0;">DSA &amp; SQL Bar:</strong> ${c.dsaFocus}</p>
                <p style="margin-top:4px;"><strong style="color:#e2e8f0;">DS &amp; Analytics Depth:</strong> ${c.dsFocus}</p>
              </div>
              <div class="ds-card-btn-row">
                <button type="button" class="ds-btn-multi" data-ref-prep="${c.id}">
                  <i class="fa-solid fa-list-check"></i> Referral Prep
                </button>
                <a href="${c.careerUrl}" target="_blank" rel="noopener noreferrer" class="ds-btn-outline">
                  <i class="fa-solid fa-up-right-from-square"></i> Careers
                </a>
                <button type="button" class="ds-btn-outline ${isSaved ? "saved" : ""}" data-ref-save="${c.id}">
                  <i class="fa-solid ${isSaved ? "fa-check" : "fa-paper-plane"}"></i> ${isSaved ? "Saved" : "Save Target"}
                </button>
              </div>
            </article>
          `;
        }).join("");

        refGrid.querySelectorAll("[data-ref-save]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-ref-save");
            const set = new Set(loadJson("ds4th.referrals.v1", []));
            if (set.has(id)) set.delete(id);
            else set.add(id);
            saveJson("ds4th.referrals.v1", Array.from(set));
            renderReferrals();
          });
        });

        refGrid.querySelectorAll("[data-ref-prep]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const c = FOURTH_YEAR_DS_REFERRALS.find((x) => x.id === btn.getAttribute("data-ref-prep"));
            if (!c) return;
            showDsModal(`${c.company} — Placement Referral Checklist`, `
              <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
                <span class="ds-chip pink">${c.tier}</span>
                <span class="ds-chip amber">${c.packageFocus}</span>
                <span class="ds-chip emerald">${c.roles}</span>
              </div>
              <p style="font-size:13.5px;color:#cbd5e1;margin-bottom:10px;"><strong>DSA &amp; SQL Interview Focus:</strong> ${c.dsaFocus}</p>
              <p style="font-size:13.5px;color:#cbd5e1;margin-bottom:14px;"><strong>Data Science &amp; Analytics Focus:</strong> ${c.dsFocus}</p>
              <h4 style="color:#00d9ff;font-size:14px;margin-bottom:8px;">Checklist Before Requesting Referral</h4>
              <ul style="padding-left:18px;font-size:13.5px;line-height:1.7;color:#e2e8f0;margin-bottom:18px;">
                ${c.checklist.map((item) => `<li>${item}</li>`).join("")}
              </ul>
              <a href="${c.careerUrl}" target="_blank" rel="noopener noreferrer" class="ds-btn-multi">
                <i class="fa-solid fa-up-right-from-square"></i> Open ${c.company} Jobs
              </a>
            `);
          });
        });
      }

      if (refFilters) {
        refFilters.querySelectorAll(".ds-filter-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            refFilters.querySelectorAll(".ds-filter-btn").forEach((b) => b.classList.remove("active"));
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
