/**
 * =========================================================
 * 52-WEEK DATA SCIENCE ASSESSMENT SUITE JS
 * Interactive test engine with timer, question palette,
 * score calculation, answer review, and explanations.
 * =========================================================
 */

let activeTestMode = "week"; // "week" | "month"
let activeWeekNum = 1;
let currentQuestionIdx = 0;
let userAnswers = {};
let flaggedQuestions = new Set();
let timerInterval = null;
let timeRemaining = 1800; // 30 minutes default
let activePhaseFilter = 'all';

function getActiveTestObj() {
    if (!window.DATA_SCIENCE_MASTER) return null;
    if (activeTestMode === "month") {
        return window.DATA_SCIENCE_MASTER.monthlyTests?.[activeWeekNum] || null;
    }
    return window.DATA_SCIENCE_MASTER.weeklyTests?.[activeWeekNum] || null;
}

document.addEventListener("DOMContentLoaded", () => {
    initWeeksGrid();
    updateHeaderStats();

    const urlParams = new URLSearchParams(window.location.search);
    const mo = urlParams.get("month");
    const wk = urlParams.get("week");
    if (mo && parseInt(mo, 10) >= 1 && parseInt(mo, 10) <= 12) {
        startMonthTest(parseInt(mo, 10));
    } else if (wk && parseInt(wk, 10) >= 1 && parseInt(wk, 10) <= 52) {
        startWeekTest(parseInt(wk, 10));
    }
});

function initWeeksGrid() {
    const grid = document.getElementById("weeksSelectionGrid");
    if (!grid || !window.DATA_SCIENCE_MASTER || !window.DATA_SCIENCE_MASTER.weeklyTests) return;

    const tests = window.DATA_SCIENCE_MASTER.weeklyTests;
    const scores = JSON.parse(localStorage.getItem("datascience_test_scores") || "{}");

    grid.innerHTML = Object.keys(tests).map(wkStr => {
        const wk = parseInt(wkStr, 10);
        const t = tests[wk];
        const totalQ = t.questions ? t.questions.length : (t.totalQuestions || 30);
        const phase = wk <= 13 ? 1 : (wk <= 26 ? 2 : (wk <= 39 ? 3 : 4));
        const userScore = scores[wk];
        const isAttempted = userScore !== undefined;

        return `
            <div class="week-test-card" data-week="${wk}" data-phase="${phase}" data-title="${t.title.toLowerCase()}" onclick="startWeekTest(${wk})">
                <div>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                        <span class="week-number-pill">Week ${wk}</span>
                        ${isAttempted ? `<span style="font-size: 11px; font-weight: 700; color: var(--emerald);"><i class="fa-solid fa-circle-check"></i> ${userScore}/${totalQ} Score</span>` : `<span style="font-size: 11px; color: var(--text-dim);">${totalQ} Questions</span>`}
                    </div>

                    <h3 style="font-size: 16px; font-weight: 700; color: #fff; margin-bottom: 6px; font-family: 'Outfit', sans-serif;">
                        ${t.title}
                    </h3>
                    <p style="font-size: 12.5px; color: var(--text-dim); margin-bottom: 10px;">
                        <i class="fa-solid fa-tag" style="color: var(--cyan);"></i> ${t.category}
                    </p>
                </div>

                <div class="card-footer-btn">
                    <span>${isAttempted ? 'Retake Assessment' : 'Take Weekly Test'}</span>
                    <i class="fa-solid fa-arrow-right"></i>
                </div>
            </div>
        `;
    }).join('');
}

