/* =========================================================
   HR INTERVIEW LAB
   AI CAREER GUIDANCE
   COMPANY-WISE HR INTERVIEW PRACTICE
========================================================= */


/* =========================================================
   COMPANY DATA
========================================================= */

const companies = [

    {
        id: "tcs",
        name: "TCS",
        initials: "TCS",
        logo: "https://www.google.com/s2/favicons?domain=tcs.com&sz=128",
        type: "IT Services",
        accent: "#48d8ff",
        tagline: "Large-scale technology services preparation",
        careers: "https://www.tcs.com/careers/india",
        focus: "Communication, teamwork, learning, project ownership and role readiness.",
        research: "Research the target role, required skills, business area and official careers information.",
        tip: "Use: degree → skills → project → result → why this role.",
        strategy: "Use STAR for behavioural examples and connect your project to the role."
    },

    {
        id: "infosys",
        name: "Infosys",
        initials:"Info",
        logo: "https://www.google.com/s2/favicons?domain=infosys.com&sz=128",
        type: "IT Services",
        accent: "#2f7dff",
        tagline: "Digital and graduate-role HR preparation",
        careers: "https://www.infosys.com/careers.html",
        focus: "Learning agility, problem solving, communication and adaptability.",
        research: "Research the graduate role, job description and skills requested.",
        tip: "Show how you learn a new technology step by step.",
        strategy: "Use one project to prove learning, ownership and results."
    },

    {
        id: "wipro",
        name: "Wipro",
        initials: "W",
        logo: "https://www.google.com/s2/favicons?domain=wipro.com&sz=128",
        type: "IT Services",
        accent: "#a56bff",
        tagline: "Early-career technology-services HR preparation",
        careers: "https://careers.wipro.com/",
        focus: "Adaptability, teamwork, integrity, customer orientation and learning.",
        research: "Study the exact fresher role, skills and location expectations.",
        tip: "Be honest about relocation and learning flexibility.",
        strategy: "Give specific examples instead of general statements."
    },

    {
        id: "hcltech",
        name: "HCLTech",
        initials: "HCL",
        logo: "https://www.google.com/s2/favicons?domain=hcltech.com&sz=128",
        type: "IT Services",
        accent: "#39e6a1",
        tagline: "Placement-focused HR preparation",
        careers: "https://www.hcltech.com/careers",
        focus: "Technical curiosity, teamwork, ownership and continuous learning.",
        research: "Study the target fresher role and required skills.",
        tip: "Keep a 60-second explanation of your strongest project ready.",
        strategy: "Explain exactly what you personally built."
    },

    {
        id: "accenture",
        name: "Accenture",
        initials: "ACN",
        logo: "https://www.google.com/s2/favicons?domain=accenture.com&sz=128",
        type: "Consulting",
        accent: "#ff6bb6",
        tagline: "Consulting and technology HR preparation",
        careers: "https://www.accenture.com/in-en/careers",
        focus: "Client mindset, adaptability, collaboration and problem solving.",
        research: "Study the role, practice area and current job description.",
        tip: "Connect your skills to real-world business problems.",
        strategy: "Use examples from projects, teamwork and college activities."
    },

    {
        id: "cognizant",
        name: "Cognizant",
        initials: "CT",
        logo: "https://www.google.com/s2/favicons?domain=cognizant.com&sz=128",
        type: "IT Services",
        accent: "#4bd8b8",
        tagline: "Graduate HR and technology-services preparation",
        careers: "https://careers.cognizant.com/india-en/",
        focus: "Learning, communication, teamwork and technology curiosity.",
        research: "Research the target graduate role and required skills.",
        tip: "Prepare a clear reason for starting your career in technology services.",
        strategy: "Keep answers concise and explain how you respond to feedback."
    },

    {
        id: "capgemini",
        name: "Capgemini",
        initials: "CAP",
        logo: "https://www.google.com/s2/favicons?domain=capgemini.com&sz=128",
        type: "IT Services",
        accent: "#8d7cff",
        tagline: "Technology and consulting HR practice",
        careers: "https://www.capgemini.com/careers/",
        focus: "Collaboration, customer orientation and adaptability.",
        research: "Read the graduate role and business area.",
        tip: "Explain the role you want, not just that you want a job.",
        strategy: "Map your project skills directly to the job description."
    },

    {
        id: "ibm",
        name: "IBM",
        initials: "IBM",
        logo: "https://www.google.com/s2/favicons?domain=ibm.com&sz=128",
        type: "Product / Cloud",
        accent: "#55a8ff",
        tagline: "Technology, AI and problem-solving preparation",
        careers: "https://www.ibm.com/careers",
        focus: "Problem solving, curiosity, learning and teamwork.",
        research: "Study the technology area and required role skills.",
        tip: "Be ready to discuss one technology area you want to deepen.",
        strategy: "Show reasoning and evidence instead of buzzwords."
    },

    {
        id: "deloitte",
        name: "Deloitte",
        initials: "DEL",
        logo: "https://www.google.com/s2/favicons?domain=deloitte.com&sz=128",
        type: "Consulting",
        accent: "#7af0a5",
        tagline: "Consulting-style behavioural HR practice",
        careers: "https://www.deloitte.com/in/en/careers.html",
        focus: "Communication, teamwork, structured thinking and professionalism.",
        research: "Study the role, service line and expected skills.",
        tip: "Prepare conflict, leadership and teamwork examples.",
        strategy: "Finish behavioural answers with the result or learning."
    },

    {
        id: "zoho",
        name: "Zoho",
        initials: "Z",
        logo: "https://www.google.com/s2/favicons?domain=zoho.com&sz=128",
        type: "Product / Cloud",
        accent: "#ff9a4b",
        tagline: "Product-company HR preparation",
        careers: "https://www.zoho.com/careers/",
        focus: "Product thinking, fundamentals, curiosity and ownership.",
        research: "Study the product/engineering role and requirements.",
        tip: "Be ready to explain why you like product development.",
        strategy: "Use project examples showing build → test → improve."
    },

    {
        id: "freshworks",
        name: "Freshworks",
        initials: "FW",
        logo: "https://www.google.com/s2/favicons?domain=freshworks.com&sz=128",
        type: "Product / Cloud",
        accent: "#67e8f9",
        tagline: "SaaS and product HR preparation",
        careers: "https://www.freshworks.com/company/careers/",
        focus: "Customer impact, simplicity, learning and teamwork.",
        research: "Study the target role and product area.",
        tip: "Explain how your project solved a user problem.",
        strategy: "Use problem → solution → result."
    },

    {
        id: "microsoft",
        name: "Microsoft",
        initials: "MS",
        logo: "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128",
        type: "Product / Cloud",
        accent: "#59c7ff",
        tagline: "Behavioural and role preparation",
        careers: "https://careers.microsoft.com/",
        focus: "Growth mindset, collaboration, customer impact and problem solving.",
        research: "Study role, team and official interview guidance.",
        tip: "Prepare thoughtful questions to ask the interviewer.",
        strategy: "Give a concrete example and explain what you learned."
    },

    {
        id: "amazon",
        name: "Amazon",
        initials: "AMZ",
        logo: "https://www.google.com/s2/favicons?domain=amazon.com&sz=128",
        type: "Product / Cloud",
        accent: "#ffad42",
        tagline: "Ownership and customer-focused HR preparation",
        careers: "https://www.amazon.jobs/",
        focus: "Customer orientation, ownership, decision making and learning from failure.",
        research: "Study the target role and job description.",
        tip: "Keep one failure story ready.",
        strategy: "Explain your exact contribution and result."
    },

    {
        id: "google",
        name: "Google",
        initials: "G",
        logo: "https://www.google.com/s2/favicons?domain=google.com&sz=128",
        type: "Product / Cloud",
        accent: "#72a5ff",
        tagline: "Problem-solving and behavioural preparation",
        careers: "https://careers.google.com/",
        focus: "Problem solving, collaboration, learning and communication.",
        research: "Research the role, team and required skills.",
        tip: "Do not memorize a generic company answer.",
        strategy: "Explain why the particular role interests you."
    },

    {
        id: "oracle",
        name: "Oracle",
        initials: "ORC",
        logo: "https://www.google.com/s2/favicons?domain=oracle.com&sz=128",
        type: "Product / Cloud",
        accent: "#ff5b67",
        tagline: "Cloud and enterprise technology preparation",
        careers: "https://www.oracle.com/in/careers/",
        focus: "Role readiness, cloud interest, communication and learning.",
        research: "Study the target job and required skills.",
        tip: "Prepare behavioural plus role-related questions.",
        strategy: "Connect your current skills to what you need to learn next."
    },

    {
        id: "sap",
        name: "SAP",
        initials: "SAP",
        logo: "https://www.google.com/s2/favicons?domain=sap.com&sz=128",
        type: "Product / Cloud",
        accent: "#5d8dff",
        tagline: "Enterprise software and graduate preparation",
        careers: "https://www.sap.com/about/careers.html",
        focus: "Business awareness, collaboration, learning and enterprise thinking.",
        research: "Study the role, business area and requirements.",
        tip: "Show that technology should create business value.",
        strategy: "Connect your technical project to a real user/business problem."
    },

    {
        id: "ltimindtree",
        name: "LTIMindtree",
        initials: "LTI",
        logo: "https://www.ltimindtree.com/content/dam/ltimcorporatewebsite/refresh-images/LTM-Logo.svg",
        type: "IT Services",
        accent: "#d58cff",
        tagline: "Campus and technology-services preparation",
        careers: "https://www.ltimindtree.com/careers/",
        focus: "Adaptability, teamwork, communication and learning.",
        research: "Study the target opening and current role requirements.",
        tip: "Be ready to discuss academics and projects.",
        strategy: "Explain what you know today and what you plan to learn."
    },

    {
        id: "techmahindra",
        name: "Tech Mahindra",
        initials: "TM",
        logo: "https://www.techmahindra.com/favicon.ico",
        type: "IT Services",
        accent: "#ff6b8b",
        tagline: "Communication and technology-services practice",
        careers: "https://careers.techmahindra.com/",
        focus: "Communication, customer orientation, teamwork and adaptability.",
        research: "Study role, job description and location expectations.",
        tip: "Practice speaking clearly and briefly.",
        strategy: "Keep answers honest, direct and connected to the role."
    }

];

