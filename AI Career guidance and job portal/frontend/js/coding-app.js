(() => {
    const banks = window.practiceBanks;
    const languageFilter = document.getElementById("languageFilter");
    const difficultyFilter = document.getElementById("difficultyFilter");
    const categoryFilter = document.getElementById("categoryFilter");
    const statusFilter = document.getElementById("statusFilter");
    const search = document.getElementById("search");
    const problemGrid = document.getElementById("problemGrid");

    if (!banks || !problemGrid) return;

    const languageNames = {
        python: { title: "Python Coding Practice", year: "First Year", icon: "🐍", short: "Python" },
        java: { title: "Java Coding Practice", year: "Second Year", icon: "☕", short: "Java" },
        sql: { title: "SQL Coding Practice", year: "Second Year", icon: "▤", short: "SQL" },
        c: { title: "Embedded C Coding Practice", year: "Second Year · Embedded Systems", icon: "⚙️", short: "Embedded C" }
    };
    const parameters = new URLSearchParams(window.location.search);
    const requestedLanguage = parameters.get("language");
    const initialLanguage = requestedLanguage || (parameters.get("year") === "2" ? "java" : "python");
    languageFilter.value = banks[initialLanguage] ? initialLanguage : "python";

    const sidebarList = document.querySelector(".sidebar ul");
    if (sidebarList && !document.getElementById("embeddedBackNav")) {
        const backItem = document.createElement("li");
        backItem.id = "embeddedBackNav";
        backItem.innerHTML = `<i class="fas fa-microchip"></i><span>Embedded Domain</span>`;
        backItem.style.cursor = "pointer";
        backItem.addEventListener("click", () => {
            window.location.href = "../second-year/domain/embedded/embedded.html#modules";
        });
        sidebarList.appendChild(backItem);
    }

    function getSolved(language) {
        const saved = localStorage.getItem(`solvedProblemIds_${language}`)
            || (language === "python" ? localStorage.getItem("solvedProblemIds") : null);
        try {
            return new Set(JSON.parse(saved || "[]").map(Number));
        } catch {
            return new Set();
        }
    }

    function renderCategories(problems, preserveOrder) {
        const currentCategory = categoryFilter.value;
        const categories = [...new Set(problems.map(problem => problem.category || "General"))];
        if (!preserveOrder) {
            categories.sort((left, right) => left.localeCompare(right));
        }
        categoryFilter.replaceChildren(new Option("All Topics", "all"));
        categories.forEach(category => categoryFilter.add(new Option(category, category)));
        if (categories.includes(currentCategory)) categoryFilter.value = currentCategory;
    }

    function render() {
        const language = languageFilter.value;
        const info = languageNames[language];
        const problems = banks[language];
        const solved = getSolved(language);
        const searchText = search.value.trim().toLowerCase();
        const selectedDifficulty = difficultyFilter.value;
        const selectedCategory = categoryFilter.value;
        const selectedStatus = statusFilter.value;

        document.title = `AI Career Guidance | ${info.title}`;
        document.getElementById("dashboardTitle").textContent = `${info.icon} ${info.title}`;
        document.getElementById("dashboardSubtitle").textContent = `${info.year} · ${problems.length} challenges · Easy, Medium, and Hard`;
        document.getElementById("problemSectionTitle").textContent = `${info.icon} ${info.title}`;
        search.placeholder = `Search ${info.short} problems...`;
        document.getElementById("totalCount").textContent = problems.length;
        document.getElementById("problemCount").textContent = `${problems.length} Problems`;
        renderCategories(problems, language === "c");

        const filtered = problems.filter(problem => {
            const textMatch = `${problem.title} ${problem.description} ${problem.category}`.toLowerCase().includes(searchText);
            const difficultyMatch = selectedDifficulty === "all" || problem.difficulty.toLowerCase() === selectedDifficulty;
            const categoryMatch = selectedCategory === "all" || problem.category === selectedCategory;
            const isSolved = solved.has(Number(problem.id));
            const statusMatch = selectedStatus === "all"
                || (selectedStatus === "solved" && isSolved)
                || (selectedStatus === "unsolved" && !isSolved);
            return textMatch && difficultyMatch && categoryMatch && statusMatch;
        }).sort((left, right) => language === "c"
            ? left.id - right.id
            : (left.category.localeCompare(right.category) || left.id - right.id));

        problemGrid.replaceChildren();
        filtered.forEach(problem => {
            const isSolved = solved.has(Number(problem.id));
            const row = document.createElement("article");
            row.className = "problem-item";

            const link = document.createElement("a");
            link.className = "problem-title";
            link.href = `problem.html?language=${language}&id=${problem.id}`;
            link.textContent = `${problem.id}. ${problem.title}`;

            const details = document.createElement("div");
            details.className = "problem-row-details";
            const topic = document.createElement("span");
            topic.className = "category";
            topic.textContent = problem.category;
            const description = document.createElement("p");
            description.className = "problem-row-description";
            description.textContent = problem.description.replace(/\s+/g, " ").trim();
            details.append(topic, description);

            const difficulty = document.createElement("span");
            difficulty.className = `problem-difficulty ${problem.difficulty.toLowerCase()}`;
            difficulty.textContent = problem.difficulty;

            const status = document.createElement("span");
            status.className = isSolved ? "solved" : "unsolved";
            status.textContent = isSolved ? "Solved" : "Unsolved";

            row.append(link, details, difficulty, status);
            problemGrid.appendChild(row);
        });

        const pct = problems.length ? Math.round((solved.size / problems.length) * 100) : 0;
        const earnedXP = Number(localStorage.getItem(`xp_${language}`)) || (solved.size * 50);
        document.getElementById("solvedCount").textContent = solved.size;
        document.getElementById("accuracyPercent").textContent = `${pct}%`;
        document.getElementById("userXP").textContent = `${earnedXP} XP`;
        document.getElementById("profileProgress").style.width = `${pct}%`;
        document.getElementById("profileProgressText").textContent = `${pct}% Completed`;
        const progressFill = document.getElementById("progressFill");
        const progressPercent = document.getElementById("progressPercent");
        if (progressFill) progressFill.style.width = `${pct}%`;
        if (progressPercent) progressPercent.textContent = `${pct}%`;
        const topXP = document.querySelector(".profile .xp span.xp");
        if (topXP) topXP.textContent = `${earnedXP} XP`;
        const leaderXP = document.getElementById("leaderXP");
        const leaderSolved = document.getElementById("leaderSolved");
        if (leaderXP) leaderXP.textContent = earnedXP;
        if (leaderSolved) leaderSolved.textContent = solved.size;
        const quoteLine = document.querySelector(".quote-card p");
        if (quoteLine) quoteLine.textContent = `Practice ${info.short} every day 🚀`;
        const beginnerTitle = document.querySelector(".achievement-grid .achievement-card:nth-child(3) h3");
        const beginnerDesc = document.querySelector(".achievement-grid .achievement-card:nth-child(3) p");
        const firstDesc = document.querySelector(".achievement-grid .achievement-card:nth-child(1) p");
        if (beginnerTitle) beginnerTitle.textContent = `${info.short} Beginner`;
        if (beginnerDesc) beginnerDesc.textContent = `Complete 20 ${info.short} Problems.`;
        if (firstDesc) firstDesc.textContent = `Solve your first ${info.short} challenge.`;
        document.getElementById("continueProblem").textContent = solved.size < problems.length
            ? `Problem ${problems.find(problem => !solved.has(Number(problem.id)))?.id || 1}`
            : "All problems solved";
        const nextProblem = problems.find(problem => !solved.has(Number(problem.id))) || problems[0];
        document.getElementById("continueTitle").textContent = nextProblem?.title || "No problems available";
        document.getElementById("continueBtn").href = nextProblem
            ? `problem.html?language=${language}&id=${nextProblem.id}`
            : "#";
        const dailyProblem = problems.find(problem => problem.difficulty === "Easy" && !solved.has(Number(problem.id)))
            || problems[0];
        const dailyLink = document.querySelector(".daily-card a");
        const dailyTitle = document.querySelector(".daily-card h3");
        if (dailyLink && dailyProblem) dailyLink.href = `problem.html?language=${language}&id=${dailyProblem.id}`;
        if (dailyTitle && dailyProblem) dailyTitle.textContent = dailyProblem.title;
        document.querySelectorAll(".career-report #careerAnalytics, .analytics-card #careerAnalytics").forEach(node => {
            node.textContent = solved.size === 0
                ? `Start your ${language.toUpperCase()} practice to build your problem-solving profile.`
                : `${solved.size} of ${problems.length} ${language.toUpperCase()} problems solved. Keep working through ${info.year} topics.`;
        });
    }

    [languageFilter, difficultyFilter, categoryFilter, statusFilter].forEach(control => control.addEventListener("change", render));
    search.addEventListener("input", render);
    window.addEventListener("storage", render);
    render();
})();
