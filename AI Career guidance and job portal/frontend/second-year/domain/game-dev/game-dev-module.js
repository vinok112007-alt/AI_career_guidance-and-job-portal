/* =====================================================
   GAME DEV & AR/VR - DEDICATED MODULE STUDY WEBPAGE CONTROLLER
===================================================== */

const STORAGE_KEY = "gamedev_progress";
let currentModule = null;

document.addEventListener("DOMContentLoaded", () => {
    initModulePage();
    setupTabSwitching();
});

function getProgress() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : {
            completedModules: [],
            solvedCoding: 0,
            testsTaken: 0,
            projectsBuilt: 0
        };
    } catch (e) {
        return { completedModules: [], solvedCoding: 0, testsTaken: 0, projectsBuilt: 0 };
    }
}

function saveProgress(data) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        updateCompletionState();
    } catch (e) {
        console.warn("Storage error", e);
    }
}

function initModulePage() {
    if (typeof gameDevModules === "undefined" || gameDevModules.length === 0) {
        console.error("gameDevModules not found!");
        return;
    }

    const params = new URLSearchParams(window.location.search);
    let modId = parseInt(params.get("id") || params.get("mod") || "1", 10);
    if (isNaN(modId) || modId < 1 || modId > gameDevModules.length) {
        modId = 1;
    }

    currentModule = gameDevModules.find(m => m.id === modId) || gameDevModules[0];
    renderModuleDetails(currentModule);
    updateCompletionState();
}

function renderModuleDetails(mod) {
    document.title = `${mod.title} | Game Dev & AR/VR Mastery`;

    // Topbar
    document.getElementById("topbarStageEyebrow").textContent = `MODULE ${String(mod.id).padStart(2, '0')} OF 12 • ${mod.badge.toUpperCase()}`;
    document.getElementById("topbarModuleTitle").textContent = mod.title;

    // Hero Banner
    document.getElementById("heroStagePill").innerHTML = `<i class="${mod.icon}"></i> Module ${mod.id} of 12`;
    document.getElementById("heroModuleTitle").textContent = mod.title;
    document.getElementById("heroModuleDesc").textContent = mod.description;
    document.getElementById("heroMetaBadge").innerHTML = `<i class="fa-solid fa-layer-group"></i> ${mod.badge}`;
    document.getElementById("heroMetaLevel").innerHTML = `<i class="fa-solid fa-signal"></i> ${mod.level}`;
    document.getElementById("heroMetaDuration").innerHTML = `<i class="fa-solid fa-clock"></i> ${mod.duration}`;
    document.getElementById("heroIconVisual").innerHTML = `<i class="${mod.icon}"></i>`;

    // Tab 1: Concepts
    const conceptContainer = document.getElementById("conceptTabContent");
    if (conceptContainer) {
        conceptContainer.innerHTML = `
            <h3>${mod.title} — Comprehensive Architecture & Concept Guide</h3>
            <p style="font-size: 16px; color: #cbd5e1; margin-bottom: 20px;">${mod.description}</p>
            <div class="concept-breakdown">${formatMarkdown(mod.conceptDetails)}</div>
        `;
    }

    // Tab 2: Code
    const codePre = document.getElementById("codeBlockDisplay");
    if (codePre) {
        codePre.textContent = mod.codeSnippet || "// Code sample coming soon for this module.";
    }

    // Tab 3: Quiz
    const quizContainer = document.getElementById("quizTabContent");
    if (quizContainer) {
        if (mod.quiz && mod.quiz.length > 0) {
            quizContainer.innerHTML = mod.quiz.map((q, qIndex) => `
                <div class="quiz-card" id="quiz-card-${qIndex}">
                    <div class="quiz-q-title">Question ${qIndex + 1}: ${escapeHTML(q.q)}</div>
                    <div class="quiz-options-grid">
                        ${q.options.map((opt, optIndex) => `
                            <button class="quiz-btn-opt" onclick="checkQuizAnswer(${qIndex}, ${optIndex}, ${q.answer}, this)">
                                <strong style="width: 22px; font-weight: 800;">${String.fromCharCode(65 + optIndex)}.</strong>
                                <span>${escapeHTML(opt)}</span>
                            </button>
                        `).join("")}
                    </div>
                    <div class="quiz-feedback-box" id="quiz-fb-${qIndex}"></div>
                </div>
            `).join("");
        } else {
            quizContainer.innerHTML = `<p style="color: var(--text-dim);">Practice questions are currently being loaded.</p>`;
        }
    }

    // Tab 4: Notes
    const notesPre = document.getElementById("notesPreDisplay");
    if (notesPre) {
        notesPre.textContent = mod.cheatsheetNotes || "No notes available.";
    }

    // Tab 5: Resources
    const resGrid = document.getElementById("resourcesGrid");
    if (resGrid) {
        if (mod.resources && mod.resources.length > 0) {
            resGrid.innerHTML = mod.resources.map(res => `
                <a href="${res.url}" target="_blank" class="resource-card-item">
                    <div style="display: flex; align-items: center; gap: 14px;">
                        <div style="width: 44px; height: 44px; border-radius: 10px; background: rgba(255,255,255,0.05); display: grid; place-items: center; font-size: 20px; color: ${res.type === 'video' ? '#ef4444' : 'var(--neon-blue)'};">
                            <i class="${res.type === 'video' ? 'fa-brands fa-youtube' : 'fa-solid fa-book'}"></i>
                        </div>
                        <div>
                            <div style="font-size: 14px; font-weight: 700; color: #fff;">${escapeHTML(res.title)}</div>
                            <div style="font-size: 11.5px; color: var(--neon-cyan); text-transform: uppercase;">${res.type === 'video' ? 'YouTube Masterclass' : 'Official Documentation'}</div>
                        </div>
                    </div>
                    <i class="fa-solid fa-arrow-up-right-from-square" style="color: var(--text-dim); font-size: 13px;"></i>
                </a>
            `).join("");
        }
    }

    // Prev / Next Navigation buttons
    const prevBtn = document.getElementById("prevModBtn");
    const nextBtn = document.getElementById("nextModBtn");

    if (mod.id > 1) {
        prevBtn.style.visibility = "visible";
        prevBtn.href = `game-dev-module.html?id=${mod.id - 1}`;
    } else {
        prevBtn.style.visibility = "hidden";
    }

    if (mod.id < gameDevModules.length) {
        nextBtn.style.visibility = "visible";
        nextBtn.href = `game-dev-module.html?id=${mod.id + 1}`;
    } else {
        nextBtn.style.visibility = "hidden";
    }
}

