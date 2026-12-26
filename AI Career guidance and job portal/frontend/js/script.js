/* ==========================================
   AI CAREER PORTAL
   SCRIPT.JS - PART 1
========================================== */

// ===============================
// LOADER
// ===============================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.visibility = "hidden";

    }, 1500);

});

// ===============================
// TYPING TEXT
// ===============================

const texts = [

    "AI Career Guidance",

    "Dream Jobs",

    "Placement Success",

    "Domain Roadmaps",

    "Coding Practice",

    "Internships"

];

let textIndex = 0;

let charIndex = 0;

const typingElement = document.getElementById("typing");

function typeText() {

    if (!typingElement) return;

    if (charIndex < texts[textIndex].length) {

        typingElement.textContent += texts[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeText, 100);

    }

    else {

        setTimeout(deleteText, 1500);

    }

}

function deleteText() {

    if (charIndex > 0) {

        typingElement.textContent = texts[textIndex].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(deleteText, 50);

    }

    else {

        textIndex++;

        if (textIndex >= texts.length)

            textIndex = 0;

        setTimeout(typeText, 300);

    }

}

typeText();

// ===============================
// COUNTER ANIMATION
// ===============================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    counter.innerText = "0";

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");

        const count = +counter.innerText;

        const increment = target / 150;

        if (count < target) {

            counter.innerText = Math.ceil(count + increment);

            setTimeout(updateCounter, 15);

        }

        else {

            counter.innerText = target.toLocaleString();

        }

    };

    updateCounter();

});

// ===============================
// SCROLL REVEAL
// ===============================

const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {

    reveals.forEach(item => {

        const top = item.getBoundingClientRect().top;

        const windowHeight = window.innerHeight;

        if (top < windowHeight - 100) {

            item.classList.add("active");

        }

    });

});
/* ==========================================
   THEME SWITCHER
========================================== */

const themeButtons = document.querySelectorAll(".theme-option");

themeButtons.forEach(button => {

    button.addEventListener("click", () => {

        document.body.classList.remove(
            "light",
            "blue",
            "purple",
            "green"
        );

        const theme = button.dataset.theme;

        if (theme !== "dark") {
            document.body.classList.add(theme);
        }

        localStorage.setItem("theme", theme);

    });

});

// Load Saved Theme

const savedTheme = localStorage.getItem("theme");

if (savedTheme) {

    if (savedTheme !== "dark") {

        document.body.classList.add(savedTheme);

    }

}

/* ==========================================
FAQ
========================================== */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

        faqItems.forEach(f => {

            if (f !== item) {

                f.classList.remove("active");

            }

        });

        item.classList.toggle("active");

    });

});

/* ==========================================
BACK TO TOP
========================================== */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topBtn.style.display = "block";

    }

    else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

/* ==========================================
SMOOTH NAVIGATION
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

const href=this.getAttribute("href");

if(!href || href==="#"){

return;

}

e.preventDefault();

const target=document.querySelector(href);

if(target){

target.scrollIntoView({

behavior:"smooth"

});

}

});

});
/* ==========================================
   AI CHAT BUTTON
========================================== */

const aiChat = document.querySelector(".ai-chat");

if (aiChat) {

    aiChat.addEventListener("click", () => {

        // Change this to your AI Guidance page

        window.location.href = "ai-guidance.html";

    });

}

/* ==========================================
CURSOR GLOW EFFECT
========================================== */

const cursor = document.querySelector(".cursor");

const cursor2 = document.querySelector(".cursor2");

document.addEventListener("mousemove", (e)=>{

if(cursor){

cursor.style.left=e.clientX+"px";

cursor.style.top=e.clientY+"px";

}

if(cursor2){

cursor2.style.left=e.clientX-12+"px";

cursor2.style.top=e.clientY-12+"px";

}

});

/* ==========================================
SCROLL PROGRESS BAR
========================================== */

const progressBar=document.querySelector(".progress-bar");

window.addEventListener("scroll",()=>{

const scrollTop=document.documentElement.scrollTop;

const scrollHeight=document.documentElement.scrollHeight-document.documentElement.clientHeight;

const progress=(scrollTop/scrollHeight)*100;

if(progressBar){

progressBar.style.width=progress+"%";

}

});

