/* =========================================================
   VP CAREER GUIDANCE
   DYNAMIC MULTI-COURSE CERTIFICATE SYSTEM
   Supports IoT & Smart Systems (5 Modules), Individual IoT Modules,
   Embedded C, Python, Java, SQL, and Custom Courses
   ========================================================= */

const COURSE_CATALOG = {
    ev: {
        name: "EV Power & Electronics Certification",
        tag: "EV POWER & ELECTRONICS ACHIEVEMENT",
        progressLabel: "Modules Completed",
        statLabel: "Modules Done",
        unlockHint: "Complete all 6 EV Power & Electronics modules to unlock your VP Career Guidance Certification.",
        tail: "covering DC/AC Circuits, Power Electronics & SiC Inverters, BLDC/PMSM FOC Machines, Smart BMS Balancing, EV Control/CAN/OCPP, and Hybrid Powertrains.",
        required: 6,
        getDone: () => {
            try {
                const set = new Set(JSON.parse(localStorage.getItem("evDomain.modules.v1") || "[]"));
                return Math.min(6, set.size);
            } catch {
                return 0;
            }
        },
        getXp: () => {
            try {
                const mods = JSON.parse(localStorage.getItem("evDomain.modules.v1") || "[]").length;
                const projs = JSON.parse(localStorage.getItem("evDomain.projects.v1") || "[]").length;
                return mods * 150 + projs * 200;
            } catch {
                return 0;
            }
        }
    },
    robotics: {
        name: "Robotics & Automation Certification",
        tag: "ROBOTICS & AUTOMATION ACHIEVEMENT",
        progressLabel: "Modules Completed",
        statLabel: "Modules Done",
        unlockHint: "Complete all 12 Robotics & Automation core modules to unlock your VP Career Guidance Certification.",
        tail: "covering Electronics, Embedded C/Python, Microcontrollers & PWM, Sensors, Motors & Drivers, Robotics Fundamentals, Kinematics, PID Control, PLC Automation, Computer Vision, IoT, and ROS 2 AI.",
        required: 12,
        getDone: () => {
            try {
                const set = new Set(JSON.parse(localStorage.getItem("roboticsDomain.modules.v1") || "[]"));
                return Math.min(12, set.size);
            } catch {
                return 0;
            }
        },
        getXp: () => {
            try {
                const mods = JSON.parse(localStorage.getItem("roboticsDomain.modules.v1") || "[]").length;
                const projs = JSON.parse(localStorage.getItem("roboticsDomain.projects.v1") || "[]").length;
                return mods * 120 + projs * 150;
            } catch {
                return 0;
            }
        }
    },
    vlsi: {
        name: "VLSI Certification",
        tag: "VLSI CERTIFICATION ACHIEVEMENT",
        progressLabel: "Modules Completed",
        statLabel: "Modules Done",
        unlockHint: "Complete all 9 core VLSI modules to unlock your VP Career Guidance VLSI Certification.",
        tail: "covering Digital Logic, Combinational & Sequential Circuits, CMOS Physics, Computer Organization, Verilog HDL, FSM Design, Testbenches, EDA & STA Timing, and Verification Prep.",
        required: 9,
        getDone: () => {
            try {
                const set = new Set(JSON.parse(localStorage.getItem("vlsiDomain.modules.v1") || "[]"));
                return Math.min(9, set.size);
            } catch {
                return 0;
            }
        },
        getXp: () => {
            try {
                const mods = JSON.parse(localStorage.getItem("vlsiDomain.modules.v1") || "[]").length;
                const projs = JSON.parse(localStorage.getItem("vlsiDomain.projects.v1") || "[]").length;
                const coding = JSON.parse(localStorage.getItem("vlsiDomain.coding.v1") || "[]").length;
                return mods * 120 + projs * 150 + coding * 40;
            } catch {
                return 0;
            }
        }
    },
    iot: {
        name: "IoT & Smart Systems Program",
        tag: "IOT & SMART SYSTEMS ACHIEVEMENT",
        progressLabel: "Modules Completed",
        statLabel: "Modules Done",
        unlockHint: "Complete all 5 IoT & Smart Systems modules to unlock your certificate.",
        tail: "covering Embedded C firmware, sensors, MQTT protocols, smart automation, cloud platforms, and Edge AI integration.",
        required: 5,
        getDone: () => {
            try {
                const set = new Set(JSON.parse(localStorage.getItem("iotSmartSystems.modules.v1") || "[]"));
                return Math.min(5, set.size);
            } catch {
                return 0;
            }
        },
        getXp: () => {
            try {
                const mods = JSON.parse(localStorage.getItem("iotSmartSystems.modules.v1") || "[]").length;
                const projs = JSON.parse(localStorage.getItem("iotSmartSystems.projects.v1") || "[]").length;
                const cXp = parseInt(localStorage.getItem("xp_c") || "0", 10) || 0;
                return mods * 100 + projs * 150 + cXp;
            } catch {
                return 0;
            }
        }
    },
    "embedded-c": {
        name: "Embedded C (100 Problems) Coding Program",
        tag: "EMBEDDED C ACHIEVEMENT",
        progressLabel: "Embedded C Progress",
        statLabel: "Problems Solved",
        unlockHint: "Complete all 100 Embedded C coding problems to unlock your certificate.",
        tail: "demonstrating embedded pointers, bitwise register control, sensor buffers, and firmware algorithm mastery.",
        required: 100,
        getDone: () => {
            try {
                return Math.min(100, JSON.parse(localStorage.getItem("solvedProblemIds_c") || "[]").length);
            } catch {
                return 0;
            }
        },
        getXp: () => parseInt(localStorage.getItem("xp_c") || "0", 10) || 0
    },
    python: {
        name: "Python & Programming Coding Practice Program",
        tag: "PYTHON CODING ACHIEVEMENT",
        progressLabel: "Coding Progress",
        statLabel: "Problems Solved",
        unlockHint: "Complete all 100 Python coding problems to unlock your certificate.",
        tail: "and demonstrating consistent problem-solving, programming and logical thinking skills.",
        required: 100,
        getDone: () => {
            let solved = parseInt(localStorage.getItem("solvedProblems") || "0", 10) || 0;
            try {
                const ids = JSON.parse(localStorage.getItem("solvedProblemIds") || "[]");
                if (Array.isArray(ids)) solved = Math.max(solved, ids.length);
            } catch { /* ignore */ }
            return Math.min(100, Math.max(0, solved));
        },
        getXp: () => parseInt(localStorage.getItem("xp") || localStorage.getItem("totalXP") || "0", 10) || 0
    },
    java: {
        name: "Java Programming Coding Practice Program",
        tag: "JAVA CODING ACHIEVEMENT",
        progressLabel: "Java Progress",
        statLabel: "Problems Solved",
        unlockHint: "Complete all 100 Java coding problems to unlock your certificate.",
        tail: "demonstrating object-oriented programming, algorithms, and Java problem-solving mastery.",
        required: 100,
        getDone: () => {
            try { return Math.min(100, JSON.parse(localStorage.getItem("solvedProblemIds_java") || "[]").length); }
            catch { return 0; }
        },
        getXp: () => parseInt(localStorage.getItem("xp_java") || "0", 10) || 0
    },
    sql: {
        name: "SQL Database Query Practice Program",
        tag: "SQL MASTERY ACHIEVEMENT",
        progressLabel: "SQL Progress",
        statLabel: "Problems Solved",
        unlockHint: "Complete all 100 SQL challenges to unlock your certificate.",
        tail: "demonstrating relational querying, joins, aggregations, window functions, and CTE mastery.",
        required: 100,
        getDone: () => {
            try { return Math.min(100, JSON.parse(localStorage.getItem("solvedProblemIds_sql") || "[]").length); }
            catch { return 0; }
        },
        getXp: () => parseInt(localStorage.getItem("xp_sql") || "0", 10) || 0
    },
    "embedded-systems": {
        name: "Embedded Systems & Microcontrollers Course",
        tag: "EMBEDDED SYSTEMS ACHIEVEMENT",
        progressLabel: "Module Status",
        statLabel: "Module Progress",
        unlockHint: "Complete the Embedded Systems module to unlock this course certificate.",
        tail: "covering microcontroller memory maps, bitwise registers, interrupts, ring buffers, and FreeRTOS.",
        required: 1,
        getDone: () => readIotModuleDone("embedded-systems"),
        getXp: () => 100
    },
    "iot-fundamentals": {
        name: "IoT Fundamentals, Sensors & Protocols Course",
        tag: "IOT PROTOCOLS ACHIEVEMENT",
        progressLabel: "Module Status",
        statLabel: "Module Progress",
        unlockHint: "Complete the IoT Fundamentals module to unlock this course certificate.",
        tail: "covering 12-bit ADC scaling, UART, I2C, SPI, and MQTT pub/sub sensor networking.",
        required: 1,
        getDone: () => readIotModuleDone("iot-fundamentals"),
        getXp: () => 100
    },
    "smart-home-systems": {
        name: "Smart Home Systems & Automation Course",
        tag: "SMART HOME ACHIEVEMENT",
        progressLabel: "Module Status",
        statLabel: "Module Progress",
        unlockHint: "Complete the Smart Home Systems module to unlock this course certificate.",
        tail: "covering hysteresis thermostats, optoisolated relays, discrete PID, and Home Assistant automation.",
        required: 1,
        getDone: () => readIotModuleDone("smart-home-systems"),
        getXp: () => 100
    },
    "iot-cloud-platforms": {
        name: "IoT Cloud Platforms (AWS, ThingsBoard & Firebase) Course",
        tag: "IOT CLOUD ACHIEVEMENT",
        progressLabel: "Module Status",
        statLabel: "Module Progress",
        unlockHint: "Complete the IoT Cloud Platforms module to unlock this course certificate.",
        tail: "covering AWS IoT Device Shadows, ThingsBoard rule chains, TLS security, and rollback OTA updates.",
        required: 1,
        getDone: () => readIotModuleDone("iot-cloud-platforms"),
        getXp: () => 100
    },
    "ai-iot-integration": {
        name: "AI & IoT Integration (TinyML & Edge AI) Course",
        tag: "EDGE AI ACHIEVEMENT",
        progressLabel: "Module Status",
        statLabel: "Module Progress",
        unlockHint: "Complete the AI & IoT Integration module to unlock this course certificate.",
        tail: "covering DSP windowing, int8 TinyML quantization, Edge Impulse deployment, and anomaly detection.",
        required: 1,
        getDone: () => readIotModuleDone("ai-iot-integration"),
        getXp: () => 100
    }
};

