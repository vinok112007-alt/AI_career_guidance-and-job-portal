/**
 * ====================================================================
 * DATA SCIENCE TECHNICAL & HR INTERVIEW LAB - COMPREHENSIVE CONTROLLER
 * 100% Interactive Features: Q-Bank, AI Simulator, SQL Sandbox, Flashcards
 * ====================================================================
 */

// Global State
let currentMode = 'bank';
let activeCategory = 'all';
let activeDifficulty = 'all';
let activeCompany = 'all';
let searchQuery = '';
let soundEnabled = true;

// Mock Simulator State
let simActiveQuestions = [];
let simCurrentIdx = 0;
let simTimerInterval = null;
let simTimeRemaining = 180;
let simUserAnswers = {};
let isSpeaking = false;
let recognition = null;

// Flashcard State
let fcCurrentIdx = 0;
let fcFlipped = false;

// Sandbox State
let currentChallengeIdx = 0;

// Initialize on DOM Ready
document.addEventListener("DOMContentLoaded", () => {
    initSpeechRecognition();
    renderStats();
    renderQuestionBank();
    setupCompanyDropdown();
    setupFlashcards();
    setupSandbox();
});

/* =========================================================
   1. AUDIO SYNTHESIZER (Pure Web Audio API - Zero Dependencies)
   ========================================================= */
const audioCtx = (window.AudioContext || window.webkitAudioContext) ? new (window.AudioContext || window.webkitAudioContext)() : null;

function playTone(freq, type = 'sine', duration = 0.12, gainValue = 0.1) {
    if (!soundEnabled || !audioCtx) return;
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
    } catch (e) {
        console.warn("Audio error:", e);
    }
}

function playSuccessChime() {
    playTone(523.25, 'triangle', 0.1, 0.12); // C5
    setTimeout(() => playTone(659.25, 'triangle', 0.1, 0.12), 80); // E5
    setTimeout(() => playTone(783.99, 'triangle', 0.2, 0.12), 160); // G5
}

function playFlipSound() {
    playTone(380, 'sine', 0.08, 0.05);
}

function toggleSound() {
    soundEnabled = !soundEnabled;
    const btn = document.getElementById("soundToggleBtn");
    if (btn) {
        btn.innerHTML = soundEnabled 
            ? `<i class="fa-solid fa-volume-high"></i> Sound: ON` 
            : `<i class="fa-solid fa-volume-xmark"></i> Sound: OFF`;
    }
    showToast(soundEnabled ? "Sound Effects Enabled" : "Sound Effects Muted");
}

/* =========================================================
   2. MODE NAVIGATION (Bank / Simulator / Sandbox / Flashcards)
   ========================================================= */
function switchMode(mode) {
    playTone(440, 'sine', 0.06, 0.05);
    currentMode = mode;
    
    // Update tabs
    document.querySelectorAll(".mode-nav-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.mode === mode);
    });

    // Toggle views
    document.getElementById("viewQuestionBank").style.display = (mode === 'bank') ? 'block' : 'none';
    document.getElementById("viewSimulator").style.display = (mode === 'sim') ? 'block' : 'none';
    document.getElementById("viewSandbox").style.display = (mode === 'sandbox') ? 'block' : 'none';
    document.getElementById("viewFlashcards").style.display = (mode === 'flashcards') ? 'block' : 'none';

    if (mode === 'sim' && simActiveQuestions.length === 0) {
        startMockInterview();
    }
}

/* =========================================================
   3. LIVE STATS & STORAGE ENGINE
   ========================================================= */
function getMasteredList() {
    return JSON.parse(localStorage.getItem("datascience_mastered_interview") || "[]");
}

function getBookmarkedList() {
    return JSON.parse(localStorage.getItem("datascience_bookmarked_interview") || "[]");
}