/* ==========================================
ACTIVE NAVBAR LINK
========================================== */

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-150;

const sectionHeight=section.clientHeight;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});

/* ==========================================
JOB CARD HOVER EFFECT
========================================== */

document.querySelectorAll(".job-card").forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-15px) scale(1.03)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0) scale(1)";

});

});

/* ==========================================
INTERNSHIP DETAILS MODAL & CONTACT FORM
========================================== */

const INTERNSHIP_DETAILS = {
    fullstack: {
        title: "Full Stack Web Development Intern",
        company: "Google",
        domain: "Full Stack Development",
        duration: "3 - 6 Months · Hybrid (Bangalore / Remote)",
        stipend: "₹45,000 / month",
        eligibility: "B.E / B.Tech (2nd - Final Year), Strong JS & DSA",
        skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Node.js", "REST APIs", "PostgreSQL / MongoDB"],
        overview: "Work with production web teams to build responsive frontend features, scalable REST microservices, and automated end-to-end tests.",
        outcomes: [
            "Ship production React + TypeScript UI components with accessibility compliance.",
            "Design backend API contracts and optimize database queries.",
            "Collaborate in agile code reviews and CI/CD deployments."
        ],
        url: "https://www.google.com/about/careers/applications/students/"
    },
    aiml: {
        title: "AI & Machine Learning Intern",
        company: "Microsoft",
        domain: "AI & Machine Learning",
        duration: "6 Months · Hybrid (Hyderabad / Bangalore)",
        stipend: "₹50,000 / month",
        eligibility: "B.E / B.Tech CSE, AI&DS, IT with Python & ML fundamentals",
        skills: ["Python", "NumPy", "Pandas", "Scikit-Learn", "PyTorch", "NLP / LLMs", "FastAPI"],
        overview: "Assist applied scientists in building predictive ML pipelines, fine-tuning domain models, and deploying inference APIs.",
        outcomes: [
            "Build clean data preprocessing and feature engineering workflows.",
            "Evaluate classifiers using Precision, Recall, F1, and ROC-AUC metrics.",
            "Package trained models using FastAPI and MLOps tracking."
        ],
        url: "https://careers.microsoft.com/students/us/en"
    },
    cloud: {
        title: "Cloud & DevOps Engineering Intern",
        company: "Amazon (AWS)",
        domain: "Cloud & DevOps",
        duration: "6 Months · On-site / Hybrid (Chennai / Bangalore)",
        stipend: "₹48,000 / month",
        eligibility: "B.E / B.Tech in CS/IT/ECE with Linux & networking fundamentals",
        skills: ["AWS", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "Linux", "Monitoring"],
        overview: "Automate infrastructure provisioning, container orchestration, and observability dashboards for high-availability cloud workloads.",
        outcomes: [
            "Containerize applications cleanly with multi-stage Dockerfiles.",
            "Deploy Kubernetes manifests and automated CI/CD pipelines.",
            "Implement real-time alerting and IaC templates."
        ],
        url: "https://www.amazon.jobs/en/teams/internships-for-students"
    },
    datascience: {
        title: "Data Science & Analytics Intern",
        company: "IBM",
        domain: "Data Science & Analytics",
        duration: "4 Months · Hybrid (Bangalore / Pune)",
        stipend: "₹35,000 / month",
        eligibility: "Undergraduate students in CSE, Data Science, IT, Mathematics",
        skills: ["Python", "SQL", "Statistics", "Tableau / Power BI", "Pandas", "Predictive Modeling"],
        overview: "Analyze multi-million-row enterprise datasets, build executive BI dashboards, and deliver customer churn/forecasting models.",
        outcomes: [
            "Write optimized analytical SQL queries and exploratory notebooks.",
            "Present statistical insights and A/B test evaluations.",
            "Build interactive BI dashboards for business teams."
        ],
        url: "https://www.ibm.com/careers/students"
    },
    cybersecurity: {
        title: "Cyber Security & SOC Intern",
        company: "Infosys",
        domain: "Cyber Security",
        duration: "3 Months · Hybrid (Pune / Bangalore)",
        stipend: "₹25,000 / month",
        eligibility: "B.E / B.Tech with Computer Networks & Linux knowledge",
        skills: ["Network Security", "SIEM / SOC", "OWASP Top 10", "Wireshark", "Nmap", "Burp Suite"],
        overview: "Support Security Operations Center analysts in vulnerability scanning, threat triage, web app penetration testing, and incident response.",
        outcomes: [
            "Perform OWASP security audits and document remediation reports.",
            "Analyze packet captures and SIEM logs for anomalous traffic.",
            "Learn enterprise IAM and zero-trust hardening controls."
        ],
        url: "https://www.infosys.com/careers/internships.html"
    },
    mobile: {
        title: "Mobile App Development Intern",
        company: "Zoho Corporation",
        domain: "Mobile App Development",
        duration: "6 Months · On-site (Chennai / Tenkasi)",
        stipend: "₹25,000 / month",
        eligibility: "2nd - Final Year B.E / B.Tech with Android/Flutter or iOS basics",
        skills: ["Flutter", "React Native", "Kotlin", "REST APIs", "SQLite / Firebase", "UI State"],
        overview: "Design and build smooth cross-platform mobile screens with offline sync, push notifications, and secure token authentication.",
        outcomes: [
            "Build modular mobile components with smooth animations.",
            "Integrate REST APIs, local caching, and push notifications.",
            "Profile frame rates and prepare release APK/IPA builds."
        ],
        url: "https://www.zoho.com/careers/"
    },
    blockchain: {
        title: "Blockchain & Web3 Developer Intern",
        company: "Polygon / TechM Partner",
        domain: "Blockchain & Web3",
        duration: "3 - 6 Months · Remote / Hybrid",
        stipend: "₹30,000 / month",
        eligibility: "B.E / B.Tech with JavaScript & cryptography interest",
        skills: ["Solidity", "Ethereum / EVM", "Hardhat", "Ethers.js", "Smart Contracts", "IPFS"],
        overview: "Write gas-optimized Solidity smart contracts, run automated Hardhat unit tests, and connect decentralized frontends using Ethers.js.",
        outcomes: [
            "Deploy audited ERC-20 / ERC-721 contracts on testnets.",
            "Prevent common smart contract vulnerabilities (reentrancy, overflow).",
            "Integrate wallet connection and decentralized storage."
        ],
        url: "https://careers.techmahindra.com/"
    },
    gamedev: {
        title: "Game Dev & AR/VR Simulation Intern",
        company: "Meta Reality Labs Partner",
        domain: "Game Dev & AR/VR",
        duration: "4 Months · Remote / Hybrid",
        stipend: "₹38,000 / month",
        eligibility: "B.E / B.Tech with C# / C++ and 3D Math basics",
        skills: ["Unity 3D", "Unreal Engine", "C# / C++", "Shaders", "OpenXR", "3D Physics"],
        overview: "Build interactive 3D gameplay mechanics, physics simulations, and immersive spatial WebXR / Unity prototypes.",
        outcomes: [
            "Implement responsive character controllers and lighting pipelines.",
            "Optimize draw calls and frame budgets for 60+ FPS VR scenes.",
            "Build interactive UI overlays for AR/VR headsets."
        ],
        url: "https://www.metacareers.com/students-and-grads/"
    },
    embedded: {
        title: "Embedded Systems & Firmware Intern",
        company: "HCLTech",
        domain: "Embedded Systems",
        duration: "6 Months · On-site (Chennai / Bangalore / Noida)",
        stipend: "₹28,000 / month",
        eligibility: "B.E / B.Tech ECE, EEE, EIE, Mechatronics with C programming",
        skills: ["Embedded C", "ARM Cortex-M", "STM32", "FreeRTOS", "UART / SPI / I2C", "Debugging"],
        overview: "Develop bare-metal and FreeRTOS peripheral drivers for industrial controllers, sensor interfaces, and real-time firmware.",
        outcomes: [
            "Configure ADC, PWM, timers, and interrupt handlers on ARM MCUs.",
            "Debug serial buses cleanly using logic analyzers.",
            "Build deterministic multi-tasking FreeRTOS applications."
        ],
        url: "https://www.hcltech.com/careers"
    },
    iot: {
        title: "Internet of Things (IoT) Solutions Intern",
        company: "TCS IoT Lab",
        domain: "Internet of Things (IoT)",
        duration: "4 - 6 Months · Hybrid (Chennai / Pune)",
        stipend: "₹25,000 / month",
        eligibility: "B.E / B.Tech ECE, EEE, CSE, IT",
        skills: ["ESP32", "MQTT", "CoAP", "Edge Computing", "Node-RED", "Cloud Telemetry"],
        overview: "Connect industrial sensors to cloud dashboards over MQTT/HTTPS, build edge anomaly alerts, and implement OTA firmware updates.",
        outcomes: [
            "Publish and subscribe real-time telemetry with MQTT brokers.",
            "Build secure device provisioning and local edge buffering.",
            "Visualize live sensor streams in web dashboards."
        ],
        url: "https://www.tcs.com/careers"
    },
    vlsi: {
        title: "VLSI & RTL Chip Design Intern",
        company: "Wipro VLSI",
        domain: "VLSI & Chip Design",
        duration: "6 Months · On-site (Bangalore / Hyderabad)",
        stipend: "₹32,000 / month",
        eligibility: "B.E / B.Tech ECE, EEE with Digital Electronics & Verilog",
        skills: ["Verilog HDL", "SystemVerilog", "UVM", "Static Timing Analysis", "CMOS", "RTL Synthesis"],
        overview: "Write synthesizable RTL blocks, develop constrained-random verification testbenches, and analyze timing closure reports.",
        outcomes: [
            "Design FSMs, FIFOs, and AXI-lite bus interfaces in Verilog.",
            "Verify functional coverage using SystemVerilog assertions.",
            "Interpret setup/hold slack reports during synthesis."
        ],
        url: "https://careers.wipro.com/"
    },
    robotics: {
        title: "Robotics & Industrial Automation Intern",
        company: "Accenture Industry X",
        domain: "Robotics & Automation",
        duration: "6 Months · Hybrid (Pune / Bangalore)",
        stipend: "₹30,000 / month",
        eligibility: "B.E / B.Tech Robotics, Mechatronics, ECE, Mechanical, CSE",
        skills: ["ROS2", "Python / C++", "PID Control", "SLAM", "Gazebo", "Computer Vision"],
        overview: "Develop autonomous navigation nodes in ROS2, tune PID motion controllers, and simulate AMR path planning in Gazebo.",
        outcomes: [
            "Implement ROS2 publishers, subscribers, and TF2 transforms.",
            "Integrate LiDAR/camera feeds for obstacle avoidance.",
            "Validate kinematics and closed-loop control tuning."
        ],
        url: "https://www.accenture.com/in-en/careers"
    },
    ev: {
        title: "EV & Power Electronics Engineering Intern",
        company: "Capgemini Engineering",
        domain: "EV & Power Electronics",
        duration: "6 Months · On-site / Hybrid (Chennai / Pune / Bangalore)",
        stipend: "₹28,000 / month",
        eligibility: "B.E / B.Tech EEE, ECE, Automotive, Mechanical",
        skills: ["Battery Management (BMS)", "DC-DC Converters", "Motor Inverters", "CAN Bus", "MATLAB / Simulink"],
        overview: "Model lithium-ion SoC/SoH estimation algorithms, simulate three-phase inverter switching, and test CAN telemetry frames.",
        outcomes: [
            "Simulate buck/boost converters and BLDC/PMSM FOC control loops.",
            "Implement cell-balancing and thermal protection thresholds for BMS.",
            "Decode automotive CAN signals for EV telemetry dashboards."
        ],
        url: "https://www.capgemini.com/in-en/careers/"
    }
};

