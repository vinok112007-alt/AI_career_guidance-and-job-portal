/* =========================================================
   AIML 52-WEEK TEST CONTROLLER (aiml-weekly-test.js)
   Renders 52 Open Week Boxes, Manages 20-Question Tests, Timer,
   Instant Scoring, Answer Review, and MySQL/LocalStorage Sync
   ========================================================= */

const _VP_API_ORIGIN = window.location.port === "8000" ? window.location.origin : (["127.0.0.1", "localhost", ""].includes(window.location.hostname) ? "http://127.0.0.1:8000" : "https://ai-career-guidance-and-job-portal-1.onrender.com");
const TEST_SUBMIT_API = `${_VP_API_ORIGIN}/api/aiml/test-attempt`;

let allWeeks = [];
let currentStageFilter = "all";
let weekSearchQuery = "";
let weekScores = {}; // week -> { score, total, percentage, date }

// Active Test State
let activeWeekData = null;
let currentQIndex = 0;
let userAnswers = {}; // qIndex -> selectedOptionString
let timerInterval = null;
let timeRemainingSeconds = 25 * 60; // 25 mins

document.addEventListener("DOMContentLoaded", () => {
    // 1. Load 52 weeks dataset
    if (window.AIML_52_WEEKS_TEST_DATA) {
        allWeeks = window.AIML_52_WEEKS_TEST_DATA;
    }

    // 2. Load stored test scores
    try {
        const stored = localStorage.getItem("aiml_weekly_test_scores");
        if (stored) {
            weekScores = JSON.parse(stored);
        }
    } catch (e) {
        console.error("Could not parse stored scores", e);
    }

    updateOverallMetrics();
    renderWeeksGrid();

    // Check URL parameters for direct start: ?week=1
    const params = new URLSearchParams(window.location.search);
    const paramWeek = parseInt(params.get("week") || "");
    if (paramWeek && paramWeek >= 1 && paramWeek <= 52) {
        startWeekTest(paramWeek);
    }
});

// =========================================================
// RENDER 52 WEEKS GRID
// =========================================================

