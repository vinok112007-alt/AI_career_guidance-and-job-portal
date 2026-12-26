/* =========================================================
   AIML 12-MONTH COMPREHENSIVE TEST CONTROLLER (aiml-monthly-test.js)
   Renders 12 Month Cards, Manages 30-Question Tests, 45-Min Timer,
   Instant Scoring, Answer Review, and Milestone Badges
   ========================================================= */

const _VP_API_ORIGIN = window.location.port === "8000" ? window.location.origin : (["127.0.0.1", "localhost", ""].includes(window.location.hostname) ? "http://127.0.0.1:8000" : "https://ai-career-guidance-and-job-portal-1.onrender.com");
const TEST_SUBMIT_API = `${_VP_API_ORIGIN}/api/aiml/test-attempt`;

let allMonths = [];
let monthScores = {}; // month -> { score, total, percentage, date }

// Active Test State
let activeMonthData = null;
let currentMonthQIndex = 0;
let monthUserAnswers = {}; // qIndex -> selectedOptionString
let monthTimerInterval = null;
let monthTimeRemainingSeconds = 45 * 60; // 45 mins

document.addEventListener("DOMContentLoaded", () => {
    // 1. Load 12 months dataset
    if (window.AIML_12_MONTHS_TEST_DATA) {
        allMonths = window.AIML_12_MONTHS_TEST_DATA;
    }

    // 2. Load stored test scores
    try {
        const stored = localStorage.getItem("aiml_monthly_test_scores");
        if (stored) {
            monthScores = JSON.parse(stored);
        }
    } catch (e) {
        console.error("Could not parse stored monthly scores", e);
    }

    updateOverallMonthMetrics();
    renderMonthsGrid();

    // Check URL parameters for direct start: ?month=1
    const params = new URLSearchParams(window.location.search);
    const paramMonth = parseInt(params.get("month") || "");
    if (paramMonth && paramMonth >= 1 && paramMonth <= 12) {
        startMonthTest(paramMonth);
    }
});

// =========================================================
// RENDER 12 MONTHS GRID
// =========================================================

function renderMonthsGrid() {
    const grid = document.getElementById("monthsGrid");
    if (!grid) return;

    grid.innerHTML = "";

    allMonths.forEach(m => {
        const card = document.createElement("article");
        card.className = "week-card";

        const attempt = monthScores[m.month];
        const hasAttempt = !!attempt;
        const scoreText = hasAttempt ? `${attempt.percentage}% (${attempt.score}/${attempt.total})` : "Not Attempted";
        const statusClass = hasAttempt ? "status-completed" : "status-pending";

        card.innerHTML = `
            <div class="week-top-row">
                <span class="week-pill" style="background:rgba(139,92,246,0.18); border-color:rgba(139,92,246,0.4); color:#c084fc;">
                    Month ${String(m.month).padStart(2, '0')}
                </span>
                <span class="week-status-badge ${statusClass}">
                    ${hasAttempt ? '<i class="fa-solid fa-medal" style="color:#facc15;"></i> ' : ''}${scoreText}
                </span>
            </div>

            <h3>${m.title}</h3>
            <p>${m.topics}</p>

            <div class="week-meta-info">
                <span><i class="fa-solid fa-clipboard-question"></i> ${m.total_questions || 30} Qs</span>
                <span><i class="fa-solid fa-clock"></i> ${m.time_minutes || 45} Mins</span>
                <span><i class="fa-solid fa-trophy"></i> Pass: ${m.pass_percentage || 75}%</span>
            </div>

            <button class="open-week-btn" style="background:linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);" onclick="startMonthTest(${m.month})">
                <i class="fa-solid fa-play"></i> Open Month Exam
            </button>
        `;

        grid.appendChild(card);
    });
}

function updateOverallMonthMetrics() {
    const attemptedKeys = Object.keys(monthScores);
    const count = attemptedKeys.length;
    const headerEl = document.getElementById("headerMonthsCompleted");
    const countStat = document.getElementById("statMonthsAttempted");
    const avgScoreEl = document.getElementById("statMonthAverageScore");
    const badgeEl = document.getElementById("statMilestoneBadges");

    if (headerEl) headerEl.textContent = count;
    if (countStat) countStat.textContent = `${count} / 12`;

    let totalPercent = 0;
    attemptedKeys.forEach(k => {
        totalPercent += monthScores[k].percentage || 0;
    });

    const avg = count > 0 ? (totalPercent / count).toFixed(1) : "0.0";
    if (avgScoreEl) avgScoreEl.textContent = `${avg}%`;
    if (badgeEl) badgeEl.textContent = `${count} Badges`;
}

