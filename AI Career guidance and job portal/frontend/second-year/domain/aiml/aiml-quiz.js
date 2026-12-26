/**
 * AIML Assessments & Quizzes Controller
 * Handles module quizzes, interactive test workspace, live submission to backend,
 * and authentic MySQL attempt history.
 */

const _VP_API_ORIGIN = window.location.port === "8000" ? window.location.origin : (["127.0.0.1", "localhost", ""].includes(window.location.hostname) ? "http://127.0.0.1:8000" : "https://ai-career-guidance-and-job-portal-1.onrender.com");
const API_BASE_URL = `${_VP_API_ORIGIN}/api/aiml`;

let currentFilterStage = "all";
let activeModuleId = null;
let activeQuizData = null;
let currentQuestionIndex = 0;
let userAnswers = {};
let quizStartTime = null;

document.addEventListener("DOMContentLoaded", () => {
    initQuizzesGrid();
    loadStudentQuizHistory();

    // Check if URL specifies a module quiz directly: ?id=1
    const params = new URLSearchParams(window.location.search);
    const modId = params.get("id");
    if (modId) {
        startQuiz(parseInt(modId));
    }
});

function getAuthHeaders() {
    const token = localStorage.getItem("token") || localStorage.getItem("access_token");
    const headers = { "Content-Type": "application/json" };
    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }
    return headers;
}

/**
 * Initialize and render the 20 module quiz cards
 */
function initQuizzesGrid() {
    const container = document.getElementById("quizzesGrid");
    if (!container || !window.AIML_CURRICULUM) return;

    container.innerHTML = "";

    const modules = window.AIML_CURRICULUM.modules;
    const filtered = currentFilterStage === "all" 
        ? modules 
        : modules.filter(m => m.stage === parseInt(currentFilterStage));

    filtered.forEach(m => {
        // Collect knowledge checks from all lessons in this module
        let totalQuestions = 0;
        m.lessons.forEach(l => {
            if (l.knowledge_check) totalQuestions += l.knowledge_check.length;
        });
        const qCount = Math.min(totalQuestions, 10);

        const card = document.createElement("div");
        card.className = "quiz-card";
        card.innerHTML = `
            <div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                    <span style="font-size:12px; font-weight:700; color:var(--cyan); background:rgba(0,212,255,0.1); padding:4px 10px; border-radius:10px;">
                        MODULE ${m.id}
                    </span>
                    <span style="font-size:12px; color:var(--text-dim);">Stage ${m.stage}</span>
                </div>
                <h3>${m.title}</h3>
                <p>${m.description}</p>
            </div>
            <div>
                <div class="quiz-meta">
                    <span><i class="fas fa-question-circle"></i> ${qCount} Questions</span>
                    <span><i class="fas fa-clock"></i> ~15 mins</span>
                    <span><i class="fas fa-trophy"></i> Pass: 70%</span>
                </div>
                <button class="btn-start-quiz" onclick="startQuiz(${m.id})">
                    <i class="fas fa-play"></i> Start Assessment
                </button>
            </div>
        `;
        container.appendChild(card);
    });
}

/**
 * Filter quiz cards by stage
 */
function filterByStage(stage) {
    currentFilterStage = stage;
    const buttons = document.querySelectorAll("#stageFilters .filter-btn");
    buttons.forEach(btn => btn.classList.remove("active"));
    
    // Highlight active button
    event.target.classList.add("active");
    initQuizzesGrid();
}

/**
 * Start an assessment for a given module ID
 */
async function startQuiz(moduleId) {
    activeModuleId = moduleId;
    userAnswers = {};
    currentQuestionIndex = 0;
    quizStartTime = new Date();

    const workspace = document.getElementById("testWorkspace");
    const gridSection = document.getElementById("quizzesGridSection");
    const questionScreen = document.getElementById("questionScreen");
    const resultScreen = document.getElementById("resultScreen");

    workspace.style.display = "block";
    gridSection.style.display = "none";
    questionScreen.style.display = "block";
    resultScreen.style.display = "none";

    workspace.scrollIntoView({ behavior: "smooth" });

    // Fetch questions from backend
    try {
        const resp = await fetch(`${API_BASE_URL}/quizzes/${moduleId}`, {
            headers: getAuthHeaders()
        });
        if (resp.ok) {
            activeQuizData = await resp.json();
        } else {
            fallbackQuizData(moduleId);
        }
    } catch (e) {
        fallbackQuizData(moduleId);
    }

    document.getElementById("activeQuizTitle").textContent = `${activeQuizData.module_title} — Assessment`;
    renderCurrentQuestion();
}

/**
 * Fallback to local curriculum dataset if backend call fails or offline
 */
