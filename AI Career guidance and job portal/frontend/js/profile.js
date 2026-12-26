/* =========================================================
   UNIFIED STUDENT PROFILE & EDIT CONTROLLER
   Syncs with FastAPI (/students/me) and localStorage
   ========================================================= */

(() => {
    const PROFILE_KEY = "studentProfile_v1";

    const DOMAIN_ROUTES = {
        iot: "domain/iot/iot.html",
        embedded: "domain/embedded/embedded.html",
        "ai-ml": "domain/aiml/aiml.html",
        aiml: "domain/aiml/aiml.html",
        fullstack: "domain/fullstack/fullstack.html",
        "data-science": "domain/datascience/datascience.html",
        datascience: "domain/datascience/datascience.html",
        "cloud-devops": "domain/cloud-devops/cloud-devops.html",
        cybersecurity: "domain/cybersecurity/cybersecurity.html",
        "mobile-dev": "domain/mobile-dev/mobile-dev.html",
        blockchain: "domain/blockchain/blockchain.html",
        "game-dev": "domain/game-dev/game-dev.html"
    };

    const DOMAIN_NAMES = {
        iot: "IoT & Smart Systems",
        embedded: "Embedded Systems",
        "ai-ml": "AI & Machine Learning",
        fullstack: "Full Stack Development",
        "data-science": "Data Science & Analytics",
        "cloud-devops": "Cloud & DevOps Engineering",
        cybersecurity: "Cybersecurity",
        "mobile-dev": "Mobile App Development",
        blockchain: "Blockchain & Web3",
        "game-dev": "Game Dev & AR/VR"
    };

    const DEFAULT_PROFILE = {
        full_name: localStorage.getItem("studentName") || "Vinothini K",
        email: "student@aicareer.edu",
        phone: "9876543210",
        college: "Engineering College",
        department: "B.Tech IT / ECE",
        year: "Second Year",
        domain: localStorage.getItem("selectedDomain") || "iot",
        skills: "Embedded C, ESP32, MQTT, Python, Sensors",
        bio: "Building practical firmware, smart IoT systems, and problem-solving skills for core tech roles.",
        github: "https://github.com/",
        linkedin: "https://www.linkedin.com/"
    };

    function getApiBases() {
        if (window.getVpApiBases) return window.getVpApiBases();
        const host = window.location.hostname || "";
        const isLocal = host === "127.0.0.1" || host === "localhost" || host === "" || window.location.protocol === "file:";
        if (!isLocal) return ["https://ai-career-guidance-and-job-portal-1.onrender.com"];
        const bases = [];
        if (window.location.port === "8000") bases.push(window.location.origin);
        if (!bases.includes("http://127.0.0.1:8000")) bases.push("http://127.0.0.1:8000");
        if (!bases.includes("http://localhost:8000")) bases.push("http://localhost:8000");
        return bases;
    }

    async function requestProfileApi(method, body = null) {
        const token = localStorage.getItem("access_token");
        const headers = { "Content-Type": "application/json" };
        if (token) headers.Authorization = `Bearer ${token}`;

        for (const base of getApiBases()) {
            try {
                const resp = await fetch(`${base}/students/me`, {
                    method,
                    headers,
                    body: body ? JSON.stringify(body) : undefined
                });
                if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
                return await resp.json();
            } catch { /* try next base */ }
        }
        return null;
    }

    function readLocalProfile() {
        try {
            const saved = JSON.parse(localStorage.getItem(PROFILE_KEY) || "{}");
            return { ...DEFAULT_PROFILE, ...saved };
        } catch {
            return { ...DEFAULT_PROFILE };
        }
    }

    function writeLocalProfile(profile) {
        localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
        localStorage.setItem("studentName", profile.full_name);
        localStorage.setItem("selectedDomain", profile.domain);
    }

    function getInitials(name) {
        const parts = String(name || "S").trim().split(/\s+/).filter(Boolean);
        if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
        return (parts[0]?.[0] || "S").toUpperCase();
    }

    function renderProfile(profile) {
        document.getElementById("avatarInitials").textContent = getInitials(profile.full_name);
        document.getElementById("displayFullName").textContent = profile.full_name;
        document.getElementById("displayHeadline").textContent =
            `${profile.year} · ${DOMAIN_NAMES[profile.domain] || "Engineering"}`;
        document.getElementById("displayBio").textContent = profile.bio;
        document.getElementById("displayEmail").textContent = profile.email;
        document.getElementById("displayPhone").textContent = profile.phone;
        document.getElementById("displayCollege").textContent = profile.college;
        document.getElementById("displayDeptYear").textContent = `${profile.department} · ${profile.year}`;

        const skillsRow = document.getElementById("displaySkillsRow");
        const skills = String(profile.skills || "").split(",").map((s) => s.trim()).filter(Boolean);
        skillsRow.replaceChildren();
        skills.forEach((sk) => {
            const span = document.createElement("span");
            span.className = "skill-tag";
            span.textContent = sk;
            skillsRow.appendChild(span);
        });

        const socialRow = document.getElementById("socialLinksRow");
        socialRow.replaceChildren();
        if (profile.github && /^https?:\/\//i.test(profile.github)) {
            const a = document.createElement("a");
            a.className = "btn-pill btn-outline";
            a.href = profile.github;
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            a.innerHTML = '<i class="fa-brands fa-github"></i> GitHub';
            socialRow.appendChild(a);
        }
        if (profile.linkedin && /^https?:\/\//i.test(profile.linkedin)) {
            const a = document.createElement("a");
            a.className = "btn-pill btn-outline";
            a.href = profile.linkedin;
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            a.innerHTML = '<i class="fa-brands fa-linkedin"></i> LinkedIn';
            socialRow.appendChild(a);
        }

        document.getElementById("inputFullName").value = profile.full_name;
        document.getElementById("inputEmail").value = profile.email;
        document.getElementById("inputPhone").value = profile.phone;
        document.getElementById("inputCollege").value = profile.college;
        document.getElementById("inputDepartment").value = profile.department;
        document.getElementById("inputYear").value = ["First Year", "Second Year", "Third Year", "Final Year"].includes(profile.year)
            ? profile.year
            : "Second Year";
        document.getElementById("inputDomain").value = DOMAIN_NAMES[profile.domain] ? profile.domain : "iot";
        document.getElementById("inputSkills").value = profile.skills;
        document.getElementById("inputGithub").value = profile.github;
        document.getElementById("inputLinkedin").value = profile.linkedin;
        document.getElementById("inputBio").value = profile.bio;
    }

    function renderCrossDomainStats() {
        const readCount = (key) => {
            try { return JSON.parse(localStorage.getItem(key) || "[]").length; }
            catch { return 0; }
        };
        const cSolved = readCount("solvedProblemIds_c");
        const pySolved = readCount("solvedProblemIds");
        const javaSolved = readCount("solvedProblemIds_java");
        const sqlSolved = readCount("solvedProblemIds_sql");
        const iotMods = readCount("iotSmartSystems.modules.v1");
        const iotProjs = readCount("iotSmartSystems.projects.v1");

        document.getElementById("statEmbeddedC").textContent = `${cSolved} / 100`;
        document.getElementById("statIotModules").textContent = `${iotMods} / 5`;
        document.getElementById("statOtherCoding").textContent = `${pySolved + javaSolved + sqlSolved} Solved`;
        document.getElementById("statIotProjects").textContent = `${iotProjs} / 6`;
    }

    const fromParam = new URLSearchParams(window.location.search).get("from");
    const backBtn = document.getElementById("backDomainBtn");
    if (fromParam && DOMAIN_ROUTES[fromParam]) {
        backBtn.href = DOMAIN_ROUTES[fromParam];
        backBtn.innerHTML = `<i class="fa-solid fa-arrow-left"></i> Back to ${DOMAIN_NAMES[fromParam] || "Domain"}`;
    } else if (document.referrer && document.referrer.includes("/second-year/")) {
        backBtn.href = document.referrer;
    }

    document.getElementById("openSelectedDomainBtn").addEventListener("click", () => {
        const dom = document.getElementById("inputDomain").value;
        window.location.href = DOMAIN_ROUTES[dom] || "domain-dashboard.html";
    });

    document.getElementById("profileForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const saveBtn = document.getElementById("saveProfileBtn");
        const banner = document.getElementById("saveStatusBanner");

        const updated = {
            ...readLocalProfile(),
            full_name: document.getElementById("inputFullName").value.trim() || "Student",
            email: document.getElementById("inputEmail").value.trim() || "student@aicareer.edu",
            phone: document.getElementById("inputPhone").value.trim() || "9876543210",
            college: document.getElementById("inputCollege").value.trim() || "Engineering College",
            department: document.getElementById("inputDepartment").value.trim() || "B.Tech",
            year: document.getElementById("inputYear").value,
            domain: document.getElementById("inputDomain").value,
            skills: document.getElementById("inputSkills").value.trim(),
            github: document.getElementById("inputGithub").value.trim(),
            linkedin: document.getElementById("inputLinkedin").value.trim(),
            bio: document.getElementById("inputBio").value.trim()
        };

        saveBtn.disabled = true;
        saveBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Saving...';

        writeLocalProfile(updated);
        renderProfile(updated);

        const apiRes = await requestProfileApi("PUT", {
            full_name: updated.full_name,
            phone: updated.phone,
            college: updated.college,
            department: updated.department,
            year: updated.year
        });

        banner.hidden = false;
        banner.textContent = apiRes
            ? "✓ Profile saved to Backend Database & synced across all domains!"
            : "✓ Profile saved locally & synced across all domains!";

        saveBtn.disabled = false;
        saveBtn.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Save Profile Changes';
    });

    async function init() {
        let profile = readLocalProfile();
        renderProfile(profile);
        renderCrossDomainStats();

        const remote = await requestProfileApi("GET");
        const badge = document.getElementById("syncSourceBadge");
        if (remote) {
            profile = {
                ...profile,
                full_name: remote.full_name || profile.full_name,
                email: remote.email || profile.email,
                phone: remote.phone || profile.phone,
                college: remote.college || profile.college,
                department: remote.department || profile.department,
                year: remote.year || profile.year
            };
            writeLocalProfile(profile);
            renderProfile(profile);
            badge.textContent = "Synced with Backend DB";
        } else {
            badge.textContent = "Local Browser Profile";
        }
    }

    init();
})();

