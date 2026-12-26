/* =========================================================
   IoT & SMART SYSTEMS INTERACTIVE CONTROLLER
   Real-Time Telemetry · GCC C Workbench · Verified Online Resources
   ========================================================= */

(() => {
    const data = window.IOT_PORTAL_DATA;
    if (!data) return;

    const STORAGE = {
        completedModules: "iotSmartSystems.modules.v1",
        completedMilestones: "iotSmartSystems.milestones.v1",
        completedProjects: "iotSmartSystems.projects.v1",
        certPassed: "iotSmartSystems.certPassed.v1",
        certScore: "iotSmartSystems.certScore.v1",
        city: "iotSmartSystems.city.v1",
        compactMode: "iotSmartSystems.compact.v1",
        theme: "iotSmartSystems.theme.v1"
    };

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
            localStorage.setItem(STORAGE.theme, chosen);
        } catch { /* ignore */ }
    }

    const state = {
        selectedStep: 1,
        trendingIndex: 0,
        showAllProjects: false,
        resourceCategory: "all",
        completedModules: readSet(STORAGE.completedModules),
        completedMilestones: readSet(STORAGE.completedMilestones),
        completedProjects: readSet(STORAGE.completedProjects),
        liveTelemetry: null,
        customCoords: null,
        autoRefreshTimer: null
    };

    function readSet(key) {
        try {
            const parsed = JSON.parse(localStorage.getItem(key) || "[]");
            return new Set(Array.isArray(parsed) ? parsed : []);
        } catch {
            return new Set();
        }
    }

    function saveSet(key, set) {
        try {
            localStorage.setItem(key, JSON.stringify([...set]));
        } catch { /* ignore storage quota errors */ }
    }

    function escapeHtml(text) {
        return String(text ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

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

    async function apiFetch(path, options = {}) {
        let lastErr = null;
        for (const base of getApiBases()) {
            try {
                const res = await fetch(`${base}${path}`, options);
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return await res.json();
            } catch (err) {
                lastErr = err;
            }
        }
        throw lastErr || new Error("Backend API unavailable");
    }

    /* =========================================================
       MODAL HELPERS
       ========================================================= */
    const modal = document.getElementById("iotModal");
    const modalKicker = document.getElementById("modalKicker");
    const modalTitle = document.getElementById("modalTitle");
    const modalBody = document.getElementById("modalBody");

    function openModal(kicker, title, html) {
        modalKicker.textContent = kicker;
        modalTitle.textContent = title;
        modalBody.innerHTML = html;
        modal.classList.add("show");
    }

    function closeModal() {
        modal.classList.remove("show");
    }

    document.getElementById("closeModalBtn").addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeModal();
            document.getElementById("searchResults").hidden = true;
            document.querySelectorAll("[data-dropdown]").forEach((d) => d.classList.remove("open"));
        }
    });

    /* =========================================================
       SIDEBAR, DROPDOWNS & RESPONSIVE NAVIGATION
       ========================================================= */
    const sidebar = document.getElementById("sidebar");
    document.getElementById("mobileMenuBtn").addEventListener("click", () => {
        sidebar.classList.toggle("open");
    });

    document.querySelectorAll(".side-link").forEach((link) => {
        link.addEventListener("click", () => {
            if (link.tagName === "A") {
                document.querySelectorAll(".side-link").forEach((item) => item.classList.remove("active"));
                link.classList.add("active");
            }
            sidebar.classList.remove("open");
        });
    });

    document.querySelectorAll("[data-dropdown-toggle]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const parent = btn.closest("[data-dropdown]");
            const isOpen = parent.classList.contains("open");
            document.querySelectorAll("[data-dropdown]").forEach((d) => d.classList.remove("open"));
            if (!isOpen) parent.classList.add("open");
        });
    });

    document.addEventListener("click", () => {
        document.querySelectorAll("[data-dropdown]").forEach((d) => d.classList.remove("open"));
        const sr = document.getElementById("searchResults");
        if (sr) sr.hidden = true;
    });

    document.querySelectorAll("[data-resource-jump]").forEach((link) => {
        link.addEventListener("click", () => {
            state.resourceCategory = link.dataset.resourceJump;
            renderResources();
        });
    });

    /* =========================================================
       C PRACTICE PROGRESS SYNC (SHARED WITH 100 C ARENA)
       ========================================================= */
    function updateEmbeddedCProgress() {
        let solvedIds = [];
        try {
            solvedIds = JSON.parse(localStorage.getItem("solvedProblemIds_c") || "[]");
        } catch {
            solvedIds = [];
        }
        const solvedCount = Array.isArray(solvedIds) ? solvedIds.length : 0;
        const xp = Number(localStorage.getItem("xp_c") || 0);

        document.getElementById("heroSolvedCount").textContent = `${solvedCount} / 100`;
        document.getElementById("labSolvedStatus").textContent = `${solvedCount} / 100 Solved`;
        document.getElementById("labXpStatus").textContent = `${xp} XP`;
        document.getElementById("sideSolvedBadge").textContent = `${solvedCount}/100`;

        const totalModules = data.modules.length;
        const doneModules = data.modules.filter((m) => state.completedModules.has(m.id)).length;
        const pct = Math.min(100, Math.round((doneModules / totalModules) * 100));
        const unlocked = doneModules >= totalModules;

        document.getElementById("certProgressFill").style.width = `${pct}%`;
        const lockIcon = document.getElementById("certLockIcon");
        const lockWrap = document.getElementById("certLockIconWrap");
        const certTitle = document.getElementById("certCardTitle");
        const certDesc = document.getElementById("certCardDesc");
        const certBtn = document.getElementById("getCertifiedBtn");

        if (unlocked) {
            if (lockIcon) lockIcon.className = "fa-solid fa-trophy";
            if (lockWrap) lockWrap.style.borderColor = "#10b981";
            if (certTitle) certTitle.textContent = "Certificate Unlocked!";
            if (certDesc) certDesc.textContent = "All 5 IoT Modules completed! Open VP Career Guidance to generate & download your PDF certificate.";
            document.getElementById("certProgressText").textContent = `${doneModules} / ${totalModules} Modules Completed (Unlocked!)`;
            if (certBtn) {
                certBtn.className = "btn-pill btn-emerald-grad hero-btn-lg";
                certBtn.href = "../../../roadmaps/certificates.html?course=iot";
                certBtn.innerHTML = '<i class="fa-solid fa-download"></i> Claim &amp; Download Certificate &rarr;';
            }
        } else {
            if (lockIcon) lockIcon.className = "fa-solid fa-lock";
            if (certTitle) certTitle.textContent = "Certificate Locked";
            if (certDesc) certDesc.textContent = "Complete all 5 IoT Course Modules to unlock your VP Career Guidance PDF certificate.";
            document.getElementById("certProgressText").textContent = `${doneModules} / ${totalModules} Modules Completed · ${totalModules - doneModules} remaining`;
            if (certBtn) {
                certBtn.className = "btn-pill btn-amber-grad hero-btn-lg";
                certBtn.href = "../../../roadmaps/certificates.html?course=iot";
                certBtn.innerHTML = '<i class="fa-solid fa-lock"></i> Locked — Check Certificate Status';
            }
        }
    }

    /* =========================================================
       LEARNING ROADMAP (5 STEPS + FULL ROADMAP MODAL)
       ========================================================= */
    function renderRoadmapSteps() {
        const container = document.getElementById("roadmapSteps");
        container.innerHTML = data.roadmapSteps.map((s) => `
            <button class="roadmap-step-card ${state.selectedStep === s.step ? "selected" : ""}" type="button" data-step="${s.step}">
                <span class="step-badge">${s.step}</span>
                <i class="fa-solid ${escapeHtml(s.icon)} step-icon"></i>
                <h3>${escapeHtml(s.title)}</h3>
                <p>${escapeHtml(s.bullets)}</p>
            </button>
        `).join("");

        container.querySelectorAll("[data-step]").forEach((btn) => {
            btn.addEventListener("click", () => {
                state.selectedStep = Number(btn.dataset.step);
                renderRoadmapSteps();
                renderRoadmapDetailBar();
            });
        });
        renderRoadmapDetailBar();
    }

    function renderRoadmapDetailBar() {
        const stepObj = data.roadmapSteps.find((s) => s.step === state.selectedStep) || data.roadmapSteps[0];
        const bar = document.getElementById("roadmapDetailBar");
        bar.innerHTML = `
            <p><strong>Step ${stepObj.step} · ${escapeHtml(stepObj.title)} (${escapeHtml(stepObj.level)}):</strong> ${escapeHtml(stepObj.details)}</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <a class="btn-pill btn-outline-glow" href="${escapeHtml(stepObj.docUrl)}" target="_blank" rel="noopener noreferrer">
                    <i class="fa-solid fa-book"></i> ${escapeHtml(stepObj.docTitle)} &nearr;
                </a>
            </div>
        `;
    }

    function openFullRoadmapModal() {
        const html = data.roadmapSteps.map((s) => {
            const checklist = s.milestones.map((m, idx) => {
                const key = `s${s.step}-m${idx}`;
                const checked = state.completedMilestones.has(key);
                return `
                    <label style="display:flex;align-items:flex-start;gap:10px;font-size:0.85rem;color:#cbd5e1;cursor:pointer;">
                        <input type="checkbox" data-milestone="${key}" ${checked ? "checked" : ""} style="margin-top:4px;">
                        <span>${escapeHtml(m)}</span>
                    </label>
                `;
            }).join("");
            return `
                <div class="modal-box">
                    <h4>Stage ${s.step}: ${escapeHtml(s.title)} (${escapeHtml(s.level)})</h4>
                    <p style="font-size:0.83rem;color:#9eb0db;margin-bottom:10px;">${escapeHtml(s.details)}</p>
                    <div style="display:flex;flex-direction:column;gap:8px;">${checklist}</div>
                </div>
            `;
        }).join("");

        openModal("Complete 5-Stage Curriculum", "IoT & Smart Systems Full Roadmap", html);

        modalBody.querySelectorAll("[data-milestone]").forEach((cb) => {
            cb.addEventListener("change", () => {
                if (cb.checked) state.completedMilestones.add(cb.dataset.milestone);
                else state.completedMilestones.delete(cb.dataset.milestone);
                saveSet(STORAGE.completedMilestones, state.completedMilestones);
            });
        });
    }

    document.getElementById("viewFullRoadmapBtn").addEventListener("click", openFullRoadmapModal);

    /* =========================================================
       TRENDING NOW CAROUSEL
       ========================================================= */
    function renderTrending() {
        const slide = data.trendingSlides[state.trendingIndex] || data.trendingSlides[0];
        const container = document.getElementById("trendingSlideContainer");
        container.innerHTML = `
            <div class="trending-slide">
                <div class="trending-thumb">
                    <i class="fa-solid ${escapeHtml(slide.icon)}"></i>
                </div>
                <div class="trending-info">
                    <span style="font-size:0.68rem;color:#fb923c;font-weight:700;letter-spacing:0.05em;">${escapeHtml(slide.badge)}</span>
                    <h3>${escapeHtml(slide.title)}</h3>
                    <p>${escapeHtml(slide.subtitle)}</p>
                    <a class="btn-pill btn-primary-grad" href="iot-project.html?id=${encodeURIComponent(slide.projectId)}">
                        Try Now &rarr;
                    </a>
                </div>
            </div>
        `;

        const dots = document.getElementById("trendingDots");
        dots.innerHTML = data.trendingSlides.map((_, idx) => `
            <button class="dot-btn ${idx === state.trendingIndex ? "active" : ""}" type="button" data-slide-idx="${idx}" aria-label="Slide ${idx + 1}"></button>
        `).join("");

        dots.querySelectorAll("[data-slide-idx]").forEach((dot) => {
            dot.addEventListener("click", () => {
                state.trendingIndex = Number(dot.dataset.slideIdx);
                renderTrending();
            });
        });
    }

    document.getElementById("trendingPrev").addEventListener("click", () => {
        state.trendingIndex = (state.trendingIndex - 1 + data.trendingSlides.length) % data.trendingSlides.length;
        renderTrending();
    });

    document.getElementById("trendingNext").addEventListener("click", () => {
        state.trendingIndex = (state.trendingIndex + 1) % data.trendingSlides.length;
        renderTrending();
    });

    /* =========================================================
       COURSE MODULES (5 CARDS + DEEP DIVE MODAL)
       ========================================================= */
    function renderModules() {
        const levelFilter = document.getElementById("moduleLevelFilter").value;
        const grid = document.getElementById("modulesGrid");
        const visible = data.modules.filter((m) => levelFilter === "all" || m.level === levelFilter);

        grid.innerHTML = visible.map((m) => {
            const done = state.completedModules.has(m.id);
            const moduleHref = `iot-module.html?id=${encodeURIComponent(m.id)}`;
            return `
                <article class="module-tile ${escapeHtml(m.colorClass)}" data-module-card="${escapeHtml(m.id)}" style="cursor:pointer;">
                    <div>
                        <i class="fa-solid ${escapeHtml(m.icon)} module-tile-icon"></i>
                        <h3>${escapeHtml(m.title)}</h3>
                        <p>${escapeHtml(m.subtitle)}</p>
                    </div>
                    <div class="module-tile-actions">
                        <div class="module-tile-footer" style="margin-top:0;">
                            <span class="module-done-pill">${done ? "✓ Completed" : escapeHtml(m.level)}</span>
                            <span class="module-duration-pill"><i class="fa-regular fa-clock"></i> ${escapeHtml(m.duration.split("·")[0].trim())}</span>
                        </div>
                        <a class="module-study-btn" href="${moduleHref}">
                            <span>Open Module</span>
                            <i class="fa-solid fa-arrow-right"></i>
                        </a>
                    </div>
                </article>
            `;
        }).join("");

        grid.querySelectorAll("[data-module-card]").forEach((card) => {
            card.addEventListener("click", (e) => {
                if (e.target.closest("a")) return;
                window.location.href = `iot-module.html?id=${encodeURIComponent(card.dataset.moduleCard)}`;
            });
        });
    }

    function openModuleModal(moduleId) {
        const mod = data.modules.find((m) => m.id === moduleId);
        if (!mod) return;
        const isDone = state.completedModules.has(mod.id);

        const html = `
            <div class="modal-box">
                <h4>Overview · ${escapeHtml(mod.duration)} (${escapeHtml(mod.level)})</h4>
                <p style="font-size:0.87rem;color:#e2e8f0;">${escapeHtml(mod.overview)}</p>
            </div>
            <div class="modal-box">
                <h4>Core Engineering Concepts</h4>
                <ul class="modal-list">${mod.keyTopics.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>
            </div>
            <div class="modal-box">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
                    <h4 style="margin:0;">Embedded C Firmware Pattern</h4>
                    <button class="btn-pill btn-emerald-grad" type="button" id="loadModuleCodeBtn">
                        <i class="fa-solid fa-play"></i> Load &amp; Run in C Workbench
                    </button>
                </div>
                <pre class="mqtt-log" style="color:#e2e8f0;">${escapeHtml(mod.cCode)}</pre>
            </div>
            <div class="modal-box">
                <h4>Verified Official Documentation</h4>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    ${mod.links.map((l) => `
                        <a class="btn-pill btn-outline-glow" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">
                            ${escapeHtml(l.label)} &nearr;
                        </a>
                    `).join("")}
                </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
                <a class="btn-pill btn-primary-grad" href="../../../coding-practice/coding-dashboard.html?language=c">
                    Practice 100 Embedded C Problems &rarr;
                </a>
                <button class="btn-pill ${isDone ? "btn-outline-glow" : "btn-emerald-grad"}" type="button" id="toggleModuleCompleteBtn">
                    <i class="fa-solid fa-check"></i> ${isDone ? "Completed (Click to Undo)" : "Mark Module Complete"}
                </button>
            </div>
        `;

        openModal(`${mod.level} Module`, mod.title, html);

        document.getElementById("loadModuleCodeBtn").addEventListener("click", () => {
            document.getElementById("cWorkbenchInput").value = mod.cCode;
            document.getElementById("cStdinInput").value = "";
            closeModal();
            document.getElementById("cWorkbenchSection").scrollIntoView({ behavior: "smooth" });
            runCWorkbenchCode();
        });

        document.getElementById("toggleModuleCompleteBtn").addEventListener("click", () => {
            if (state.completedModules.has(mod.id)) state.completedModules.delete(mod.id);
            else state.completedModules.add(mod.id);
            saveSet(STORAGE.completedModules, state.completedModules);
            renderModules();
            updateEmbeddedCProgress();
            openModuleModal(mod.id);
        });
    }

    document.getElementById("moduleLevelFilter").addEventListener("change", renderModules);

    /* =========================================================
       PRACTICE LAB PREVIEW & LIVE GCC WORKBENCH
       ========================================================= */
    function loadCPreset(key) {
        const preset = data.cPresets[key] || data.cPresets.hello;
        document.getElementById("labPreviewCode").textContent = preset.code;
        document.getElementById("cWorkbenchInput").value = preset.code;
        document.getElementById("cStdinInput").value = preset.stdin;
    }

    document.getElementById("labSnippetSelect").addEventListener("change", (e) => {
        loadCPreset(e.target.value);
    });

    async function runCWorkbenchCode() {
        const code = document.getElementById("cWorkbenchInput").value;
        const stdin = document.getElementById("cStdinInput").value;
        const btn = document.getElementById("runCWorkbenchBtn");
        const out = document.getElementById("cWorkbenchOutput");

        if (!code.trim()) {
            out.classList.add("error");
            out.textContent = "Please write C code first.";
            return;
        }

        btn.disabled = true;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Compiling...';
        out.classList.remove("error");
        out.textContent = "Compiling with GCC C11 & executing on backend...\n(Note: first run of a brand-new binary on Windows can take a few seconds.)";

        try {
            const res = await apiFetch("/api/code/run", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ language: "c", code, input: stdin })
            });

            if (!res.success || res.error) {
                out.classList.add("error");
                out.textContent = `❌ Compilation / Runtime Error:\n\n${res.error || "Execution failed."}`;
            } else {
                out.classList.remove("error");
                out.textContent = `✅ Output (GCC C11):\n\n${res.output || "(Program finished with empty output)"}`;
            }
        } catch (err) {
            out.classList.add("error");
            out.textContent = `❌ Could not reach FastAPI GCC backend on port 8000.\n${err.message}\n\nMake sure uvicorn app.main:app is running on port 8000.`;
        } finally {
            btn.disabled = false;
            btn.innerHTML = '<i class="fa-solid fa-play"></i> Compile &amp; Run C';
        }
    }

    document.getElementById("runCWorkbenchBtn").addEventListener("click", runCWorkbenchCode);

    /* =========================================================
       REAL-TIME LIVE TELEMETRY (OPEN-METEO + THINGSPEAK + GITHUB)
       ========================================================= */
    function renderSparkline(feeds, fieldsMap) {
        const chartEl = document.getElementById("thingspeakChart");
        const numericPts = feeds
            .map((f) => ({
                val: parseFloat(f.field6 || f.field2 || f.field4 || "0"),
                time: f.created_at
            }))
            .filter((p) => Number.isFinite(p.val));

        if (numericPts.length < 2) {
            chartEl.innerHTML = `<p style="font-size:0.8rem;color:#9eb0db;padding-top:34px;text-align:center;">Waiting for ThingSpeak time-series entries...</p>`;
            return;
        }

        const values = numericPts.map((p) => p.val);
        const min = Math.min(...values);
        const max = Math.max(...values);
        const span = max - min || 1;
        const width = 460;
        const height = 108;
        const pad = 12;

        const pts = values.map((v, i) => {
            const x = pad + (i / (values.length - 1)) * (width - pad * 2);
            const y = height - pad - ((v - min) / span) * (height - pad * 2);
            return `${x.toFixed(1)},${y.toFixed(1)}`;
        }).join(" ");

        const last = numericPts[numericPts.length - 1];
        const fieldName = fieldsMap?.field6 || "Pressure (Hg)";
        chartEl.innerHTML = `
            <svg viewBox="0 0 ${width} ${height}" width="100%" height="100%" preserveAspectRatio="none">
                <polyline fill="none" stroke="#00e5ff" stroke-width="2.5" points="${pts}" />
            </svg>
            <div style="display:flex;justify-content:space-between;font-size:0.72rem;color:#9eb0db;margin-top:-12px;">
                <span>Metric: ${escapeHtml(fieldName)}</span>
                <span>Min: ${min.toFixed(2)} &middot; Max: ${max.toFixed(2)} &middot; Latest: ${last.val.toFixed(2)}</span>
            </div>
        `;
    }

    function evaluateLiveAutomationRules() {
        const tempInput = parseFloat(document.getElementById("tempThresholdInput").value) || 29;
        const aqiInput = parseFloat(document.getElementById("aqiThresholdInput").value) || 50;
        const weatherCurr = state.liveTelemetry?.weather?.current || {};
        const airCurr = state.liveTelemetry?.airQuality?.current || {};
        const nodeId = state.liveTelemetry?.location?.nodeId || "ESP32-NODE";

        const liveTemp = Number(weatherCurr.temperature_2m);
        const liveHum = Number(weatherCurr.relative_humidity_2m);
        const liveAqi = Number(airCurr.us_aqi);

        const fanOn = Number.isFinite(liveTemp) && liveTemp >= tempInput;
        const purifierOn = Number.isFinite(liveAqi) && liveAqi >= aqiInput;

        const row = document.getElementById("actuatorStatusRow");
        row.innerHTML = `
            <span class="actuator-chip ${fanOn ? "on" : ""}">
                <i class="fa-solid fa-fan"></i> Cooling Fan (GPIO5): ${Number.isFinite(liveTemp) ? (fanOn ? "ON" : "IDLE") : "N/A"}
            </span>
            <span class="actuator-chip ${purifierOn ? "warn" : "on"}">
                <i class="fa-solid fa-wind"></i> Air Purifier (GPIO18): ${Number.isFinite(liveAqi) ? (purifierOn ? "HIGH" : "ECO") : "N/A"}
            </span>
        `;

        const mqttPayload = {
            topic: `smartcity/${nodeId.toLowerCase()}/telemetry`,
            timestamp: weatherCurr.time || new Date().toISOString(),
            tempC: Number.isFinite(liveTemp) ? liveTemp : null,
            humidityPct: Number.isFinite(liveHum) ? liveHum : null,
            usAqi: Number.isFinite(liveAqi) ? liveAqi : null,
            actuators: { coolingFan: fanOn, airPurifier: purifierOn }
        };
        document.getElementById("mqttLivePayload").textContent = JSON.stringify(mqttPayload, null, 2);
    }

    document.getElementById("tempThresholdInput").addEventListener("input", evaluateLiveAutomationRules);
    document.getElementById("aqiThresholdInput").addEventListener("input", evaluateLiveAutomationRules);

    function applyTelemetryPayload(payload) {
        state.liveTelemetry = payload;
        const statusPill = document.getElementById("liveStatusPill");
        const statusText = document.getElementById("liveStatusText");
        if (payload.success) {
            statusPill.classList.remove("offline");
            statusText.textContent = `LIVE · ${payload.location?.nodeId || "IOT"}`;
        } else {
            statusPill.classList.add("offline");
            statusText.textContent = "OFFLINE / RETRY";
        }

        const w = payload.weather?.current || {};
        const a = payload.airQuality?.current || {};
        const ts = payload.thingspeak || {};
        const latestTs = ts.latest || {};

        const tempStr = Number.isFinite(Number(w.temperature_2m)) ? `${w.temperature_2m} °C` : "-- °C";
        const humStr = Number.isFinite(Number(w.relative_humidity_2m)) ? `${w.relative_humidity_2m} %` : "-- %";
        const aqiStr = Number.isFinite(Number(a.us_aqi)) ? `${a.us_aqi} AQI` : "--";

        document.getElementById("heroTemp").textContent = tempStr;
        document.getElementById("heroHumidity").textContent = humStr;
        document.getElementById("heroAqi").textContent = aqiStr;
        document.getElementById("heroNodeLabel").textContent = payload.location?.nodeId || "ESP32-NODE";

        document.getElementById("kpiTemp").textContent = tempStr;
        document.getElementById("kpiTempSub").textContent = w.apparent_temperature !== undefined
            ? `Feels like ${w.apparent_temperature} °C · Wind ${w.wind_speed_10m ?? "--"} km/h`
            : (payload.weather?.error || "Unavailable");

        document.getElementById("kpiHum").textContent = humStr;
        document.getElementById("kpiHumSub").textContent = `Surface Pressure: ${w.surface_pressure ?? "--"} hPa`;

        document.getElementById("kpiAqi").textContent = aqiStr;
        document.getElementById("kpiAqiSub").textContent = `PM2.5: ${a.pm2_5 ?? "--"} μg/m³ · PM10: ${a.pm10 ?? "--"} μg/m³`;

        document.getElementById("kpiTsWind").textContent = latestTs.field2 !== undefined ? `${latestTs.field2} mph` : "--";
        document.getElementById("kpiTsSub").textContent = latestTs.entry_id
            ? `Entry #${latestTs.entry_id} · Pressure: ${latestTs.field6 ?? "--"} "Hg`
            : (ts.error || "ThingSpeak unavailable");

        if (ts.channel) {
            document.getElementById("tsChannelMeta").textContent =
                `${ts.channel.name} — ${ts.channel.description || "MathWorks Public Hardware Feed"}`;
        }
        renderSparkline(ts.feeds || [], ts.channel?.fields || {});
        document.getElementById("telemetryTimestamp").textContent =
            `Fetched at ${new Date(payload.fetchedAt || Date.now()).toLocaleTimeString()} · Source: Open-Meteo & ThingSpeak`;

        evaluateLiveAutomationRules();
    }

    async function loadLiveTelemetry() {
        const city = document.getElementById("citySelect").value;
        let query = `/api/iot/telemetry?city=${encodeURIComponent(city)}`;
        if (state.customCoords) {
            query += `&lat=${state.customCoords.lat}&lon=${state.customCoords.lon}`;
        }

        try {
            const payload = await apiFetch(query);
            applyTelemetryPayload(payload);
        } catch {
            // Direct public open-API fallback if backend isn't reachable
            try {
                const coordsMap = {
                    chennai: [13.0827, 80.2707, "Chennai, India", "ESP32-CHN-01"],
                    bengaluru: [12.9716, 77.5946, "Bengaluru, India", "ESP32-BLR-02"],
                    hyderabad: [17.3850, 78.4867, "Hyderabad, India", "ESP32-HYD-03"],
                    mumbai: [19.0760, 72.8777, "Mumbai, India", "ESP32-BOM-04"],
                    delhi: [28.6139, 77.2090, "New Delhi, India", "ESP32-DEL-05"],
                    natick: [42.2997, -71.3505, "Natick, MA", "TS-CH-12397"]
                };
                const [lat, lon, label, nodeId] = coordsMap[city] || coordsMap.chennai;
                const [wRes, aRes, tRes] = await Promise.all([
                    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,surface_pressure,wind_speed_10m`).then((r) => r.json()),
                    fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=pm10,pm2_5,us_aqi`).then((r) => r.json()),
                    fetch("https://api.thingspeak.com/channels/12397/feeds.json?results=10").then((r) => r.json())
                ]);
                applyTelemetryPayload({
                    success: true,
                    fetchedAt: new Date().toISOString(),
                    location: { key: city, name: label, nodeId },
                    weather: { live: true, current: wRes.current || {} },
                    airQuality: { live: true, current: aRes.current || {} },
                    thingspeak: { live: true, channel: tRes.channel, feeds: tRes.feeds || [], latest: (tRes.feeds || []).slice(-1)[0] }
                });
            } catch {
                applyTelemetryPayload({ success: false, location: { nodeId: "OFFLINE" }, errors: { network: "Offline" } });
            }
        }
    }

    async function loadEcosystemRepos() {
        const row = document.getElementById("ecosystemRow");
        try {
            const res = await apiFetch("/api/iot/ecosystem");
            const repos = res.repositories || [];
            row.innerHTML = repos.map((r) => `
                <a class="repo-pill" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">
                    <strong>${escapeHtml(r.label)}</strong>
                    <span>${r.live ? `★ ${Number(r.stars).toLocaleString()} · ${escapeHtml(r.language)}` : "Open on GitHub ↗"}</span>
                </a>
            `).join("");
        } catch {
            row.innerHTML = `
                <a class="repo-pill" href="https://github.com/espressif/esp-idf" target="_blank" rel="noopener noreferrer"><strong>ESP-IDF Framework</strong><span>Open on GitHub &nearr;</span></a>
                <a class="repo-pill" href="https://thingsboard.io/docs/" target="_blank" rel="noopener noreferrer"><strong>ThingsBoard Platform</strong><span>Official Docs &nearr;</span></a>
                <a class="repo-pill" href="https://mosquitto.org/documentation/" target="_blank" rel="noopener noreferrer"><strong>Eclipse Mosquitto</strong><span>MQTT Broker &nearr;</span></a>
                <a class="repo-pill" href="https://www.home-assistant.io/docs/" target="_blank" rel="noopener noreferrer"><strong>Home Assistant</strong><span>Smart Home &nearr;</span></a>
                <a class="repo-pill" href="https://docs.edgeimpulse.com/" target="_blank" rel="noopener noreferrer"><strong>Edge Impulse</strong><span>TinyML Edge AI &nearr;</span></a>
            `;
        }
    }

    document.getElementById("citySelect").addEventListener("change", () => {
        state.customCoords = null;
        localStorage.setItem(STORAGE.city, document.getElementById("citySelect").value);
        loadLiveTelemetry();
    });

    document.getElementById("refreshTelemetryBtn").addEventListener("click", loadLiveTelemetry);

    document.getElementById("geoBtn").addEventListener("click", () => {
        if (!navigator.geolocation) {
            alert("Geolocation is not supported in this browser.");
            return;
        }
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                state.customCoords = { lat: pos.coords.latitude, lon: pos.coords.longitude };
                loadLiveTelemetry();
            },
            () => alert("Location permission was denied. Using selected city feed.")
        );
    });

    function syncAutoRefresh() {
        if (state.autoRefreshTimer) {
            clearInterval(state.autoRefreshTimer);
            state.autoRefreshTimer = null;
        }
        if (document.getElementById("autoRefreshToggle").checked) {
            state.autoRefreshTimer = setInterval(loadLiveTelemetry, 30000);
        }
    }

    document.getElementById("autoRefreshToggle").addEventListener("change", syncAutoRefresh);

    /* =========================================================
       FEATURED PROJECTS + BLUEPRINT MODAL
       ========================================================= */
    function renderProjects() {
        const grid = document.getElementById("projectsGrid");
        const list = state.showAllProjects ? data.projects : data.projects.filter((p) => p.featured);
        const toggleBtn = document.getElementById("toggleAllProjectsBtn");
        toggleBtn.innerHTML = state.showAllProjects
            ? 'Show Top 3 &uarr;'
            : 'View All &rarr;';

        grid.innerHTML = list.map((p) => {
            const done = state.completedProjects.has(p.id);
            const projUrl = `iot-project.html?id=${encodeURIComponent(p.id)}`;
            return `
                <a class="project-card" href="${projUrl}">
                    <div class="project-art">
                        <i class="fa-solid ${escapeHtml(p.icon)}"></i>
                        <span class="project-level-tag">${done ? "✓ Built" : escapeHtml(p.level.split("·")[0].trim())}</span>
                    </div>
                    <div class="project-body">
                        <h3>${escapeHtml(p.title)}</h3>
                        <p>${escapeHtml(p.summary)}</p>
                        <span class="career-card-tag" style="margin-top:auto;padding-top:6px;">Open Project &rarr;</span>
                    </div>
                </a>
            `;
        }).join("");
    }

    function openProjectModal(projectId) {
        const proj = data.projects.find((p) => p.id === projectId);
        if (!proj) return;
        const done = state.completedProjects.has(proj.id);

        const html = `
            <div class="modal-box">
                <h4>System Summary · ${escapeHtml(proj.level)}</h4>
                <p style="font-size:0.87rem;color:#e2e8f0;">${escapeHtml(proj.summary)}</p>
            </div>
            <div class="modal-box">
                <h4>Hardware Bill of Materials (BOM)</h4>
                <ul class="modal-list">${proj.hardware.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul>
            </div>
            <div class="modal-box">
                <h4>Pinout &amp; Wiring Safety</h4>
                <ul class="modal-list">${proj.wiring.map((w) => `<li>${escapeHtml(w)}</li>`).join("")}</ul>
            </div>
            <div class="modal-box">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
                    <h4 style="margin:0;">Firmware Control Logic (Embedded C)</h4>
                    <button class="btn-pill btn-emerald-grad" type="button" id="runProjectLogicBtn">
                        <i class="fa-solid fa-play"></i> Run in GCC Workbench
                    </button>
                </div>
                <pre class="mqtt-log" style="color:#e2e8f0;">${escapeHtml(proj.cSnippet)}</pre>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
                <a class="btn-pill btn-outline-glow" href="${escapeHtml(proj.docUrl)}" target="_blank" rel="noopener noreferrer">
                    Open Official Build Reference &nearr;
                </a>
                <button class="btn-pill ${done ? "btn-outline-glow" : "btn-emerald-grad"}" type="button" id="toggleProjectBuiltBtn">
                    <i class="fa-solid fa-check"></i> ${done ? "Project Built (Undo)" : "Mark Project Built"}
                </button>
            </div>
        `;

        openModal("Hardware & Firmware Blueprint", proj.title, html);

        document.getElementById("runProjectLogicBtn").addEventListener("click", () => {
            document.getElementById("cWorkbenchInput").value = proj.cSnippet;
            document.getElementById("cStdinInput").value = "";
            closeModal();
            document.getElementById("cWorkbenchSection").scrollIntoView({ behavior: "smooth" });
            runCWorkbenchCode();
        });

        document.getElementById("toggleProjectBuiltBtn").addEventListener("click", () => {
            if (state.completedProjects.has(proj.id)) state.completedProjects.delete(proj.id);
            else state.completedProjects.add(proj.id);
            saveSet(STORAGE.completedProjects, state.completedProjects);
            renderProjects();
            updateEmbeddedCProgress();
            openProjectModal(proj.id);
        });
    }

    document.getElementById("toggleAllProjectsBtn").addEventListener("click", () => {
        state.showAllProjects = !state.showAllProjects;
        renderProjects();
    });

    /* =========================================================
       CAREER PATH & INTERVIEW PREP MODAL
       ========================================================= */
    function openCareerModal(initialTab = "roles") {
        const rolesHtml = data.career.roles.map((r) => `
            <div class="modal-box">
                <h4>${escapeHtml(r.title)}</h4>
                <p style="font-size:0.83rem;color:#cbd5e1;margin-bottom:4px;"><strong>Core Stack:</strong> ${escapeHtml(r.skills)}</p>
                <p style="font-size:0.82rem;color:#9eb0db;">${escapeHtml(r.focus)}</p>
            </div>
        `).join("");

        const certsHtml = data.career.certifications.map((c) => `
            <a class="resource-link-card" href="${escapeHtml(c.url)}" target="_blank" rel="noopener noreferrer">
                <div class="resource-link-meta">
                    <span class="resource-type-tag">${escapeHtml(c.provider)}</span>
                    <strong>${escapeHtml(c.title)}</strong>
                </div>
                <i class="fa-solid fa-arrow-up-right-from-square" style="color:var(--cyan);"></i>
            </a>
        `).join("");

        const qaHtml = data.career.interviewQA.map((item, idx) => `
            <div class="modal-box">
                <h4>Q${idx + 1}: ${escapeHtml(item.q)}</h4>
                <p style="font-size:0.84rem;color:#cbd5e1;">${escapeHtml(item.a)}</p>
            </div>
        `).join("");

        const html = `
            <div class="resource-filter-tabs" id="careerModalTabs">
                <button class="res-tab-btn ${initialTab === "roles" || initialTab === "skills" ? "active" : ""}" data-ctab="roles">Job Roles &amp; Skills</button>
                <button class="res-tab-btn ${initialTab === "certs" ? "active" : ""}" data-ctab="certs">Official Certifications</button>
                <button class="res-tab-btn ${initialTab === "tips" ? "active" : ""}" data-ctab="tips">Technical Interview Q&amp;A</button>
            </div>
            <div id="careerModalContent" class="modal-body-stack">
                ${initialTab === "certs" ? certsHtml : initialTab === "tips" ? qaHtml : rolesHtml}
            </div>
        `;

        openModal("IoT & Embedded Career Guidance", "Career Readiness Hub", html);

        const contentNode = document.getElementById("careerModalContent");
        modalBody.querySelectorAll("[data-ctab]").forEach((btn) => {
            btn.addEventListener("click", () => {
                modalBody.querySelectorAll("[data-ctab]").forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");
                const tab = btn.dataset.ctab;
                contentNode.innerHTML = tab === "certs" ? certsHtml : tab === "tips" ? qaHtml : rolesHtml;
            });
        });
    }

    /* Career cards & Explore Career navigate directly to iot-career.html */
    const exploreCareerNode = document.getElementById("exploreCareerBtn");
    if (exploreCareerNode && exploreCareerNode.tagName === "BUTTON") {
        exploreCareerNode.addEventListener("click", () => {
            window.location.href = "iot-career.html";
        });
    }

    /* =========================================================
       LEARNING RESOURCES (ALL VERIFIED REAL EXTERNAL LINKS)
       ========================================================= */
    function renderResources() {
        const tabs = document.querySelectorAll("#resourceTabs [data-res-cat]");
        tabs.forEach((t) => t.classList.toggle("active", t.dataset.resCat === state.resourceCategory));

        const grid = document.getElementById("resourcesGrid");
        const filtered = data.resources.filter((r) => state.resourceCategory === "all" || r.category === state.resourceCategory);

        grid.innerHTML = filtered.map((r) => `
            <a class="resource-link-card" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">
                <div class="resource-link-meta">
                    <span class="resource-type-tag">${escapeHtml(r.type)} &middot; ${escapeHtml(r.source)}</span>
                    <strong>${escapeHtml(r.title)}</strong>
                    <span>${escapeHtml(r.description)}</span>
                </div>
                <i class="fa-solid fa-arrow-up-right-from-square" style="color:var(--cyan);flex-shrink:0;"></i>
            </a>
        `).join("");
    }

    document.querySelectorAll("#resourceTabs [data-res-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
            state.resourceCategory = btn.dataset.resCat;
            renderResources();
        });
    });

    /* =========================================================
       WATCH INTRO MODAL (VIDEO TUTORIALS)
       ========================================================= */
    document.getElementById("watchIntroBtn").addEventListener("click", () => {
        const videos = data.resources.filter((r) => r.category === "videos");
        const html = `
            <div class="modal-box">
                <h4>Getting Started with IoT &amp; Smart Systems</h4>
                <p style="font-size:0.86rem;color:#cbd5e1;">
                    Follow our 5-step architecture: Electronics fundamentals &rarr; Embedded C firmware on ESP32/Arduino &rarr;
                    MQTT &amp; sensor telemetry &rarr; Closed-loop smart automation &rarr; Edge AI &amp; cloud security.
                    Open any verified video course search below:
                </p>
            </div>
            ${videos.map((v) => `
                <a class="resource-link-card" href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer">
                    <div class="resource-link-meta">
                        <span class="resource-type-tag">${escapeHtml(v.source)}</span>
                        <strong>${escapeHtml(v.title)}</strong>
                        <span>${escapeHtml(v.description)}</span>
                    </div>
                    <i class="fa-solid fa-circle-play" style="color:#f43f5e;font-size:1.3rem;"></i>
                </a>
            `).join("")}
        `;
        openModal("Video Orientation", "Watch IoT & Embedded Courses", html);
    });

    /* =========================================================
       CERTIFICATION ASSESSMENT & PRINTABLE CERTIFICATE
       ========================================================= */
    function openCertificationModal() {
        const passed = localStorage.getItem(STORAGE.certPassed) === "true";
        const savedScore = localStorage.getItem(STORAGE.certScore) || "0";

        if (passed) {
            renderCertificateView(savedScore);
            return;
        }

        const answers = new Array(data.certQuiz.length).fill(null);
        const questionsHtml = data.certQuiz.map((item, qIdx) => `
            <div class="modal-box">
                <h4>Q${qIdx + 1}. ${escapeHtml(item.q)}</h4>
                <div>
                    ${item.options.map((opt, oIdx) => `
                        <button class="quiz-option-btn" type="button" data-q="${qIdx}" data-o="${oIdx}">
                            ${String.fromCharCode(65 + oIdx)}. ${escapeHtml(opt)}
                        </button>
                    `).join("")}
                </div>
            </div>
        `).join("");

        openModal(
            "Pass 6 / 8 Questions to Earn Certificate",
            "IoT & Embedded C Readiness Exam",
            `${questionsHtml}
             <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
                <span id="examFeedback" style="font-size:0.86rem;color:#9eb0db;">Select an option for each question.</span>
                <button class="btn-pill btn-amber-grad hero-btn-lg" type="button" id="submitCertExamBtn">Submit Exam &rarr;</button>
             </div>`
        );

        modalBody.querySelectorAll("[data-q]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const q = Number(btn.dataset.q);
                const o = Number(btn.dataset.o);
                answers[q] = o;
                modalBody.querySelectorAll(`[data-q="${q}"]`).forEach((b) => b.classList.remove("selected"));
                btn.classList.add("selected");
            });
        });

        document.getElementById("submitCertExamBtn").addEventListener("click", () => {
            if (answers.some((a) => a === null)) {
                document.getElementById("examFeedback").textContent = "Please answer all 8 questions before submitting.";
                return;
            }
            let score = 0;
            data.certQuiz.forEach((q, idx) => {
                const chosen = answers[idx];
                const isCorrect = chosen === q.answer;
                if (isCorrect) score++;
                modalBody.querySelectorAll(`[data-q="${idx}"]`).forEach((b) => {
                    b.disabled = true;
                    const optIdx = Number(b.dataset.o);
                    if (optIdx === q.answer) b.classList.add("correct");
                    else if (optIdx === chosen) b.classList.add("wrong");
                });
            });

            if (score >= 6) {
                localStorage.setItem(STORAGE.certPassed, "true");
                localStorage.setItem(STORAGE.certScore, `${score}/${data.certQuiz.length}`);
                updateEmbeddedCProgress();
                renderCertificateView(`${score}/${data.certQuiz.length}`);
            } else {
                document.getElementById("examFeedback").textContent =
                    `You scored ${score}/${data.certQuiz.length}. Review highlighted answers and try again (need 6/8).`;
            }
        });
    }

    function renderCertificateView(scoreText) {
        const learner = localStorage.getItem("studentName") || "Embedded & IoT Learner";
        const today = new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
        const html = `
            <div class="certificate-preview">
                <div style="font-size:0.78rem;letter-spacing:0.14em;color:#fde047;margin-bottom:8px;">CAREERGUIDE AI · HARDWARE &amp; FIRMWARE TRACK</div>
                <h2 style="font-size:1.65rem;margin-bottom:8px;">Certificate of Achievement</h2>
                <p style="font-size:0.9rem;color:#cbd5e1;margin-bottom:14px;">Awarded to</p>
                <div style="font-size:1.5rem;font-weight:800;color:var(--cyan);margin-bottom:12px;">${escapeHtml(learner)}</div>
                <p style="font-size:0.88rem;color:#e2e8f0;max-width:520px;margin:0 auto 14px;">
                    For completing the IoT &amp; Smart Systems curriculum, Embedded C firmware labs, and passing the readiness assessment (${escapeHtml(scoreText)}).
                </p>
                <div style="font-size:0.78rem;color:#9eb0db;">Issued on ${escapeHtml(today)}</div>
            </div>
            <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                <button class="btn-pill btn-outline-glow" type="button" id="retakeExamBtn">Retake Assessment</button>
                <button class="btn-pill btn-amber-grad" type="button" onclick="window.print()">
                    <i class="fa-solid fa-print"></i> Print / Save PDF Certificate
                </button>
            </div>
        `;
        openModal("Achievement Unlocked", "IoT & Smart Systems Certificate", html);
        document.getElementById("retakeExamBtn").addEventListener("click", () => {
            localStorage.removeItem(STORAGE.certPassed);
            openCertificationModal();
        });
    }

    const profileChipBtn = document.getElementById("openProfileBtn");
    if (profileChipBtn) {
        try {
            const p = JSON.parse(localStorage.getItem("studentProfile_v1") || "{}");
            const nm = p.full_name || localStorage.getItem("studentName") || "";
            if (nm.trim()) {
                profileChipBtn.textContent = nm.trim().charAt(0).toUpperCase();
                profileChipBtn.title = `${nm} — Open & Edit Profile`;
                profileChipBtn.style.fontWeight = "800";
            }
        } catch { /* ignore */ }
    }

    /* =========================================================
       SETTINGS MODAL
       ========================================================= */
    document.getElementById("openSettingsBtn").addEventListener("click", () => {
        const isCompact = document.body.classList.contains("compact-mode");
        const html = `
            <div class="modal-box">
                <h4>Display &amp; Telemetry Preferences</h4>
                <label style="display:flex;align-items:center;gap:10px;font-size:0.88rem;cursor:pointer;margin-bottom:10px;">
                    <input type="checkbox" id="compactModeCheckbox" ${isCompact ? "checked" : ""}>
                    <span>Compact vertical spacing</span>
                </label>
                <p style="font-size:0.8rem;color:#9eb0db;">Live telemetry uses real public Open-Meteo and MathWorks ThingSpeak feeds for the city selected in the Telemetry Hub.</p>
            </div>
            <div class="modal-box">
                <h4>Reset Saved IoT Progress</h4>
                <p style="font-size:0.82rem;color:#9eb0db;margin-bottom:10px;">Clears completed IoT modules, projects, and roadmap milestones stored in this browser (your 100 Embedded C solved problems stay safe).</p>
                <button class="btn-pill btn-outline-glow" type="button" id="resetIotProgressBtn" style="border-color:var(--rose);color:#fda4af;">
                    Reset IoT Portal Progress
                </button>
            </div>
        `;
        openModal("Portal Preferences", "Settings", html);
        document.getElementById("compactModeCheckbox").addEventListener("change", (e) => {
            document.body.classList.toggle("compact-mode", e.target.checked);
            localStorage.setItem(STORAGE.compactMode, String(e.target.checked));
        });
        document.getElementById("resetIotProgressBtn").addEventListener("click", () => {
            Object.values(STORAGE).forEach((k) => localStorage.removeItem(k));
            state.completedModules.clear();
            state.completedMilestones.clear();
            state.completedProjects.clear();
            renderModules();
            renderProjects();
            updateEmbeddedCProgress();
            closeModal();
        });
    });

    /* =========================================================
       GLOBAL SEARCH ACROSS EVERYTHING
       ========================================================= */
    const searchInput = document.getElementById("globalSearch");
    const searchResults = document.getElementById("searchResults");

    const searchIndex = [
        ...data.modules.map((m) => ({
            type: "Module",
            title: m.title,
            sub: `${m.subtitle} · ${m.level}`,
            action: () => { window.location.href = `iot-module.html?id=${encodeURIComponent(m.id)}`; }
        })),
        ...data.projects.map((p) => ({
            type: "Project",
            title: p.title,
            sub: p.level,
            action: () => { window.location.href = `iot-project.html?id=${encodeURIComponent(p.id)}`; }
        })),
        ...data.roadmapSteps.map((s) => ({
            type: "Roadmap",
            title: `Step ${s.step}: ${s.title}`,
            sub: s.bullets,
            action: () => {
                state.selectedStep = s.step;
                renderRoadmapSteps();
                document.getElementById("roadmapSection").scrollIntoView({ behavior: "smooth" });
            }
        })),
        ...data.resources.map((r) => ({
            type: r.type,
            title: r.title,
            sub: `${r.source} · Opens external guide`,
            action: () => window.open(r.url, "_blank", "noopener,noreferrer")
        }))
    ];

    searchInput.addEventListener("input", () => {
        const q = searchInput.value.trim().toLowerCase();
        if (!q) {
            searchResults.hidden = true;
            return;
        }
        const hits = searchIndex.filter((item) =>
            `${item.title} ${item.sub} ${item.type}`.toLowerCase().includes(q)
        ).slice(0, 8);

        searchResults.innerHTML = hits.length
            ? hits.map((h, i) => `
                <button class="search-hit" type="button" data-hit="${i}">
                    <strong>${escapeHtml(h.title)}</strong>
                    <span>${escapeHtml(h.type)} &middot; ${escapeHtml(h.sub)}</span>
                </button>
            `).join("")
            : `<div style="padding:10px;font-size:0.82rem;color:#9eb0db;">No matching IoT topics or resources found.</div>`;

        searchResults.hidden = false;
        searchResults.querySelectorAll("[data-hit]").forEach((btn) => {
            btn.addEventListener("click", () => {
                hits[Number(btn.dataset.hit)].action();
                searchResults.hidden = true;
            });
        });
    });

    searchInput.addEventListener("click", (e) => e.stopPropagation());

    /* =========================================================
       CTA SCROLL BUTTONS
       ========================================================= */
    document.getElementById("startLearningBtn").addEventListener("click", () => {
        document.getElementById("modulesSection").scrollIntoView({ behavior: "smooth" });
    });
    document.getElementById("promoGetStartedBtn").addEventListener("click", () => {
        window.location.href = "iot-module.html?id=embedded-systems";
    });

    document.querySelectorAll("[data-theme-btn]").forEach((btn) => {
        btn.addEventListener("click", () => applyColorTheme(btn.dataset.themeBtn));
    });

    /* =========================================================
       INITIALIZE
       ========================================================= */
    applyColorTheme(localStorage.getItem(STORAGE.theme) || "cyber");
    const savedCity = localStorage.getItem(STORAGE.city);
    if (savedCity && document.querySelector(`#citySelect option[value="${savedCity}"]`)) {
        document.getElementById("citySelect").value = savedCity;
    }
    if (localStorage.getItem(STORAGE.compactMode) === "true") {
        document.body.classList.add("compact-mode");
    }

    renderRoadmapSteps();
    renderTrending();
    renderModules();
    loadCPreset("hello");
    renderProjects();
    renderResources();
    updateEmbeddedCProgress();
    loadLiveTelemetry();
    loadEcosystemRepos();
    syncAutoRefresh();
})();

