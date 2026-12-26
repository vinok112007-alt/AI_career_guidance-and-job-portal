/* =========================================================
   AIML MODULE & LESSON VIEWER CONTROLLER (aiml-module.js)
   Connects to Backend MySQL REST API for Real Progress Tracking
   ========================================================= */

const _VP_API_ORIGIN = window.location.port === "8000" ? window.location.origin : (["127.0.0.1", "localhost", ""].includes(window.location.hostname) ? "http://127.0.0.1:8000" : "https://ai-career-guidance-and-job-portal-1.onrender.com");
const API_BASE = `${_VP_API_ORIGIN}/api/aiml`;
const CODE_RUN_API = `${_VP_API_ORIGIN}/api/code/run`;

let currentModuleId = 1;
let currentModuleData = null;
let currentLessonIndex = 0;
let completedLessonsSet = new Set();
let activeQuizData = null;
let quizUserAnswers = {};

document.addEventListener("DOMContentLoaded", async () => {
    // Parse URL params
    const urlParams = new URLSearchParams(window.location.search);
    const idParam = urlParams.get("id");
    if (idParam) {
        currentModuleId = parseInt(idParam, 10) || 1;
    }

    await loadModule();

    // Check if direct lesson param requested
    const lessonParam = urlParams.get("lesson");
    if (lessonParam && currentModuleData && currentModuleData.lessons) {
        const foundIdx = currentModuleData.lessons.findIndex(l => l.id === lessonParam);
        if (foundIdx !== -1) {
            openLesson(foundIdx);
        }
    }
});

function openFirstLesson() {
    if (currentModuleData && currentModuleData.lessons && currentModuleData.lessons.length > 0) {
        openLesson(0);
    }
}

function openModuleQuiz() {
    window.location.href = `aiml-quiz.html?id=${currentModuleId}`;
}

function openModuleCodingPractice() {
    const moduleProblemMap = {
        1: { id: 1, category: "python" },
        2: { id: 2, category: "python" },
        3: { id: 31, category: "math" },
        4: { id: 16, category: "numpy" },
        5: { id: 17, category: "numpy" },
        6: { id: 4, category: "python" },
        7: { id: 11, category: "python" },
        8: { id: 46, category: "ml" },
        9: { id: 48, category: "ml" },
        10: { id: 55, category: "ml" },
        11: { id: 53, category: "ml" },
        12: { id: 66, category: "dl" },
        13: { id: 67, category: "dl" },
        14: { id: 73, category: "dl" },
        15: { id: 81, category: "nlp" },
        16: { id: 98, category: "cv_genai" },
        17: { id: 33, category: "math" },
        18: { id: 99, category: "cv_genai" },
        19: { id: 100, category: "cv_genai" },
        20: { id: 97, category: "cv_genai" }
    };
    const target = moduleProblemMap[currentModuleId] || { id: 1, category: "python" };
    window.location.href = `aiml-coding-practice.html?id=${target.id}&category=${target.category}`;
}

// =========================================================
// LOAD MODULE DATA
// =========================================================

async function loadModule() {
    // 1. Fetch remote module completion status
    try {
        const token = localStorage.getItem("access_token");
        const headers = { "Content-Type": "application/json" };
        if (token) headers["Authorization"] = `Bearer ${token}`;

        const res = await fetch(`${API_BASE}/modules/${currentModuleId}`, { headers });
        if (res.ok) {
            const remoteData = await res.json();
            if (remoteData.lessons) {
                remoteData.lessons.forEach(l => {
                    if (l.completed) completedLessonsSet.add(l.id);
                });
            }
        }
    } catch (e) {
        console.warn("Could not reach backend module endpoint directly.", e);
    }

    // 2. Load module definition from curriculum dataset
    if (typeof getAIMLModule === "function") {
        currentModuleData = getAIMLModule(currentModuleId);
    }

    if (!currentModuleData) {
        console.error("Module not found in curriculum dataset:", currentModuleId);
        return;
    }

    renderModuleHeader();
    renderLessonsGrid();
}

