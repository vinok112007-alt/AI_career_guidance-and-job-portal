/**
 * ====================================================================
 * CLOUD & DEVOPS 52-WEEK ASSESSMENT SUITE CONTROLLER
 * Full Test Arena, Live Timer, Question Navigator & Result Evaluation
 * ====================================================================
 */

// State
let currentWeek = 1;
let currentQuestions = [];
let currentQIdx = 0;
let userAnswers = {};
let timerInterval = null;
let timeRemaining = 600; // 10 minutes

// Audio Synthesizer
const audioCtx = (window.AudioContext || window.webkitAudioContext) ? new (window.AudioContext || window.webkitAudioContext)() : null;

function playTone(freq, type = 'sine', duration = 0.1, gainValue = 0.08) {
    if (!audioCtx) return;
    try {
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        gain.gain.setValueAtTime(gainValue, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    } catch (e) {}
}

function playSuccessChime() {
    playTone(523.25, 'triangle', 0.1, 0.1);
    setTimeout(() => playTone(659.25, 'triangle', 0.1, 0.1), 80);
    setTimeout(() => playTone(783.99, 'triangle', 0.2, 0.1), 160);
}

// Initialization
document.addEventListener("DOMContentLoaded", () => {
    renderWeeksGrid('all');
    updateGlobalStats();
});

function getTestScores() {
    return JSON.parse(localStorage.getItem("cloud_devops_test_scores") || "{}");
}

function updateGlobalStats() {
    const scores = getTestScores();
    const passedCount = Object.keys(scores).filter(k => scores[k] >= 80).length;
    const countEl = document.getElementById("completedTestsCountLabel");
    if (countEl) countEl.innerHTML = `Completed: <strong>${passedCount}</strong> / 52 Tests`;

    const xp = parseInt(localStorage.getItem("cloud_devops_xp") || "1200", 10);
    const xpEl = document.getElementById("topbarXP");
    if (xpEl) xpEl.textContent = `${xp} XP`;
}

/* =========================================================
   1. RENDER WEEKS GRID & FILTERING
   ========================================================= */
let currentQuarterFilter = 'all';

function filterWeekQuarter(q, btn) {
    playTone(450, 'sine', 0.05, 0.05);
    document.querySelectorAll(".qb-pill").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    currentQuarterFilter = q;
    renderWeeksGrid(q);
}

function renderWeeksGrid(filter) {
    const container = document.getElementById("weeksGridContainer");
    if (!container || !window.CLOUD_DEVOPS_DATA) return;

    const weeks = window.CLOUD_DEVOPS_DATA.weeks || [];
    const scores = getTestScores();

    const filtered = weeks.filter(w => {
        if (filter === 'Q1') return w.week <= 13;
        if (filter === 'Q2') return w.week >= 14 && w.week <= 26;
        if (filter === 'Q3') return w.week >= 27 && w.week <= 39;
        if (filter === 'Q4') return w.week >= 40 && w.week <= 52;
        return true;
    });

    container.innerHTML = filtered.map(w => {
        const score = scores[w.week];
        const isPassed = score !== undefined && score >= 80;

        return `
            <div class="week-test-card" onclick="startWeekTest(${w.week})">
                <div>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                        <span class="week-number-pill">WEEK ${w.week}</span>
                        <span style="font-size: 11px; color: var(--text-dim);">${w.module}</span>
                    </div>
                    <h3 style="font-size: 15.5px; color: #fff; font-weight: 700; line-height: 1.4; margin-bottom: 8px;">${w.title}</h3>
                    <p style="font-size: 12px; color: var(--text-sub); line-height: 1.5; margin: 0;">5 Scenario MCQs • 10 Minutes Duration</p>
                </div>

                <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid rgba(255,255,255,0.08); padding-top: 12px;">
                    <div>
                        ${score !== undefined ? `
                            <span style="font-size: 11.5px; font-weight: 700; color: ${isPassed ? 'var(--emerald)' : 'var(--amber)'};">
                                <i class="fa-solid ${isPassed ? 'fa-circle-check' : 'fa-circle-exclamation'}"></i> Score: ${score}%
                            </span>
                        ` : `
                            <span style="font-size: 11px; color: var(--text-muted);">Not Attempted</span>
                        `}
                    </div>
                    <button class="blink-glow-btn" style="padding: 5px 12px; font-size: 11px;">
                        <span>${score !== undefined ? 'Retake' : 'Start'}</span>
                        <i class="fa-solid fa-arrow-right"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

/* =========================================================
   2. LIVE TEST TAKING ARENA
   ========================================================= */
function startWeekTest(weekNum) {
    playTone(600, 'sine', 0.08, 0.06);
    currentWeek = weekNum;
    currentQuestions = window.CLOUD_WEEKLY_TEST_DATA.getWeekQuestions(weekNum);
    currentQIdx = 0;
    userAnswers = {};

    document.getElementById("weekSelectionView").style.display = "none";
    document.getElementById("testArenaView").style.display = "block";

    const weekInfo = window.CLOUD_DEVOPS_DATA.weeks[weekNum - 1] || { title: `Week ${weekNum}` };
    document.getElementById("arenaTestTitle").textContent = `Week ${weekNum}: ${weekInfo.title}`;

    // Timer
    clearInterval(timerInterval);
    timeRemaining = 600; // 10 mins
    updateTimerDisplay();
    timerInterval = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();
        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            submitCurrentTest();
        }
    }, 1000);

    renderQuestionNavGrid();
    loadQuestion(0);
}

function updateTimerDisplay() {
    const el = document.getElementById("arenaTimerDisplay");
    if (!el) return;
    const m = Math.floor(timeRemaining / 60);
    const s = timeRemaining % 60;
    el.textContent = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

function renderQuestionNavGrid() {
    const container = document.getElementById("arenaQNavGrid");
    if (!container) return;

    container.innerHTML = currentQuestions.map((q, idx) => `
        <button class="q-nav-btn ${idx === currentQIdx ? 'active' : ''} ${userAnswers[idx] !== undefined ? 'answered' : ''}" id="navBtn_${idx}" onclick="loadQuestion(${idx})">
            ${idx + 1}
        </button>
    `).join('');
}

function loadQuestion(idx) {
    currentQIdx = idx;
    const q = currentQuestions[idx];

    document.getElementById("arenaQBadge").textContent = `Question ${idx + 1} of ${currentQuestions.length}`;
    document.getElementById("arenaQText").textContent = q.question;

    const optionsContainer = document.getElementById("arenaOptionsList");
    const markers = ['A', 'B', 'C', 'D'];

    optionsContainer.innerHTML = q.options.map((opt, optIdx) => `
        <div class="question-option-card ${userAnswers[idx] === optIdx ? 'selected' : ''}" onclick="selectOption(${idx}, ${optIdx}, this)">
            <div class="q-opt-marker">${markers[optIdx]}</div>
            <span>${opt}</span>
        </div>
    `).join('');

    // Update navigation buttons
    document.getElementById("btnPrevQ").style.visibility = idx > 0 ? "visible" : "hidden";
    const isLast = idx === currentQuestions.length - 1;
    document.getElementById("btnNextQ").style.display = isLast ? "none" : "inline-flex";
    document.getElementById("btnSubmitTest").style.display = isLast ? "inline-flex" : "none";

    renderQuestionNavGrid();
}

function selectOption(qIdx, optIdx, card) {
    playTone(550, 'sine', 0.04, 0.05);
    userAnswers[qIdx] = optIdx;

    document.querySelectorAll(".question-option-card").forEach(c => c.classList.remove("selected"));
    card.classList.add("selected");

    const navBtn = document.getElementById(`navBtn_${qIdx}`);
    if (navBtn) navBtn.classList.add("answered");
}

function navigateQuestion(delta) {
    playTone(480, 'sine', 0.04, 0.04);
    const target = currentQIdx + delta;
    if (target >= 0 && target < currentQuestions.length) {
        loadQuestion(target);
    }
}

function exitTestArena() {
    clearInterval(timerInterval);
    document.getElementById("testArenaView").style.display = "none";
    document.getElementById("weekSelectionView").style.display = "block";
    renderWeeksGrid(currentQuarterFilter);
    updateGlobalStats();
}

/* =========================================================
   3. SUBMIT & SCORECARD MODAL
   ========================================================= */
function submitCurrentTest() {
    clearInterval(timerInterval);

    let correctCount = 0;
    currentQuestions.forEach((q, idx) => {
        if (userAnswers[idx] === q.correct) {
            correctCount++;
        }
    });

    const scorePct = Math.round((correctCount / currentQuestions.length) * 100);
    const isPassed = scorePct >= 80;

    // Save Score
    const scores = getTestScores();
    scores[currentWeek] = scorePct;
    localStorage.setItem("cloud_devops_test_scores", JSON.stringify(scores));

    // Award XP
    if (isPassed) {
        let xp = parseInt(localStorage.getItem("cloud_devops_xp") || "1200", 10);
        xp += 50;
        localStorage.setItem("cloud_devops_xp", xp.toString());
        playSuccessChime();
        showToast(`Test Passed! Score: ${scorePct}% (+50 XP)`);
    } else {
        playTone(320, 'sawtooth', 0.2, 0.1);
        showToast(`Test Completed. Score: ${scorePct}%. Review explanations below.`);
    }

    // Populate Modal
    const modal = document.getElementById("scorecardModal");
    modal.classList.add("open");

    const badge = document.getElementById("modalScoreBadge");
    badge.textContent = `${scorePct}%`;
    badge.style.background = isPassed 
        ? "linear-gradient(135deg, var(--emerald), var(--cyan))" 
        : "linear-gradient(135deg, var(--amber), var(--rose))";

    document.getElementById("modalVerdictTitle").textContent = isPassed ? "Assessment Passed! 🎉" : "Needs Review & Practice";
    document.getElementById("modalVerdictSub").textContent = isPassed 
        ? `Excellent! You answered ${correctCount} of ${currentQuestions.length} correctly and demonstrated strong mastery.`
        : `You answered ${correctCount} of ${currentQuestions.length} correctly. Passing score is 80%. Review explanations below.`;

    const reviewList = document.getElementById("modalReviewList");
    reviewList.innerHTML = currentQuestions.map((q, idx) => {
        const userChoice = userAnswers[idx];
        const isRight = userChoice === q.correct;

        return `
            <div style="background: rgba(4,9,22,0.8); border: 1px solid ${isRight ? 'rgba(0,245,160,0.3)' : 'rgba(244,63,94,0.3)'}; border-radius: 12px; padding: 14px; margin-bottom: 12px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                    <span style="font-size: 11.5px; font-weight: 700; color: ${isRight ? 'var(--emerald)' : 'var(--rose)'};">
                        <i class="fa-solid ${isRight ? 'fa-check' : 'fa-xmark'}"></i> Question ${idx + 1}: ${isRight ? 'Correct' : 'Incorrect'}
                    </span>
                </div>
                <h4 style="font-size: 13.5px; color: #fff; margin-bottom: 8px;">${q.question}</h4>
                <div style="font-size: 12.5px; color: var(--emerald); margin-bottom: 4px;">
                    <strong>Correct Answer:</strong> ${q.options[q.correct]}
                </div>
                ${!isRight && userChoice !== undefined ? `
                    <div style="font-size: 12px; color: var(--rose); margin-bottom: 4px;">
                        <strong>Your Answer:</strong> ${q.options[userChoice]}
                    </div>
                ` : ''}
                <div style="font-size: 12px; color: #cbd5e1; background: rgba(255,255,255,0.03); border-radius: 6px; padding: 8px; margin-top: 6px;">
                    <em>${q.explanation}</em>
                </div>
            </div>
        `;
    }).join('');
}

function retakeCurrentTest() {
    closeScorecard();
    startWeekTest(currentWeek);
}

function closeScorecard() {
    document.getElementById("scorecardModal").classList.remove("open");
    exitTestArena();
}

function showToast(msg) {
    const toast = document.getElementById("toastNotice");
    const label = document.getElementById("toastNoticeMsg");
    if (!toast || !label) return;
    label.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2800);
}