function fallbackQuizData(moduleId) {
    const mod = window.AIML_CURRICULUM.modules.find(m => m.id === moduleId);
    const questions = [];
    if (mod) {
        mod.lessons.forEach(l => {
            if (l.knowledge_check) {
                l.knowledge_check.forEach(qc => {
                    questions.push({
                        id: qc.id,
                        lesson_title: l.title,
                        question: qc.question,
                        options: qc.options,
                        correct_option: qc.correct_option,
                        explanation: qc.explanation
                    });
                });
            }
        });
    }
    activeQuizData = {
        module_id: moduleId,
        module_title: mod ? mod.title : `Module ${moduleId}`,
        questions: questions.slice(0, 10),
        total_questions: Math.min(questions.length, 10)
    };
}

/**
 * Render the current question in the test workspace
 */
function renderCurrentQuestion() {
    if (!activeQuizData || !activeQuizData.questions || activeQuizData.questions.length === 0) {
        document.getElementById("questionText").textContent = "No questions currently configured for this module.";
        document.getElementById("optionsList").innerHTML = "";
        return;
    }

    const q = activeQuizData.questions[currentQuestionIndex];
    const total = activeQuizData.questions.length;

    document.getElementById("questionCounter").textContent = `Question ${currentQuestionIndex + 1} / ${total}`;
    document.getElementById("questionText").textContent = `${currentQuestionIndex + 1}. ${q.question}`;

    const optionsContainer = document.getElementById("optionsList");
    optionsContainer.innerHTML = "";

    const letters = ["A", "B", "C", "D"];
    const chosenIdx = userAnswers[q.id];

    q.options.forEach((optText, idx) => {
        const item = document.createElement("div");
        item.className = "option-item" + (chosenIdx === idx ? " selected" : "");
        item.onclick = () => selectOption(q.id, idx);

        item.innerHTML = `
            <div class="option-indicator">${letters[idx]}</div>
            <div>${optText}</div>
        `;
        optionsContainer.appendChild(item);
    });

    // Update navigation button states
    document.getElementById("prevQBtn").disabled = (currentQuestionIndex === 0);

    const isLast = (currentQuestionIndex === total - 1);
    document.getElementById("nextQBtn").style.display = isLast ? "none" : "inline-flex";
    document.getElementById("submitAssessmentBtn").style.display = isLast ? "inline-flex" : "none";
}

/**
 * Select an option
 */
function selectOption(questionId, optionIndex) {
    userAnswers[questionId] = optionIndex;
    renderCurrentQuestion();
}

/**
 * Navigate between questions
 */
function navigateQuestion(delta) {
    const nextIdx = currentQuestionIndex + delta;
    if (nextIdx >= 0 && nextIdx < activeQuizData.questions.length) {
        currentQuestionIndex = nextIdx;
        renderCurrentQuestion();
    }
}

/**
 * Submit assessment to the backend
 */
async function submitAssessment() {
    const questions = activeQuizData.questions;
    const answeredCount = Object.keys(userAnswers).length;

    if (answeredCount < questions.length) {
        const confirmSubmit = confirm(`You have answered ${answeredCount} of ${questions.length} questions. Do you still want to submit?`);
        if (!confirmSubmit) return;
    }

    const timeTaken = quizStartTime ? Math.round((new Date() - quizStartTime) / 1000) : 60;

    let resultPayload = null;

    try {
        const resp = await fetch(`${API_BASE_URL}/quizzes/${activeModuleId}/submit`, {
            method: "POST",
            headers: getAuthHeaders(),
            body: JSON.stringify({
                answers: userAnswers,
                time_taken_seconds: timeTaken
            })
        });

        if (resp.ok) {
            resultPayload = await resp.json();
        }
    } catch (e) {
        console.warn("Backend submit error, calculating locally:", e);
    }

    // Local calculation if backend is unreachable
    if (!resultPayload) {
        let correct = 0;
        const details = [];
        questions.forEach(q => {
            const chosen = userAnswers[q.id];
            const isCorr = (chosen === q.correct_option);
            if (isCorr) correct++;
            details.push({
                question: q.question,
                is_correct: isCorr,
                chosen_option: chosen !== undefined ? q.options[chosen] : "Not Answered",
                correct_option: q.options[q.correct_option],
                explanation: q.explanation || "Review the corresponding lesson material."
            });
        });
        const pct = Math.round((correct / questions.length) * 100);
        resultPayload = {
            score: correct,
            total_marks: questions.length,
            percentage: pct,
            passed: pct >= 70,
            detailed_results: details
        };
    }

    displayQuizResults(resultPayload);
    loadStudentQuizHistory();
}

/**
 * Display quiz results and review
 */