function renderWeeksGrid() {
    const grid = document.getElementById("weeksGrid");
    if (!grid) return;

    grid.innerHTML = "";

    const filtered = allWeeks.filter(w => {
        const matchesStage = currentStageFilter === "all" || w.stage === Number(currentStageFilter);
        const matchesSearch = !weekSearchQuery || 
            w.title.toLowerCase().includes(weekSearchQuery) || 
            w.topics.toLowerCase().includes(weekSearchQuery);
        return matchesStage && matchesSearch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-dim);">
                <i class="fa-solid fa-search" style="font-size: 28px; color: var(--cyan); margin-bottom: 10px;"></i>
                <p>No weeks match your current filter or search criteria.</p>
            </div>
        `;
        return;
    }

    filtered.forEach(w => {
        const card = document.createElement("article");
        card.className = "week-card";

        const attempt = weekScores[w.week];
        const hasAttempt = !!attempt;
        const scoreText = hasAttempt ? `${attempt.percentage}% (${attempt.score}/${attempt.total})` : "Not Attempted";
        const statusClass = hasAttempt ? "status-completed" : "status-pending";

        card.innerHTML = `
            <div class="week-top-row">
                <span class="week-pill">Week ${String(w.week).padStart(2, '0')}</span>
                <span class="week-status-badge ${statusClass}">
                    ${hasAttempt ? '<i class="fa-solid fa-circle-check"></i> ' : ''}${scoreText}
                </span>
            </div>

            <h3>${w.title}</h3>
            <p>${w.topics}</p>

            <div class="week-meta-info">
                <span><i class="fa-solid fa-clipboard-question"></i> ${w.total_questions || 20} Qs</span>
                <span><i class="fa-solid fa-clock"></i> ${w.time_minutes || 25} Mins</span>
                <span><i class="fa-solid fa-trophy"></i> Pass: ${w.pass_percentage || 70}%</span>
            </div>

            <button class="open-week-btn" onclick="startWeekTest(${w.week})">
                <i class="fa-solid fa-play"></i> Open Week
            </button>
        `;

        grid.appendChild(card);
    });
}

function updateOverallMetrics() {
    const attemptedKeys = Object.keys(weekScores);
    const count = attemptedKeys.length;
    const countEl = document.getElementById("headerTestsCompleted");
    const countStat = document.getElementById("statWeeksAttempted");
    const avgScoreEl = document.getElementById("statAverageScore");
    const xpEl = document.getElementById("statEarnedXP");

    if (countEl) countEl.textContent = count;
    if (countStat) countStat.textContent = `${count} / 52`;

    let totalPercent = 0;
    attemptedKeys.forEach(k => {
        totalPercent += weekScores[k].percentage || 0;
    });

    const avg = count > 0 ? (totalPercent / count).toFixed(1) : "0.0";
    if (avgScoreEl) avgScoreEl.textContent = `${avg}%`;
    if (xpEl) xpEl.textContent = `${count * 150} XP`;
}

// =========================================================
// FILTERS & SEARCH
// =========================================================

function filterWeeks(stage) {
    currentStageFilter = stage;
    document.querySelectorAll(".stage-tab").forEach(tab => {
        if (tab.dataset.stage == stage) tab.classList.add("active");
        else tab.classList.remove("active");
    });
    renderWeeksGrid();
}

function handleWeekSearch() {
    const inp = document.getElementById("weekSearchInput");
    weekSearchQuery = (inp ? inp.value : "").toLowerCase().trim();
    renderWeeksGrid();
}

// =========================================================
// START WEEK TEST & WORKSPACE
// =========================================================

function startWeekTest(weekNum) {
    const wData = allWeeks.find(w => w.week === weekNum);
    if (!wData) return;

    activeWeekData = wData;
    currentQIndex = 0;
    userAnswers = {};
    timeRemainingSeconds = (wData.time_minutes || 25) * 60;

    // Switch views
    document.getElementById("weekSelectionSection").style.display = "none";
    const ws = document.getElementById("testWorkspaceSection");
    ws.style.display = "block";
    document.getElementById("testResultCard").style.display = "none";
    document.querySelector(".question-container-card").style.display = "block";

    // Populate header
    document.getElementById("activeWeekPill").textContent = `Week ${String(wData.week).padStart(2, '0')}`;
    document.getElementById("activeTestTitle").textContent = wData.title;
    document.getElementById("totalQuestionsNum").textContent = wData.questions.length;

    // Start Timer
    startTestTimer();

    // Render first question
    renderQuestion(currentQIndex);

    window.scrollTo({ top: ws.offsetTop - 80, behavior: "smooth" });
}

function renderQuestion(index) {
    if (!activeWeekData) return;
    const questions = activeWeekData.questions || [];
    const q = questions[index];
    if (!q) return;

    currentQIndex = index;

    // Update numbers
    document.getElementById("currentQuestionNum").textContent = index + 1;
    document.getElementById("qIndexText").textContent = `${index + 1} OF ${questions.length}`;
    document.getElementById("questionTextDisplay").textContent = q.question;

    // Progress bar
    const percent = ((index + 1) / questions.length) * 100;
    document.getElementById("quizProgressFill").style.width = `${percent}%`;

    // Trigger smooth fade animation
    const qCard = document.querySelector(".question-container-card");
    if (qCard) {
        qCard.classList.remove("q-fade-anim");
        void qCard.offsetWidth; // Force DOM reflow
        qCard.classList.add("q-fade-anim");
    }

    // Render Options
    const optContainer = document.getElementById("optionsContainer");
    optContainer.innerHTML = "";

    const selected = userAnswers[index];
    const letters = ["A", "B", "C", "D"];

    q.options.forEach((optText, optIdx) => {
        const item = document.createElement("div");
        item.className = "option-choice-item";
        if (selected === optText) {
            item.classList.add("selected");
        }

        const letter = letters[optIdx] || String(optIdx + 1);
        item.innerHTML = `
            <div class="option-letter-badge">${letter}</div>
            <div class="option-label-text">${optText}</div>
        `;

        item.onclick = () => selectOption(optText);
        optContainer.appendChild(item);
    });

    // Navigation buttons visibility
    const prevBtn = document.getElementById("prevQuestionBtn");
    const nextBtn = document.getElementById("nextQuestionBtn");
    const submitBtn = document.getElementById("submitTestBtn");

    if (prevBtn) prevBtn.style.visibility = index === 0 ? "hidden" : "visible";
    
    if (index === questions.length - 1) {
        if (nextBtn) nextBtn.style.display = "none";
        if (submitBtn) submitBtn.style.display = "inline-flex";
    } else {
        if (nextBtn) nextBtn.style.display = "inline-flex";
        if (submitBtn) submitBtn.style.display = "none";
    }
}

function selectOption(optText) {
    userAnswers[currentQIndex] = optText;
    renderQuestion(currentQIndex);
}

function navigateQuestion(delta) {
    const nextIdx = currentQIndex + delta;
    if (nextIdx >= 0 && nextIdx < activeWeekData.questions.length) {
        renderQuestion(nextIdx);
    }
}

// =========================================================
// COUNTDOWN TIMER
// =========================================================

function startTestTimer() {
    clearInterval(timerInterval);
    updateTimerDisplay();

    timerInterval = setInterval(() => {
        timeRemainingSeconds--;
        updateTimerDisplay();

        if (timeRemainingSeconds <= 0) {
            clearInterval(timerInterval);
            alert("Time limit reached! Submitting test automatically.");
            submitActiveTest();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const el = document.getElementById("testTimerDisplay");
    if (!el) return;

    const m = Math.floor(timeRemainingSeconds / 60);
    const s = timeRemainingSeconds % 60;
    el.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

// =========================================================
// SUBMIT TEST & EVALUATE SCORE
// =========================================================

async function submitActiveTest() {
    clearInterval(timerInterval);

    const questions = activeWeekData.questions || [];
    let correctCount = 0;

    questions.forEach((q, idx) => {
        if (userAnswers[idx] === q.correct) {
            correctCount++;
        }
    });

    const total = questions.length;
    const percentage = Math.round((correctCount / total) * 100);
    const passed = percentage >= (activeWeekData.pass_percentage || 70);

    // Save score in local state
    weekScores[activeWeekData.week] = {
        score: correctCount,
        total: total,
        percentage: percentage,
        passed: passed,
        date: new Date().toISOString()
    };

    try {
        localStorage.setItem("aiml_weekly_test_scores", JSON.stringify(weekScores));
    } catch (e) {}

    // Synchronize attempt with backend REST API
    try {
        const token = localStorage.getItem("token") || localStorage.getItem("access_token");
        const headers = { "Content-Type": "application/json" };
        if (token) headers["Authorization"] = `Bearer ${token}`;

        await fetch(TEST_SUBMIT_API, {
            method: "POST",
            headers,
            body: JSON.stringify({
                module_id: activeWeekData.week,
                score: correctCount,
                total_marks: total,
                time_taken_seconds: ((activeWeekData.time_minutes || 25) * 60) - timeRemainingSeconds,
                passed: passed
            })
        });
    } catch (err) {
        console.warn("Backend sync offline fallback active.", err);
    }

    updateOverallMetrics();

    // Show Result View
    document.querySelector(".question-container-card").style.display = "none";
    const resCard = document.getElementById("testResultCard");
    resCard.style.display = "block";

    document.getElementById("finalScoreNumber").textContent = correctCount;
    document.getElementById("finalScoreTotal").textContent = total;
    document.getElementById("scoreCorrectCount").textContent = correctCount;
    document.getElementById("scoreWrongCount").textContent = total - correctCount;
    document.getElementById("scorePercentageVal").textContent = `${percentage}%`;

    const statusMsg = document.getElementById("resultStatusMessage");
    if (statusMsg) {
        statusMsg.textContent = passed 
            ? `Congratulations! You passed Week ${activeWeekData.week} test with ${percentage}%. Great mastery of ${activeWeekData.title}!`
            : `You scored ${percentage}%. Pass mark is ${activeWeekData.pass_percentage || 70}%. Review explanations and retake to improve!`;
    }

    renderReviewAnswers(questions);
    window.scrollTo({ top: resCard.offsetTop - 80, behavior: "smooth" });
}

// =========================================================
// ANSWER REVIEW & EXPLANATIONS
// =========================================================

function renderReviewAnswers(questions) {
    const container = document.getElementById("reviewAnswersContainer");
    if (!container) return;

    container.innerHTML = "";

    questions.forEach((q, idx) => {
        const userChoice = userAnswers[idx];
        const isCorrect = userChoice === q.correct;
        const card = document.createElement("div");
        card.className = `review-item-card ${isCorrect ? 'is-correct' : 'is-wrong'}`;

        card.innerHTML = `
            <div class="review-q-num">QUESTION ${idx + 1}</div>
            <div class="review-q-title">${q.question}</div>
            <div class="review-answer-line">
                <strong>Your Answer:</strong> <span style="color:${isCorrect ? '#10b981' : '#ef4444'}; font-weight:600;">${userChoice || '(Not Answered)'}</span>
            </div>
            ${!isCorrect ? `<div class="review-answer-line"><strong>Correct Answer:</strong> <span style="color:#10b981; font-weight:600;">${q.correct}</span></div>` : ''}
            <div class="review-explanation">
                <i class="fa-solid fa-circle-info" style="color:var(--cyan); margin-right:4px;"></i>
                <strong>Explanation:</strong> ${q.explanation}
            </div>
        `;
        container.appendChild(card);
    });
}

function toggleAnswersReview() {
    const container = document.getElementById("reviewAnswersContainer");
    const toggleText = document.getElementById("reviewToggleText");
    if (!container) return;

    if (container.style.display === "none") {
        container.style.display = "flex";
        if (toggleText) toggleText.textContent = "Hide Answers Review";
    } else {
        container.style.display = "none";
        if (toggleText) toggleText.textContent = "Review All Answers & Explanations";
    }
}

function retakeCurrentTest() {
    if (activeWeekData) {
        startWeekTest(activeWeekData.week);
    }
}

function backToWeeksGrid() {
    clearInterval(timerInterval);
    document.getElementById("testWorkspaceSection").style.display = "none";
    document.getElementById("weekSelectionSection").style.display = "block";
    renderWeeksGrid();
    window.scrollTo({ top: 0, behavior: "smooth" });
}