const internModal = document.getElementById("internshipModal");
const closeInternBtn = document.getElementById("closeInternModal");

function openInternshipDetails(key) {
    const info = INTERNSHIP_DETAILS[key];
    if (!info || !internModal) return;
    document.getElementById("imTitle").textContent = info.title;
    document.getElementById("imCompany").textContent = info.company;
    document.getElementById("imDomain").textContent = info.domain;
    document.getElementById("imDuration").textContent = info.duration;
    document.getElementById("imStipend").textContent = info.stipend;
    document.getElementById("imEligibility").textContent = info.eligibility;
    document.getElementById("imOverview").textContent = info.overview;
    document.getElementById("imSkills").innerHTML = info.skills
        .map((s) => `<span class="intern-meta-pill">${s}</span>`)
        .join("");
    document.getElementById("imOutcomes").innerHTML = info.outcomes
        .map((o) => `<li>${o}</li>`)
        .join("");
    document.getElementById("imOfficialLink").href = info.url;
    internModal.classList.add("open");
    internModal.setAttribute("aria-hidden", "false");
}

function closeInternshipModal() {
    if (!internModal) return;
    internModal.classList.remove("open");
    internModal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll("[data-intern-key]").forEach((btn) => {
    btn.addEventListener("click", () => openInternshipDetails(btn.getAttribute("data-intern-key")));
});

if (closeInternBtn && internModal) {
    closeInternBtn.addEventListener("click", closeInternshipModal);
    internModal.addEventListener("click", (e) => {
        if (e.target === internModal) closeInternshipModal();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && internModal.classList.contains("open")) {
            closeInternshipModal();
        }
    });
}