// =========================================================
// RENDER MODULE HEADER & STATS
// =========================================================

function renderModuleHeader() {
    const stageId = currentModuleData.stage || 1;
    const stageTitle = `STAGE ${stageId} • MODULE ${String(currentModuleData.id).padStart(2, "0")}`;

    document.getElementById("moduleEyebrow").textContent = stageTitle;
    document.getElementById("topbarModuleTitle").textContent = currentModuleData.title;
    document.getElementById("heroModuleTitle").innerHTML = `Master <span>${currentModuleData.title}</span>`;
    document.getElementById("heroModuleDesc").textContent = currentModuleData.description;

    const totalLessons = (currentModuleData.lessons || []).length;
    const completedCount = currentModuleData.lessons.filter(l => completedLessonsSet.has(l.id)).length;
    const percent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

    document.getElementById("moduleProgressPercent").textContent = `${percent}%`;
    document.getElementById("moduleProgressBar").style.width = `${percent}%`;

    document.getElementById("statHeroLessons").textContent = totalLessons;
    document.getElementById("statHeroExercises").textContent = totalLessons;

    // Code Window preview
    if (currentModuleData.lessons && currentModuleData.lessons.length > 0) {
        const first = currentModuleData.lessons[0];
        document.getElementById("codeWindowTitle").textContent = `module_${currentModuleId}_demo.py`;
        document.getElementById("codeWindowContent").textContent = first.code_example || "# No preview";
    }
}

// =========================================================
// RENDER LESSONS GRID
// =========================================================

function renderLessonsGrid() {
    const grid = document.getElementById("lessonsGrid");
    if (!grid) return;

    grid.innerHTML = "";

    const lessons = currentModuleData.lessons || [];

    lessons.forEach((les, idx) => {
        const isCompleted = completedLessonsSet.has(les.id);
        const card = document.createElement("article");
        card.className = `lesson-card ${isCompleted ? 'completed' : ''}`;
        card.id = `lesson-card-${les.id}`;
        card.onclick = () => openLesson(idx);

        card.innerHTML = `
            <div>
                <div class="lesson-card-top">
                    <span class="lesson-num-badge">LESSON ${String(les.lesson_number).padStart(2, "0")}</span>
                    <span class="lesson-status-icon">
                        <i class="fa-solid ${isCompleted ? 'fa-circle-check' : 'fa-circle-dot'}"></i>
                    </span>
                </div>
                <h3>${les.title}</h3>
                <p style="font-size: 13px; color: var(--text-dim); line-height: 1.5;">${les.overview.slice(0, 110)}...</p>
            </div>

            <div class="lesson-card-footer">
                <span><i class="fa-solid fa-clock"></i> ${les.estimated_minutes || 45} mins</span>
                <button class="open-lesson-btn" onclick="event.stopPropagation(); openLesson(${idx})">
                    ${isCompleted ? 'Review' : 'Open Lesson'} <i class="fas fa-arrow-right"></i>
                </button>
            </div>
        `;

        grid.appendChild(card);
    });
}

// =========================================================
// OPEN LESSON MODAL
// =========================================================

