/* =====================================================
   GAME DEV & AR/VR - DASHBOARD CONTROLLER
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initProgress();
    renderModules();
    setupSearch();
    setupModalTabs();
    initCyberParticles();
});

// Storage Key
const STORAGE_KEY = "gamedev_progress";

function getProgress() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : {
            completedModules: [],
            solvedCoding: 15,
            testsTaken: 4,
            projectsBuilt: 1,
            displayModulesDone: 7
        };
    } catch (e) {
        return { completedModules: [], solvedCoding: 15, testsTaken: 4, projectsBuilt: 1, displayModulesDone: 7 };
    }
}

function saveProgress(data) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        updateProgressUI();
    } catch (e) {
        console.warn("Storage error", e);
    }
}

function initProgress() {
    updateProgressUI();
}

function updateProgressUI() {
    const progress = getProgress();
    const totalModules = (typeof gameDevModules !== "undefined") ? gameDevModules.length : 12;
    const completedCount = progress.completedModules.length;

    // Read coding solved count from coding storage if available
    let solvedCount = progress.solvedCoding || 0;
    try {
        const codingStorage = localStorage.getItem("gamedev_coding_solved");
        if (codingStorage) {
            solvedCount = JSON.parse(codingStorage).length;
        }
    } catch (e) {}

    // Calculate overall percent
    const moduleWeight = (completedCount / totalModules) * 60;
    const codingWeight = Math.min(30, (solvedCount / 100) * 30);
    const testWeight = Math.min(10, (progress.testsTaken / 5) * 10);
    const totalPercent = Math.min(100, Math.round(moduleWeight + codingWeight + testWeight));

    // Update UI elements
    const percentEls = document.querySelectorAll(".progress-percent-val");
    percentEls.forEach(el => el.textContent = `${totalPercent}%`);

    const ringCircle = document.getElementById("progressRingCircle");
    if (ringCircle) {
        const radius = 38;
        const circumference = 2 * Math.PI * radius;
        const offset = circumference - (totalPercent / 100) * circumference;
        ringCircle.style.strokeDashoffset = offset;
    }

    const displayCompleted = (progress.displayModulesDone !== undefined && progress.completedModules.length === 0)
        ? progress.displayModulesDone 
        : completedCount;

    const modCompEl = document.getElementById("modulesCompletedStat");
    if (modCompEl) modCompEl.textContent = `${displayCompleted} / ${totalModules}`;

    const testsStatEl = document.getElementById("testsTakenStat");
    if (testsStatEl) testsStatEl.textContent = `${progress.testsTaken} / 6`;

    const projStatEl = document.getElementById("projectsBuiltStat");
    if (projStatEl) projStatEl.textContent = `${progress.projectsBuilt} / 3`;

    // Update module card badges
    if (typeof gameDevModules !== "undefined") {
        gameDevModules.forEach(m => {
            const isDone = progress.completedModules.includes(m.id);
            const badge = document.getElementById(`module-progress-${m.id}`);
            if (badge) {
                badge.textContent = isDone ? "100%" : "0%";
                badge.style.color = isDone ? "var(--neon-green)" : "var(--text-dim)";
                const cardEl = badge.closest(".module-card");
                if (cardEl) {
                    const fill = cardEl.querySelector(".mod-fill");
                    if (fill) fill.style.width = isDone ? "100%" : "0%";
                }
            }
        });
    }
}

/* =====================================================
   RENDER MODULE CARDS WITH 3D ARTWORK (MATCHING SCREENSHOT)
===================================================== */
function renderModules(filterText = "") {
    const grid = document.getElementById("modulesGrid");
    if (!grid || typeof gameDevModules === "undefined") return;

    grid.innerHTML = "";
    const progress = getProgress();

    const filtered = gameDevModules.filter(m => {
        const term = filterText.toLowerCase().trim();
        return !term || 
            m.title.toLowerCase().includes(term) || 
            m.subtitle.toLowerCase().includes(term) ||
            m.badge.toLowerCase().includes(term);
    });

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-muted);">
                <i class="fa-solid fa-gamepad" style="font-size: 32px; color: var(--neon-cyan); margin-bottom: 12px;"></i>
                <p>No modules match your search query. Try another keyword!</p>
            </div>
        `;
        return;
    }

    filtered.forEach(m => {
        const isDone = progress.completedModules.includes(m.id);
        const card = document.createElement("div");
        card.className = "module-card";
        card.onclick = () => window.location.href = `game-dev-module.html?id=${m.id}`;

        const artwork = (typeof gameDevArtwork !== "undefined" && (gameDevArtwork[m.slug] || gameDevArtwork[m.id]))
            ? (gameDevArtwork[m.slug] || gameDevArtwork[m.id])
            : `<div style="display:grid; place-items:center; width:100%; height:100%; font-size:40px; color:var(--neon-blue);"><i class="${m.icon}"></i></div>`;

        card.innerHTML = `
            <div class="module-artwork-banner">
                ${artwork}
            </div>
            <div class="module-card-content">
                <h3>${m.title}</h3>
                <p>${m.subtitle}</p>
            </div>
            <div class="module-progress-row">
                <div class="mod-progress-bar-wrap">
                    <div class="mod-track">
                        <div class="mod-fill" style="width: ${isDone ? '100%' : '0%'};"></div>
                    </div>
                    <span class="mod-pct" id="module-progress-${m.id}" style="color: ${isDone ? 'var(--neon-green)' : 'var(--text-dim)'}">
                        ${isDone ? '100%' : '0%'}
                    </span>
                </div>
                <a href="game-dev-module.html?id=${m.id}" class="module-action-btn" title="Open Module Study Page" onclick="event.stopPropagation()">
                    <i class="fa-solid fa-arrow-right"></i>
                </a>
            </div>
        `;

        grid.appendChild(card);
    });
}

/* =====================================================
   SEARCH
===================================================== */
function setupSearch() {
    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            renderModules(e.target.value);
        });
    }
}

/* =====================================================
   MODULE MODAL
===================================================== */
let currentActiveModule = null;

function openModuleModal(moduleId) {
    if (typeof gameDevModules === "undefined") return;
    const module = gameDevModules.find(m => m.id === moduleId);
    if (!module) return;

    currentActiveModule = module;
    const progress = getProgress();
    const isCompleted = progress.completedModules.includes(module.id);

    // Populate modal info
    document.getElementById("modalIcon").className = module.icon;
    document.getElementById("modalTitle").textContent = module.title;
    document.getElementById("modalSubtitle").textContent = module.subtitle;
    document.getElementById("modalBadge").textContent = module.badge;

    // Tab 1: Concepts
    const conceptContainer = document.getElementById("conceptContent");
    if (conceptContainer) {
        conceptContainer.innerHTML = `
            <p>${module.description}</p>
            <div class="concept-breakdown">${formatMarkdown(module.conceptDetails)}</div>
            ${module.codeSnippet ? `
                <h4 style="margin-top: 18px; color: var(--neon-cyan);">Practical Implementation Code:</h4>
                <div class="code-container">
                    <pre><code>${escapeHTML(module.codeSnippet)}</code></pre>
                </div>
            ` : ''}
        `;
    }

    // Tab 2: Quiz
    const quizContainer = document.getElementById("quizContent");
    if (quizContainer) {
        if (module.quiz && module.quiz.length > 0) {
            quizContainer.innerHTML = module.quiz.map((q, qIndex) => `
                <div class="quiz-item-box" id="quiz-box-${qIndex}">
                    <div class="quiz-q-title">Q${qIndex + 1}: ${escapeHTML(q.q)}</div>
                    <div class="quiz-option-list">
                        ${q.options.map((opt, optIndex) => `
                            <button class="quiz-opt-btn" onclick="checkQuizAnswer(${qIndex}, ${optIndex}, ${q.answer}, this)">
                                <strong>${String.fromCharCode(65 + optIndex)}.</strong> ${escapeHTML(opt)}
                            </button>
                        `).join("")}
                    </div>
                    <div class="quiz-feedback" id="quiz-fb-${qIndex}"></div>
                </div>
            `).join("");
        } else {
            quizContainer.innerHTML = `<p style="color: var(--text-muted);">Quiz questions are being updated for this module.</p>`;
        }
    }

    // Tab 3: Notes
    const notesContainer = document.getElementById("notesContent");
    if (notesContainer) {
        notesContainer.innerHTML = `
            <div class="concept-box">
                <h3 style="color: var(--neon-blue); margin-bottom: 12px;">📑 Quick Revision Notes & Cheatsheet</h3>
                <pre style="white-space: pre-wrap; font-family: var(--font-main); line-height: 1.6; color: #cbd5e1;">${escapeHTML(module.cheatsheetNotes)}</pre>
            </div>
        `;
    }

    // Tab 4: Resources
    const resourcesContainer = document.getElementById("resourcesContent");
    if (resourcesContainer) {
        resourcesContainer.innerHTML = `
            <div class="resource-links-list" style="display: flex; flex-direction: column; gap: 12px;">
                ${module.resources.map(res => `
                    <a href="${res.url}" target="_blank" class="resource-pill-btn" style="flex-direction: row; justify-content: space-between; padding: 14px 20px;">
                        <div style="display: flex; align-items: center; gap: 12px;">
                            <i class="${res.type === 'video' ? 'fa-brands fa-youtube' : 'fa-solid fa-book'}" style="color: ${res.type === 'video' ? '#ef4444' : 'var(--neon-blue)'}"></i>
                            <span style="font-size: 14px; font-weight: 700; color: #fff;">${escapeHTML(res.title)}</span>
                        </div>
                        <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 13px; color: var(--text-dim);"></i>
                    </a>
                `).join("")}
            </div>
        `;
    }

    // Completion Button State
    const completeBtn = document.getElementById("completeModuleBtn");
    if (completeBtn) {
        completeBtn.innerHTML = isCompleted ? `<i class="fa-solid fa-circle-check"></i> Completed` : `<i class="fa-solid fa-check"></i> Mark as Completed`;
        completeBtn.style.background = isCompleted ? "var(--neon-green)" : "var(--grad-primary)";
    }

    // Switch to first tab
    switchModalTab("concepts");

    // Show modal
    const overlay = document.getElementById("moduleModalOverlay");
    if (overlay) overlay.classList.add("active");
}

function closeModuleModal() {
    const overlay = document.getElementById("moduleModalOverlay");
    if (overlay) overlay.classList.remove("active");
    currentActiveModule = null;
}

function setupModalTabs() {
    const tabBtns = document.querySelectorAll(".modal-tab-btn");
    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const tabName = btn.dataset.tab;
            switchModalTab(tabName);
        });
    });
}

function switchModalTab(tabName) {
    document.querySelectorAll(".modal-tab-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
    document.querySelectorAll(".tab-pane").forEach(pane => {
        pane.classList.toggle("active", pane.id === `tab-${tabName}`);
    });
}

function checkQuizAnswer(qIndex, selectedIndex, correctIndex, buttonEl) {
    const parent = document.getElementById(`quiz-box-${qIndex}`);
    if (!parent) return;

    const allButtons = parent.querySelectorAll(".quiz-opt-btn");
    allButtons.forEach(btn => btn.disabled = true);

    const feedback = document.getElementById(`quiz-fb-${qIndex}`);

    if (selectedIndex === correctIndex) {
        buttonEl.classList.add("correct");
        if (feedback) {
            feedback.style.display = "block";
            feedback.style.color = "var(--neon-green)";
            feedback.innerHTML = `<strong>Correct!</strong> Great job!`;
        }
    } else {
        buttonEl.classList.add("wrong");
        allButtons[correctIndex].classList.add("correct");
        if (feedback) {
            feedback.style.display = "block";
            feedback.style.color = "#f87171";
            feedback.innerHTML = `<strong>Incorrect.</strong> The correct answer is highlighted above.`;
        }
    }
}

function toggleModuleCompletion() {
    if (!currentActiveModule) return;
    const progress = getProgress();
    const index = progress.completedModules.indexOf(currentActiveModule.id);

    if (index > -1) {
        progress.completedModules.splice(index, 1);
    } else {
        progress.completedModules.push(currentActiveModule.id);
        // Trigger small confetti if library available
        if (typeof confetti === "function") {
            confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
        }
    }

    saveProgress(progress);

    const isCompleted = progress.completedModules.includes(currentActiveModule.id);
    const completeBtn = document.getElementById("completeModuleBtn");
    if (completeBtn) {
        completeBtn.innerHTML = isCompleted ? `<i class="fa-solid fa-circle-check"></i> Completed` : `<i class="fa-solid fa-check"></i> Mark as Completed`;
        completeBtn.style.background = isCompleted ? "var(--neon-green)" : "var(--grad-primary)";
    }
}

function downloadCurrentNotes() {
    if (!currentActiveModule) return;
    const title = currentActiveModule.title.replace(/[^a-zA-Z0-9]/g, "_");
    const content = `${currentActiveModule.title} - Notes & Cheatsheet\n` +
                    `==================================================\n\n` +
                    `${currentActiveModule.description}\n\n` +
                    `KEY CHEATSHEET & FORMULAS:\n` +
                    `${currentActiveModule.cheatsheetNotes}\n\n` +
                    `OFFICIAL RESOURCES:\n` +
                    currentActiveModule.resources.map(r => `- ${r.title}: ${r.url}`).join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${title}_Cheatsheet.txt`;
    a.click();
    URL.revokeObjectURL(url);
}

