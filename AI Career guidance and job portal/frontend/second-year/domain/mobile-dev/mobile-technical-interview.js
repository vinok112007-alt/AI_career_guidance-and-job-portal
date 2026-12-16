/* =====================================================
   MOBILE TECHNICAL INTERVIEW LAB JS
   18 Companies • 720 Questions • Interactive Simulator
====================================================== */

const companies = [
    { id: "tcs", name: "TCS", initials: "TCS", type: "IT Services", accent: "#48d8ff", careers: "https://www.tcs.com/careers/india" },
    { id: "infosys", name: "Infosys", initials: "INF", type: "IT Services", accent: "#2f7dff", careers: "https://www.infosys.com/careers.html" },
    { id: "wipro", name: "Wipro", initials: "WIP", type: "IT Services", accent: "#a56bff", careers: "https://careers.wipro.com/" },
    { id: "hcltech", name: "HCLTech", initials: "HCL", type: "IT Services", accent: "#39e6a1", careers: "https://www.hcltech.com/careers" },
    { id: "accenture", name: "Accenture", initials: "ACN", type: "Consulting", accent: "#ff6bb6", careers: "https://www.accenture.com/in-en/careers" },
    { id: "cognizant", name: "Cognizant", initials: "CTS", type: "IT Services", accent: "#4bd8b8", careers: "https://careers.cognizant.com/india-en/" },
    { id: "capgemini", name: "Capgemini", initials: "CAP", type: "IT Services", accent: "#8d7cff", careers: "https://www.capgemini.com/careers/" },
    { id: "ibm", name: "IBM", initials: "IBM", type: "Product / Cloud", accent: "#55a8ff", careers: "https://www.ibm.com/careers" },
    { id: "deloitte", name: "Deloitte", initials: "DEL", type: "Consulting", accent: "#7af0a5", careers: "https://www.deloitte.com/in/en/careers.html" },
    { id: "zoho", name: "Zoho", initials: "ZOH", type: "Product / Cloud", accent: "#ff9a4b", careers: "https://www.zoho.com/careers/" },
    { id: "freshworks", name: "Freshworks", initials: "FRSH", type: "Product / Cloud", accent: "#67e8f9", careers: "https://www.freshworks.com/company/careers/" },
    { id: "microsoft", name: "Microsoft", initials: "MSFT", type: "Product / Cloud", accent: "#59c7ff", careers: "https://careers.microsoft.com/" },
    { id: "amazon", name: "Amazon", initials: "AMZN", type: "Product / Cloud", accent: "#ffad42", careers: "https://www.amazon.jobs/" },
    { id: "google", name: "Google", initials: "GOOG", type: "Product / Cloud", accent: "#72a5ff", careers: "https://careers.google.com/" },
    { id: "oracle", name: "Oracle", initials: "ORCL", type: "Product / Cloud", accent: "#ff5b67", careers: "https://www.oracle.com/in/careers/" },
    { id: "sap", name: "SAP", initials: "SAP", type: "Product / Cloud", accent: "#5d8dff", careers: "https://www.sap.com/about/careers.html" },
    { id: "ltimindtree", name: "LTIMindtree", initials: "LTI", type: "IT Services", accent: "#d58cff", careers: "https://www.ltimindtree.com/careers/" },
    { id: "techmahindra", name: "Tech Mahindra", initials: "TM", type: "IT Services", accent: "#ff7c8e", careers: "https://careers.techmahindra.com/" }
];

// Company authentic local logo URLs
const companyLocalLogos = {
    tcs: "../../../assets/company/tcs.png",
    infosys: "../../../assets/company/infosys.png",
    wipro: "../../../assets/company/wipro.png",
    hcltech: "../../../assets/company/hcltech.svg",
    accenture: "../../../assets/company/accenture.png",
    cognizant: "../../../assets/company/cognizant.png",
    capgemini: "../../../assets/company/capgemini.svg",
    ibm: "../../../assets/company/ibm.png",
    deloitte: "../../../assets/company/deloitte.svg",
    zoho: "../../../assets/company/zoho.png",
    freshworks: "../../../assets/company/freshworks.svg",
    microsoft: "../../../assets/company/microsoft.png",
    amazon: "../../../assets/company/amazon.png",
    google: "../../../assets/company/google.png",
    oracle: "../../../assets/company/oracle.png",
    sap: "../../../assets/company/sap.svg",
    ltimindtree: "../../../assets/company/ltimindtree.svg",
    techmahindra: "../../../assets/company/techmahindra.svg"
};