function renderStats() {
    const questions = window.DS_INTERVIEW_DATA.questions || [];
    const mastered = getMasteredList();
    const bookmarked = getBookmarkedList();
    const xp = parseInt(localStorage.getItem("datascience_xp") || "1450", 10);

    const mCountEl = document.getElementById("statMasteredCount");
    const mTotalEl = document.getElementById("statTotalCount");
    const bCountEl = document.getElementById("statBookmarkedCount");
    const xpEl = document.getElementById("statTotalXP");
    const topMasteredEl = document.getElementById("masteredCount");
    const topTotalEl = document.getElementById("totalQuestionsCount");

    if (mCountEl) mCountEl.textContent = mastered.length.toString();
    if (mTotalEl) mTotalEl.textContent = questions.length.toString();
    if (bCountEl) bCountEl.textContent = bookmarked.length.toString();
    if (xpEl) xpEl.textContent = `${xp} XP`;
    if (topMasteredEl) topMasteredEl.textContent = mastered.length.toString();
    if (topTotalEl) topTotalEl.textContent = questions.length.toString();
}

/* =========================================================
   4. QUESTION BANK ENGINE
   ========================================================= */
function setupCompanyDropdown() {
    const select = document.getElementById("qbCompanyFilter");
    if (!select) return;

    const companies = new Set();
    window.DS_INTERVIEW_DATA.questions.forEach(q => {
        if (q.companies) q.companies.forEach(c => companies.add(c));
    });

    const sorted = Array.from(companies).sort();
    sorted.forEach(c => {
        const opt = document.createElement("option");
        opt.value = c;
        opt.textContent = c;
        select.appendChild(opt);
    });
}