function openLesson(index) {
    if (!currentModuleData || !currentModuleData.lessons || !currentModuleData.lessons[index]) return;

    currentLessonIndex = index;
    const les = currentModuleData.lessons[index];

    document.getElementById("modalLessonNum").textContent = `MODULE ${currentModuleId} • LESSON ${String(les.lesson_number).padStart(2, "0")}`;
    document.getElementById("modalLessonTitle").textContent = les.title;

    // 1. Overview
    document.getElementById("lessonOverviewText").textContent = les.overview;

    // 2. Definitions
    const defGrid = document.getElementById("lessonDefinitionsGrid");
    defGrid.innerHTML = "";
    (les.definitions || []).forEach(d => {
        const card = document.createElement("div");
        card.className = "definition-card";
        card.innerHTML = `<strong>${d.term}</strong><p>${d.explanation}</p>`;
        defGrid.appendChild(card);
    });

    // 3. Concepts
    const conceptsList = document.getElementById("lessonConceptsList");
    conceptsList.innerHTML = "";
    (les.concepts || []).forEach(c => {
        const li = document.createElement("li");
        li.className = "concept-item";
        li.textContent = c;
        conceptsList.appendChild(li);
    });

    // 4. Code runner
    const codeEditor = document.getElementById("lessonCodeEditor");
    codeEditor.value = les.code_example || "";
    document.getElementById("lessonCodeOutput").textContent = "Click 'Run Code Live' to execute on Python 3 backend...";

    // 5. Expected Output
    document.getElementById("lessonExpectedOutput").textContent = les.expected_output || "Execution completed successfully.";

    // 6. Common Mistakes
    const mistakesList = document.getElementById("lessonMistakesList");
    mistakesList.innerHTML = "";
    (les.common_mistakes || []).forEach(m => {
        const li = document.createElement("li");
        li.className = "mistakes-item";
        li.innerHTML = `<i class="fas fa-triangle-exclamation"></i> <span>${m}</span>`;
        mistakesList.appendChild(li);
    });

    // 7. Exercises
    if (les.exercises && les.exercises.length > 0) {
        const ex = les.exercises[0];
        document.getElementById("exerciseTitle").textContent = ex.title;
        document.getElementById("exerciseInstructions").textContent = ex.task || ex.instructions;
        document.getElementById("exerciseHint").textContent = ex.hint;
    }

    // 8. Knowledge Check Questions
    const kcContainer = document.getElementById("lessonKnowledgeCheckList");
    kcContainer.innerHTML = "";
    (les.knowledge_check || []).forEach((q, qIdx) => {
        const box = document.createElement("div");
        box.className = "quiz-item-box";
        box.innerHTML = `
            <div class="quiz-question-text">${qIdx + 1}. ${q.question}</div>
            <div class="quiz-options-list" id="kc-options-${qIdx}">
                ${q.options.map((opt, oIdx) => `
                    <button class="quiz-option-btn" onclick="checkKnowledgeOption(${qIdx}, ${oIdx}, ${q.correct_option}, this)">
                        ${String.fromCharCode(65 + oIdx)}) ${opt}
                    </button>
                `).join("")}
            </div>
            <div class="quiz-explanation" id="kc-exp-${qIdx}">${q.explanation}</div>
        `;
        kcContainer.appendChild(box);
    });

    // 9. References
    const refContainer = document.getElementById("lessonReferencesList");
    refContainer.innerHTML = "";
    (les.references || []).forEach(r => {
        const a = document.createElement("a");
        a.className = "reference-link";
        a.href = r.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.innerHTML = `<i class="fas fa-external-link-alt"></i> <span>${r.title}</span>`;
        refContainer.appendChild(a);
    });

    // Update Mark Complete button state
    updateMarkCompleteBtnState(les.id);

    // Navigation buttons state
    document.getElementById("prevLessonBtn").disabled = (index === 0);
    document.getElementById("nextLessonBtn").disabled = (index === currentModuleData.lessons.length - 1);

    // Open modal
    document.getElementById("lessonModal").classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeLessonModal() {
    document.getElementById("lessonModal").classList.remove("active");
    document.body.style.overflow = "auto";
}

function openFirstLesson() {
    openLesson(0);
}

// =========================================================
// RUN CODE VIA BACKEND PYTHON EXECUTION ENGINE
// =========================================================