companies.forEach((company) => {
    company.logo = companyLocalLogos[company.id] || `../../../assets/company/${company.id}.png`;
});

// Master Mobile Question Bank (40 distinct prompt patterns generated per company)
const mobileQuestionTemplates = [
    // Mobile DSA (12 prompts)
    { type: "DSA", difficulty: "Easy", q: "Reverse a string in-place without using built-in reverse() in Kotlin/Dart.", hint: "Use a two-pointer technique swapping characters at start and end indices." },
    { type: "DSA", difficulty: "Easy", q: "Find the maximum subarray sum in an integer array (Kadane's Algorithm).", hint: "Track max_ending_here and max_so_far in a single pass O(n) time." },
    { type: "DSA", difficulty: "Easy", q: "Determine whether two given strings are valid Anagrams.", hint: "Count character frequencies using a fixed 26-element array or HashMap." },
    { type: "DSA", difficulty: "Medium", q: "Implement LRU (Least Recently Used) Cache for mobile image caching.", hint: "Combine a HashMap with a Doubly Linked List for O(1) get and put operations." },
    { type: "DSA", difficulty: "Medium", q: "Detect a cycle in a singly linked list.", hint: "Use Floyd's Cycle-Finding Algorithm (slow and fast pointers)." },
    { type: "DSA", difficulty: "Medium", q: "Find the First and Last Position of an Element in a Sorted Array.", hint: "Perform two separate binary searches: one for lower bound and one for upper bound." },
    { type: "DSA", difficulty: "Medium", q: "Validate balanced parentheses in a code expression containing (), {}, [].", hint: "Push opening brackets onto a Stack and pop when matching closing brackets appear." },
    { type: "DSA", difficulty: "Medium", q: "Top K Frequent Elements in an array of mobile app events.", hint: "Use a Min-Heap (PriorityQueue) or Bucket Sort to solve in O(n log k) time." },
    { type: "DSA", difficulty: "Medium", q: "Merge Intervals for a mobile calendar appointment scheduler.", hint: "Sort intervals by start time and iterate, merging when current.start <= prev.end." },
    { type: "DSA", difficulty: "Hard", q: "Trapping Rain Water problem.", hint: "Use two pointers moving inward while tracking leftMax and rightMax." },
    { type: "DSA", difficulty: "Hard", q: "Longest Substring Without Repeating Characters for a search query bar.", hint: "Use a sliding window with a HashMap storing the last seen index of each character." },
    { type: "DSA", difficulty: "Hard", q: "Serialize and Deserialize a Binary Tree representing mobile UI component hierarchy.", hint: "Use pre-order traversal with a special delimiter for null nodes." },

    // Mobile Core: Android & Flutter (18 prompts)
    { type: "Mobile Core", difficulty: "Easy", q: "Explain the complete Android Activity Lifecycle and what happens during screen rotation.", hint: "Mention onCreate, onStart, onResume, onPause, onStop, onDestroy, and how ViewModels survive config changes." },
    { type: "Mobile Core", difficulty: "Easy", q: "What is the difference between `val` and `var` in Kotlin, and how does Kotlin enforce Null Safety?", hint: "val is immutable reference; var is mutable. Nullable types use ? and are verified at compile time." },
    { type: "Mobile Core", difficulty: "Easy", q: "Explain the difference between `StatelessWidget` and `StatefulWidget` in Flutter.", hint: "StatelessWidget has immutable configuration; StatefulWidget maintains mutable state via State object." },
    { type: "Mobile Core", difficulty: "Medium", q: "How do Kotlin Coroutines work under the hood? Explain Dispatchers.Main, IO, and Default.", hint: "Coroutines are suspendable computations. Dispatchers.IO is for blocking I/O, Default for CPU work, Main for UI thread." },
    { type: "Mobile Core", difficulty: "Medium", q: "What causes an Application Not Responding (ANR) dialog in Android, and how do you prevent it?", hint: "Triggered when UI thread is blocked for >5 seconds. Prevent by offloading heavy work to Coroutines/WorkManager." },
    { type: "Mobile Core", difficulty: "Medium", q: "What is the difference between LiveData, StateFlow, and SharedFlow in Android architecture?", hint: "LiveData is lifecycle-aware but Android-coupled. StateFlow is a hot flow with latest state. SharedFlow emits events." },
    { type: "Mobile Core", difficulty: "Medium", q: "How does Flutter's rendering pipeline work (Widget Tree, Element Tree, RenderObject Tree)?", hint: "Widgets are configurations; Elements manage lifecycle and identity; RenderObjects handle layout and painting." },
    { type: "Mobile Core", difficulty: "Medium", q: "Explain State Management in Flutter using Bloc or Provider.", hint: "Decouples presentation from business logic using streams (Bloc) or ChangeNotifier (Provider)." },
    { type: "Mobile Core", difficulty: "Medium", q: "How does Android Room database guarantee compile-time verification of SQL queries?", hint: "Room annotation processor validates SQL syntax and column mappings against Entity models at build time." },
    { type: "Mobile Core", difficulty: "Medium", q: "What are LaunchModes in Android (standard, singleTop, singleTask, singleInstance)?", hint: "Control how Activities are launched and organized in the Android task back stack." },
    { type: "Mobile Core", difficulty: "Medium", q: "Explain Jetpack Compose Recomposition and how the `remember` API optimizes rendering.", hint: "Recomposition reruns composable functions when state changes. remember caches values across recompositions." },
    { type: "Mobile Core", difficulty: "Medium", q: "How do OkHttp Interceptors work? Give an example of an Auth Bearer Token Interceptor.", hint: "Interceptors intercept requests/responses. Authenticator handles 401s by refreshing tokens and retrying." },
    { type: "Mobile Core", difficulty: "Hard", q: "What causes Memory Leaks in Android and how do you detect and fix them using LeakCanary?", hint: "Holding Activity context in static references or uncancelled coroutines prevents garbage collection." },
    { type: "Mobile Core", difficulty: "Hard", q: "Explain Proguard / R8 code shrinking and obfuscation rules for production APK/AAB releases.", hint: "Removes unused classes/methods, optimizes bytecode, and renames identifiers to prevent reverse engineering." },
    { type: "Mobile Core", difficulty: "Hard", q: "How does WorkManager handle guaranteed deferrable background tasks in Android?", hint: "Selects optimal background execution (JobScheduler, AlarmManager) based on battery and network constraints." },
    { type: "Mobile Core", difficulty: "Hard", q: "Explain Flutter Platform Channels (MethodChannel, EventChannel) for calling native Kotlin/Swift code.", hint: "Binary messenger passing serialized messages asynchronously across Flutter engine and native host." },
    { type: "Mobile Core", difficulty: "Hard", q: "How does Android manage process lifecycle under low-memory conditions (LMK - Low Memory Killer)?", hint: "Prioritizes foreground processes; kills background/cached processes in order of importance." },
    { type: "Mobile Core", difficulty: "Hard", q: "What is the difference between Hot Reload and Hot Restart in Flutter?", hint: "Hot Reload updates code without resetting state. Hot Restart reinitializes the app and resets state." },

    // Mobile System Design & App Architecture (10 prompts)
    { type: "System Design", difficulty: "Medium", q: "Design an Offline-First News Reader Mobile App (like Inshorts / BBC).", hint: "Use Room/SQLite as Single Source of Truth; fetch network delta in background and emit updates via Flow." },
    { type: "System Design", difficulty: "Medium", q: "Design a Mobile Image Caching and Lazy Loading System (similar to Glide or Coil).", hint: "Two-level cache (L1 Memory LRU Cache + L2 Disk Cache) with request cancellation on list scrolling." },
    { type: "System Design", difficulty: "Medium", q: "Design a Secure Local Storage Solution for Authentication Tokens and Biometric Credentials.", hint: "Use Android EncryptedSharedPreferences / BiometricPrompt or Flutter flutter_secure_storage backed by Keystore/Keychain." },
    { type: "System Design", difficulty: "Hard", q: "Design a Real-Time Ride Tracking Mobile Screen (like Uber / Ola driver location).", hint: "WebSocket or Firebase connection; interpolate GPS coordinates with smooth marker animation on Google Maps." },
    { type: "System Design", difficulty: "Hard", q: "Design a Push Notification Architecture supporting rich media and deep linking via FCM.", hint: "Handle background vs foreground payloads; parse notification payload into a pending intent with deep link navigation." },
    { type: "System Design", difficulty: "Hard", q: "Design an Analytics and Crash Reporting SDK for Mobile Apps.", hint: "Batch telemetry events in local SQLite; upload periodically or on Wi-Fi; catch uncaught exceptions gracefully." },
    { type: "System Design", difficulty: "Hard", q: "Design an Infinite Scroll Feed (like Instagram or Twitter mobile clients).", hint: "Use Jetpack Paging 3 / Flutter scroll controller; pre-fetch next page when user scrolls 80% down." },
    { type: "System Design", difficulty: "Hard", q: "Design a Multi-Module Android Architecture (Feature Modules + Core Modules).", hint: "Separate into :core-network, :core-database, :feature-auth, :feature-dashboard to speed up compilation and enforce SRP." },
    { type: "System Design", difficulty: "Hard", q: "Design an In-App Purchase and Subscription Validation System for Google Play & App Store.", hint: "Verify purchase receipt on your backend server before unlocking premium features to prevent client spoofing." },
    { type: "System Design", difficulty: "Hard", q: "Design a Battery-Efficient Background Location Tracking Service for Fitness Tracking.", hint: "Use FusedLocationProviderClient with balanced power accuracy and geofencing to avoid continuous GPS drain." }
];