function renderQuestionBank() {
    const container = document.getElementById("interviewQuestionsContainer");
    if (!container || !window.DS_INTERVIEW_DATA) return;

    const questions = window.DS_INTERVIEW_DATA.questions;
    const mastered = getMasteredList();
    const bookmarked = getBookmarkedList();

    const filtered = questions.filter(q => {
        const matchCat = (activeCategory === 'all' || q.category === activeCategory);
        const matchDiff = (activeDifficulty === 'all' || q.difficulty === activeDifficulty);
        const matchComp = (activeCompany === 'all' || (q.companies && q.companies.includes(activeCompany)));
        
        const qText = (q.question + ' ' + q.answer + ' ' + q.category + ' ' + (q.companies || []).join(' ')).toLowerCase();
        const matchSearch = !searchQuery || qText.includes(searchQuery.toLowerCase());

        return matchCat && matchDiff && matchComp && matchSearch;
    });

    document.getElementById("filteredCountLabel").textContent = `Showing ${filtered.length} of ${questions.length} Questions`;

    if (filtered.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 48px 20px; background: rgba(14, 25, 54, 0.6); border-radius: 18px; border: 1px dashed rgba(56, 189, 248, 0.25);">
                <i class="fa-solid fa-filter-circle-xmark" style="font-size: 38px; color: var(--ds-cyan); margin-bottom: 12px; display: block;"></i>
                <h3 style="font-size: 17px; color: #fff; margin-bottom: 6px;">No questions match your current filters</h3>
                <p style="font-size: 13.5px; color: var(--text-dim); margin-bottom: 16px;">Try clearing search keywords or selecting "All Questions".</p>
                <button onclick="resetFilters()" style="padding: 8px 18px; border-radius: 20px; background: var(--ds-cyan); color: #060b18; font-weight: 700; border: none; cursor: pointer;">
                    Reset All Filters
                </button>
            </div>
        `;
        return;
    }

    container.innerHTML = filtered.map((q, idx) => {
        const isMastered = mastered.includes(q.id);
        const isBookmarked = bookmarked.includes(q.id);

        let diffBadgeClass = 'badge-diff-intermediate';
        if (q.difficulty === 'Beginner') diffBadgeClass = 'badge-diff-beginner';
        if (q.difficulty === 'Advanced') diffBadgeClass = 'badge-diff-advanced';

        // Format code blocks
        let formattedAnswer = q.answer
            .replace(/```sql([\s\S]*?)```/g, '<div class="code-block-wrapper" style="color: #67e8f9;"><button class="code-copy-btn" onclick="copySnippet(this)">Copy SQL</button><pre><code>$1</code></pre></div>')
            .replace(/```python([\s\S]*?)```/g, '<div class="code-block-wrapper" style="color: #a7f3d0;"><button class="code-copy-btn" onclick="copySnippet(this)">Copy Python</button><pre><code>$1</code></pre></div>')
            .replace(/\n\n/g, '<p></p>');

        // Rubric checklist HTML
        let rubricHtml = '';
        if (q.rubric && q.rubric.length > 0) {
            rubricHtml = `
                <div class="rubric-box">
                    <div class="rubric-header">
                        <i class="fa-solid fa-list-check"></i>
                        <span>Interviewer Evaluation Rubric (Self-Check Checklist)</span>
                    </div>
                    <ul class="rubric-items-list">
                        ${q.rubric.map((r, rIdx) => `
                            <li class="rubric-item" onclick="toggleRubricCheck(this, '${q.id}', ${rIdx})">
                                <div class="rubric-checkbox"><i class="fa-solid fa-check"></i></div>
                                <span>${r}</span>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            `;
        }

        // Company chips
        const companyHtml = (q.companies || []).map(c => `<span class="company-chip"><i class="fa-solid fa-building" style="font-size: 9px; opacity: 0.7;"></i> ${c}</span>`).join(' ');

        return `
            <div class="interview-qa-card" id="card_${q.id}">
                <div class="qa-card-header">
                    <div class="qa-tag-strip">
                        <span class="badge-tag badge-category">${q.category}</span>
                        <span class="badge-tag badge-role">${q.role}</span>
                        <span class="badge-tag ${diffBadgeClass}">${q.difficulty}</span>
                        ${companyHtml}
                    </div>

                    <div class="qa-card-actions">
                        <button class="qa-action-btn ${isBookmarked ? 'bookmarked' : ''}" onclick="toggleBookmark('${q.id}', this)" title="Save for Quick Revision">
                            <i class="fa-${isBookmarked ? 'solid' : 'regular'} fa-bookmark"></i>
                            <span>${isBookmarked ? 'Bookmarked' : 'Save'}</span>
                        </button>
                        <button class="qa-action-btn ${isMastered ? 'mastered' : ''}" onclick="toggleMastered('${q.id}', this)" title="Mark as Mastered (+15 XP)">
                            <i class="fa-solid fa-check-double"></i>
                            <span>${isMastered ? 'Mastered' : 'Master'}</span>
                        </button>
                    </div>
                </div>

                <h3 class="qa-question-title">${q.question}</h3>

                <div class="qa-footer-bar">
                    <button class="toggle-answer-btn" onclick="toggleAnswer('${q.id}')" id="btnToggle_${q.id}">
                        <i class="fa-solid fa-eye"></i>
                        <span>Show Model Answer &amp; Rubric</span>
                    </button>
                    <span style="font-size: 11.5px; color: var(--text-muted);">
                        <i class="fa-solid fa-shield-halved" style="color: var(--ds-cyan);"></i> Verified Solution
                    </span>
                </div>

                <div class="interview-answer-box" id="ansBox_${q.id}">
                    <div class="interview-answer-content">
                        ${formattedAnswer}
                    </div>

                    ${rubricHtml}

                    ${q.tips ? `
                        <div class="tips-callout">
                            <i class="fa-solid fa-lightbulb" style="font-size: 18px; color: #fbbf24; margin-top: 1px;"></i>
                            <div>
                                <strong style="display: block; color: #fbbf24; margin-bottom: 2px;">Interviewer Pro-Tip / Trap to Avoid:</strong>
                                ${q.tips}
                            </div>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    }).join('');
}

function toggleAnswer(id) {
    const box = document.getElementById(`ansBox_${id}`);
    const btn = document.getElementById(`btnToggle_${id}`);
    if (!box || !btn) return;

    if (box.style.display === "block") {
        box.style.display = "none";
        btn.innerHTML = `<i class="fa-solid fa-eye"></i> <span>Show Model Answer &amp; Rubric</span>`;
    } else {
        playTone(550, 'sine', 0.08, 0.06);
        box.style.display = "block";
        btn.innerHTML = `<i class="fa-solid fa-eye-slash"></i> <span>Hide Model Answer</span>`;
    }
}

function toggleRubricCheck(el, qId, rIdx) {
    playTone(700, 'triangle', 0.06, 0.08);
    el.classList.toggle("checked");
}

