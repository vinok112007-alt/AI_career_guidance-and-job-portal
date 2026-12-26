/* =========================================================
   IoT & SMART SYSTEMS DEDICATED CAREER PATH CONTROLLER
   ========================================================= */

(() => {
    const portalData = window.IOT_PORTAL_DATA || {};

    const STORAGE = {
        theme: "iotSmartSystems.theme.v1",
        targetRole: "iotCareer.targetRole.v1",
        skills: "iotCareer.skills.v1",
        confidentQuestions: "iotCareer.confidentQ.v1",
        modules: "iotSmartSystems.modules.v1",
        projects: "iotSmartSystems.projects.v1"
    };

    const ROLES = [
        {
            id: "iot-firmware",
            title: "IoT Firmware Engineer",
            level: "Entry → Mid Level",
            stack: ["Embedded C", "ESP-IDF / STM32", "FreeRTOS", "I2C / SPI / UART", "OTA"],
            focus: "Write low-level microcontroller drivers, interrupt handlers, deep-sleep loops, and reliable sensor acquisition firmware.",
            companies: "Semiconductor vendors, smart metering, automotive telematics, consumer electronics.",
            recommendedModule: "embedded-systems"
        },
        {
            id: "iot-cloud",
            title: "IoT Cloud & Telemetry Engineer",
            level: "Entry → Mid Level",
            stack: ["MQTT / TLS", "AWS IoT Core", "ThingsBoard", "Python / FastAPI", "Time-Series DB"],
            focus: "Design MQTT topic hierarchies, Device Shadows, alert rule chains, and scalable telemetry ingestion pipelines.",
            companies: "Cloud platform teams, fleet logistics, connected agriculture, energy SaaS.",
            recommendedModule: "iot-cloud-platforms"
        },
        {
            id: "edge-ai",
            title: "Smart Systems & Edge AI Engineer",
            level: "Intermediate → Advanced",
            stack: ["C / C++", "TinyML / Edge Impulse", "DSP / FFT", "ESP32-S3", "Home Assistant"],
            focus: "Build closed-loop smart home/industrial systems with quantized on-device anomaly models and deterministic safety rules.",
            companies: "Industrial predictive maintenance, smart building tech, robotics & drone startups.",
            recommendedModule: "ai-iot-integration"
        },
        {
            id: "hw-validation",
            title: "Hardware & Embedded QA Engineer",
            level: "Entry Level",
            stack: ["Multimeter", "Logic Analyzer", "Relay / Flyback Safety", "Serial Test Automation", "Python"],
            focus: "Validate ADC accuracy, brownout recovery, Wi-Fi disconnect resilience, and automated hardware-in-the-loop regression suites.",
            companies: "Consumer hardware, medical wearables, EV controllers, OEM manufacturing.",
            recommendedModule: "smart-home-systems"
        }
    ];

    const SKILL_GROUPS = [
        {
            group: "Embedded C & Microcontroller Core",
            items: [
                { id: "sk-c-bits", label: "Bitwise Register Masks (SET/CLEAR/TOGGLE_BIT)" },
                { id: "sk-c-ptr", label: "Pointers, Struct Packing & Fixed-Width <stdint.h>" },
                { id: "sk-c-isr", label: "Interrupt Service Routines (ISR) & volatile Qualifier" },
                { id: "sk-c-rtos", label: "FreeRTOS Tasks, Queues & Mutexes" }
            ]
        },
        {
            group: "Sensors, Buses & Power Safety",
            items: [
                { id: "sk-bus-i2c", label: "I2C (SDA/SCL + 4.7k Pull-Ups) & Bus Scanning" },
                { id: "sk-bus-spi", label: "SPI Chip Select, CPOL/CPHA & UART Framing" },
                { id: "sk-pwr-adc", label: "12-bit ADC Scaling & 3.3V Level Shifting" },
                { id: "sk-pwr-opto", label: "Optoisolated Relays, Flyback Diodes & Hysteresis" }
            ]
        },
        {
            group: "IoT Networking & Cloud Security",
            items: [
                { id: "sk-net-mqtt", label: "MQTT Topics, QoS 0/1/2, Retained & Last Will (LWT)" },
                { id: "sk-cld-aws", label: "AWS IoT Device Shadows / ThingsBoard Rule Chains" },
                { id: "sk-sec-tls", label: "TLS X.509 Mutual Auth & Secret Management" },
                { id: "sk-sec-ota", label: "Dual-Partition OTA Updates & Rollback Protection" }
            ]
        },
        {
            group: "Edge AI, Telemetry & Verification",
            items: [
                { id: "sk-ai-dsp", label: "Moving Average / Median Noise Filtering in C" },
                { id: "sk-ai-tiny", label: "TinyML Int8 Quantization & Anomaly Detection" },
                { id: "sk-qa-dbg", label: "Serial Trace Debugging & Disconnect Fail-Safes" },
                { id: "sk-qa-doc", label: "Clear Wiring Schematics, BOM & Test Evidence" }
            ]
        }
    ];

    const INTERVIEW_QUESTIONS = [
        {
            topic: "Embedded C",
            q: "Why must a flag modified inside an ISR and checked in main() be marked volatile in C?",
            a: "Without volatile, the compiler may optimize reads of the variable into a CPU register inside a loop and never re-read SRAM when the ISR updates it. volatile forces every read/write to hit memory. For multi-byte variables on 8-bit MCUs, pair it with brief interrupt masking for atomicity."
        },
        {
            topic: "Embedded C",
            q: "Why should dynamic malloc()/free() generally be avoided inside long-running firmware control loops?",
            a: "MCUs have tiny SRAM (2–512 KB) without virtual memory. Repeated allocation/free fragments the heap until an allocation unexpectedly returns NULL and crashes hours later. Static arrays and fixed-size ring buffers give deterministic O(1) memory."
        },
        {
            topic: "Hardware",
            q: "How do you safely drive a 5V or 12V DC water pump from a 3.3V ESP32 GPIO pin?",
            a: "Never power a motor directly from a GPIO pin (max ~20-40 mA). Use an optoisolated relay or logic-level MOSFET powered by a separate 5V/12V supply with a common ground, plus a reverse-biased flyback diode (e.g. 1N4007) across the motor terminals to clamp inductive spikes."
        },
        {
            topic: "Hardware",
            q: "What causes relay chattering near a temperature setpoint, and how do you fix it in firmware?",
            a: "Sensor noise near a single threshold flips output rapidly (e.g. 29.9C -> 30.0C -> 29.9C). Fix it with hysteresis (turn ON >= 30.0C, turn OFF <= 28.0C) plus a minimum cooldown interval."
        },
        {
            topic: "Protocols",
            q: "Why does I2C require external pull-up resistors on SDA and SCL, while SPI usually does not?",
            a: "I2C drivers are open-drain (they pull lines LOW and float HIGH), so pull-ups (often 4.7 kΩ to 3.3V) are required to restore logic HIGH. SPI uses push-pull drivers that actively drive both HIGH and LOW."
        },
        {
            topic: "Protocols",
            q: "How does MQTT Last Will and Testament (LWT) help detect dead field sensors?",
            a: "During CONNECT, the sensor registers a LWT topic/payload (e.g. status='offline'). If the broker stops receiving PINGREQ keepalives and the TCP socket times out unexpectedly, the broker automatically publishes the LWT message to notify dashboards."
        },
        {
            topic: "Protocols",
            q: "What protects an IoT node if a remote Over-The-Air (OTA) firmware update crashes on boot?",
            a: "Dual OTA partitions (ota_0 and ota_1) combined with bootloader rollback protection: the MCU boots the new image as PENDING_VERIFY and automatically reverts to the previous working slot if it resets before passing network self-checks."
        }
    ];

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

    /* Theme switcher (shared with iot.html & iot-module.html) */
    function applyColorTheme(themeName) {
        const allowed = ["cyber", "aurora", "solar", "synthwave", "prism"];
        const chosen = allowed.includes(themeName) ? themeName : "cyber";
        if (chosen === "cyber") document.documentElement.removeAttribute("data-iot-theme");
        else document.documentElement.setAttribute("data-iot-theme", chosen);
        document.querySelectorAll("[data-theme-btn]").forEach((btn) => {
            btn.classList.toggle("active", btn.dataset.themeBtn === chosen);
        });
        try { localStorage.setItem(STORAGE.theme, chosen); } catch { /* ignore */ }
    }

    document.querySelectorAll("[data-theme-btn]").forEach((btn) => {
        btn.addEventListener("click", () => applyColorTheme(btn.dataset.themeBtn));
    });
    applyColorTheme(localStorage.getItem(STORAGE.theme) || "cyber");

    /* Mobile sidebar toggle */
    const sidebar = document.getElementById("sidebar");
    document.getElementById("mobileMenuBtn").addEventListener("click", () => {
        sidebar.classList.toggle("open");
    });

    const selectedSkills = readSet(STORAGE.skills);
    const confidentQuestions = readSet(STORAGE.confidentQuestions);
    let targetRoleId = localStorage.getItem(STORAGE.targetRole) || ROLES[0].id;

    function updateReadinessDashboard() {
        let solvedC = [];
        try { solvedC = JSON.parse(localStorage.getItem("solvedProblemIds_c") || "[]"); } catch { solvedC = []; }
        const cCount = Array.isArray(solvedC) ? solvedC.length : 0;
        const doneMods = readSet(STORAGE.modules).size;
        const doneProjs = readSet(STORAGE.projects).size;
        const totalSkills = SKILL_GROUPS.reduce((acc, g) => acc + g.items.length, 0);

        const skillPct = totalSkills ? (selectedSkills.size / totalSkills) : 0;
        const modProjPct = (doneMods + doneProjs) / 11;
        const cPct = Math.min(1, cCount / 25);
        const readiness = Math.round((skillPct * 0.5 + modProjPct * 0.3 + cPct * 0.2) * 100);

        document.getElementById("careerReadinessPct").textContent = `${readiness}%`;
        document.getElementById("careerCSolved").textContent = `${cCount} / 100`;
        document.getElementById("careerModProj").textContent = `${doneMods + doneProjs} / 11`;
        document.getElementById("skillCountChip").textContent = `${selectedSkills.size} / ${totalSkills} Mastered`;

        const roleObj = ROLES.find((r) => r.id === targetRoleId) || ROLES[0];
        document.getElementById("targetRoleLabel").textContent = roleObj.title.replace(" Engineer", "");
    }

    /* 1. Render Job Roles */
    function renderRoles() {
        const grid = document.getElementById("careerRolesGrid");
        grid.innerHTML = ROLES.map((r) => {
            const isTarget = r.id === targetRoleId;
            return `
                <article class="career-role-card ${isTarget ? "targeted" : ""}">
                    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                        <div>
                            <span style="font-size:0.72rem;color:var(--cyan);font-weight:700;">${escapeHtml(r.level)}</span>
                            <h3 style="font-size:1.05rem;">${escapeHtml(r.title)}</h3>
                        </div>
                        <button class="btn-pill ${isTarget ? "btn-emerald-grad" : "btn-outline-glow"}" type="button" data-select-role="${escapeHtml(r.id)}">
                            ${isTarget ? "✓ Target Role" : "Set as Target"}
                        </button>
                    </div>
                    <p style="font-size:0.84rem;color:var(--text-muted);">${escapeHtml(r.focus)}</p>
                    <div style="display:flex;flex-wrap:wrap;gap:6px;">
                        ${r.stack.map((s) => `<span class="quick-stat-chip">${escapeHtml(s)}</span>`).join("")}
                    </div>
                    <div style="font-size:0.78rem;color:var(--text-soft);"><strong>Hiring Teams:</strong> ${escapeHtml(r.companies)}</div>
                    <div style="margin-top:auto;padding-top:6px;">
                        <a class="btn-pill btn-primary-grad" href="iot-module.html?id=${encodeURIComponent(r.recommendedModule)}">
                            Open Recommended Module &rarr;
                        </a>
                    </div>
                </article>
            `;
        }).join("");

        grid.querySelectorAll("[data-select-role]").forEach((btn) => {
            btn.addEventListener("click", () => {
                targetRoleId = btn.dataset.selectRole;
                localStorage.setItem(STORAGE.targetRole, targetRoleId);
                document.getElementById("resumeRoleSelect").value = targetRoleId;
                renderRoles();
                updateReadinessDashboard();
                generateResumeBullets();
            });
        });
    }

    /* 2. Render Skills Checklist */
    function renderSkillMatrix() {
        const grid = document.getElementById("skillGroupsGrid");
        grid.innerHTML = SKILL_GROUPS.map((grp) => `
            <div class="skill-group-box">
                <h3>${escapeHtml(grp.group)}</h3>
                ${grp.items.map((item) => `
                    <label class="skill-check-row">
                        <input type="checkbox" data-skill-id="${escapeHtml(item.id)}" ${selectedSkills.has(item.id) ? "checked" : ""}>
                        <span>${escapeHtml(item.label)}</span>
                    </label>
                `).join("")}
            </div>
        `).join("");

        grid.querySelectorAll("[data-skill-id]").forEach((cb) => {
            cb.addEventListener("change", () => {
                if (cb.checked) selectedSkills.add(cb.dataset.skillId);
                else selectedSkills.delete(cb.dataset.skillId);
                saveSet(STORAGE.skills, selectedSkills);
                updateReadinessDashboard();
            });
        });
    }

    /* 3. Render Verified Certifications */
    const certs = portalData.career?.certifications || [
        { title: "Cisco NetAcad: Introduction to IoT & Digital Transformation", provider: "Cisco Networking Academy (Free Online Course)", url: "https://www.netacad.com/courses/iot/introduction-iot-digital-transformation" },
        { title: "AWS Skill Builder: AWS IoT Learning Plan Foundations", provider: "AWS Skill Builder (Free Online Course)", url: "https://skillbuilder.aws/learn/course/external/view/elearning/aws-iot-learning-plan-foundations" },
        { title: "AWS Skill Builder: Getting Started with AWS IoT", provider: "AWS Skill Builder (Digital Course)", url: "https://skillbuilder.aws/learn/course/external/view/elearning/getting-started-with-aws-iot" },
        { title: "Microsoft Azure IoT Developer (AZ-220)", provider: "Microsoft Learn (Online Course & Exam)", url: "https://learn.microsoft.com/en-us/credentials/certifications/exams/az-220/" },
        { title: "Internet of Things Specializations", provider: "Coursera", url: "https://www.coursera.org/search?query=internet%20of%20things" }
    ];
    document.getElementById("careerCertsGrid").innerHTML = certs.map((c) => `
        <a class="resource-link-card" href="${escapeHtml(c.url)}" target="_blank" rel="noopener noreferrer">
            <div class="resource-link-meta">
                <span class="resource-type-tag">${escapeHtml(c.provider)}</span>
                <strong>${escapeHtml(c.title)}</strong>
                <span>Opens official certification syllabus in new tab</span>
            </div>
            <i class="fa-solid fa-arrow-up-right-from-square" style="color:var(--cyan);"></i>
        </a>
    `).join("");

    /* 4. Resume Bullet Builder */
    const roleSelect = document.getElementById("resumeRoleSelect");
    roleSelect.innerHTML = ROLES.map((r) => `<option value="${escapeHtml(r.id)}">${escapeHtml(r.title)}</option>`).join("");
    roleSelect.value = targetRoleId;

    const projects = portalData.projects || [
        { id: "smart-irrigation", title: "Smart Irrigation System" },
        { id: "smart-home-automation", title: "Smart Home Automation" },
        { id: "health-monitoring", title: "Health Monitoring System" }
    ];
    const projSelect = document.getElementById("resumeProjectSelect");
    projSelect.innerHTML = projects.map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.title)}</option>`).join("");

    function generateResumeBullets() {
        const roleObj = ROLES.find((r) => r.id === roleSelect.value) || ROLES[0];
        const projObj = projects.find((p) => p.id === projSelect.value) || projects[0];
        const board = document.getElementById("resumeBoardInput").value.trim() || "ESP32, Sensors";
        const cloud = document.getElementById("resumeCloudInput").value.trim() || "MQTT, ThingsBoard";

        let solvedC = [];
        try { solvedC = JSON.parse(localStorage.getItem("solvedProblemIds_c") || "[]"); } catch { solvedC = []; }
        const cCount = Array.isArray(solvedC) ? solvedC.length : 0;

        const output =
`TARGET ROLE: ${roleObj.title}
PROJECT: ${projObj.title}