// Company authentic local logo URLs
const companyLocalLogos = {
    tcs: "../../../assets/company/tcs.png",
    infosys: "../../../assets/company/infosys.png",
    wipro: "../../../assets/company/wipro.png",
    hcltech: "../../../assets/company/hcltech.svg",
    accenture: "../../../assets/company/accenture.png",
    cognizant: "../../../assets/company/cognizant.png",
    capgemini: "../../../assets/company/capgemini.svg",
    ibm: "../../../assets/company/ibm.png",
    deloitte: "../../../assets/company/deloitte.svg",
    zoho: "../../../assets/company/zoho.png",
    freshworks: "../../../assets/company/freshworks.svg",
    microsoft: "../../../assets/company/microsoft.png",
    amazon: "../../../assets/company/amazon.png",
    google: "../../../assets/company/google.png",
    oracle: "../../../assets/company/oracle.png",
    sap: "../../../assets/company/sap.svg",
    ltimindtree: "../../../assets/company/ltimindtree.svg",
    techmahindra: "../../../assets/company/techmahindra.svg"
};

// Assign local authentic logo URLs to all companies
companies.forEach(company => {
    company.logo = companyLocalLogos[company.id] || `../../../assets/company/${company.id}.png`;
});



/* =========================================================
   20 QUESTIONS PER COMPANY
   10 COMMON + 10 COMPANY FOCUSED
========================================================= */