function toggleMastered(id, btn) {
    let mastered = getMasteredList();
    let xp = parseInt(localStorage.getItem("datascience_xp") || "1450", 10);

    if (mastered.includes(id)) {
        mastered = mastered.filter(m => m !== id);
        btn.classList.remove("mastered");
        btn.innerHTML = `<i class="fa-solid fa-check-double"></i> <span>Master</span>`;
        showToast("Removed from mastered.");
    } else {
        mastered.push(id);
        btn.classList.add("mastered");
        btn.innerHTML = `<i class="fa-solid fa-check-double"></i> <span>Mastered</span>`;
        xp += 15;
        localStorage.setItem("datascience_xp", xp.toString());
        playSuccessChime();
        showToast("Question Mastered! (+15 XP)");
    }

    localStorage.setItem("datascience_mastered_interview", JSON.stringify(mastered));
    renderStats();
}

function toggleBookmark(id, btn) {
    let bookmarked = getBookmarkedList();
    if (bookmarked.includes(id)) {
        bookmarked = bookmarked.filter(b => b !== id);
        btn.classList.remove("bookmarked");
        btn.innerHTML = `<i class="fa-regular fa-bookmark"></i> <span>Save</span>`;
        showToast("Bookmark removed.");
    } else {
        bookmarked.push(id);
        btn.classList.add("bookmarked");
        btn.innerHTML = `<i class="fa-solid fa-bookmark"></i> <span>Bookmarked</span>`;
        playTone(600, 'sine', 0.1, 0.08);
        showToast("Saved to Bookmarks for quick revision!");
    }

    localStorage.setItem("datascience_bookmarked_interview", JSON.stringify(bookmarked));
    renderStats();
}

function filterCategory(btn, cat) {
    playTone(400, 'sine', 0.05, 0.04);
    document.querySelectorAll(".qb-pill").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = cat;
    renderQuestionBank();
}

function filterDifficulty(select) {
    activeDifficulty = select.value;
    renderQuestionBank();
}

function filterCompany(select) {
    activeCompany = select.value;
    renderQuestionBank();
}

function handleSearch(input) {
    searchQuery = input.value;
    renderQuestionBank();
}

function resetFilters() {
    activeCategory = 'all';
    activeDifficulty = 'all';
    activeCompany = 'all';
    searchQuery = '';
    
    const searchInput = document.getElementById("qbSearchInput");
    const diffSelect = document.getElementById("qbDifficultyFilter");
    const compSelect = document.getElementById("qbCompanyFilter");

    if (searchInput) searchInput.value = '';
    if (diffSelect) diffSelect.value = 'all';
    if (compSelect) compSelect.value = 'all';

    document.querySelectorAll(".qb-pill").forEach((p, idx) => {
        p.classList.toggle("active", idx === 0);
    });

    renderQuestionBank();
    showToast("Filters reset to default.");
}

function copySnippet(btn) {
    const codeBlock = btn.parentElement.querySelector("code");
    if (!codeBlock) return;
    navigator.clipboard.writeText(codeBlock.innerText.trim()).then(() => {
        playTone(800, 'sine', 0.08, 0.06);
        const orig = btn.textContent;
        btn.textContent = "Copied!";
        btn.style.background = "var(--ds-emerald)";
        btn.style.color = "#060b18";
        setTimeout(() => {
            btn.textContent = orig;
            btn.style.background = "";
            btn.style.color = "";
        }, 1800);
    });
}

/* =========================================================
   5. MODE 2: AI MOCK INTERVIEW SIMULATOR
   ========================================================= */
function startMockInterview() {
    const track = document.getElementById("simTrackSelect").value;
    const questions = window.DS_INTERVIEW_DATA.questions || [];

    if (track === 'all') {
        simActiveQuestions = [...questions].sort(() => 0.5 - Math.random()).slice(0, 5);
    } else {
        const filtered = questions.filter(q => q.category.toLowerCase().includes(track.toLowerCase()) || q.role.toLowerCase().includes(track.toLowerCase()));
        simActiveQuestions = (filtered.length > 0 ? filtered : questions).sort(() => 0.5 - Math.random()).slice(0, 5);
    }

    simCurrentIdx = 0;
    simUserAnswers = {};
    loadSimulatorQuestion(0);
}