// Generate 40 questions per company by creating company-specific variations
const companyQuestionsMap = {};

companies.forEach((comp, compIdx) => {
    companyQuestionsMap[comp.id] = mobileQuestionTemplates.map((template, qIdx) => {
        return {
            id: `${comp.id}_q_${qIdx + 1}`,
            companyId: comp.id,
            companyName: comp.name,
            number: qIdx + 1,
            type: template.type,
            difficulty: template.difficulty,
            question: `[${comp.name}] ${template.q}`,
            hint: template.hint
        };
    });
});

// App State
let currentCompany = companies[0];
let currentQuestionIndex = 0;
let activeTypeFilter = "all";

// LocalStorage helpers
const SOLVED_KEY = "mobile_tech_interview_solved";
const BOOKMARK_KEY = "mobile_tech_interview_bookmarks";
const NOTES_KEY_PREFIX = "mobile_tech_note_";

function getSolvedList() {
    try {
        return JSON.parse(localStorage.getItem(SOLVED_KEY) || "[]");
    } catch (e) {
        return [];
    }
}

function getBookmarkList() {
    try {
        return JSON.parse(localStorage.getItem(BOOKMARK_KEY) || "[]");
    } catch (e) {
        return [];
    }
}

document.addEventListener("DOMContentLoaded", () => {
    // DOM Elements
    const companyGrid = document.getElementById("companyGrid");
    const companySearch = document.getElementById("companySearch");
    const companyFilter = document.getElementById("companyFilter");
    const resetFilters = document.getElementById("resetFilters");

    const practiceSection = document.getElementById("practice");
    const companiesSection = document.getElementById("companies");
    const backToCompanies = document.getElementById("backToCompanies");

    const roomTitle = document.getElementById("roomTitle");
    const roomSubtitle = document.getElementById("roomSubtitle");
    const officialCareers = document.getElementById("officialCareers");
    const roomSolvedSummary = document.getElementById("roomSolvedSummary");
    const questionList = document.getElementById("questionList");

    const currentType = document.getElementById("currentType");
    const currentDifficulty = document.getElementById("currentDifficulty");
    const currentQuestionText = document.getElementById("currentQuestionText");
    const currentHintText = document.getElementById("currentHintText");
    const candidateNotes = document.getElementById("candidateNotes");
    const markSolvedBtn = document.getElementById("markSolvedBtn");
    const bookmarkBtn = document.getElementById("bookmarkBtn");
    const clearNotesBtn = document.getElementById("clearNotesBtn");

    const overallSolvedEl = document.getElementById("overallSolved");
    const overallBookmarkedEl = document.getElementById("overallBookmarked");
    const heroSolvedCount = document.getElementById("heroSolvedCount");
    const heroProgress = document.getElementById("heroProgress");

    const quickPracticeBtn = document.getElementById("quickPracticeBtn");
    const resumeBtn = document.getElementById("resumeBtn");
    const themeBtn = document.getElementById("themeBtn");

    // 1. Update Global Stats
    function updateGlobalStats() {
        const solved = getSolvedList();
        const bookmarks = getBookmarkList();
        const total = 18 * 40; // 720
        const pct = Math.min(100, Math.round((solved.length / total) * 100));

        if (overallSolvedEl) overallSolvedEl.textContent = solved.length;
        if (overallBookmarkedEl) overallBookmarkedEl.textContent = bookmarks.length;
        if (heroSolvedCount) heroSolvedCount.textContent = solved.length;
        if (heroProgress) heroProgress.style.width = `${pct}%`;
    }

    // 2. Render Companies Grid
    function renderCompanies() {
        companyGrid.innerHTML = "";
        const query = (companySearch.value || "").toLowerCase().trim();
        const selectedType = companyFilter.value;
        const solved = getSolvedList();

        const filtered = companies.filter((c) => {
            if (selectedType !== "all" && c.type !== selectedType) return false;
            if (query && !c.name.toLowerCase().includes(query)) return false;
            return true;
        });

        filtered.forEach((c) => {
            const cQuestions = companyQuestionsMap[c.id] || [];
            const solvedInCompany = cQuestions.filter((q) => solved.includes(q.id)).length;
            const card = document.createElement("div");
            card.className = "company-card";
            card.innerHTML = `
                <div>
                    <div class="comp-header">
                        <div class="comp-icon">
                            <img src="${c.logo}" alt="${c.name}" onerror="this.style.display='none'; this.parentElement.textContent='${c.initials}';">
                        </div>
                        <div class="comp-info">
                            <h3>${c.name}</h3>
                            <span>${c.type}</span>
                        </div>
                    </div>
                    <div style="font-size:0.78rem; color:#9aa9c3;">
                        40 Mobile technical prompts • Android & Flutter
                    </div>
                </div>
                <div class="comp-meta">
                    <span>${solvedInCompany}/40 reviewed</span>
                    <strong style="color:${c.accent}">Enter Room →</strong>
                </div>
            `;

            card.addEventListener("click", () => {
                openCompanyRoom(c);
            });

            companyGrid.appendChild(card);
        });
    }

    // 3. Open Company Room
    function openCompanyRoom(comp) {
        currentCompany = comp;
        currentQuestionIndex = 0;
        localStorage.setItem("mobile_last_company", comp.id);

        roomTitle.textContent = `${comp.name} Technical Room`;
        roomSubtitle.textContent = `40 targeted technical questions for ${comp.name} mobile engineering hiring rounds.`;
        officialCareers.href = comp.careers;

        companiesSection.classList.add("hidden");
        practiceSection.classList.remove("hidden");

        renderQuestionsDrawer();
        selectQuestion(0);
        window.scrollTo({ top: practiceSection.offsetTop - 80, behavior: "smooth" });
    }

    // Back to companies
    backToCompanies.addEventListener("click", () => {
        practiceSection.classList.add("hidden");
        companiesSection.classList.remove("hidden");
        renderCompanies();
        updateGlobalStats();
    });

    // 4. Render Questions Drawer
    function renderQuestionsDrawer() {
        questionList.innerHTML = "";
        const allQuestions = companyQuestionsMap[currentCompany.id] || [];
        const solved = getSolvedList();

        const filtered = allQuestions.filter((q) => {
            if (activeTypeFilter !== "all" && q.type !== activeTypeFilter) return false;
            return true;
        });

        const solvedCount = allQuestions.filter((q) => solved.includes(q.id)).length;
        roomSolvedSummary.textContent = `${solvedCount}/${allQuestions.length} reviewed`;

        filtered.forEach((q) => {
            const originalIndex = allQuestions.findIndex((item) => item.id === q.id);
            const isSolved = solved.includes(q.id);
            const isActive = originalIndex === currentQuestionIndex;

            const item = document.createElement("div");
            item.className = `q-item ${isActive ? "active" : ""} ${isSolved ? "solved" : ""}`;
            item.innerHTML = `
                <span style="font-weight:600;">#${q.number} ${q.question.replace(/\[.*?\]\s*/, "")}</span>
                <span style="color:#64748b; font-size:0.7rem;">${q.type}</span>
            `;

            item.addEventListener("click", () => {
                selectQuestion(originalIndex);
            });

            questionList.appendChild(item);
        });
    }

    // Filter pills
    document.querySelectorAll(".filter-pills .pill").forEach((pill) => {
        pill.addEventListener("click", () => {
            document.querySelectorAll(".filter-pills .pill").forEach((p) => p.classList.remove("active"));
            pill.classList.add("active");
            activeTypeFilter = pill.dataset.type;
            renderQuestionsDrawer();
        });
    });

    // 5. Select Question
    function selectQuestion(index) {
        const questions = companyQuestionsMap[currentCompany.id] || [];
        if (!questions[index]) return;

        currentQuestionIndex = index;
        const q = questions[index];

        currentType.textContent = q.type;
        currentDifficulty.textContent = q.difficulty;
        currentDifficulty.className = `badge ${
            q.difficulty === "Easy" ? "badge-type" :
            q.difficulty === "Medium" ? "badge-diff" : "badge-diff"
        }`;

        currentQuestionText.textContent = q.question;
        currentHintText.textContent = q.hint;

        // Solved State
        const solved = getSolvedList();
        const isSolved = solved.includes(q.id);
        markSolvedBtn.textContent = isSolved ? "✓ Reviewed" : "Mark as Reviewed";
        markSolvedBtn.className = isSolved ? "btn small ghost" : "btn small primary";

        // Bookmark State
        const bookmarks = getBookmarkList();
        const isBookmarked = bookmarks.includes(q.id);
        bookmarkBtn.textContent = isBookmarked ? "★" : "☆";
        bookmarkBtn.style.color = isBookmarked ? "#fbbf24" : "";

        // Load Saved Notes
        const savedNotes = localStorage.getItem(`${NOTES_KEY_PREFIX}${q.id}`) || "";
        candidateNotes.value = savedNotes;

        // Highlight in drawer
        renderQuestionsDrawer();
    }

    // Toggle Mark as Solved
    markSolvedBtn.addEventListener("click", () => {
        const questions = companyQuestionsMap[currentCompany.id] || [];
        const q = questions[currentQuestionIndex];
        if (!q) return;

        let solved = getSolvedList();
        if (solved.includes(q.id)) {
            solved = solved.filter((id) => id !== q.id);
        } else {
            solved.push(q.id);
        }

        localStorage.setItem(SOLVED_KEY, JSON.stringify(solved));
        selectQuestion(currentQuestionIndex);
        updateGlobalStats();
    });

    // Toggle Bookmark
    bookmarkBtn.addEventListener("click", () => {
        const questions = companyQuestionsMap[currentCompany.id] || [];
        const q = questions[currentQuestionIndex];
        if (!q) return;

        let bookmarks = getBookmarkList();
        if (bookmarks.includes(q.id)) {
            bookmarks = bookmarks.filter((id) => id !== q.id);
        } else {
            bookmarks.push(q.id);
        }

        localStorage.setItem(BOOKMARK_KEY, JSON.stringify(bookmarks));
        selectQuestion(currentQuestionIndex);
        updateGlobalStats();
    });

    // Auto-save candidate notes
    candidateNotes.addEventListener("input", () => {
        const questions = companyQuestionsMap[currentCompany.id] || [];
        const q = questions[currentQuestionIndex];
        if (!q) return;

        localStorage.setItem(`${NOTES_KEY_PREFIX}${q.id}`, candidateNotes.value);
    });

    clearNotesBtn.addEventListener("click", () => {
        if (confirm("Clear your scratchpad notes for this question?")) {
            candidateNotes.value = "";
            const questions = companyQuestionsMap[currentCompany.id] || [];
            const q = questions[currentQuestionIndex];
            if (q) localStorage.removeItem(`${NOTES_KEY_PREFIX}${q.id}`);
        }
    });

    // Search and filters
    companySearch.addEventListener("input", renderCompanies);
    companyFilter.addEventListener("change", renderCompanies);
    resetFilters.addEventListener("click", () => {
        companySearch.value = "";
        companyFilter.value = "all";
        renderCompanies();
    });

    // Quick Practice: Open Google / Amazon room with a random question
    quickPracticeBtn.addEventListener("click", () => {
        const target = companies.find((c) => c.id === "google") || companies[0];
        openCompanyRoom(target);
        selectQuestion(Math.floor(Math.random() * 40));
    });

    // Resume Last Company
    resumeBtn.addEventListener("click", () => {
        const lastId = localStorage.getItem("mobile_last_company") || "google";
        const target = companies.find((c) => c.id === lastId) || companies[0];
        openCompanyRoom(target);
    });

    // Theme toggle
    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            document.body.classList.toggle("light");
            themeBtn.textContent = document.body.classList.contains("light") ? "☀" : "☾";
        });
    }

    // Initial render
    updateGlobalStats();
    renderCompanies();
});