function setPhaseFilter(btn, phase) {
    document.querySelectorAll(".resource-tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activePhaseFilter = phase;
    filterWeeksGrid();
}

function filterWeeksGrid() {
    const search = document.getElementById("weekSearchInput").value.toLowerCase();
    const cards = document.querySelectorAll(".week-test-card");

    cards.forEach(card => {
        const phase = card.dataset.phase;
        const title = card.dataset.title;

        const matchPhase = activePhaseFilter === 'all' || phase == activePhaseFilter;
        const matchSearch = title.includes(search);

        if (matchPhase && matchSearch) {
            card.style.display = "flex";
        } else {
            card.style.display = "none";
        }
    });
}

function updateHeaderStats() {
    const scores = JSON.parse(localStorage.getItem("datascience_test_scores") || "{}");
    const attemptedCount = Object.keys(scores).length;
    const attemptedEl = document.getElementById("attemptedWeeksCount");
    const xpEl = document.getElementById("testTotalXP");

    if (attemptedEl) attemptedEl.textContent = attemptedCount.toString();
    if (xpEl) xpEl.textContent = `${attemptedCount * 40} XP`;
}

// Start a specific week test
function startWeekTest(weekNum) {
    activeTestMode = "week";
    activeWeekNum = weekNum;
    currentQuestionIdx = 0;
    userAnswers = {};
    flaggedQuestions.clear();

    const test = getActiveTestObj();
    if (!test) return;
    timeRemaining = (test.timeLimitMinutes || 30) * 60;

    document.getElementById("selectionView").style.display = "none";
    document.getElementById("resultsView").style.display = "none";
    document.getElementById("testArenaView").style.display = "block";

    document.getElementById("activeTestTitle").textContent = test.title;
    document.getElementById("topbarTitle").textContent = `Taking Assessment: Week ${weekNum}`;

    startTimer();
    renderQuestion(0);
    renderPalette();
}

// Start a specific month milestone test
function startMonthTest(monthNum) {
    activeTestMode = "month";
    activeWeekNum = monthNum;
    currentQuestionIdx = 0;
    userAnswers = {};
    flaggedQuestions.clear();

    const test = getActiveTestObj();
    if (!test) return;
    timeRemaining = (test.timeLimitMinutes || 45) * 60;

    document.getElementById("selectionView").style.display = "none";
    document.getElementById("resultsView").style.display = "none";
    document.getElementById("testArenaView").style.display = "block";

    document.getElementById("activeTestTitle").textContent = test.title;
    document.getElementById("topbarTitle").textContent = `Monthly Milestone Exam: Month ${monthNum}`;

    startTimer();
    renderQuestion(0);
    renderPalette();
}

function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    const display = document.getElementById("timerDisplay");

    timerInterval = setInterval(() => {
        timeRemaining--;
        const mins = Math.floor(timeRemaining / 60);
        const secs = timeRemaining % 60;
        display.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            showToast("Time has expired! Submitting test automatically...");
            submitTest();
        }
    }, 1000);
}

function renderQuestion(idx) {
    currentQuestionIdx = idx;
    const test = getActiveTestObj();
    const q = test.questions[idx];

    document.getElementById("questionCounter").textContent = `Question ${idx + 1} of ${test.questions.length}`;
    document.getElementById("questionStemText").textContent = q.q;

    // Flag button state
    const flagBtn = document.getElementById("flagBtn");
    if (flaggedQuestions.has(idx)) {
        flagBtn.innerHTML = `<i class="fa-solid fa-flag"></i> Flagged`;
        flagBtn.style.background = "#f59e0b";
        flagBtn.style.color = "#060b18";
    } else {
        flagBtn.innerHTML = `<i class="fa-regular fa-flag"></i> Flag for Review`;
        flagBtn.style.background = "rgba(245, 158, 11, 0.15)";
        flagBtn.style.color = "#fbbf24";
    }

    // Render Options
    const container = document.getElementById("optionsContainer");
    const selectedOpt = userAnswers[idx];

    container.innerHTML = q.options.map((opt, oIdx) => {
        const letters = ['A', 'B', 'C', 'D'];
        const isSelected = selectedOpt === oIdx;
        return `
            <div class="question-option-card ${isSelected ? 'selected' : ''}" onclick="selectOption(${oIdx})">
                <div class="opt-letter">${letters[oIdx]}</div>
                <span>${opt}</span>
            </div>
        `;
    }).join('');

    // Previous / Next button toggles
    document.getElementById("prevQuestionBtn").style.visibility = idx === 0 ? "hidden" : "visible";
    const nextBtn = document.getElementById("nextQuestionBtn");
    const submitBtn = document.getElementById("submitTestBtn");

    if (idx === test.questions.length - 1) {
        nextBtn.style.display = "none";
        submitBtn.style.display = "flex";
    } else {
        nextBtn.style.display = "flex";
        submitBtn.style.display = "none";
    }

    renderPalette();
}