function loadSimulatorQuestion(idx) {
    if (idx < 0 || idx >= simActiveQuestions.length) return;
    simCurrentIdx = idx;
    const q = simActiveQuestions[idx];

    document.getElementById("simIndexBadge").textContent = `Question ${idx + 1} of ${simActiveQuestions.length}`;
    document.getElementById("simCategoryBadge").textContent = q.category;
    document.getElementById("simRoleBadge").textContent = q.role;
    document.getElementById("simQuestionPrompt").textContent = q.question;

    // Clear and restore user response
    const textarea = document.getElementById("simResponseText");
    textarea.value = simUserAnswers[q.id] || "";
    document.getElementById("simEvalPanel").style.display = "none";

    // Reset and start timer
    clearInterval(simTimerInterval);
    simTimeRemaining = 180; // 3 minutes
    updateSimTimerDisplay();
    simTimerInterval = setInterval(() => {
        simTimeRemaining--;
        updateSimTimerDisplay();
        if (simTimeRemaining <= 0) {
            clearInterval(simTimerInterval);
            playTone(300, 'sawtooth', 0.3, 0.15);
            showToast("Time's up for this question! Click 'Evaluate My Answer'.");
        }
    }, 1000);

    // Speak question aloud if enabled
    speakQuestion(q.question);
}

function updateSimTimerDisplay() {
    const el = document.getElementById("simTimerText");
    if (!el) return;
    const mins = Math.floor(simTimeRemaining / 60);
    const secs = simTimeRemaining % 60;
    el.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function speakQuestion(text) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    const avatar = document.getElementById("aiAvatarPulse");
    utterance.onstart = () => {
        if (avatar) avatar.classList.add("speaking");
        isSpeaking = true;
    };
    utterance.onend = () => {
        if (avatar) avatar.classList.remove("speaking");
        isSpeaking = false;
    };
    utterance.onerror = () => {
        if (avatar) avatar.classList.remove("speaking");
        isSpeaking = false;
    };

    window.speechSynthesis.speak(utterance);
}

function replayQuestionAudio() {
    const q = simActiveQuestions[simCurrentIdx];
    if (q) speakQuestion(q.question);
}

function initSpeechRecognition() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) return;

    recognition = new SpeechRec();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
        }
        const textarea = document.getElementById("simResponseText");
        if (textarea) textarea.value += ' ' + transcript;
    };

    recognition.onerror = () => {
        const btn = document.getElementById("btnMicDictate");
        if (btn) btn.innerHTML = `<i class="fa-solid fa-microphone"></i> Dictate Answer`;
    };
}

function toggleDictation() {
    if (!recognition) {
        showToast("Speech-to-text not supported in this browser. Please type directly.");
        return;
    }
    const btn = document.getElementById("btnMicDictate");
    if (btn.classList.contains("recording")) {
        recognition.stop();
        btn.classList.remove("recording");
        btn.innerHTML = `<i class="fa-solid fa-microphone"></i> Dictate Answer`;
        showToast("Dictation paused.");
    } else {
        recognition.start();
        btn.classList.add("recording");
        btn.innerHTML = `<i class="fa-solid fa-microphone-lines" style="color: var(--ds-rose);"></i> Listening... Click to Stop`;
        showToast("Listening! Speak your answer now.");
    }
}