const questionTemplates = [

    {
        type: "Introduction",
        difficulty: "Easy",
        question:
            c => `Tell me about yourself and why you are preparing for a career at ${c.name}.`,
        hint:
            "Use: degree → skills → project → achievement → career goal."
    },

    {
        type: "Company Fit",
        difficulty: "Medium",
        question:
            c => `Why do you want to join ${c.name}?`,
        hint:
            c => `Research ${c.name} before answering. Mention one genuine company/role point and connect it to your career goal.`
    },

    {
        type: "Role Fit",
        difficulty: "Medium",
        question:
            c => `What do you know about the role you are targeting at ${c.name}?`,
        hint:
            "Read the job description. Mention responsibilities, technologies and skills."
    },

    {
        type: "Project",
        difficulty: "Easy",
        question:
            c => `Which project would you discuss first in an HR interview at ${c.name}?`,
        hint:
            "Choose the project where your own contribution is clearest."
    },

    {
        type: "Behavioural",
        difficulty: "Medium",
        question:
            c => `Tell me about a disagreement you had with a teammate while working on a project.`,
        hint:
            "Use STAR. Explain the situation, your action and the result without blaming anyone."
    },

    {
        type: "Behavioural",
        difficulty: "Medium",
        question:
            c => `Tell me about a mistake you made and what you learned from it.`,
        hint:
            "Choose a genuine but safe example. End with the change you made afterward."
    },

    {
        type: "Learning",
        difficulty: "Easy",
        question:
            c => `How do you handle a technology or task that you do not know?`,
        hint:
            "Explain your learning process: understand → research → practice → ask → verify."
    },

    {
        type: "Career",
        difficulty: "Medium",
        question:
            c => `Where do you see yourself in your first two years after joining ${c.name}?`,
        hint:
            "Talk about learning, role ownership, communication and gradual responsibility."
    },

    {
        type: "Value",
        difficulty: "Medium",
        question:
            c => `Why should ${c.name} consider you for a fresher role?`,
        hint:
            "Give 3 proof points: skills + project evidence + learning attitude."
    },

    {
        type: "Adaptability",
        difficulty: "Easy",
        question:
            c => `Are you comfortable working with a new team, location or technology if the role requires it?`,
        hint:
            "Be honest. Explain how you adapt and communicate constraints."
    },

    {
        type: "Research",
        difficulty: "Medium",
        question:
            c => `What have you learned from ${c.name}'s careers information?`,
        hint:
            c => c.research
    },

    {
        type: "Company Focus",
        difficulty: "Medium",
        question:
            c => `What part of ${c.name}'s work or technology interests you?`,
        hint:
            c => c.focus
    },

    {
        type: "Strength",
        difficulty: "Medium",
        question:
            c => `What is one strength that would help you succeed at ${c.name}?`,
        hint:
            c => `Choose a strength that matches ${c.name}'s role needs and give one example.`
    },

    {
        type: "First 30 Days",
        difficulty: "Medium",
        question:
            c => `What would you do during your first month if you joined ${c.name}?`,
        hint:
            "Learn the team, understand the role, study the product/client problem and deliver a small contribution."
    },

    {
        type: "Question to HR",
        difficulty: "Easy",
        question:
            c => `What question would you ask an HR interviewer at ${c.name}?`,
        hint:
            "Ask about learning, team structure, expectations, success measures or next steps."
    },

    {
        type: "Resume",
        difficulty: "Easy",
        question:
            c => `Which skill on your resume can you prove with an example relevant to ${c.name}?`,
        hint:
            "Pick one skill and connect it to one project or experience."
    },

    {
        type: "Adaptability",
        difficulty: "Easy",
        question:
            c => `If your first project at ${c.name} uses a tool you have never used, what will you do?`,
        hint:
            "Show self-learning, asking for help at the right time and testing your work."
    },

    {
        type: "Communication",
        difficulty: "Medium",
        question:
            c => `How would you respond if an interviewer at ${c.name} challenged your answer?`,
        hint:
            "Stay calm, clarify assumptions, listen and explain your reasoning."
    },

    {
        type: "Project",
        difficulty: "Easy",
        question:
            c => `How would you explain your final-year project to an HR interviewer at ${c.name}?`,
        hint:
            "Problem → your role → technology → challenge → result → learning."
    },

    {
        type: "Research",
        difficulty: "Easy",
        question:
            c => `What is one thing you would research about ${c.name} before applying for a specific job?`,
        hint:
            "Research the role, team, skills, location, business area and official careers information."
    }

];