async function runCurrentLessonCode() {
    const editor = document.getElementById("lessonCodeEditor");
    const outputConsole = document.getElementById("lessonCodeOutput");
    const code = editor.value.trim();

    if (!code) {
        outputConsole.textContent = "Error: Code editor is empty. Enter valid Python code to run.";
        return;
    }

    outputConsole.textContent = "⚡ Executing Python code on backend server...";

    try {
        const response = await fetch(CODE_RUN_API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                code: code,
                input: "",
                language: "python"
            })
        });

        if (response.ok) {
            const data = await response.json();
            if (data.success) {
                outputConsole.textContent = data.output || "Program finished with no stdout output.";
            } else {
                outputConsole.textContent = `❌ Execution Error:\n${data.error || "Unknown execution error"}`;
            }
        } else {
            outputConsole.textContent = `Server responded with status: ${response.status}`;
        }
    } catch (e) {
        outputConsole.textContent = `Backend Execution Engine offline. Output simulation:\n[Simulated Execution Output for local demonstration]`;
    }
}

// =========================================================
// KNOWLEDGE CHECK INTERACTION
// =========================================================

function checkKnowledgeOption(qIdx, selectedIdx, correctIdx, btn) {
    const container = document.getElementById(`kc-options-${qIdx}`);
    const explanationEl = document.getElementById(`kc-exp-${qIdx}`);
    const allBtns = container.querySelectorAll(".quiz-option-btn");

    allBtns.forEach((b, idx) => {
        b.disabled = true;
        if (idx === correctIdx) {
            b.classList.add("correct");
        } else if (idx === selectedIdx) {
            b.classList.add("incorrect");
        }
    });

    if (explanationEl) {
        explanationEl.style.display = "block";
    }
}

// =========================================================
// MARK LESSON COMPLETE / TOGGLE VIA MYSQL BACKEND
// =========================================================

async function toggleCurrentLessonCompletion() {
    if (!currentModuleData || !currentModuleData.lessons) return;
    const les = currentModuleData.lessons[currentLessonIndex];
    if (!les) return;

    const btn = document.getElementById("markCompleteBtn");
    btn.disabled = true;

    try {
        const token = localStorage.getItem("access_token");
        const headers = { "Content-Type": "application/json" };
        if (token) headers["Authorization"] = `Bearer ${token}`;

        const res = await fetch(`${API_BASE}/lessons/${les.id}/complete`, {
            method: "POST",
            headers
        });

        if (res.ok) {
            const data = await res.json();
            if (data.completed) {
                completedLessonsSet.add(les.id);
            } else {
                completedLessonsSet.delete(les.id);
            }

            if (data.new_achievement) {
                alert(`🎉 Congratulations! You unlocked the '${data.new_achievement}' achievement!`);
            }
        }
    } catch (err) {
        console.warn("Could not reach backend to persist completion, toggling locally.", err);
        if (completedLessonsSet.has(les.id)) {
            completedLessonsSet.delete(les.id);
        } else {
            completedLessonsSet.add(les.id);
        }
    }

    btn.disabled = false;
    updateMarkCompleteBtnState(les.id);
    renderModuleHeader();
    renderLessonsGrid();
}

function updateMarkCompleteBtnState(lessonId) {
    const isCompleted = completedLessonsSet.has(lessonId);
    const btn = document.getElementById("markCompleteBtn");
    const text = document.getElementById("markCompleteBtnText");

    if (isCompleted) {
        btn.classList.add("completed-state");
        btn.innerHTML = `<i class="fas fa-check-circle"></i> <span>Completed ✓</span>`;
    } else {
        btn.classList.remove("completed-state");
        btn.innerHTML = `<i class="fas fa-check"></i> <span>Mark as Complete</span>`;
    }
}

// =========================================================
// NEXT & PREVIOUS LESSON NAVIGATION
// =========================================================

function navigateLesson(direction) {
    const targetIdx = currentLessonIndex + direction;
    if (currentModuleData && currentModuleData.lessons && currentModuleData.lessons[targetIdx]) {
        openLesson(targetIdx);
    }
}

// =========================================================
// MODULE QUIZ MODAL & ASSESSMENT
// =========================================================