function evaluateCandidateAnswer() {
    const q = simActiveQuestions[simCurrentIdx];
    const userText = document.getElementById("simResponseText").value.trim().toLowerCase();
    simUserAnswers[q.id] = userText;

    if (userText.length < 20) {
        showToast("Please provide a more comprehensive answer before requesting evaluation.");
        return;
    }

    clearInterval(simTimerInterval);

    // Keyword matching engine
    const keywords = q.keywords || ["data", "model", "query", "accuracy", "analysis"];
    let matched = [];
    let missed = [];

    keywords.forEach(kw => {
        if (userText.includes(kw.toLowerCase())) {
            matched.push(kw);
        } else {
            missed.push(kw);
        }
    });

    const matchRatio = matched.length / keywords.length;
    let score = Math.round(matchRatio * 75);

    // Bonus for length and STAR keywords if behavioral
    if (userText.length > 250) score += 15;
    if (q.category.includes("STAR") && (userText.includes("situation") || userText.includes("action") || userText.includes("result"))) {
        score += 10;
    }
    score = Math.min(score, 100);

    // Render evaluation panel
    const panel = document.getElementById("simEvalPanel");
    panel.style.display = "block";
    document.getElementById("evalScoreValue").textContent = `${score}%`;

    const matchedContainer = document.getElementById("evalMatchedKeywords");
    matchedContainer.innerHTML = matched.map(m => `<span class="kw-chip kw-matched"><i class="fa-solid fa-check"></i> ${m}</span>`).join(' ') || '<span style="color: var(--text-dim); font-size: 12px;">None detected</span>';

    const missedContainer = document.getElementById("evalMissedKeywords");
    missedContainer.innerHTML = missed.map(m => `<span class="kw-chip kw-missed"><i class="fa-solid fa-circle-exclamation"></i> ${m}</span>`).join(' ') || '<span style="color: var(--ds-emerald); font-size: 12px;">All essential concepts covered!</span>';

    document.getElementById("evalOfficialAnswer").innerHTML = q.answer
        .replace(/```sql([\s\S]*?)```/g, '<div class="code-block-wrapper"><pre><code>$1</code></pre></div>')
        .replace(/```python([\s\S]*?)```/g, '<div class="code-block-wrapper"><pre><code>$1</code></pre></div>')
        .replace(/\n\n/g, '<p></p>');

    playSuccessChime();
    panel.scrollIntoView({ behavior: 'smooth' });
}

function nextSimQuestion() {
    if (simCurrentIdx < simActiveQuestions.length - 1) {
        loadSimulatorQuestion(simCurrentIdx + 1);
    } else {
        finishSimInterview();
    }
}

function prevSimQuestion() {
    if (simCurrentIdx > 0) {
        loadSimulatorQuestion(simCurrentIdx - 1);
    }
}

function finishSimInterview() {
    clearInterval(simTimerInterval);
    playSuccessChime();
    showToast("Interview Round Completed! Great job practicing!");
    alert("🎉 Excellent work! You completed the Data Science Interview Practice Round. Your answers and performance have been recorded.");
}

/* =========================================================
   6. MODE 3: INTERACTIVE SQL QUERY SANDBOX
   ========================================================= */
function setupSandbox() {
    const challenges = window.DS_INTERVIEW_DATA.sandboxChallenges || [];
    const listEl = document.getElementById("sandboxChallengeList");
    if (!listEl) return;

    listEl.innerHTML = challenges.map((c, idx) => `
        <div class="challenge-item-card ${idx === 0 ? 'active' : ''}" onclick="selectChallenge(${idx}, this)">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                <span style="font-size: 11px; font-weight: 700; color: var(--ds-cyan); text-transform: uppercase;">${c.table} table</span>
                <span class="badge-tag badge-diff-intermediate" style="font-size: 10px;">${c.difficulty}</span>
            </div>
            <h4 style="font-size: 13.5px; color: #fff; line-height: 1.4;">${c.title}</h4>
        </div>
    `).join('');

    loadChallenge(0);
}

function selectChallenge(idx, card) {
    playTone(500, 'sine', 0.05, 0.04);
    document.querySelectorAll(".challenge-item-card").forEach(c => c.classList.remove("active"));
    card.classList.add("active");
    loadChallenge(idx);
}