// =========================================================
// START MONTH TEST & WORKSPACE
// =========================================================

function startMonthTest(monthNum) {
    const mData = allMonths.find(m => m.month === monthNum);
    if (!mData) return;

    activeMonthData = mData;
    currentMonthQIndex = 0;
    monthUserAnswers = {};
    monthTimeRemainingSeconds = (mData.time_minutes || 45) * 60;

    // Switch views
    document.getElementById("monthSelectionSection").style.display = "none";
    const ws = document.getElementById("monthWorkspaceSection");
    ws.style.display = "block";
    document.getElementById("monthResultCard").style.display = "none";
    document.querySelector("#monthWorkspaceSection .question-container-card").style.display = "block";

    // Populate header
    document.getElementById("activeMonthPill").textContent = `Month ${String(mData.month).padStart(2, '0')}`;
    document.getElementById("activeMonthTitle").textContent = mData.title;
    document.getElementById("totalMonthQNum").textContent = mData.questions.length;

    // Start Timer
    startMonthTimer();

    // Render first question
    renderMonthQuestion(currentMonthQIndex);

    window.scrollTo({ top: ws.offsetTop - 80, behavior: "smooth" });
}

function renderMonthQuestion(index) {
    if (!activeMonthData) return;
    const questions = activeMonthData.questions || [];
    const q = questions[index];
    if (!q) return;

    currentMonthQIndex = index;

    document.getElementById("currMonthQNum").textContent = index + 1;
    document.getElementById("monthQIndexText").textContent = `${index + 1}`;
    document.getElementById("monthQuestionTextDisplay").textContent = q.question;

    const percent = ((index + 1) / questions.length) * 100;
    document.getElementById("monthQuizProgressFill").style.width = `${percent}%`;

    // Trigger smooth fade animation
    const qCard = document.querySelector(".question-container-card");
    if (qCard) {
        qCard.classList.remove("q-fade-anim");
        void qCard.offsetWidth; // Force DOM reflow
        qCard.classList.add("q-fade-anim");
    }

    const optContainer = document.getElementById("monthOptionsContainer");
    optContainer.innerHTML = "";

    const selected = monthUserAnswers[index];
    const letters = ["A", "B", "C", "D"];

    q.options.forEach((optText, optIdx) => {
        const item = document.createElement("div");
        item.className = "option-choice-item";
        if (selected === optText) item.classList.add("selected");

        const letter = letters[optIdx] || String(optIdx + 1);
        item.innerHTML = `
            <div class="option-letter-badge">${letter}</div>
            <div class="option-label-text">${optText}</div>
        `;

        item.onclick = () => selectMonthOption(optText);
        optContainer.appendChild(item);
    });

    const prevBtn = document.getElementById("prevMonthQBtn");
    const nextBtn = document.getElementById("nextMonthQBtn");
    const submitBtn = document.getElementById("submitMonthTestBtn");

    if (prevBtn) prevBtn.style.visibility = index === 0 ? "hidden" : "visible";

    if (index === questions.length - 1) {
        if (nextBtn) nextBtn.style.display = "none";
        if (submitBtn) submitBtn.style.display = "inline-flex";
    } else {
        if (nextBtn) nextBtn.style.display = "inline-flex";
        if (submitBtn) submitBtn.style.display = "none";
    }
}

function selectMonthOption(optText) {
    monthUserAnswers[currentMonthQIndex] = optText;
    renderMonthQuestion(currentMonthQIndex);
}

function navigateMonthQuestion(delta) {
    const nextIdx = currentMonthQIndex + delta;
    if (nextIdx >= 0 && nextIdx < activeMonthData.questions.length) {
        renderMonthQuestion(nextIdx);
    }
}

// =========================================================
// COUNTDOWN TIMER
// =========================================================

function startMonthTimer() {
    clearInterval(monthTimerInterval);
    updateMonthTimerDisplay();

    monthTimerInterval = setInterval(() => {
        monthTimeRemainingSeconds--;
        updateMonthTimerDisplay();

        if (monthTimeRemainingSeconds <= 0) {
            clearInterval(monthTimerInterval);
            alert("Time limit reached! Submitting exam automatically.");
            submitActiveMonthTest();
        }
    }, 1000);
}