RESUME BULLET POINTS:
• Engineered an end-to-end ${projObj.title} on ${board}, writing deterministic Embedded C11 firmware with moving-average filtering, bounds validation, and hardware fail-safe cutoffs.
• Implemented bi-directional telemetry and automated control loops over ${cloud}, keeping local relay/sensor actuation functional during network drops.
• Validated hardware power rails, pull-up resistors, and edge cases; completed ${cCount} Embedded C firmware challenges covering bitmasks, ring buffers, and serial protocol parsing.

60-SECOND INTERVIEW PITCH:
"For my ${projObj.title}, I paired ${board} with ${cloud}. On the firmware side, I prevented sensor noise glitches using software filtering and hysteresis thresholds, separated high-current relay rails cleanly for safety, and verified failure recovery when a sensor or Wi-Fi link disconnects."`;

        document.getElementById("resumeOutputText").textContent = output;
    }

    document.getElementById("generateResumeBtn").addEventListener("click", generateResumeBullets);
    [roleSelect, projSelect].forEach((el) => el.addEventListener("change", generateResumeBullets));

    document.getElementById("copyResumeBtn").addEventListener("click", async () => {
        const text = document.getElementById("resumeOutputText").textContent;
        const msg = document.getElementById("copyConfirmText");
        try {
            await navigator.clipboard.writeText(text);
            msg.textContent = "✓ Copied resume bullets to clipboard!";
        } catch {
            msg.textContent = "Select text and press Ctrl+C to copy.";
        }
    });

    /* 5. Interview Simulator + Live GCC C Warmup */
    function renderInterviewCards() {
        const topic = document.getElementById("interviewFilterSelect").value;
        const filtered = INTERVIEW_QUESTIONS.filter((q) => topic === "all" || q.topic === topic);
        const grid = document.getElementById("interviewCardsGrid");

        grid.innerHTML = filtered.map((item, idx) => {
            const isConf = confidentQuestions.has(item.q);
            return `
                <article class="interview-card">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
                        <span class="resource-type-tag">${escapeHtml(item.topic)}</span>
                        <button class="btn-pill ${isConf ? "btn-emerald-grad" : "btn-outline-glow"}" type="button" data-conf-idx="${idx}" style="padding:4px 10px;font-size:0.74rem;">
                            ${isConf ? "✓ Confident" : "Mark Confident"}
                        </button>
                    </div>
                    <h4 style="font-size:0.96rem;">Q${idx + 1}. ${escapeHtml(item.q)}</h4>
                    <div>
                        <button class="btn-pill btn-outline-glow" type="button" data-reveal-idx="${idx}" style="padding:5px 12px;font-size:0.78rem;">
                            Reveal Model Answer
                        </button>
                    </div>
                    <div class="interview-answer" id="ansBox_${idx}" hidden>${escapeHtml(item.a)}</div>
                </article>
            `;
        }).join("");

        grid.querySelectorAll("[data-reveal-idx]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const box = document.getElementById(`ansBox_${btn.dataset.revealIdx}`);
                box.hidden = !box.hidden;
                btn.textContent = box.hidden ? "Reveal Model Answer" : "Hide Answer";
            });
        });

        grid.querySelectorAll("[data-conf-idx]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const qText = filtered[Number(btn.dataset.confIdx)].q;
                if (confidentQuestions.has(qText)) confidentQuestions.delete(qText);
                else confidentQuestions.add(qText);
                saveSet(STORAGE.confidentQuestions, confidentQuestions);
                renderInterviewCards();
            });
        });
    }

    document.getElementById("interviewFilterSelect").addEventListener("change", renderInterviewCards);

    /* Live GCC C Interview Warmup */
    document.getElementById("careerCInput").value =
`#include <stdio.h>
#include <stdint.h>