function readIotModuleDone(moduleId) {
    try {
        const list = JSON.parse(localStorage.getItem("iotSmartSystems.modules.v1") || "[]");
        return Array.isArray(list) && list.includes(moduleId) ? 1 : 0;
    } catch {
        return 0;
    }
}

/* DOM Elements */
const lockedState = document.getElementById("lockedState");
const unlockedState = document.getElementById("unlockedState");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const courseProgressLabel = document.getElementById("courseProgressLabel");
const statPrimaryLabel = document.getElementById("statPrimaryLabel");
const lockRequirementMsg = document.getElementById("lockRequirementMsg");
const unlockSubtitle = document.getElementById("unlockSubtitle");
const solvedCount = document.getElementById("solvedCount");
const streakCount = document.getElementById("streakCount");
const xpCount = document.getElementById("xpCount");
const userName = document.getElementById("userName");
const courseSelect = document.getElementById("courseSelect");
const generateButton = document.getElementById("generateButton");
const downloadButton = document.getElementById("downloadButton");
const certificateName = document.getElementById("certificateName");
const certificateCourseName = document.getElementById("certificateCourseName");
const certificateDescriptionTail = document.getElementById("certificateDescriptionTail");
const certificateAchievementTag = document.getElementById("certificateAchievementTag");
const certificateId = document.getElementById("certificateId");
const issueDate = document.getElementById("issueDate");
const certificate = document.getElementById("certificate");
const previewStatus = document.getElementById("previewStatus");
const unlockModal = document.getElementById("unlockModal");
const closeModal = document.getElementById("closeModal");
const claimCertificate = document.getElementById("claimCertificate");