function selectOption(optIndex) {
    userAnswers[currentQuestionIdx] = optIndex;
    renderQuestion(currentQuestionIdx);
}

function navigateQuestion(step) {
    const test = getActiveTestObj();
    const newIdx = currentQuestionIdx + step;
    if (newIdx >= 0 && newIdx < test.questions.length) {
        renderQuestion(newIdx);
    }
}

function toggleFlagCurrentQuestion() {
    if (flaggedQuestions.has(currentQuestionIdx)) {
        flaggedQuestions.delete(currentQuestionIdx);
    } else {
        flaggedQuestions.add(currentQuestionIdx);
    }
    renderQuestion(currentQuestionIdx);
}

function renderPalette() {
    const palette = document.getElementById("paletteGrid");
    const test = getActiveTestObj();

    palette.innerHTML = test.questions.map((_, i) => {
        const isCurrent = i === currentQuestionIdx;
        const isAnswered = userAnswers[i] !== undefined;
        const isFlagged = flaggedQuestions.has(i);

        let cls = "palette-btn";
        if (isCurrent) cls += " active";
        if (isFlagged) cls += " flagged";
        else if (isAnswered) cls += " answered";

        return `<button class="${cls}" onclick="renderQuestion(${i})">${i + 1}</button>`;
    }).join('');
}

function confirmSubmitTest() {
    const test = getActiveTestObj();
    const answeredCount = Object.keys(userAnswers).length;

    if (answeredCount < test.questions.length) {
        if (!confirm(`You have only answered ${answeredCount} out of ${test.questions.length} questions. Submit anyway?`)) {
            return;
        }
    }
    submitTest();
}

function submitTest() {
    clearInterval(timerInterval);

    const test = getActiveTestObj();
    let correctCount = 0;

    test.questions.forEach((q, idx) => {
        if (userAnswers[idx] === q.answer) {
            correctCount++;
        }
    });

    const totalQ = test.questions.length;
    const passingTarget = test.passingScore || Math.ceil(totalQ * 0.7);
    const passed = correctCount >= passingTarget;

    if (activeTestMode === "month") {
        let mScores = JSON.parse(localStorage.getItem("datascience_month_scores") || "{}");
        if (correctCount > (mScores[activeWeekNum] || 0)) {
            mScores[activeWeekNum] = correctCount;
            localStorage.setItem("datascience_month_scores", JSON.stringify(mScores));
        }
        let completedMonths = JSON.parse(localStorage.getItem("datascience_completed_months") || "[]");
        if (passed && !completedMonths.includes(activeWeekNum)) {
            completedMonths.push(activeWeekNum);
            localStorage.setItem("datascience_completed_months", JSON.stringify(completedMonths));
        }
    } else {
        let scores = JSON.parse(localStorage.getItem("datascience_test_scores") || "{}");
        const prevBest = scores[activeWeekNum] || 0;
        if (correctCount > prevBest) {
            scores[activeWeekNum] = correctCount;
            localStorage.setItem("datascience_test_scores", JSON.stringify(scores));
        }

        let completedWeeks = JSON.parse(localStorage.getItem("datascience_completed_weeks") || "[]");
        if (passed && !completedWeeks.includes(activeWeekNum)) {
            completedWeeks.push(activeWeekNum);
            localStorage.setItem("datascience_completed_weeks", JSON.stringify(completedWeeks));

            let currentXP = parseInt(localStorage.getItem("datascience_xp") || "1450", 10);
            currentXP += 40;
            localStorage.setItem("datascience_xp", currentXP.toString());
        }
    }

    // Show Results View
    document.getElementById("testArenaView").style.display = "none";
    document.getElementById("resultsView").style.display = "block";

    const percent = Math.round((correctCount / totalQ) * 100);
    document.getElementById("resultScoreDisplay").textContent = `${correctCount} / ${totalQ} (${percent}%)`;

    if (passed) {
        document.getElementById("resultGradeTitle").textContent = "🎉 Congratulations, Assessment Passed!";
        document.getElementById("resultScoreDisplay").style.color = "var(--emerald)";
        document.getElementById("resultFeedbackMsg").textContent = "You met the required passing threshold (70%) and earned +40 Assessment XP!";
    } else {
        document.getElementById("resultGradeTitle").textContent = "Needs Improvement (Threshold: 70%)";
        document.getElementById("resultScoreDisplay").style.color = "#f59e0b";
        document.getElementById("resultFeedbackMsg").textContent = "Review the detailed explanations below and retake the test to master this topic.";
    }

    // Render Review Cards
    renderReviewCards(test);
    updateHeaderStats();
}