/* Classic Embedded C interview problem: swap bytes (endianness) of uint16_t */
int main(void) {
    uint16_t raw = 0;
    if (scanf("%hx", &raw) == 1) {
        uint16_t swapped = (uint16_t)((raw >> 8) | (raw << 8));
        printf("BigEndian=0x%04X -> Swapped=0x%04X\\n", raw, swapped);
    }
    return 0;
}`;
    document.getElementById("careerCStdin").value = "12AB";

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

    document.getElementById("runCareerCBtn").addEventListener("click", async () => {
        const code = document.getElementById("careerCInput").value;
        const stdin = document.getElementById("careerCStdin").value;
        const out = document.getElementById("careerCOutput");
        const btn = document.getElementById("runCareerCBtn");
        btn.disabled = true;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Running...';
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
                    out.textContent = `❌ Error:\n\n${res.error || "Failed"}`;
                } else {
                    out.classList.remove("error");
                    out.textContent = `✅ Output:\n\n${res.output || "(Done)"}`;
                }
                btn.disabled = false;
                btn.innerHTML = '<i class="fa-solid fa-play"></i> Run Interview C Code';
                return;
            } catch { /* try next base */ }
        }
        out.classList.add("error");
        out.textContent = "❌ Could not reach FastAPI GCC backend on port 8000.";
        btn.disabled = false;
        btn.innerHTML = '<i class="fa-solid fa-play"></i> Run Interview C Code';
    });

    /* Handle ?tab=... deep links from iot.html */
    const tabParam = new URLSearchParams(window.location.search).get("tab");
    const sectionMap = {
        roles: "rolesSection",
        skills: "skillsSection",
        certs: "certsSection",
        tips: "interviewSection",
        resume: "resumeSection"
    };

    renderRoles();
    renderSkillMatrix();
    generateResumeBullets();
    renderInterviewCards();
    updateReadinessDashboard();

    if (tabParam && sectionMap[tabParam]) {
        setTimeout(() => {
            document.getElementById(sectionMap[tabParam])?.scrollIntoView({ behavior: "smooth" });
        }, 120);
    }
})();