/* =========================================================
   APPLICATION STATE
========================================================= */

const state = {

    company: null,

    currentQuestion: 0,

    answers: JSON.parse(
        localStorage.getItem("hrAnswers") || "{}"
    ),

    bookmarks: JSON.parse(
        localStorage.getItem("hrBookmarks") || "{}"
    ),

    stats: JSON.parse(
        localStorage.getItem("hrStats") || "{}"
    ),

    checklist: JSON.parse(
        localStorage.getItem("hrChecklist") || "{}"
    ),

    theme:
        localStorage.getItem("hrTheme") || "dark"

};


let currentQuestions = [];


/* =========================================================
   SHORT DOM FUNCTIONS
========================================================= */

function $(selector) {
    return document.querySelector(selector);
}


function $$(selector) {
    return document.querySelectorAll(selector);
}


/* =========================================================
   CREATE COMPANY QUESTIONS
========================================================= */

function createQuestions(company) {

    return questionTemplates.map(
        (item, index) => {

            return {

                id:
                    `${company.id}-q${index + 1}`,

                company:
                    company.name,

                type:
                    item.type,

                difficulty:
                    item.difficulty,

                question:
                    item.question(company),

                hint:
                    typeof item.hint === "function"
                        ? item.hint(company)
                        : item.hint

            };

        }
    );

}


/* =========================================================
   GET COMPANY STATS
========================================================= */

function getStats(company) {

    if (!state.stats[company.id]) {

        state.stats[company.id] = {

            reviewed: 0,

            hints: 0,

            strong: 0

        };

    }

    return state.stats[company.id];

}


/* =========================================================
   SAVE DATA
========================================================= */

function saveData() {

    localStorage.setItem(
        "hrAnswers",
        JSON.stringify(state.answers)
    );

    localStorage.setItem(
        "hrBookmarks",
        JSON.stringify(state.bookmarks)
    );

    localStorage.setItem(
        "hrStats",
        JSON.stringify(state.stats)
    );

    localStorage.setItem(
        "hrChecklist",
        JSON.stringify(state.checklist)
    );

}


/* =========================================================
   TOAST
========================================================= */

function showToast(message) {

    const toast = $("#toast");

    if (!toast) return;

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(
        () => {
            toast.classList.remove("show");
        },
        2200
    );

}


/* =========================================================
   PARTICLES
========================================================= */