function displayQuizResults(result) {
    document.getElementById("questionScreen").style.display = "none";
    const resScreen = document.getElementById("resultScreen");
    resScreen.style.display = "block";

    const badge = document.getElementById("resultBadge");
    const heading = document.getElementById("resultHeading");
    const subtext = document.getElementById("resultSubtext");

    if (result.passed) {
        badge.className = "result-badge";
        badge.innerHTML = '<i class="fas fa-trophy"></i>';
        heading.textContent = "Assessment Passed! Outstanding Work!";
        heading.style.color = "#10b981";
        subtext.textContent = "Your score satisfies the 70% proficiency requirement and is saved to your profile.";
    } else {
        badge.className = "result-badge fail";
        badge.innerHTML = '<i class="fas fa-exclamation-triangle"></i>';
        heading.textContent = "Keep Practicing — Needs Revision";
        heading.style.color = "#ef4444";
        subtext.textContent = "You scored below 70%. Review the explanations below and feel free to retake.";
    }

    document.getElementById("finalScore").textContent = result.score;
    document.getElementById("finalTotal").textContent = result.total_marks;
    document.getElementById("finalPercentage").textContent = result.percentage;

    // Render detailed explanations
    const reviewList = document.getElementById("reviewItemsList");
    reviewList.innerHTML = "";

    if (result.detailed_results && result.detailed_results.length > 0) {
        result.detailed_results.forEach((r, idx) => {
            const div = document.createElement("div");
            div.className = `review-item ${r.is_correct ? "correct" : "incorrect"}`;
            div.innerHTML = `
                <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:6px;">
                    <strong style="color:${r.is_correct ? '#10b981' : '#ef4444'};">
                        ${r.is_correct ? '<i class="fas fa-check"></i> Correct' : '<i class="fas fa-times"></i> Incorrect'}
                    </strong>
                    <span style="color:var(--text-dim);">Q${idx + 1}</span>
                </div>
                <div style="font-weight:600; color:#fff; font-size:14px; margin-bottom:8px;">${r.question}</div>
                <div style="font-size:13px; color:var(--text-muted); margin-bottom:4px;">
                    <strong>Your Answer:</strong> ${r.chosen_option !== null ? r.chosen_option : '<em>Not Answered</em>'}
                </div>
                ${!r.is_correct ? `
                    <div style="font-size:13px; color:#10b981; margin-bottom:6px;">
                        <strong>Correct Answer:</strong> ${r.correct_option}
                    </div>
                ` : ''}
                <div class="review-explanation">
                    <i class="fas fa-info-circle" style="color:var(--cyan); margin-right:4px;"></i>
                    <strong>Explanation:</strong> ${r.explanation}
                </div>
            `;
            reviewList.appendChild(div);
        });
    }
}

/**
 * Retake current quiz
 */
function retakeCurrentQuiz() {
    if (activeModuleId) {
        startQuiz(activeModuleId);
    }
}

/**
 * Exit test workspace back to quiz cards
 */
function exitTestWorkspace() {
    document.getElementById("testWorkspace").style.display = "none";
    document.getElementById("quizzesGridSection").style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });
}

/**
 * Load authentic student attempt history from the database
 */
async function loadStudentQuizHistory() {
    const tbody = document.getElementById("historyTableBody");
    if (!tbody) return;

    try {
        const resp = await fetch(`${API_BASE_URL}/dashboard`, {
            headers: getAuthHeaders()
        });

        if (resp.ok) {
            const data = await resp.json();
            const attempts = data.quiz_scores || [];

            if (attempts.length === 0) {
                tbody.innerHTML = `
                    <tr>
                        <td colspan="5" style="text-align: center; color: var(--text-dim); padding: 25px;">
                            No test attempts recorded yet. Choose any module above to begin your first assessment!
                        </td>
                    </tr>
                `;
                return;
            }

            tbody.innerHTML = attempts.map(a => `
                <tr>
                    <td style="font-weight: 600; color: #fff;">${a.test_title || 'Module Quiz'}</td>
                    <td>${a.score} / ${a.total_marks}</td>
                    <td style="font-weight: 700; color: ${a.passed ? '#10b981' : '#ef4444'};">${a.percentage}%</td>
                    <td>
                        <span style="font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 6px; background: ${a.passed ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)'}; color: ${a.passed ? '#10b981' : '#ef4444'};">
                            ${a.passed ? 'PASSED' : 'RETAKE RECOMMENDED'}
                        </span>
                    </td>
                    <td>${a.attempted_at || 'Just now'}</td>
                </tr>
            `).join("");
        }
    } catch (e) {
        console.warn("Could not fetch quiz attempts:", e);
    }
}