function updateMonthTimerDisplay() {
    const el = document.getElementById("monthTimerDisplay");
    if (!el) return;

    const m = Math.floor(monthTimeRemainingSeconds / 60);
    const s = monthTimeRemainingSeconds % 60;
    el.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

// =========================================================
// SUBMIT EXAM & EVALUATE SCORE
// =========================================================

async function submitActiveMonthTest() {
    clearInterval(monthTimerInterval);

    const questions = activeMonthData.questions || [];
    let correctCount = 0;

    questions.forEach((q, idx) => {
        if (monthUserAnswers[idx] === q.correct) {
            correctCount++;
        }
    });

    const total = questions.length;
    const percentage = Math.round((correctCount / total) * 100);
    const passed = percentage >= (activeMonthData.pass_percentage || 75);

    monthScores[activeMonthData.month] = {
        score: correctCount,
        total: total,
        percentage: percentage,
        passed: passed,
        date: new Date().toISOString()
    };

    try {
        localStorage.setItem("aiml_monthly_test_scores", JSON.stringify(monthScores));
    } catch (e) {}

    try {
        const token = localStorage.getItem("token") || localStorage.getItem("access_token");
        const headers = { "Content-Type": "application/json" };
        if (token) headers["Authorization"] = `Bearer ${token}`;

        await fetch(TEST_SUBMIT_API, {
            method: "POST",
            headers,
            body: JSON.stringify({
                module_id: 100 + activeMonthData.month,
                score: correctCount,
                total_marks: total,
                time_taken_seconds: ((activeMonthData.time_minutes || 45) * 60) - monthTimeRemainingSeconds,
                passed: passed
            })
        });
    } catch (err) {
        console.warn("Backend sync offline fallback active.", err);
    }

    updateOverallMonthMetrics();

    // Show Result View
    document.querySelector("#monthWorkspaceSection .question-container-card").style.display = "none";
    const resCard = document.getElementById("monthResultCard");
    resCard.style.display = "block";

    document.getElementById("finalMonthScoreNumber").textContent = correctCount;
    document.getElementById("finalMonthScoreTotal").textContent = total;
    document.getElementById("monthScoreCorrectCount").textContent = correctCount;
    document.getElementById("monthScoreWrongCount").textContent = total - correctCount;
    document.getElementById("monthScorePercentageVal").textContent = `${percentage}%`;

    const statusMsg = document.getElementById("monthResultStatusMessage");
    if (statusMsg) {
        statusMsg.textContent = passed 
            ? `Outstanding! You passed Month ${activeMonthData.month} Comprehensive Exam with ${percentage}%. You unlocked the Month ${activeMonthData.month} Academic Badge!`
            : `You scored ${percentage}%. Required pass threshold is ${activeMonthData.pass_percentage || 75}%. Review explanations and retake to master the concepts!`;
    }

    renderMonthReviewAnswers(questions);
    window.scrollTo({ top: resCard.offsetTop - 80, behavior: "smooth" });
}

function renderMonthReviewAnswers(questions) {
    const container = document.getElementById("monthReviewAnswersContainer");
    if (!container) return;

    container.innerHTML = "";

    questions.forEach((q, idx) => {
        const userChoice = monthUserAnswers[idx];
        const isCorrect = userChoice === q.correct;
        const card = document.createElement("div");
        card.className = `review-item-card ${isCorrect ? 'is-correct' : 'is-wrong'}`;

        card.innerHTML = `
            <div class="review-q-num">QUESTION ${idx + 1} OF 30</div>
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

function toggleMonthAnswersReview() {
    const container = document.getElementById("monthReviewAnswersContainer");
    const toggleText = document.getElementById("monthReviewToggleText");
    if (!container) return;

    if (container.style.display === "none") {
        container.style.display = "flex";
        if (toggleText) toggleText.textContent = "Hide Answers Review";
    } else {
        container.style.display = "none";
        if (toggleText) toggleText.textContent = "Review All Answers & Explanations";
    }
}

function retakeCurrentMonthTest() {
    if (activeMonthData) {
        startMonthTest(activeMonthData.month);
    }
}

function backToMonthsGrid() {
    clearInterval(monthTimerInterval);
    document.getElementById("monthWorkspaceSection").style.display = "none";
    document.getElementById("monthSelectionSection").style.display = "block";
    renderMonthsGrid();
    window.scrollTo({ top: 0, behavior: "smooth" });
}