function createParticles() {

    const container =
        $("#particles");

    if (!container) return;

    container.innerHTML = "";

    for (
        let i = 0;
        i < 70;
        i++
    ) {

        const particle =
            document.createElement("span");

        particle.className =
            "particle";

        particle.style.left =
            Math.random() * 100 + "%";

        particle.style.top =
            Math.random() * 100 + "%";

        particle.style.animationDuration =
            5 + Math.random() * 6 + "s";

        particle.style.animationDelay =
            Math.random() * 5 + "s";

        container.appendChild(
            particle
        );

    }

}


/* =========================================================
   OVERALL REVIEWED COUNT
========================================================= */

function getOverallReviewed() {

    return Object.values(
        state.stats
    ).reduce(
        (total, item) => {

            return total +
                (item.reviewed || 0);

        },
        0
    );

}


/* =========================================================
   OVERALL BOOKMARK COUNT
========================================================= */

function getOverallBookmarks() {

    return Object.values(
        state.bookmarks
    ).reduce(
        (total, list) => {

            return total +
                list.length;

        },
        0
    );

}


/* =========================================================
   UPDATE HEADER
========================================================= */

function updateHeader() {

    const reviewed =
        getOverallReviewed();

    const total =
        companies.length * 20;

    const bookmarks =
        getOverallBookmarks();

    $("#companyCount").textContent =
        companies.length;

    $("#overallSolved").textContent =
        reviewed;

    $("#overallBookmarked").textContent =
        bookmarks;

    $("#heroCompanyCount").textContent =
        companies.length;

    $("#heroPromptCount").textContent =
        total;

    $("#heroSolvedCount").textContent =
        reviewed;

    $("#heroProgress").style.width =
        Math.min(
            100,
            (reviewed / total) * 100
        ) + "%";

}


/* =========================================================
   RENDER COMPANY CARDS
========================================================= */

function renderCompanyLogo(container, company) {
    if (!container) return;

    const image = document.createElement("img");
    image.src = company.logo;
    image.alt = `${company.name} logo`;
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener("error", () => {
        image.remove();
        const fallback = document.createElement("span");
        fallback.className = "logo-fallback";
        fallback.textContent = company.initials;
        container.appendChild(fallback);
    }, { once: true });
    container.replaceChildren(image);
}

function renderCompanies() {

    const grid =
        $("#companyGrid");

    if (!grid) return;

    const search =
        $("#companySearch")
            .value
            .trim()
            .toLowerCase();

    const filter =
        $("#companyFilter")
            .value;

    const filtered =
        companies.filter(
            company => {

                const searchMatch =
                    company.name
                        .toLowerCase()
                        .includes(search);

                const typeMatch =
                    filter === "all" ||
                    company.type === filter;

                return (
                    searchMatch &&
                    typeMatch
                );

            }
        );

    grid.innerHTML = "";


    filtered.forEach(
        company => {

            const stats =
                getStats(company);

            const card =
                document.createElement(
                    "article"
                );

            card.className =
                "company-card";

            card.style.setProperty(
                "--accent",
                company.accent
            );

            card.innerHTML = `

                <div class="glow"></div>

                <div class="company-top">

                    <div class="company-logo"></div>

                    <span class="company-type">
                        ${company.type}
                    </span>

                </div>

                <h3>
                    ${company.name}
                </h3>

                <p>
                    ${company.tagline}
                </p>

                <div class="open-label">

                    <span>
                        ${stats.reviewed}/20 reviewed
                    </span>

                    <span>
                        Open Room →
                    </span>

                </div>

            `;

            renderCompanyLogo(
                card.querySelector(".company-logo"),
                company
            );

            card.addEventListener(
                "click",
                () => {

                    openCompany(
                        company.id
                    );

                }
            );

            grid.appendChild(card);

        }
    );


    if (!filtered.length) {

        grid.innerHTML = `

            <div class="info-card">

                <h3>
                    No company found
                </h3>

                <p>
                    Try another company name.
                </p>

            </div>

        `;

    }

    updateHeader();

}


/* =========================================================
   OPEN COMPANY
========================================================= */