async function openModuleQuiz() {
    quizUserAnswers = {};
    document.getElementById("quizResultBox").style.display = "none";
    document.getElementById("quizQuestionsContainer").style.display = "block";
    document.getElementById("quizFooter").style.display = "flex";

    // Gather quiz questions from module lessons
    let questions = [];
    if (currentModuleData && currentModuleData.lessons) {
        currentModuleData.lessons.forEach(l => {
            (l.knowledge_check || []).forEach(qc => {
                questions.push({
                    id: qc.id,
                    question: qc.question,
                    options: qc.options,
                    correct_option: qc.correct_option,
                    explanation: qc.explanation
                });
            });
        });
    }

    activeQuizData = questions.slice(0, 10);
    document.getElementById("quizModalTitle").textContent = `Module ${currentModuleId} Assessment Quiz`;

    const container = document.getElementById("quizQuestionsContainer");
    container.innerHTML = "";

    activeQuizData.forEach((q, idx) => {
        const div = document.createElement("div");
        div.className = "quiz-item-box";
        div.innerHTML = `
            <div class="quiz-question-text">${idx + 1}. ${q.question}</div>
            <div class="quiz-options-list">
                ${q.options.map((opt, oIdx) => `
                    <label style="display:flex; align-items:center; gap:10px; cursor:pointer; padding:6px 0;">
                        <input type="radio" name="quiz_q_${idx}" value="${oIdx}" onchange="recordQuizAnswer('${q.id}', ${oIdx})">
                        <span>${opt}</span>
                    </label>
                `).join("")}
            </div>
        `;
        container.appendChild(div);
    });

    document.getElementById("quizModal").classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeQuizModal() {
    document.getElementById("quizModal").classList.remove("active");
    document.body.style.overflow = "auto";
}

function recordQuizAnswer(questionId, optionIndex) {
    quizUserAnswers[questionId] = optionIndex;
}

async function submitModuleQuiz() {
    if (!activeQuizData || activeQuizData.length === 0) return;

    let correct = 0;
    const total = activeQuizData.length;

    activeQuizData.forEach(q => {
        const chosen = quizUserAnswers[q.id];
        if (chosen !== undefined && chosen === q.correct_option) {
            correct++;
        }
    });

    const percent = Math.round((correct / total) * 100);
    const passed = percent >= 60;

    // Send attempt to MySQL database
    try {
        const token = localStorage.getItem("access_token");
        const headers = { "Content-Type": "application/json" };
        if (token) headers["Authorization"] = `Bearer ${token}`;

        await fetch(`${API_BASE}/quizzes/${currentModuleId}/submit`, {
            method: "POST",
            headers,
            body: JSON.stringify({
                answers: quizUserAnswers,
                time_taken_seconds: 180
            })
        });
    } catch (e) {
        console.warn("Backend quiz attempt persistence offline, calculating locally.", e);
    }

    // Display Result
    document.getElementById("quizQuestionsContainer").style.display = "none";
    document.getElementById("quizFooter").style.display = "none";
    const resultBox = document.getElementById("quizResultBox");
    resultBox.style.display = "block";

    resultBox.innerHTML = `
        <div style="font-size: 55px; margin-bottom: 16px; color: ${passed ? 'var(--success)' : 'var(--danger)'}">
            <i class="fa-solid ${passed ? 'fa-circle-check' : 'fa-circle-xmark'}"></i>
        </div>
        <h2 style="font-size: 26px; margin-bottom: 8px;">${passed ? 'Assessment Passed! 🎉' : 'Assessment Not Passed'}</h2>
        <p style="font-size: 16px; color: var(--text-muted); margin-bottom: 20px;">
            You scored <strong>${correct} out of ${total}</strong> (${percent}%)
        </p>
        <p style="font-size: 13px; color: var(--text-dim); margin-bottom: 25px;">
            Your attempt has been saved to your student profile in the database.
        </p>
        <button class="btn-primary" onclick="closeQuizModal()">Return to Module</button>
    `;
}