/* Resolve active course from URL (?course=iot&courseName=...) */
const urlParams = new URLSearchParams(window.location.search);
let activeCourseKey = urlParams.get("course") || "iot";
if (!COURSE_CATALOG[activeCourseKey]) {
    activeCourseKey = "python";
}
const customCourseName = urlParams.get("courseName");

if (courseSelect) {
    courseSelect.value = activeCourseKey;
    courseSelect.addEventListener("change", () => {
        activeCourseKey = courseSelect.value;
        refreshCertificatePage();
    });
}

function getCourseMeta() {
    const base = COURSE_CATALOG[activeCourseKey] || COURSE_CATALOG.python;
    if (customCourseName && urlParams.get("course") === activeCourseKey) {
        return { ...base, name: customCourseName };
    }
    return base;
}

function storageSuffix() {
    return activeCourseKey === "python" ? "" : `_${activeCourseKey}`;
}

function getStreak() {
    const streak = parseInt(
        localStorage.getItem("streak") || localStorage.getItem("currentStreak") || "1",
        10
    );
    return isNaN(streak) || streak < 0 ? 0 : streak;
}

function generateCertificateId() {
    const random = Math.floor(100000 + Math.random() * 900000);
    return `VPCG-${random}`;
}

function getFormattedDate() {
    const date = new Date();
    const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    return `${String(date.getDate()).padStart(2, "0")} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

function updateStats() {
    const meta = getCourseMeta();
    const done = meta.getDone();
    const required = meta.required;
    const streak = getStreak();
    const xp = meta.getXp();
    const percentage = Math.min(100, Math.max(0, Math.round((done / required) * 100)));

    if (certificateCourseName) certificateCourseName.textContent = meta.name;
    if (certificateDescriptionTail) certificateDescriptionTail.textContent = meta.tail;
    if (certificateAchievementTag) {
        certificateAchievementTag.innerHTML = `<i class="fa-solid fa-trophy"></i> ${meta.tag}`;
    }
    if (courseProgressLabel) courseProgressLabel.textContent = meta.progressLabel;
    if (statPrimaryLabel) statPrimaryLabel.textContent = meta.statLabel;
    if (lockRequirementMsg) lockRequirementMsg.textContent = meta.unlockHint;
    if (unlockSubtitle) unlockSubtitle.textContent = `Congratulations! You completed the ${meta.name}.`;

    if (solvedCount) solvedCount.textContent = `${done} / ${required}`;
    if (streakCount) streakCount.textContent = `${streak} Days`;
    if (xpCount) xpCount.textContent = `${xp} XP`;
    if (progressFill) progressFill.style.width = `${percentage}%`;
    if (progressText) progressText.textContent = `${percentage}%`;

    return { done, required, percentage };
}

function checkCertificateStatus() {
    const meta = getCourseMeta();
    const done = meta.getDone();
    const unlocked = done >= meta.required;

    if (unlocked) {
        if (lockedState) lockedState.classList.add("hidden");
        if (unlockedState) unlockedState.classList.remove("hidden");
        if (previewStatus) previewStatus.textContent = "Unlocked";

        const shownKey = `certificateUnlockShown${storageSuffix()}`;
        if (!localStorage.getItem(shownKey) && unlockModal) {
            setTimeout(() => {
                unlockModal.classList.remove("hidden");
                localStorage.setItem(shownKey, "true");
            }, 400);
        }
    } else {
        if (lockedState) lockedState.classList.remove("hidden");
        if (unlockedState) unlockedState.classList.add("hidden");
        if (previewStatus) previewStatus.textContent = "Locked";
        if (certificate) certificate.classList.add("locked-certificate");
        if (downloadButton) downloadButton.disabled = true;
    }
}

function loadSavedCertificate() {
    const meta = getCourseMeta();
    if (meta.getDone() < meta.required) return;

    const suffix = storageSuffix();
    const savedName = localStorage.getItem(`certificateUserName${suffix}`) || localStorage.getItem("studentName") || "";
    const generated = localStorage.getItem(`certificateGenerated${suffix}`);

    if (savedName && userName) {
        userName.value = savedName;
    }

    if (savedName && generated === "true") {
        if (certificateName) certificateName.textContent = savedName;
        const savedId = localStorage.getItem(`certificateId${suffix}`);
        if (savedId && certificateId) certificateId.textContent = savedId;
        const savedDate = localStorage.getItem(`certificateIssueDate${suffix}`);
        if (issueDate) issueDate.textContent = savedDate || getFormattedDate();
        if (certificate) certificate.classList.remove("locked-certificate");
        if (downloadButton) downloadButton.disabled = false;
    } else {
        if (certificateName) certificateName.textContent = "Your Name";
        if (certificate) certificate.classList.add("locked-certificate");
        if (downloadButton) downloadButton.disabled = true;
    }
}

function refreshCertificatePage() {
    updateStats();
    checkCertificateStatus();
    loadSavedCertificate();
}

if (generateButton) {
    generateButton.addEventListener("click", () => {
        const meta = getCourseMeta();
        if (meta.getDone() < meta.required) {
            alert(meta.unlockHint);
            return;
        }

        const name = userName.value.trim();
        if (!name) {
            userName.focus();
            alert("Please enter your full name.");
            return;
        }

        const suffix = storageSuffix();
        certificateName.textContent = name;

        let savedId = localStorage.getItem(`certificateId${suffix}`);
        if (!savedId) {
            savedId = generateCertificateId();
            localStorage.setItem(`certificateId${suffix}`, savedId);
        }
        certificateId.textContent = savedId;

        const date = getFormattedDate();
        issueDate.textContent = date;

        localStorage.setItem(`certificateUserName${suffix}`, name);
        localStorage.setItem(`certificateGenerated${suffix}`, "true");
        localStorage.setItem(`certificateIssueDate${suffix}`, date);
        localStorage.setItem("studentName", name);

        certificate.classList.remove("locked-certificate");
        downloadButton.disabled = false;

        certificate.scrollIntoView({ behavior: "smooth", block: "center" });
    });
}

if (downloadButton) {
    downloadButton.addEventListener("click", async () => {
        const meta = getCourseMeta();
        if (meta.getDone() < meta.required) {
            alert("Certificate is still locked until you complete the course.");
            return;
        }

        const name = userName.value.trim();
        if (!name) {
            alert("Please enter your name and click Generate Certificate first.");
            return;
        }

        downloadButton.disabled = true;
        downloadButton.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Preparing Certificate...';

        try {
            if (typeof html2canvas === "undefined") {
                throw new Error("html2canvas library is missing.");
            }
            if (!window.jspdf || !window.jspdf.jsPDF) {
                throw new Error("jsPDF library is missing.");
            }

            const canvas = await html2canvas(certificate, {
                scale: 3,
                useCORS: true,
                backgroundColor: "#fffdf7"
            });

            const imageData = canvas.toDataURL("image/png");
            const { jsPDF } = window.jspdf;
            const pdf = new jsPDF({
                orientation: "landscape",
                unit: "mm",
                format: "a4"
            });

            const pageWidth = pdf.internal.pageSize.getWidth();
            const pageHeight = pdf.internal.pageSize.getHeight();
            const imageRatio = canvas.width / canvas.height;

            let width = pageWidth - 10;
            let height = width / imageRatio;
            if (height > pageHeight - 10) {
                height = pageHeight - 10;
                width = height * imageRatio;
            }

            const x = (pageWidth - width) / 2;
            const y = (pageHeight - height) / 2;
            pdf.addImage(imageData, "PNG", x, y, width, height);

            const safeName = name.replace(/[^a-z0-9]/gi, "_").toLowerCase();
            const safeCourse = activeCourseKey.replace(/[^a-z0-9]/gi, "_").toLowerCase();
            pdf.save(`VP_Career_Guidance_${safeCourse}_${safeName}.pdf`);
        } catch (error) {
            console.error("Certificate download error:", error);
            alert("Certificate PDF download failed. Please check the browser console and try again.");
        } finally {
            downloadButton.disabled = false;
            downloadButton.innerHTML = '<i class="fa-solid fa-download"></i> Download Certificate';
        }
    });
}

if (closeModal) {
    closeModal.addEventListener("click", () => unlockModal.classList.add("hidden"));
}

if (claimCertificate) {
    claimCertificate.addEventListener("click", () => {
        unlockModal.classList.add("hidden");
        if (unlockedState) {
            unlockedState.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        setTimeout(() => userName?.focus(), 600);
    });
}

document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
        refreshCertificatePage();
    }
});

window.addEventListener("storage", refreshCertificatePage);

refreshCertificatePage();
