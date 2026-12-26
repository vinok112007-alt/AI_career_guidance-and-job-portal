/* =========================================================
   DEDICATED IoT PROJECT BLUEPRINT CONTROLLER
   ========================================================= */

(() => {
    const portalData = window.IOT_PORTAL_DATA || {};
    const projects = portalData.projects || [];
    if (!projects.length) return;

    const STORAGE_PROJECTS = "iotSmartSystems.projects.v1";
    const STORAGE_STEPS = "iotSmartSystems.projectSteps.v1";
    const STORAGE_THEME = "iotSmartSystems.theme.v1";

    const params = new URLSearchParams(window.location.search);
    const requestedId = params.get("id");
    const projectIndex = Math.max(0, projects.findIndex((p) => p.id === requestedId));
    const proj = projects[projectIndex];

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

    function applyColorTheme(themeName) {
        const allowed = ["cyber", "aurora", "solar", "synthwave", "prism"];
        const chosen = allowed.includes(themeName) ? themeName : "cyber";
        if (chosen === "cyber") document.documentElement.removeAttribute("data-iot-theme");
        else document.documentElement.setAttribute("data-iot-theme", chosen);
        document.querySelectorAll("[data-theme-btn]").forEach((btn) => {
            btn.classList.toggle("active", btn.dataset.themeBtn === chosen);
        });
        try { localStorage.setItem(STORAGE_THEME, chosen); } catch { /* ignore */ }
    }

    document.querySelectorAll("[data-theme-btn]").forEach((btn) => {
        btn.addEventListener("click", () => applyColorTheme(btn.dataset.themeBtn));
    });
    applyColorTheme(localStorage.getItem(STORAGE_THEME) || "cyber");

    const sidebar = document.getElementById("sidebar");
    document.getElementById("mobileMenuBtn").addEventListener("click", () => {
        sidebar.classList.toggle("open");
    });

    const builtProjects = readSet(STORAGE_PROJECTS);
    const verifiedSteps = readSet(STORAGE_STEPS);

    /* Sidebar list */
    document.getElementById("projectSidebarMenu").innerHTML = projects.map((item) => `
        <li>
            <a class="side-link ${item.id === proj.id ? "active" : ""}" href="iot-project.html?id=${encodeURIComponent(item.id)}">
                <i class="fa-solid ${escapeHtml(item.icon)}"></i>
                <span>${escapeHtml(item.title)}</span>
                ${builtProjects.has(item.id) ? '<span class="side-badge">✓</span>' : ""}
            </a>
        </li>
    `).join("");

    /* Hero details */
    document.title = `${proj.title} | IoT Project Blueprint`;
    document.getElementById("projectCrumb").textContent = proj.title.toUpperCase();
    document.getElementById("projectBadge").textContent = `PROJECT 0${projectIndex + 1} · ${proj.featured ? "FEATURED BUILD" : "SPECIALTY BUILD"}`;
    document.getElementById("projectTitle").textContent = proj.title;
    document.getElementById("projectLevel").textContent = proj.level;
    document.getElementById("projectSummary").textContent = proj.summary;
    document.getElementById("projectDocLink").href = proj.docUrl || "https://randomnerdtutorials.com/";

    document.getElementById("projectStatsGrid").innerHTML = `
        <div class="module-stat-box"><span>Hardware Parts</span><strong>${proj.hardware.length} Items</strong></div>
        <div class="module-stat-box"><span>Wiring Connections</span><strong>${proj.wiring.length} Buses</strong></div>
        <div class="module-stat-box"><span>Firmware Language</span><strong>Embedded C11</strong></div>
        <div class="module-stat-box"><span>Build Status</span><strong id="projectStatusStat">${builtProjects.has(proj.id) ? "Completed" : "In Progress"}</strong></div>
    `;

    function syncBuiltBtn() {
        const btn = document.getElementById("markProjectBuiltBtn");
        const isBuilt = builtProjects.has(proj.id);
        btn.className = `btn-pill ${isBuilt ? "btn-outline-glow" : "btn-emerald-grad"} hero-btn-lg`;
        btn.innerHTML = isBuilt
            ? '<i class="fa-solid fa-circle-check"></i> Project Built (Click to Undo)'
            : '<i class="fa-solid fa-check"></i> Mark Project Built';
        const st = document.getElementById("projectStatusStat");
        if (st) st.textContent = isBuilt ? "Completed" : "In Progress";
    }

    document.getElementById("markProjectBuiltBtn").addEventListener("click", () => {
        if (builtProjects.has(proj.id)) builtProjects.delete(proj.id);
        else builtProjects.add(proj.id);
        saveSet(STORAGE_PROJECTS, builtProjects);
        syncBuiltBtn();
    });
    syncBuiltBtn();

    /* BOM & Wiring */
    document.getElementById("bomList").innerHTML = proj.hardware.map((h) => `<li>${escapeHtml(h)}</li>`).join("");
    document.getElementById("wiringList").innerHTML = proj.wiring.map((w) => `<li>${escapeHtml(w)}</li>`).join("");

    /* Firmware C Workbench */
    document.getElementById("projectCInput").value = proj.cSnippet || "";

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

    document.getElementById("runProjectCBtn").addEventListener("click", async () => {
        const code = document.getElementById("projectCInput").value;
        const stdin = document.getElementById("projectCStdin").value;
        const out = document.getElementById("projectCOutput");
        const btn = document.getElementById("runProjectCBtn");
        btn.disabled = true;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Compiling...';
        out.classList.remove("error");
        out.textContent = "Compiling with GCC C11...";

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
                    out.textContent = `❌ Error:\n\n${res.error || "Execution failed"}`;
                } else {
                    out.classList.remove("error");
                    out.textContent = `✅ Output:\n\n${res.output || "(Finished)"}`;
                }
                btn.disabled = false;
                btn.innerHTML = '<i class="fa-solid fa-play"></i> Compile &amp; Run Firmware Logic';
                return;
            } catch { /* try next base */ }
        }
        out.classList.add("error");
        out.textContent = "❌ Could not reach FastAPI GCC backend on port 8000.";
        btn.disabled = false;
        btn.innerHTML = '<i class="fa-solid fa-play"></i> Compile &amp; Run Firmware Logic';
    });

    /* Build Checklist */
    const buildSteps = [
        "Verify sensor logic voltage (3.3V vs 5V) and common GND before powering ESP32/MCU",
        "Check sensor readings with normal indoor/bench values and verify serial output format",
        "Test disconnect / out-of-range fault case and confirm actuator defaults safely OFF",
        "Document schematic, pin mapping, and test evidence for your GitHub & Career portfolio"
    ];

    function renderChecklist() {
        const grid = document.getElementById("projectChecklistGrid");
        grid.innerHTML = buildSteps.map((txt, idx) => {
            const key = `${proj.id}:${idx}`;
            return `
                <label class="lab-step-row">
                    <input type="checkbox" data-pstep="${escapeHtml(key)}" ${verifiedSteps.has(key) ? "checked" : ""} style="margin-top:3px;">
                    <span>${escapeHtml(txt)}</span>
                </label>
            `;
        }).join("");

        const done = buildSteps.filter((_, idx) => verifiedSteps.has(`${proj.id}:${idx}`)).length;
        document.getElementById("projectChecklistChip").textContent = `${done} / ${buildSteps.length} Verified`;

        grid.querySelectorAll("[data-pstep]").forEach((cb) => {
            cb.addEventListener("change", () => {
                if (cb.checked) verifiedSteps.add(cb.dataset.pstep);
                else verifiedSteps.delete(cb.dataset.pstep);
                saveSet(STORAGE_STEPS, verifiedSteps);
                renderChecklist();
            });
        });
    }
    renderChecklist();

    /* Prev / Next links */
    const prevProj = projects[(projectIndex - 1 + projects.length) % projects.length];
    const nextProj = projects[(projectIndex + 1) % projects.length];
    document.getElementById("prevProjectLink").href = `iot-project.html?id=${encodeURIComponent(prevProj.id)}`;
    document.getElementById("prevProjectLink").innerHTML = `&larr; ${escapeHtml(prevProj.title)}`;
    document.getElementById("nextProjectLink").href = `iot-project.html?id=${encodeURIComponent(nextProj.id)}`;
    document.getElementById("nextProjectLink").innerHTML = `${escapeHtml(nextProj.title)} &rarr;`;
})();