/* ==========================================
CONTACT US -> EMAIL (vino.k112007@gmail.com) + BACKEND
========================================== */

const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value.trim();
        const message = document.getElementById("contactMessage").value.trim();
        const submitBtn = document.getElementById("contactSubmitBtn");
        const statusEl = document.getElementById("contactStatus");

        if (!name || !email || !subject || !message) {
            statusEl.className = "contact-status-msg err";
            statusEl.textContent = "Please fill in all fields before sending.";
            return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
        statusEl.className = "contact-status-msg";
        statusEl.textContent = "";

        let backendOk = false;
        let smtpSent = false;
        let mailOk = false;
        let relayMsg = "";
        const apiBase = window.getVpApiBase
            ? window.getVpApiBase()
            : (window.location.protocol.startsWith("http") && window.location.port === "8000"
                ? window.location.origin
                : (["127.0.0.1", "localhost", ""].includes(window.location.hostname)
                    ? "http://127.0.0.1:8000"
                    : "https://ai-career-guidance-and-job-portal-1.onrender.com"));

        try {
            const bkRes = await fetch(`${apiBase}/contact/send`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, subject, message })
            });
            if (bkRes.ok) {
                backendOk = true;
                const bkData = await bkRes.json();
                smtpSent = Boolean(bkData && bkData.smtp_sent);
                if (smtpSent) mailOk = true;
            }
        } catch (err) {
            console.warn("Local backend contact log failed:", err);
        }

        if (!smtpSent) {
            try {
                const fsRes = await fetch("https://formsubmit.co/ajax/vino.k112007@gmail.com", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        _replyto: email,
                        _subject: `[VP Career Portal] ${subject}`,
                        subject,
                        message,
                        _template: "table",
                        _captcha: "false"
                    })
                });
                const fsData = await fsRes.json().catch(() => null);
                if (fsRes.ok && fsData && (fsData.success === true || fsData.success === "true")) {
                    mailOk = true;
                } else if (fsData && fsData.message) {
                    relayMsg = String(fsData.message);
                }
            } catch (err) {
                console.warn("FormSubmit relay error:", err);
            }
        }

        const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=vino.k112007@gmail.com&su=${encodeURIComponent(`[VP Career Portal] ${subject}`)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
        const mailtoUrl = `mailto:vino.k112007@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;

        if (smtpSent) {
            statusEl.className = "contact-status-msg ok";
            statusEl.innerHTML = `Message delivered directly to <strong>vino.k112007@gmail.com</strong> (and confirmation sent to ${email})!`;
            contactForm.reset();
        } else if (mailOk) {
            statusEl.className = "contact-status-msg ok";
            statusEl.innerHTML = `Message sent via FormSubmit toward <strong>vino.k112007@gmail.com</strong>${backendOk ? " and saved in Admin Support" : ""}! (First time only: click "Activate Form" in your Gmail inbox.)`;
            contactForm.reset();
        } else if (backendOk) {
            statusEl.className = "contact-status-msg ok";
            statusEl.innerHTML = `Message saved to Portal Support! To auto-deliver directly to Gmail without clicking, add your 16-char Gmail App Password as <code>SMTP_PASS</code> in <code>backend/.env</code>. Or <a href="${gmailComposeUrl}" target="_blank" rel="noopener" style="color:#38bdf8;text-decoration:underline;font-weight:600;">Click here to send now via Gmail</a> / <a href="${mailtoUrl}" style="color:#c4b5fd;text-decoration:underline;">Mail App</a>.${relayMsg ? `<br><small style="opacity:0.8">Relay note: ${relayMsg}</small>` : ""}`;
            contactForm.reset();
        } else {
            statusEl.className = "contact-status-msg err";
            statusEl.innerHTML = `Could not reach backend or relay right now. <a href="${gmailComposeUrl}" target="_blank" rel="noopener" style="color:#ffffff;text-decoration:underline;font-weight:600;">Send directly in Gmail</a> or <a href="${mailtoUrl}" style="color:#e0f2fe;text-decoration:underline;">Mail App</a>.`;
        }

        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message";
    });
}

/* ==========================================
TOPBAR DASHBOARD / AUTH STATE BUTTONS
========================================== */

(function initNavDashboardAuth() {
    const dashBtn = document.getElementById("navDashboardBtn");
    const loginBtn = document.getElementById("navLoginBtn");
    const regBtn = document.getElementById("navRegisterBtn");
    const token = localStorage.getItem("access_token");
    const role = localStorage.getItem("user_role");

    if (dashBtn) {
        if (token && role === "recruiter") {
            dashBtn.href = "recruiter-dashboard.html";
        } else if (token && role === "admin") {
            dashBtn.href = "admin-dashboard.html";
        } else {
            dashBtn.href = "student-dashboard.html";
        }
    }

    if (token && loginBtn && regBtn) {
        loginBtn.textContent = "Logout";
        loginBtn.href = "#";
        loginBtn.addEventListener("click", (e) => {
            e.preventDefault();
            localStorage.removeItem("access_token");
            localStorage.removeItem("user_role");
            window.location.href = "login.html";
        });
        regBtn.style.display = "none";
    }
})();

/* ==========================================
LIVE BACKEND & MYSQL CONNECTION CHECK
========================================== */

(async function loadLivePortalStats() {
    const banner = document.getElementById("livePortalBanner");
    if (!banner) return;
    try {
        const statsBase = window.getVpApiBase
            ? window.getVpApiBase()
            : (window.location.port === "8000"
                ? window.location.origin
                : (["127.0.0.1", "localhost", ""].includes(window.location.hostname)
                    ? "http://127.0.0.1:8000"
                    : "https://ai-career-guidance-and-job-portal-1.onrender.com"));
        const res = await fetch(`${statsBase}/portal/public-stats`);
        if (!res.ok) return;
        const data = await res.json();
        if (data && data.database_connected) {
            banner.classList.add("connected");
            banner.innerHTML = `
                <span><span class="live-dot"></span> <strong>Live MySQL Connected</strong></span>
                <span>•</span>
                <span><strong>${data.students}</strong> Registered Students</span>
                <span>•</span>
                <span><strong>${data.recruiters}</strong> Recruiters</span>
                <span>•</span>
                <span><strong>${data.active_jobs}</strong> Active DB Jobs</span>
                <span>•</span>
                <span><strong>${data.applications}</strong> Applications</span>
            `;
        }
    } catch {
        // Offline static preview mode
    }
})();

/* ==========================================
BUTTON RIPPLE EFFECT
========================================== */

document.querySelectorAll("button").forEach(button=>{

button.addEventListener("click",function(e){

const ripple=document.createElement("span");

const x=e.clientX-this.offsetLeft;

const y=e.clientY-this.offsetTop;

ripple.style.left=x+"px";

ripple.style.top=y+"px";

ripple.classList.add("ripple");

this.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

});

/* ==========================================
WELCOME MESSAGE
========================================== */

setTimeout(()=>{

console.log("🚀 Welcome to AI Career Guidance & Job Portal");

},1000);

/* ==========================================
PAGE FADE ANIMATION
========================================== */

document.body.style.opacity="0";

window.onload=()=>{

document.body.style.transition="opacity .8s";

document.body.style.opacity="1";

};

/* ==========================================
END OF SCRIPT.JS
========================================== */

