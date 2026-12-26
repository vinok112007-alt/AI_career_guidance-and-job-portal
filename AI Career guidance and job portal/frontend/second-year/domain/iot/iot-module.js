/* =========================================================
   DEDICATED IoT MODULE STUDY PAGE CONTROLLER
   ========================================================= */

(() => {
    const contentMap = window.IOT_MODULES_CONTENT;
    if (!contentMap) return;

    const MODULE_ORDER = [
        "embedded-systems",
        "iot-fundamentals",
        "smart-home-systems",
        "iot-cloud-platforms",
        "ai-iot-integration"
    ];

    const STORAGE_MODULES = "iotSmartSystems.modules.v1";
    const STORAGE_LAB_STEPS = "iotSmartSystems.labSteps.v1";
    const STORAGE_THEME = "iotSmartSystems.theme.v1";

    function applyColorTheme(themeName) {
        const allowed = ["cyber", "aurora", "solar", "synthwave", "prism"];
        const chosen = allowed.includes(themeName) ? themeName : "cyber";
        if (chosen === "cyber") {
            document.documentElement.removeAttribute("data-iot-theme");
        } else {
            document.documentElement.setAttribute("data-iot-theme", chosen);
        }
        document.querySelectorAll("[data-theme-btn]").forEach((btn) => {
            btn.classList.toggle("active", btn.dataset.themeBtn === chosen);
        });
        try {
            localStorage.setItem(STORAGE_THEME, chosen);
        } catch { /* ignore */ }
    }

    document.querySelectorAll("[data-theme-btn]").forEach((btn) => {
        btn.addEventListener("click", () => applyColorTheme(btn.dataset.themeBtn));
    });
    applyColorTheme(localStorage.getItem(STORAGE_THEME) || "cyber");

    const params = new URLSearchParams(window.location.search);
    const requestedId = params.get("id");
    const moduleId = contentMap[requestedId] ? requestedId : MODULE_ORDER[0];
    const mod = contentMap[moduleId];

    function escapeHtml(text) {
        return String(text ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function readSet(key) {
        try {
            const arr = JSON.parse(localStorage.getItem(key) || "[]");
            return new Set(Array.isArray(arr) ? arr : []);
        } catch {
            return new Set();
        }
    }

    function saveSet(key, set) {
        try {
            localStorage.setItem(key, JSON.stringify([...set]));
        } catch { /* ignore */ }
    }

    const completedModules = readSet(STORAGE_MODULES);
    const completedLabSteps = readSet(STORAGE_LAB_STEPS);

    /* Sidebar responsive toggle */
    const sidebar = document.getElementById("sidebar");
    document.getElementById("mobileMenuBtn").addEventListener("click", () => {
        sidebar.classList.toggle("open");
    });

    /* Sidebar module switcher */
    const sideMenu = document.getElementById("moduleSidebarMenu");
    sideMenu.innerHTML = MODULE_ORDER.map((id) => {
        const item = contentMap[id];
        const active = id === moduleId ? "active" : "";
        const done = completedModules.has(id) ? '<span class="side-badge">✓</span>' : "";
        return `
            <li>
                <a class="side-link ${active}" href="iot-module.html?id=${encodeURIComponent(id)}">
                    <i class="fa-solid fa-microchip"></i>
                    <span>${escapeHtml(item.number)}. ${escapeHtml(item.title)}</span>
                    ${done}
                </a>
            </li>
        `;
    }).join("");

    /* Hero & metadata */
    document.title = `${mod.title} | IoT & Smart Systems`;
    document.getElementById("moduleCrumb").textContent = `MODULE ${mod.number} · ${mod.title.toUpperCase()}`;
    document.getElementById("moduleBadge").textContent = `MODULE ${mod.number} · ${mod.level.toUpperCase()} · ${mod.duration.toUpperCase()}`;
    document.getElementById("moduleTitle").textContent = mod.title;
    document.getElementById("moduleSubtitle").textContent = mod.subtitle;
    document.getElementById("moduleDescription").textContent = mod.heroDescription;

    document.getElementById("moduleStatsGrid").innerHTML = mod.stats.map((s) => `
        <div class="module-stat-box">
            <span>${escapeHtml(s.label)}</span>
            <strong>${escapeHtml(s.value)}</strong>
        </div>
    `).join("");

    function syncCompleteButton() {
        const btn = document.getElementById("markCompleteBtn");
        const isDone = completedModules.has(moduleId);
        btn.className = `btn-pill ${isDone ? "btn-outline-glow" : "btn-emerald-grad"} hero-btn-lg`;
        btn.innerHTML = isDone
            ? '<i class="fa-solid fa-circle-check"></i> Module Completed (Click to Undo)'
            : '<i class="fa-solid fa-check"></i> Mark Module Complete';
    }

    document.getElementById("markCompleteBtn").addEventListener("click", () => {
        if (completedModules.has(moduleId)) completedModules.delete(moduleId);
        else completedModules.add(moduleId);
        saveSet(STORAGE_MODULES, completedModules);
        syncCompleteButton();
    });
    syncCompleteButton();

    /* Chapters */
    document.getElementById("chaptersGrid").innerHTML = mod.chapters.map((c) => `
        <article class="chapter-card">
            <span class="chapter-num">${escapeHtml(c.num)}</span>
            <h3>${escapeHtml(c.title)}</h3>
            <p>${escapeHtml(c.summary)}</p>
            <ul class="chapter-bullets">
                ${c.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
            </ul>
            <div class="chapter-callout">${escapeHtml(c.callout)}</div>
        </article>
    `).join("");

    /* Spec Table */
    document.getElementById("specTableTitle").textContent = mod.tableTitle;
    document.getElementById("specTable").innerHTML = `
        <thead>
            <tr>${mod.tableHeaders.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr>
        </thead>
        <tbody>
            ${mod.tableRows.map((row) => `
                <tr>${row.map((cell, idx) => idx === 0 ? `<td><strong>${escapeHtml(cell)}</strong></td>` : `<td>${escapeHtml(cell)}</td>`).join("")}</tr>
            `).join("")}
        </tbody>
    `;

    /* Pitfalls */
    document.getElementById("pitfallsGrid").innerHTML = mod.pitfalls.map((p) => `
        <article class="pitfall-card">
            <h4><i class="fa-solid fa-triangle-exclamation"></i> ${escapeHtml(p.title)}</h4>
            <p>${escapeHtml(p.detail)}</p>
        </article>
    `).join("");

    /* Live GCC C Lab */
    document.getElementById("cLabTitle").textContent = mod.cLabTitle;
    document.getElementById("moduleCInput").value = mod.cLabCode;
    document.getElementById("moduleCStdin").value = mod.cLabStdin;

    function getApiBases() {
        const host = window.location.hostname || "";
        const isLocal = host === "127.0.0.1" || host === "localhost" || host === "" || window.location.protocol === "file:";
        if (!isLocal) return ["https://ai-career-guidance-and-job-portal-1.onrender.com"];
        const bases = [];
        if (window.location.port === "8000") bases.push(window.location.origin);
        if (!bases.includes("http://127.0.0.1:8000")) bases.push("http://127.0.0.1:8000");
        if (!bases.includes("http://localhost:8000")) bases.push("http://localhost:8000");
        return bases;
    }

    async function runModuleCCode() {
        const code = document.getElementById("moduleCInput").value;
        const stdin = document.getElementById("moduleCStdin").value;
        const btn = document.getElementById("runModuleCBtn");
        const out = document.getElementById("moduleCOutput");

        if (!code.trim()) {
            out.classList.add("error");
            out.textContent = "Please write C code first.";
            return;
        }

        btn.disabled = true;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Compiling...';
        out.classList.remove("error");
        out.textContent = "Compiling with GCC C11 & executing on backend...";

        let lastErr = null;
        for (const base of getApiBases()) {
            try {
                const resp = await fetch(`${base}/api/code/run`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ language: "c", code, input: stdin })
                });
                if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
                const res = await resp.json();
                if (!res.success || res.error) {
                    out.classList.add("error");
                    out.textContent = `❌ Compilation / Runtime Error:\n\n${res.error || "Execution failed."}`;
                } else {
                    out.classList.remove("error");
                    out.textContent = `✅ Output (GCC C11):\n\n${res.output || "(Program finished cleanly)"}`;
                }
                btn.disabled = false;
                btn.innerHTML = '<i class="fa-solid fa-play"></i> Compile &amp; Run C';
                return;
            } catch (err) {
                lastErr = err;
            }
        }

        out.classList.add("error");
        out.textContent = `❌ Could not reach FastAPI GCC backend on port 8000.\n${lastErr ? lastErr.message : ""}`;
        btn.disabled = false;
        btn.innerHTML = '<i class="fa-solid fa-play"></i> Compile &amp; Run C';
    }

    document.getElementById("runModuleCBtn").addEventListener("click", runModuleCCode);

    /* Practical Lab Checklist */
    const practicalGrid = document.getElementById("practicalStepsGrid");
    function renderPracticalChecklist() {
        practicalGrid.innerHTML = mod.practicalSteps.map((stepText, idx) => {
            const key = `${moduleId}:${idx}`;
            const checked = completedLabSteps.has(key);
            return `
                <label class="lab-step-row">
                    <input type="checkbox" data-step-key="${escapeHtml(key)}" ${checked ? "checked" : ""} style="margin-top:3px;">
                    <span>${escapeHtml(stepText)}</span>
                </label>
            `;
        }).join("");

        const doneCount = mod.practicalSteps.filter((_, idx) => completedLabSteps.has(`${moduleId}:${idx}`)).length;
        document.getElementById("labProgressChip").textContent = `${doneCount} / ${mod.practicalSteps.length} Done`;

        practicalGrid.querySelectorAll("[data-step-key]").forEach((cb) => {
            cb.addEventListener("change", () => {
                if (cb.checked) completedLabSteps.add(cb.dataset.stepKey);
                else completedLabSteps.delete(cb.dataset.stepKey);
                saveSet(STORAGE_LAB_STEPS, completedLabSteps);
                renderPracticalChecklist();
            });
        });
    }
    renderPracticalChecklist();

    /* Knowledge Check Quiz */
    const quizContainer = document.getElementById("moduleQuizContainer");
    const chosenAnswers = new Array(mod.quiz.length).fill(null);

    quizContainer.innerHTML = mod.quiz.map((q, qIdx) => `
        <div class="modal-box">
            <h4>Q${qIdx + 1}. ${escapeHtml(q.q)}</h4>
            <div>
                ${q.options.map((opt, oIdx) => `
                    <button class="quiz-option-btn" type="button" data-q="${qIdx}" data-o="${oIdx}">
                        ${String.fromCharCode(65 + oIdx)}. ${escapeHtml(opt)}
                    </button>
                `).join("")}
            </div>
            <p id="qExplain_${qIdx}" style="font-size:0.82rem;color:#9eb0db;margin-top:6px;"></p>
        </div>
    `).join("");

    quizContainer.querySelectorAll("[data-q]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const q = Number(btn.dataset.q);
            const o = Number(btn.dataset.o);
            chosenAnswers[q] = o;
            quizContainer.querySelectorAll(`[data-q="${q}"]`).forEach((b) => b.classList.remove("selected"));
            btn.classList.add("selected");
        });
    });

    document.getElementById("checkModuleQuizBtn").addEventListener("click", () => {
        let score = 0;
        mod.quiz.forEach((q, qIdx) => {
            const chosen = chosenAnswers[qIdx];
            if (chosen === q.answer) score++;
            quizContainer.querySelectorAll(`[data-q="${qIdx}"]`).forEach((b) => {
                const optIdx = Number(b.dataset.o);
                b.classList.remove("correct", "wrong");
                if (optIdx === q.answer) b.classList.add("correct");
                else if (optIdx === chosen) b.classList.add("wrong");
            });
            document.getElementById(`qExplain_${qIdx}`).textContent =
                `${chosen === q.answer ? "✓ Correct: " : "Explanation: "}${q.explain}`;
        });
        document.getElementById("checkModuleQuizBtn").textContent = `Score: ${score} / ${mod.quiz.length} · Recheck`;
    });

    /* Online Resources */
    document.getElementById("moduleResourcesGrid").innerHTML = mod.resources.map((r) => `
        <a class="resource-link-card" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">
            <div class="resource-link-meta">
                <span class="resource-type-tag">${escapeHtml(r.type)} &middot; ${escapeHtml(r.source)}</span>
                <strong>${escapeHtml(r.title)}</strong>
                <span>${escapeHtml(r.desc)}</span>
            </div>
            <i class="fa-solid fa-arrow-up-right-from-square" style="color:var(--cyan);flex-shrink:0;"></i>
        </a>
    `).join("");

    /* Prev / Next Module links */
    const currentIndex = MODULE_ORDER.indexOf(moduleId);
    const prevLink = document.getElementById("prevModuleLink");
    const nextLink = document.getElementById("nextModuleLink");

    if (currentIndex > 0) {
        const prevMod = contentMap[MODULE_ORDER[currentIndex - 1]];
        prevLink.href = `iot-module.html?id=${encodeURIComponent(prevMod.id)}`;
        prevLink.innerHTML = `&larr; ${escapeHtml(prevMod.title)}`;
    } else {
        prevLink.href = "iot.html";
        prevLink.innerHTML = "&larr; IoT Hub";
    }

    if (currentIndex < MODULE_ORDER.length - 1) {
        const nextMod = contentMap[MODULE_ORDER[currentIndex + 1]];
        nextLink.href = `iot-module.html?id=${encodeURIComponent(nextMod.id)}`;
        nextLink.innerHTML = `${escapeHtml(nextMod.title)} &rarr;`;
    } else {
        nextLink.href = "../../../roadmaps/certificates.html?course=iot";
        nextLink.innerHTML = "Claim VP Certificate &rarr;";
    }
})();