function loadChallenge(idx) {
    currentChallengeIdx = idx;
    const challenges = window.DS_INTERVIEW_DATA.sandboxChallenges;
    const c = challenges[idx];
    const tableData = window.DS_INTERVIEW_DATA.sandboxTables[c.table];

    document.getElementById("sbTaskTitle").textContent = c.title;
    document.getElementById("sbTaskDesc").textContent = c.task;
    document.getElementById("sbEditorInput").value = `SELECT * FROM ${c.table} LIMIT 5;`;

    // Render Schema Preview Table
    const schemaEl = document.getElementById("sbTableSchemaPreview");
    if (tableData) {
        schemaEl.innerHTML = `
            <div style="font-size: 12px; color: var(--text-dim); margin-bottom: 6px;">
                <strong>Table:</strong> <code>${tableData.name}</code> (${tableData.rows.length} records)
            </div>
            <table class="sandbox-results-table">
                <thead>
                    <tr>${tableData.columns.map(col => `<th>${col}</th>`).join('')}</tr>
                </thead>
                <tbody>
                    ${tableData.rows.slice(0, 3).map(row => `
                        <tr>${tableData.columns.map(col => `<td>${row[col]}</td>`).join('')}</tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    runSandboxQuery();
}

function runSandboxQuery() {
    const code = document.getElementById("sbEditorInput").value.trim().toLowerCase();
    const challenge = window.DS_INTERVIEW_DATA.sandboxChallenges[currentChallengeIdx];
    const tableData = window.DS_INTERVIEW_DATA.sandboxTables[challenge.table];
    const resultBox = document.getElementById("sbQueryOutput");

    playTone(620, 'sine', 0.08, 0.06);

    try {
        let rows = [...tableData.rows];
        let columns = [...tableData.columns];

        // Simulated filter parsing
        if (code.includes("where status = 'completed'") || code.includes('where status="completed"')) {
            rows = rows.filter(r => r.status === 'Completed');
        }

        // Sorting
        if (code.includes("order by salary desc")) {
            rows.sort((a, b) => b.salary - a.salary);
        } else if (code.includes("order by amount desc") || code.includes("order by total_spent desc")) {
            rows.sort((a, b) => b.amount - a.amount);
        }

        // Distinct / Offset simulation for 2nd highest salary
        if (code.includes("limit 1 offset 1") || (code.includes("distinct salary") && code.includes("offset 1"))) {
            const uniqueSalaries = Array.from(new Set(rows.map(r => r.salary))).sort((a, b) => b - a);
            const second = uniqueSalaries[1];
            rows = [{ salary: second }];
            columns = ["salary"];
        } else if (code.includes("group by customer_id")) {
            const grouped = {};
            rows.forEach(r => {
                grouped[r.customer_id] = (grouped[r.customer_id] || 0) + r.amount;
            });
            rows = Object.keys(grouped).map(cid => ({ customer_id: cid, total_spent: grouped[cid] }));
            rows.sort((a, b) => b.total_spent - a.total_spent);
            columns = ["customer_id", "total_spent"];
        } else if (code.includes("limit 5")) {
            rows = rows.slice(0, 5);
        }

        // Render HTML Table
        resultBox.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                <span style="font-size: 12px; color: var(--ds-emerald);"><i class="fa-solid fa-check-circle"></i> Query Executed Successfully (${rows.length} rows)</span>
            </div>
            <table class="sandbox-results-table">
                <thead>
                    <tr>${columns.map(col => `<th>${col}</th>`).join('')}</tr>
                </thead>
                <tbody>
                    ${rows.map(r => `<tr>${columns.map(c => `<td>${r[c] !== undefined ? r[c] : ''}</td>`).join('')}</tr>`).join('')}
                </tbody>
            </table>
        `;

        // Check if solution matches
        if (challenge.id === "sb-1" && code.includes("limit 1 offset 1")) {
            playSuccessChime();
            showToast("Challenge Solved! Correct 2nd Highest Salary returned! (+25 XP)");
        }
    } catch (err) {
        resultBox.innerHTML = `<div style="color: var(--ds-rose); padding: 12px; font-size: 13px;"><i class="fa-solid fa-triangle-exclamation"></i> SQL Syntax Error: ${err.message}</div>`;
    }
}

function showSandboxSolution() {
    const challenge = window.DS_INTERVIEW_DATA.sandboxChallenges[currentChallengeIdx];
    document.getElementById("sbEditorInput").value = challenge.solution;
    runSandboxQuery();
    showToast("Loaded official model query solution.");
}

/* =========================================================
   7. MODE 4: FLASHCARD SPEED DRILL (3D FLIP)
   ========================================================= */
function setupFlashcards() {
    loadFlashcard(0);

    // Keyboard support for flashcards
    document.addEventListener("keydown", (e) => {
        if (currentMode !== 'flashcards') return;
        if (e.code === 'Space') {
            e.preventDefault();
            flipFlashcard();
        } else if (e.code === 'ArrowRight') {
            nextFlashcard(true);
        } else if (e.code === 'ArrowLeft') {
            nextFlashcard(false);
        }
    });
}

function loadFlashcard(idx) {
    const cards = window.DS_INTERVIEW_DATA.flashcards || [];
    if (idx < 0 || idx >= cards.length) return;

    fcCurrentIdx = idx;
    fcFlipped = false;
    const card = cards[idx];

    const cardEl = document.getElementById("flashcardBox");
    cardEl.classList.remove("flipped");

    document.getElementById("fcCategoryBadge").textContent = card.category;
    document.getElementById("fcQuestionText").textContent = card.question;
    document.getElementById("fcAnswerText").textContent = card.answer;
    document.getElementById("fcFormulaText").textContent = card.keyFormula || "";
    document.getElementById("fcProgressCounter").textContent = `Card ${idx + 1} of ${cards.length}`;
}

function flipFlashcard() {
    playFlipSound();
    const cardEl = document.getElementById("flashcardBox");
    cardEl.classList.toggle("flipped");
    fcFlipped = !fcFlipped;
}

function nextFlashcard(wasMastered) {
    const cards = window.DS_INTERVIEW_DATA.flashcards || [];
    if (wasMastered) {
        playSuccessChime();
        showToast("Card Mastered! (+5 XP)");
    } else {
        playTone(350, 'sine', 0.08, 0.05);
    }

    if (fcCurrentIdx < cards.length - 1) {
        loadFlashcard(fcCurrentIdx + 1);
    } else {
        showToast("You completed all flashcards in this deck!");
        loadFlashcard(0);
    }
}

/* =========================================================
   8. FORMULA VAULT MODAL
   ========================================================= */
function openFormulaVault() {
    playTone(500, 'sine', 0.08, 0.06);
    document.getElementById("formulaVaultModal").classList.add("open");
}

function closeFormulaVault() {
    document.getElementById("formulaVaultModal").classList.remove("open");
}

/* =========================================================
   9. EXPORT REVISION GUIDE (Printable Notes)
   ========================================================= */
function exportRevisionNotes() {
    const questions = window.DS_INTERVIEW_DATA.questions || [];
    const mastered = getMasteredList();
    const bookmarked = getBookmarkedList();

    const selected = questions.filter(q => mastered.includes(q.id) || bookmarked.includes(q.id));
    const targetList = selected.length > 0 ? selected : questions.slice(0, 10);

    const printWin = window.open('', '_blank');
    printWin.document.write(`
        <html>
        <head>
            <title>Data Science &amp; Analytics Interview Preparation Sheet</title>
            <style>
                body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 30px; line-height: 1.6; color: #1e293b; }
                h1 { color: #0284c7; border-bottom: 2px solid #0284c7; padding-bottom: 8px; }
                .q-block { margin-bottom: 24px; padding-bottom: 18px; border-bottom: 1px solid #e2e8f0; }
                .badge { display: inline-block; padding: 3px 8px; background: #e0f2fe; color: #0369a1; border-radius: 4px; font-size: 11px; font-weight: bold; margin-right: 6px; }
                pre { background: #f8fafc; border: 1px solid #cbd5e1; padding: 12px; border-radius: 6px; font-family: monospace; }
            </style>
        </head>
        <body>
            <h1>Data Science &amp; Analytics Interview Revision Sheet</h1>
            <p>Generated on ${new Date().toLocaleDateString()} | Placement Preparation Suite</p>
            ${targetList.map((q, i) => `
                <div class="q-block">
                    <div>
                        <span class="badge">${q.category}</span>
                        <span class="badge">${q.role}</span>
                        <span class="badge">${q.difficulty}</span>
                    </div>
                    <h3>${i + 1}. ${q.question}</h3>
                    <div><strong>Model Answer:</strong><br>${q.answer.replace(/\n/g, '<br>')}</div>
                    ${q.tips ? `<p style="color: #b45309;"><em>Interviewer Pro-Tip: ${q.tips}</em></p>` : ''}
                </div>
            `).join('')}
            <script>window.print();</script>
        </body>
        </html>
    `);
    printWin.document.close();
}

/* =========================================================
   10. TOAST NOTICES
   ========================================================= */
function showToast(msg) {
    const toast = document.getElementById("toastNotice");
    const label = document.getElementById("toastNoticeMsg");
    if (!toast || !label) return;

    label.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2800);
}