function openCompany(companyId) {

    const company =
        companies.find(
            item =>
                item.id === companyId
        );

    if (!company) return;


    state.company =
        company;

    state.currentQuestion =
        0;

    currentQuestions =
        createQuestions(
            company
        );


    $("#practice")
        .classList
        .remove("hidden");


    $("#roomTitle")
        .textContent =
            `${company.name} HR Interview Room`;


    $("#roomSubtitle")
        .textContent =
            company.tagline;


    $("#sideCompany")
        .textContent =
            company.name;


    $("#sideType")
        .textContent =
            company.type;


    renderCompanyLogo(
        $("#roomLogo"),
        company
    );


    $("#roomLogo").style.background = "#ffffff";



    $("#officialCareers")
        .href =
            company.careers;


    $("#sideTip")
        .textContent =
            company.tip;


    $("#focusText")
        .textContent =
            company.focus;


    $("#researchText")
        .textContent =
            company.research;


    $("#strategyText")
        .textContent =
            company.strategy;


    loadChecklist();


    activateQuestionsTab();


    renderQuestion();


    $("#practice")
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* =========================================================
   ACTIVATE QUESTIONS TAB
========================================================= */

function activateQuestionsTab() {

    $$(".side-tab")
        .forEach(
            button => {

                button.classList.toggle(
                    "active",
                    button.dataset.tab ===
                    "questions"
                );

            }
        );


    $$(".tab-page")
        .forEach(
            page => {

                page.classList.toggle(
                    "active",
                    page.id ===
                    "tab-questions"
                );

            }
        );

}


/* =========================================================
   RENDER QUESTION
========================================================= */

function renderQuestion() {

    if (
        !state.company ||
        !currentQuestions.length
    ) return;


    const company =
        state.company;

    const question =
        currentQuestions[
            state.currentQuestion
        ];


    const answer =
        state.answers[
            question.id
        ];


    const bookmarks =
        state.bookmarks[
            company.id
        ] || [];


    $("#qBadge")
        .textContent =
            question.type;


    $("#qNumber")
        .textContent =
            `
            Question
            ${state.currentQuestion + 1}
            /
            ${currentQuestions.length}
            `;


    $("#questionText")
        .textContent =
            question.question;


    $("#difficultyTag")
        .textContent =
            question.difficulty;


    $("#questionKind")
        .textContent =
            question.type;


    $("#answerInput")
        .value =
            answer?.text || "";


    $("#roomProgress")
        .style.width =
            (
                (
                    state.currentQuestion + 1
                ) /
                currentQuestions.length
            ) *
            100 +
            "%";


    $("#hintBox")
        .classList
        .add("hidden");


    $("#hintBox")
        .innerHTML = "";


    $("#feedbackBox")
        .className =
            "feedback hidden";


    $("#saveQuestionBtn")
        .textContent =
            bookmarks.includes(
                question.id
            )
                ? "★ Saved"
                : "☆ Save";


    $("#checkBtn")
        .textContent =
            answer?.reviewed
                ? "✓ Reviewed"
                : "✓ Review Answer";


    $("#hintBtn")
        .disabled = false;


    renderScore();

}


/* =========================================================
   GET ANSWER TEXT
========================================================= */

function getCurrentAnswer() {

    const input =
        $("#answerInput");

    return input
        ? input.value.trim()
        : "";

}


/* =========================================================
   REVIEW ANSWER
========================================================= */

function reviewAnswer() {

    if (!state.company) return;


    const text =
        getCurrentAnswer();


    if (!text) {

        showToast(
            "Please type your answer first."
        );

        return;

    }


    const company =
        state.company;

    const question =
        currentQuestions[
            state.currentQuestion
        ];

    const stats =
        getStats(company);


    const oldAnswer =
        state.answers[
            question.id
        ];


    /*
       Simple self-review system.
       It checks whether the answer contains
       useful interview evidence.
    */

    const qualityWords = [

        "example",
        "result",
        "learn",
        "project",
        "team",
        "because",
        "challenge",
        "responsibility",
        "improve",
        "skill",
        "experience"

    ];


    const lowerText =
        text.toLowerCase();


    let matches = 0;


    qualityWords.forEach(
        word => {

            if (
                lowerText.includes(
                    word
                )
            ) {

                matches++;

            }

        }
    );


    const strong =
        text.length >= 80 &&
        matches >= 2;


    state.answers[
        question.id
    ] = {

        text: text,

        reviewed: true,

        strong: strong

    };


    if (
        !oldAnswer?.reviewed
    ) {

        stats.reviewed++;

    }


    if (
        strong &&
        !oldAnswer?.strong
    ) {

        stats.strong++;

    }


    saveData();


    const feedback =
        $("#feedbackBox");


    feedback.className =
        strong
            ? "feedback"
            : "feedback weak";


    feedback.textContent =
        strong

            ? "Good answer structure. You included useful evidence. In a real interview, keep it truthful, specific and role-related."

            : "Good start. Add a real example, your personal contribution, the result and what you learned.";


    $("#checkBtn")
        .textContent =
            "✓ Reviewed";


    renderScore();

    renderCompanies();

    updateHeader();

}


/* =========================================================
   SHOW HINT
========================================================= */

function showHint() {

    if (!state.company) return;


    const question =
        currentQuestions[
            state.currentQuestion
        ];


    const stats =
        getStats(
            state.company
        );


    $("#hintBox")
        .classList
        .remove("hidden");


    $("#hintBox")
        .innerHTML = `

            <b>💡 Hint</b>
            <br>
            ${question.hint}

        `;


    const oldAnswer =
        state.answers[
            question.id
        ];


    if (
        !oldAnswer?.hintUsed
    ) {

        stats.hints++;

        state.answers[
            question.id
        ] = {

            ...(oldAnswer || {}),

            hintUsed: true,

            text:
                getCurrentAnswer()

        };


        saveData();

    }


    renderScore();

}


/* =========================================================
   TOGGLE BOOKMARK
========================================================= */

function toggleBookmark() {

    if (!state.company) return;


    const company =
        state.company;

    const question =
        currentQuestions[
            state.currentQuestion
        ];


    if (
        !state.bookmarks[
            company.id
        ]
    ) {

        state.bookmarks[
            company.id
        ] = [];

    }


    const list =
        state.bookmarks[
            company.id
        ];


    const index =
        list.indexOf(
            question.id
        );


    if (
        index === -1
    ) {

        list.push(
            question.id
        );

        showToast(
            "Question saved."
        );

    }
    else {

        list.splice(
            index,
            1
        );

        showToast(
            "Question removed."
        );

    }


    saveData();

    renderQuestion();

    renderCompanies();

    updateHeader();

}


/* =========================================================
   NEXT QUESTION
========================================================= */

function nextQuestion() {

    if (
        state.currentQuestion <
        currentQuestions.length - 1
    ) {

        state.currentQuestion++;

        renderQuestion();

    }
    else {

        showToast(
            "You reached the last question."
        );

    }

}


/* =========================================================
   PREVIOUS QUESTION
========================================================= */

function previousQuestion() {

    if (
        state.currentQuestion > 0
    ) {

        state.currentQuestion--;

        renderQuestion();

    }
    else {

        showToast(
            "You are on the first question."
        );

    }

}


/* =========================================================
   SCORE
========================================================= */

function renderScore() {

    if (!state.company) return;


    const stats =
        getStats(
            state.company
        );


    const saved =
        (
            state.bookmarks[
                state.company.id
            ] || []
        ).length;


    const total =
        currentQuestions.length;


    const percentage =
        Math.round(
            (
                stats.reviewed /
                total
            ) *
            100
        );


    $("#scorePercent")
        .textContent =
            percentage + "%";


    $("#scoreProgress")
        .style.width =
            percentage + "%";


    $("#scoreSolved")
        .textContent =
            stats.reviewed;


    $("#scoreSaved")
        .textContent =
            saved;


    $("#scoreHints")
        .textContent =
            stats.hints;


    $("#scoreStrong")
        .textContent =
            stats.strong;

}


/* =========================================================
   CHECKLIST
========================================================= */

function loadChecklist() {

    if (!state.company) return;


    const companyId =
        state.company.id;


    if (
        !state.checklist[
            companyId
        ]
    ) {

        state.checklist[
            companyId
        ] = {};

    }


    $$(
        "[data-check]"
    )
    .forEach(
        checkbox => {

            const key =
                checkbox.dataset.check;


            checkbox.checked =
                !!state.checklist[
                    companyId
                ][
                    key
                ];


            checkbox.onchange =
                () => {

                    state.checklist[
                        companyId
                    ][
                        key
                    ] =
                        checkbox.checked;


                    saveData();


                    showToast(
                        "Checklist updated."
                    );

                };

        }
    );

}


/* =========================================================
   SWITCH TABS
========================================================= */

function switchTab(tabName) {

    $$(".side-tab")
        .forEach(
            button => {

                button.classList.toggle(
                    "active",
                    button.dataset.tab ===
                    tabName
                );

            }
        );


    $$(".tab-page")
        .forEach(
            page => {

                page.classList.toggle(
                    "active",
                    page.id ===
                    `tab-${tabName}`
                );

            }
        );


    if (
        tabName === "score"
    ) {

        renderScore();

    }

}


/* =========================================================
   QUICK PRACTICE
========================================================= */

function quickPractice() {

    const company =
        companies[
            Math.floor(
                Math.random() *
                companies.length
            )
        ];


    openCompany(
        company.id
    );


    state.currentQuestion =
        Math.floor(
            Math.random() * 20
        );


    renderQuestion();

}


/* =========================================================
   CONTINUE PRACTICE
========================================================= */

function continuePractice() {

    let selectedCompany =
        companies[0];

    let highest =
        -1;


    companies.forEach(
        company => {

            const stats =
                getStats(
                    company
                );


            if (
                stats.reviewed >
                highest
            ) {

                highest =
                    stats.reviewed;

                selectedCompany =
                    company;

            }

        }
    );


    openCompany(
        selectedCompany.id
    );

}


/* =========================================================
   RESET COMPANY
========================================================= */

function resetCompanyProgress() {

    if (!state.company) return;


    const company =
        state.company;


    const confirmReset =
        confirm(
            `Reset ${company.name} practice progress?`
        );


    if (!confirmReset) return;


    delete state.stats[
        company.id
    ];


    delete state.bookmarks[
        company.id
    ];


    delete state.checklist[
        company.id
    ];


    currentQuestions.forEach(
        question => {

            delete state.answers[
                question.id
            ];

        }
    );


    saveData();

    renderQuestion();

    renderScore();

    renderCompanies();

    updateHeader();

    showToast(
        "Company progress reset."
    );

}


/* =========================================================
   THEME
========================================================= */

function setupTheme() {

    const button =
        $("#themeBtn");


    if (!button) return;


    if (
        state.theme === "light"
    ) {

        document.body
            .classList
            .add("light");

        button.textContent =
            "☀";

    }
    else {

        button.textContent =
            "☾";

    }


    button.addEventListener(
        "click",
        () => {

            document.body
                .classList
                .toggle(
                    "light"
                );


            state.theme =
                document.body
                    .classList
                    .contains(
                        "light"
                    )
                    ? "light"
                    : "dark";


            localStorage.setItem(
                "hrTheme",
                state.theme
            );


            button.textContent =
                state.theme === "light"
                    ? "☀"
                    : "☾";

        }
    );

}


/* =========================================================
   INIT
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        createParticles();

        setupTheme();

        renderCompanies();

        updateHeader();


        /* Search */

        const search =
            $("#companySearch");

        if (search) {

            search.addEventListener(
                "input",
                renderCompanies
            );

        }


        /* Filter */

        const filter =
            $("#companyFilter");

        if (filter) {

            filter.addEventListener(
                "change",
                renderCompanies
            );

        }


        /* Reset filter */

        const resetFilter =
            $("#resetFilters");

        if (resetFilter) {

            resetFilter.addEventListener(
                "click",
                () => {

                    $("#companySearch")
                        .value = "";

                    $("#companyFilter")
                        .value = "all";

                    renderCompanies();

                }
            );

        }


        /* Quick Practice */

        const quick =
            $("#quickPracticeBtn");

        if (quick) {

            quick.addEventListener(
                "click",
                quickPractice
            );

        }


        /* Continue */

        const resume =
            $("#resumeBtn");

        if (resume) {

            resume.addEventListener(
                "click",
                continuePractice
            );

        }


        /* Back */

        const back =
            $("#backToCompanies");

        if (back) {

            back.addEventListener(
                "click",
                () => {

                    $("#practice")
                        .classList
                        .add("hidden");

                    $("#companies")
                        .scrollIntoView({
                            behavior:
                                "smooth"
                        });

                }
            );

        }


        /* Hint */

        const hint =
            $("#hintBtn");

        if (hint) {

            hint.addEventListener(
                "click",
                showHint
            );

        }


        /* Review */

        const check =
            $("#checkBtn");

        if (check) {

            check.addEventListener(
                "click",
                reviewAnswer
            );

        }


        /* Save */

        const saveButton =
            $("#saveQuestionBtn");

        if (saveButton) {

            saveButton.addEventListener(
                "click",
                toggleBookmark
            );

        }


        /* Previous */

        const previous =
            $("#prevQ");

        if (previous) {

            previous.addEventListener(
                "click",
                previousQuestion
            );

        }


        /* Next */

        const next =
            $("#nextQ");

        if (next) {

            next.addEventListener(
                "click",
                nextQuestion
            );

        }


        /* Reset */

        const reset =
            $("#resetCompanyBtn");

        if (reset) {

            reset.addEventListener(
                "click",
                resetCompanyProgress
            );

        }


        /* Tabs */

        $$(".side-tab")
            .forEach(
                button => {

                    button.addEventListener(
                        "click",
                        () => {

                            switchTab(
                                button.dataset.tab
                            );

                        }
                    );

                }
            );


        /* Keyboard navigation */

        document.addEventListener(
            "keydown",
            event => {

                const practice =
                    $("#practice");


                if (
                    !practice ||
                    practice.classList
                        .contains("hidden")
                ) {

                    return;

                }


                if (
                    event.key ===
                    "ArrowRight"
                ) {

                    nextQuestion();

                }


                if (
                    event.key ===
                    "ArrowLeft"
                ) {

                    previousQuestion();

                }


                if (
                    event.key.toLowerCase() ===
                    "h"
                ) {

                    showHint();

                }

            }
        );

    }
);