function renderReviewCards(test) {
    const container = document.getElementById("reviewCardsContainer");
    const letters = ['A', 'B', 'C', 'D'];

    container.innerHTML = test.questions.map((q, idx) => {
        const userChoice = userAnswers[idx];
        const isCorrect = userChoice === q.answer;

        return `
            <div class="review-card ${isCorrect ? 'correct' : 'incorrect'}">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                    <strong style="color: var(--cyan); font-size: 14px;">Question ${idx + 1}</strong>
                    <span style="font-size: 12px; font-weight: 700; color: ${isCorrect ? 'var(--emerald)' : '#f87171'};">
                        <i class="${isCorrect ? 'fa-solid fa-circle-check' : 'fa-solid fa-circle-xmark'}"></i> ${isCorrect ? 'Correct' : 'Incorrect'}
                    </span>
                </div>
                <h4 style="font-size: 15px; color: #fff; margin-bottom: 12px; line-height: 1.5;">${q.q}</h4>

                <div style="margin-bottom: 10px; font-size: 13px;">
                    <div style="color: ${isCorrect ? 'var(--emerald)' : '#f87171'}; margin-bottom: 4px;">
                        <strong>Your Answer:</strong> ${userChoice !== undefined ? `${letters[userChoice]}. ${q.options[userChoice]}` : 'Unanswered'}
                    </div>
                    ${!isCorrect ? `
                        <div style="color: var(--emerald);">
                            <strong>Correct Answer:</strong> ${letters[q.answer]}. ${q.options[q.answer]}
                        </div>
                    ` : ''}
                </div>

                <div style="background: rgba(5, 10, 22, 0.7); border-radius: 8px; padding: 12px; font-size: 13px; color: var(--text-sub); border-left: 3px solid var(--cyan);">
                    <strong style="color: var(--cyan); display: block; margin-bottom: 4px;">Explanation:</strong>
                    ${q.exp}
                </div>
            </div>
        `;
    }).join('');
}

function retakeCurrentTest() {
    if (activeTestMode === "month") startMonthTest(activeWeekNum);
    else startWeekTest(activeWeekNum);
}

function exitTestToGrid() {
    clearInterval(timerInterval);
    document.getElementById("testArenaView").style.display = "none";
    document.getElementById("resultsView").style.display = "none";
    document.getElementById("selectionView").style.display = "block";
    document.getElementById("topbarTitle").textContent = "52-Week Assessment Suite";
    initWeeksGrid();
    updateHeaderStats();
}

function showToast(msg) {
    const toast = document.getElementById("toastNotice");
    const m = document.getElementById("toastNoticeMsg");
    if (!toast || !m) return;
    m.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2800);
}