// Helpers
function escapeHTML(str) {
    if (!str) return "";
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function formatMarkdown(text) {
    if (!text) return "";
    return text
        .replace(/### (.*?)\n/g, '<h4 style="color: var(--neon-cyan); margin: 16px 0 6px;">$1</h4>')
        .replace(/\*\*(.*?)\*\*/g, '<strong style="color: #fff;">$1</strong>')
        .replace(/- (.*?)\n/g, '<li style="margin-left: 18px; margin-bottom: 4px;">$1</li>');
}

/* =====================================================
   REAL THEME TOGGLE CONTROLLER
===================================================== */
const THEME_STORAGE_KEY = "gamedev_portal_theme";

function initTheme() {
    try {
        const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || "dark";
        applyTheme(savedTheme);
    } catch (e) {
        applyTheme("dark");
    }
}

function applyTheme(theme) {
    const isLight = theme === "light";
    document.body.classList.toggle("light-theme", isLight);

    const themeIcon = document.getElementById("themeIcon");
    if (themeIcon) {
        themeIcon.className = isLight ? "fa-solid fa-sun" : "fa-solid fa-moon";
        themeIcon.style.color = isLight ? "#f59e0b" : "#00d2ff";
    }

    const themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) {
        const textSpan = themeBtn.querySelector(".theme-text");
        if (textSpan) {
            textSpan.textContent = isLight ? "Light Mode" : "Cyber Dark";
        }
    }
}

function toggleTheme() {
    const isCurrentlyLight = document.body.classList.contains("light-theme");
    const newTheme = isCurrentlyLight ? "dark" : "light";
    try {
        localStorage.setItem(THEME_STORAGE_KEY, newTheme);
    } catch (e) {}
    applyTheme(newTheme);
}

/* =====================================================
   BACKGROUND FLOATING PARTICLES & CLICK BURST ENGINE
===================================================== */
function initCyberParticles() {
    const canvas = document.getElementById("particlesCanvas");
    if (!canvas) return;
    if (canvas._particlesInitialized) return;
    canvas._particlesInitialized = true;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener("resize", () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const palette = [
        "rgba(0, 210, 255, ",
        "rgba(139, 92, 246, ",
        "rgba(236, 72, 153, ",
        "rgba(56, 189, 248, ",
        "rgba(245, 158, 11, "
    ];

    // Background floating particles
    const particleCount = Math.min(50, Math.floor((width * height) / 25000));
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            radius: Math.random() * 2.2 + 1,
            colorBase: palette[Math.floor(Math.random() * palette.length)],
            alpha: Math.random() * 0.6 + 0.2,
            pulseSpeed: Math.random() * 0.02 + 0.01
        });
    }

    // Dynamic click burst particles
    const burstParticles = [];

    function spawnBurst(x, y) {
        const count = 18;
        for (let i = 0; i < count; i++) {
            const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
            const speed = Math.random() * 4.5 + 2;
            burstParticles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                radius: Math.random() * 3 + 2,
                colorBase: palette[Math.floor(Math.random() * palette.length)],
                alpha: 1,
                decay: Math.random() * 0.03 + 0.025,
                gravity: 0.08
            });
        }
    }

    // Global click listener for sparkle bursts
    document.addEventListener("click", (e) => {
        spawnBurst(e.clientX, e.clientY);
    });

    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, width, height);

        // 1. Draw floating ambient particles & connections
        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0) p.x = width;
            if (p.x > width) p.x = 0;
            if (p.y < 0) p.y = height;
            if (p.y > height) p.y = 0;

            p.alpha += Math.sin(Date.now() * 0.002 + i) * 0.005;
            const safeAlpha = Math.max(0.1, Math.min(0.8, p.alpha));

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = p.colorBase + safeAlpha + ")";
            ctx.shadowBlur = 10;
            ctx.shadowColor = p.colorBase + "0.8)";
            ctx.fill();

            // Connect nearby ambient particles
            for (let j = i + 1; j < particles.length; j++) {
                const p2 = particles[j];
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 100) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    const lineAlpha = (1 - dist / 100) * 0.18;
                    ctx.strokeStyle = p.colorBase + lineAlpha + ")";
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        }

        // 2. Draw click burst particles
        for (let i = burstParticles.length - 1; i >= 0; i--) {
            const bp = burstParticles[i];
            bp.x += bp.vx;
            bp.y += bp.vy;
            bp.vy += bp.gravity;
            bp.vx *= 0.96;
            bp.vy *= 0.96;
            bp.alpha -= bp.decay;
            bp.radius *= 0.97;

            if (bp.alpha <= 0 || bp.radius <= 0.4) {
                burstParticles.splice(i, 1);
                continue;
            }

            ctx.beginPath();
            ctx.arc(bp.x, bp.y, bp.radius, 0, Math.PI * 2);
            ctx.fillStyle = bp.colorBase + bp.alpha + ")";
            ctx.shadowBlur = 12;
            ctx.shadowColor = bp.colorBase + "1)";
            ctx.fill();
        }

        ctx.shadowBlur = 0;
        requestAnimationFrame(animate);
    }

    animate();
}