function setupTabSwitching() {
    document.querySelectorAll(".study-tab-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".study-tab-btn").forEach(b => b.classList.remove("active"));
            document.querySelectorAll(".study-tab-panel").forEach(p => p.classList.remove("active"));

            btn.classList.add("active");
            const tabName = btn.dataset.tab;
            const targetPane = document.getElementById(`tabPane-${tabName}`);
            if (targetPane) targetPane.classList.add("active");
        });
    });
}

function checkQuizAnswer(qIndex, selectedIndex, correctIndex, buttonEl) {
    const parent = document.getElementById(`quiz-card-${qIndex}`);
    if (!parent) return;

    const allButtons = parent.querySelectorAll(".quiz-btn-opt");
    allButtons.forEach(btn => btn.disabled = true);

    const feedback = document.getElementById(`quiz-fb-${qIndex}`);

    if (selectedIndex === correctIndex) {
        buttonEl.classList.add("correct");
        if (feedback) {
            feedback.style.display = "block";
            feedback.style.color = "var(--neon-green)";
            feedback.innerHTML = `<strong><i class="fa-solid fa-check"></i> Correct!</strong> Great job!`;
        }
    } else {
        buttonEl.classList.add("wrong");
        allButtons[correctIndex].classList.add("correct");
        if (feedback) {
            feedback.style.display = "block";
            feedback.style.color = "#f87171";
            feedback.innerHTML = `<strong><i class="fa-solid fa-xmark"></i> Incorrect.</strong> The correct answer is highlighted in green above.`;
        }
    }
}

function toggleModuleCompletion() {
    if (!currentModule) return;
    const progress = getProgress();
    const index = progress.completedModules.indexOf(currentModule.id);

    if (index > -1) {
        progress.completedModules.splice(index, 1);
    } else {
        progress.completedModules.push(currentModule.id);
        if (typeof confetti === "function") {
            confetti({ particleCount: 70, spread: 70, origin: { y: 0.6 } });
        }
    }

    saveProgress(progress);
}

function updateCompletionState() {
    if (!currentModule) return;
    const progress = getProgress();
    const isCompleted = progress.completedModules.includes(currentModule.id);

    const completeBtn = document.getElementById("completeModuleBtn");
    if (completeBtn) {
        completeBtn.className = `btn-complete-mod ${isCompleted ? 'is-completed' : ''}`;
        completeBtn.innerHTML = isCompleted 
            ? `<i class="fa-solid fa-circle-check"></i> Completed!` 
            : `<i class="fa-solid fa-check"></i> Mark Module as Completed`;
    }

    // Update progress capsule
    const totalModules = (typeof gameDevModules !== "undefined") ? gameDevModules.length : 12;
    const completedCount = progress.completedModules.length;
    const overallPct = Math.round((completedCount / totalModules) * 100);

    const progBar = document.getElementById("topbarProgressBar");
    if (progBar) progBar.style.width = `${overallPct}%`;

    const progPct = document.getElementById("topbarProgressPercent");
    if (progPct) progPct.textContent = `${completedCount} / ${totalModules} (${overallPct}%)`;
}

function downloadCurrentNotes() {
    if (!currentModule) return;
    const title = currentModule.title.replace(/[^a-zA-Z0-9]/g, "_");
    const content = `${currentModule.title} - Notes & Cheatsheet\n` +
                    `==================================================\n\n` +
                    `DESCRIPTION:\n${currentModule.description}\n\n` +
                    `KEY REVISION FORMULAS & NOTES:\n` +
                    `${currentModule.cheatsheetNotes}\n\n` +
                    `OFFICIAL RESOURCES:\n` +
                    (currentModule.resources ? currentModule.resources.map(r => `- ${r.title}: ${r.url}`).join("\n") : "");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${title}_Cheatsheet.txt`;
    a.click();
    URL.revokeObjectURL(url);
}

function copyModuleCode() {
    const code = document.getElementById("codeBlockDisplay");
    if (code) {
        navigator.clipboard.writeText(code.textContent).then(() => {
            alert("Code snippet copied to clipboard!");
        });
    }
}

function escapeHTML(str) {
    if (!str) return "";
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function formatMarkdown(text) {
    if (!text) return "";
    return text
        .replace(/### (.*?)\n/g, '<h4 style="color: var(--neon-cyan); margin: 20px 0 8px; font-family: var(--font-heading); font-size: 18px;">$1</h4>')
        .replace(/\*\*(.*?)\*\*/g, '<strong style="color: #fff;">$1</strong>')
        .replace(/- (.*?)\n/g, '<li style="margin-left: 20px; margin-bottom: 6px;">$1</li>');
}
