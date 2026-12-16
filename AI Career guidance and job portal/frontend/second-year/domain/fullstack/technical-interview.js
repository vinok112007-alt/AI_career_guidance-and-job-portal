const companies = [
    {
        id: "tcs",
        name: "TCS",
        initials: "TCS",
        logo: "https://www.google.com/s2/favicons?domain=tcs.com&sz=128",
        type: "IT Services",
        accent: "#48d8ff",
        careers: "https://www.tcs.com/careers/india"
    },

    {
        id: "infosys",
        name: "Infosys",
        initials: "INF",
        type: "IT Services",
        accent: "#2f7dff",
        careers: "https://www.infosys.com/careers.html"
    },

    {
        id: "wipro",
        name: "Wipro",
        initials: "W",
        type: "IT Services",
        accent: "#a56bff",
        careers: "https://careers.wipro.com/"
    },

    {
        id: "hcltech",
        name: "HCLTech",
        initials: "HCL",
        type: "IT Services",
        accent: "#39e6a1",
        careers: "https://www.hcltech.com/careers"
    },

    {
        id: "accenture",
        name: "Accenture",
        initials: "ACN",
        type: "Consulting",
        accent: "#ff6bb6",
        careers: "https://www.accenture.com/in-en/careers"
    },

    {
        id: "cognizant",
        name: "Cognizant",
        initials: "CT",
        type: "IT Services",
        accent: "#4bd8b8",
        careers: "https://careers.cognizant.com/india-en/"
    },

    {
        id: "capgemini",
        name: "Capgemini",
        initials: "CAP",
        type: "IT Services",
        accent: "#8d7cff",
        careers: "https://www.capgemini.com/careers/"
    },

    {
        id: "ibm",
        name: "IBM",
        initials: "IBM",
        type: "Product / Cloud",
        accent: "#55a8ff",
        careers: "https://www.ibm.com/careers"
    },

    {
        id: "deloitte",
        name: "Deloitte",
        initials: "DEL",
        type: "Consulting",
        accent: "#7af0a5",
        careers: "https://www.deloitte.com/in/en/careers.html"
    },

    {
        id: "zoho",
        name: "Zoho",
        initials: "Z",
        type: "Product / Cloud",
        accent: "#ff9a4b",
        careers: "https://www.zoho.com/careers/"
    },

    {
        id: "freshworks",
        name: "Freshworks",
        initials: "FW",
        type: "Product / Cloud",
        accent: "#67e8f9",
        careers: "https://www.freshworks.com/company/careers/"
    },

    {
        id: "microsoft",
        name: "Microsoft",
        initials: "MS",
        type: "Product / Cloud",
        accent: "#59c7ff",
        careers: "https://careers.microsoft.com/"
    },

    {
        id: "amazon",
        name: "Amazon",
        initials: "AMZ",
        type: "Product / Cloud",
        accent: "#ffad42",
        careers: "https://www.amazon.jobs/"
    },

    {
        id: "google",
        name: "Google",
        initials: "G",
        type: "Product / Cloud",
        accent: "#72a5ff",
        careers: "https://careers.google.com/"
    },

    {
        id: "oracle",
        name: "Oracle",
        initials: "ORC",
        type: "Product / Cloud",
        accent: "#ff5b67",
        careers: "https://www.oracle.com/in/careers/"
    },

    {
        id: "sap",
        name: "SAP",
        initials: "SAP",
        type: "Product / Cloud",
        accent: "#5d8dff",
        careers: "https://www.sap.com/about/careers.html"
    },

    {
        id: "ltimindtree",
        name: "LTIMindtree",
        initials: "LTI",
        type: "IT Services",
        accent: "#d58cff",
        careers: "https://www.ltimindtree.com/careers/"
    },

    {
        id: "techmahindra",
        name: "Tech Mahindra",
        initials: "TM",
        type: "IT Services",
        accent: "#ff7c8e",
        careers: "https://careers.techmahindra.com/"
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
const questionTemplates = [

    {
        type: "DSA",
        difficulty: "Easy",
        question:
            "Reverse a string without using a built-in reverse function.",
        hint:
            "Explain the two-pointer or character traversal approach and mention time and space complexity."
    },

    {
        type: "DSA",
        difficulty: "Easy",
        question:
            "Find the second largest element in an integer array.",
        hint:
            "Try solving it in one pass without sorting the complete array."
    },

    {
        type: "DSA",
        difficulty: "Easy",
        question:
            "Check whether a string is a palindrome.",
        hint:
            "Compare characters from both ends and discuss edge cases."
    },

    {
        type: "DSA",
        difficulty: "Easy",
        question:
            "Find the missing number from an array containing numbers from 1 to n.",
        hint:
            "Think about the mathematical sum or XOR approach."
    },

    {
        type: "DSA",
        difficulty: "Medium",
        question:
            "Explain binary search and write its logic for a sorted array.",
        hint:
            "The array must be sorted. Explain why the search space becomes half."
    },

    {
        type: "DSA",
        difficulty: "Medium",
        question:
            "How would you detect a cycle in a linked list?",
        hint:
            "Think about Floyd's slow and fast pointer technique."
    },

    {
        type: "DSA",
        difficulty: "Medium",
        question:
            "What is the difference between an array and a linked list?",
        hint:
            "Compare memory layout, random access, insertion and deletion."
    },

    {
        type: "DSA",
        difficulty: "Medium",
        question:
            "Explain stack and queue with one real-world example each.",
        hint:
            "Stack follows LIFO and queue follows FIFO."
    },

    {
        type: "OOP",
        difficulty: "Easy",
        question:
            "Explain encapsulation, inheritance, polymorphism and abstraction.",
        hint:
            "Give a simple programming example for every OOP pillar."
    },

    {
        type: "OOP",
        difficulty: "Medium",
        question:
            "What is the difference between method overloading and method overriding?",
        hint:
            "Overloading is generally compile-time; overriding works through inheritance and runtime dispatch."
    },

    {
        type: "OOP",
        difficulty: "Medium",
        question:
            "What is an interface and when would you use one?",
        hint:
            "Explain contracts, multiple implementations and loose coupling."
    },

    {
        type: "DBMS",
        difficulty: "Easy",
        question:
            "What is a primary key and how is it different from a foreign key?",
        hint:
            "Explain uniqueness, relationships and referential integrity."
    },

    {
        type: "DBMS",
        difficulty: "Medium",
        question:
            "Explain normalization and why it is used.",
        hint:
            "Discuss redundancy, update anomalies and 1NF, 2NF and 3NF."
    },

    {
        type: "SQL",
        difficulty: "Medium",
        question:
            "Write a query to find the second-highest salary.",
        hint:
            "You can use MAX with a subquery or DENSE_RANK."
    },

    {
        type: "SQL",
        difficulty: "Medium",
        question:
            "What is the difference between DELETE, TRUNCATE and DROP?",
        hint:
            "Compare rows removed, table structure and typical use."
    },

    {
        type: "OS",
        difficulty: "Easy",
        question:
            "What is the difference between a process and a thread?",
        hint:
            "Compare memory/address space, resource sharing and execution."
    },

    {
        type: "CN",
        difficulty: "Easy",
        question:
            "What is the difference between TCP and UDP?",
        hint:
            "Compare connection setup, reliability, ordering and use cases."
    },

    {
        type: "Projects",
        difficulty: "Medium",
        question:
            "Explain one of your projects. What problem did it solve, what technologies did you use, what was the architecture, and what was your contribution?",
        hint:
            "Explain problem → architecture → frontend → backend → database → API → challenges → your contribution."
    },

    {
        type: "Coding",
        difficulty: "Medium",
        question:
            "Given an array, find a pair whose sum equals a target.",
        hint:
            "Explain brute force first and then optimize using a hash map."
    },

    {
        type: "Problem Solving",
        difficulty: "Medium",
        question:
            "If the interviewer gives you a coding problem you have never seen, how would you approach it?",
        hint:
            "Clarify constraints → examples → brute force → optimize → code → test → complexity."
    },

    {
        type: "JavaScript",
        difficulty: "Easy",
        question: "What is the difference between let, const and var in JavaScript?",
        hint: "Compare scope, reassignment and hoisting. Give a small example."
    },
    {
        type: "JavaScript",
        difficulty: "Medium",
        question: "What is a Promise, and how do async and await make asynchronous code easier to read?",
        hint: "Explain pending/fulfilled/rejected states, then show where try/catch handles a rejection."
    },
    {
        type: "JavaScript",
        difficulty: "Easy",
        question: "What is event bubbling, and how can event delegation use it?",
        hint: "Describe an event moving from its target to ancestors and filtering by event.target."
    },
    {
        type: "Frontend",
        difficulty: "Easy",
        question: "When would you use Flexbox instead of CSS Grid, and when would Grid be a better fit?",
        hint: "Compare one-dimensional alignment with two-dimensional row-and-column layout."
    },
    {
        type: "Frontend",
        difficulty: "Medium",
        question: "How do semantic HTML and accessible labels improve a form?",
        hint: "Mention native controls, label association, keyboard behavior and assistive technology."
    },
    {
        type: "React",
        difficulty: "Easy",
        question: "What is the difference between props and state in a React component?",
        hint: "Props are received from a parent; state is component data that changes over time."
    },
    {
        type: "React",
        difficulty: "Medium",
        question: "Why should a React list use a stable key, and what can go wrong with array indexes?",
        hint: "Explain how keys help React match items when a list changes."
    },
    {
        type: "Node.js",
        difficulty: "Easy",
        question: "What role does Node.js play in a full-stack application?",
        hint: "Explain the server runtime, request handling and shared JavaScript ecosystem."
    },
    {
        type: "Node.js",
        difficulty: "Medium",
        question: "What is middleware in Express, and in what order does it run?",
        hint: "Describe request/response processing, next(), and why ordering matters."
    },
    {
        type: "API",
        difficulty: "Easy",
        question: "What is the difference between HTTP GET and POST?",
        hint: "Compare intent, request data, cache behavior and safe/idempotent semantics."
    },
    {
        type: "API",
        difficulty: "Medium",
        question: "Which HTTP status codes would you return for a created record, invalid input and a missing record?",
        hint: "Consider 201, 400 or 422, and 404; explain the situation for each."
    },
    {
        type: "Security",
        difficulty: "Easy",
        question: "How are authentication and authorization different?",
        hint: "Authentication proves identity; authorization checks allowed actions."
    },
    {
        type: "Security",
        difficulty: "Medium",
        question: "Why should passwords be hashed instead of stored as plain text?",
        hint: "Discuss one-way password hashing, salts and using a password-hashing algorithm."
    },
    {
        type: "Git",
        difficulty: "Easy",
        question: "What is a Git branch, and how does it help a team work on a feature?",
        hint: "Explain isolated changes, commits and merging back into the shared branch."
    },
    {
        type: "Testing",
        difficulty: "Easy",
        question: "What is the difference between a unit test and an integration test?",
        hint: "A unit test checks a small unit; an integration test checks collaborating parts."
    },
    {
        type: "Deployment",
        difficulty: "Medium",
        question: "What configuration should be kept in environment variables rather than committed to Git?",
        hint: "Mention secrets, database URLs, API keys and per-environment configuration."
    },
    {
        type: "SQL",
        difficulty: "Medium",
        question: "How would you join customers and orders while keeping customers who have no orders?",
        hint: "Start from customers and use a LEFT JOIN on the customer identifier."
    },
    {
        type: "DBMS",
        difficulty: "Medium",
        question: "What is a database index, and what trade-off does it introduce?",
        hint: "Indexes can speed reads but consume space and add work to writes."
    },
    {
        type: "Complexity",
        difficulty: "Medium",
        question: "What is the time complexity of two nested loops over an array of n items?",
        hint: "If both loops can run n times, multiply the iteration counts."
    }
];


const companyPracticeProfiles = {
    "IT Services": {
        focus: "For second-year candidates: programming fundamentals, SQL, communication, teamwork and a clear project contribution.",
        pattern: "Practice explaining fundamentals first, then connect your answer to a project or client-style scenario."
    },
    "Product / Cloud": {
        focus: "For second-year candidates: DSA basics, code quality, debugging, product thinking and project ownership.",
        pattern: "Practice explaining your approach, edge cases, complexity and how a feature helps its user."
    },
    Consulting: {
        focus: "For second-year candidates: structured problem solving, communication, teamwork and technology fundamentals.",
        pattern: "Practice clarifying the problem, structuring your reasoning and communicating trade-offs."
    }
};

companies.forEach(company => {
    const profile = companyPracticeProfiles[company.type] || companyPracticeProfiles["IT Services"];
    company.focus = profile.focus;
    company.pattern = profile.pattern;
    company.interviewLink = `https://www.google.com/search?q=${encodeURIComponent(`${company.name} technical interview questions for freshers`)}`;
    company.codingLink = `https://www.google.com/search?q=${encodeURIComponent(`${company.name} entry level coding interview practice`)}`;
});

const questionBank = Object.fromEntries(companies.map((company, companyIndex) => {
    const shift = (companyIndex * 3) % questionTemplates.length;
    const orderedTemplates = [...questionTemplates.slice(shift), ...questionTemplates.slice(0, shift)];
    return [company.id, orderedTemplates.map((template, index) => ({
        ...template,
        id: `${company.id}-${index + 1}`,
        question: `${template.question}\n\n${company.name} practice angle: ${companyPracticeProfiles[company.type].focus}`,
        hint: `${template.hint} ${companyPracticeProfiles[company.type].pattern}`
    }))];
}));

const QUESTIONS_PER_COMPANY = questionTemplates.length;
const $ = selector =>
    document.querySelector(selector);

const $$ = selector =>
    document.querySelectorAll(selector);


const state = {

    company: null,

    currentQuestion: 0,

    answers:
        JSON.parse(
            localStorage.getItem("technicalAnswers") || "{}"
        ),

    bookmarks:
        JSON.parse(
            localStorage.getItem("technicalBookmarks") || "{}"
        ),

    stats:
        JSON.parse(
            localStorage.getItem("technicalStats") || "{}"
        ),

    checklist:
        JSON.parse(
            localStorage.getItem("technicalChecklist") || "{}"
        ),

    theme:
        localStorage.getItem("techTheme") || "dark"

};


let currentQuestions = [];


function saveData(){

    localStorage.setItem(
        "technicalAnswers",
        JSON.stringify(state.answers)
    );

    localStorage.setItem(
        "technicalBookmarks",
        JSON.stringify(state.bookmarks)
    );

    localStorage.setItem(
        "technicalStats",
        JSON.stringify(state.stats)
    );

    localStorage.setItem(
        "technicalChecklist",
        JSON.stringify(state.checklist)
    );

}


function getStats(company){

    if(!state.stats[company.id]){

        state.stats[company.id] = {
            reviewed:0,
            hints:0,
            strong:0
        };

    }

    return state.stats[company.id];

}


function toast(message){

    const box = $("#toast");

    box.textContent = message;

    box.classList.add("show");

    setTimeout(() => {
        box.classList.remove("show");
    }, 2200);

}


function particles(){

    const container = $("#particles");

    if(!container) return;

    for(let i = 0; i < 80; i++){

        const p = document.createElement("span");

        p.className = "particle";

        p.style.left =
            Math.random() * 100 + "%";

        p.style.top =
            Math.random() * 100 + "%";

        p.style.animationDelay =
            Math.random() * 8 + "s";

        p.style.animationDuration =
            5 + Math.random() * 8 + "s";

        container.appendChild(p);

    }

}


function overallReviewed(){

    return Object.values(state.stats)
        .reduce(
            (sum, item) =>
                sum + (item.reviewed || 0),
            0
        );

}


function overallSaved(){

    return Object.values(state.bookmarks)
        .reduce(
            (sum, arr) =>
                sum + arr.length,
            0
        );

}


function updateHeader(){

    const total =
        companies.length * QUESTIONS_PER_COMPANY;

    const reviewed =
        overallReviewed();

    $("#companyCount").textContent =
        companies.length;

    $("#overallSolved").textContent =
        reviewed;

    $("#overallBookmarked").textContent =
        overallSaved();

    $("#heroCompanyCount").textContent =
        companies.length;

    $("#heroPromptCount").textContent =
        total;

    $("#heroSolvedCount").textContent =
        reviewed;

    $("#heroProgress").style.width =
        Math.min(
            100,
            reviewed / total * 100
        ) + "%";

}


/*function renderCompanies(){

    const grid =
        $("#companyGrid");

    const search =
        $("#companySearch")
            .value
            .trim()
            .toLowerCase();

    const filter =
        $("#companyFilter").value;


    const list =
        companies.filter(company => {

            const matchesSearch =
                company.name
                    .toLowerCase()
                    .includes(search);

            const matchesFilter =
                filter === "all" ||
                company.type === filter;

            return matchesSearch &&
                   matchesFilter;

        });


    grid.innerHTML = "";


    list.forEach(company => {

        const stats =
            getStats(company);

        const percentage =
            Math.round(
                stats.reviewed / QUESTIONS_PER_COMPANY * 100
            );


        const card =
            document.createElement("article");

        card.className =
            "company-card";

        card.style.setProperty(
            "--accent",
            company.accent
        );


        card.innerHTML = `

            <div class="glow"></div>

            <div class="company-top">

                <div class="company-logo">
                    ${company.initials}
                </div>

                <span class="company-type">
                    ${company.type}
                </span>

            </div>

            <h3>
                ${company.name}
            </h3>

            <p>
                ${company.focus || "Technical interview preparation"}
            </p>

            <div class="card-tags">

                <span>DSA</span>
                <span>OOP</span>
                <span>DBMS</span>
                <span>SQL</span>

            </div>

            <div class="card-progress">

                <i style="width:${percentage}%"></i>

            </div>

            <div class="open-label">

                <span>
                    ${stats.reviewed}/${QUESTIONS_PER_COMPANY} reviewed
                </span>

                <span>
                    Open Technical Lab →
                </span>

            </div>

        `;


        card.onclick = () =>
            openCompany(company.id);


        grid.appendChild(card);

    });


    if(!list.length){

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

}*/
function renderCompanyLogo(container, company) {
    if (!container) return;

    const image = document.createElement("img");

    image.src = company.logo;
    image.alt = `${company.name} logo`;
    image.loading = "lazy";
    image.decoding = "async";

    image.style.width = "100%";
    image.style.height = "100%";
    image.style.objectFit = "contain";
    image.style.borderRadius = "inherit";

    // Show company initials if the logo fails to load
    image.addEventListener("error", () => {
        image.remove();
        container.textContent = company.initials;
    }, { once: true });

    container.replaceChildren(image);
}
function renderCompanies() {

    const grid = $("#companyGrid");

    if (!grid) {
        console.error("companyGrid not found");
        return;
    }

    const search =
        $("#companySearch").value
            .trim()
            .toLowerCase();

    const filter =
        $("#companyFilter").value;


    const list = companies.filter(company => {

        const matchesSearch =
            company.name
                .toLowerCase()
                .includes(search);

        const matchesFilter =
            filter === "all" ||
            company.type === filter;

        return matchesSearch &&
               matchesFilter;

    });


    grid.innerHTML = "";


    list.forEach(company => {

        const stats =
            getStats(company);


        const percentage =
            Math.round(
                (stats.reviewed / QUESTIONS_PER_COMPANY) * 100
            );


        const card =
            document.createElement("article");


        card.className =
            "company-card";


        card.style.setProperty(
            "--accent",
            company.accent
        );


        card.innerHTML = `

            <div class="glow"></div>

            <div class="company-top">

                <div
                    class="company-logo"
                    style="
                        border-color:${company.accent}55;
                        box-shadow:0 0 25px ${company.accent}22;
                        display:flex;
                        align-items:center;
                        justify-content:center;
                        background:#ffffff;
                    "
                >
                    <img src="${company.logo}" alt="${company.name} logo" style="width:38px; height:38px; object-fit:contain; border-radius:8px;" onerror="this.style.display='none'; this.nextElementSibling.style.display='inline-block';">
                    <span style="display:none; font-weight:800; color:#111;">${company.initials}</span>
                </div>

                <span class="company-type">
                    ${company.type}
                </span>

            </div>


            <h3>
                ${company.name}
            </h3>


            <p>
                ${company.focus}
            </p>


            <div class="card-tags">

                <span>DSA</span>
                <span>OOP</span>
                <span>DBMS</span>
                <span>SQL</span>

            </div>


            <div class="card-progress">

                <i
                    style="
                        width:${percentage}%;
                        background:
                        linear-gradient(
                            90deg,
                            ${company.accent},
                            #ffffff
                        );
                    "
                ></i>

            </div>


            <div class="open-label">

                <span>
                    ${stats.reviewed}/${QUESTIONS_PER_COMPANY} reviewed
                </span>

                <span>
                    Open Technical Lab →
                </span>

            </div>

        `;


        /* IMPORTANT CLICK EVENT */

        card.addEventListener(
            "click",
            function () {

                console.log(
                    "Company clicked:",
                    company.name
                );

                openCompany(
                    company.id
                );

            }
        );


        grid.appendChild(card);

    });


    if (list.length === 0) {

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


/*function openCompany(id){

    const company =
        companies.find(
            item => item.id === id
        );

    if(!company) return;


    state.company = company;

    state.currentQuestion = 0;

    currentQuestions =
        questionBank[company.id] || [];


    $("#practice")
        .classList
        .remove("hidden");


    $("#roomTitle").textContent =
        `${company.name} Technical Interview Room`;


    $("#roomSubtitle").textContent =
        company.focus || "";


    $("#sideCompany").textContent =
        company.name;


    $("#sideType").textContent =
        company.type;


    $("#roomLogo").textContent =
        company.initials;


    $("#roomLogo").style.background =
        `linear-gradient(
            135deg,
            ${company.accent},
            #ffffff
        )`;


    $("#officialCareers").href =
        company.careers;


    $("#careersLink2").href =
        company.careers;


    $("#sideTip").textContent =
        "Explain your approach before coding, then state complexity and test edge cases.";


    $("#focusText").textContent =
        company.focus || "";


    $("#patternText").textContent =
        company.pattern ||
        "Technical rounds can vary by role and hiring cycle.";


    $("#prepareText").textContent =
        "Start with fundamentals, solve easy problems without help, then move to medium problems. For every resume skill, prepare one project example.";


    if(company.interviewLink)
        $("#interviewLink").href =
            company.interviewLink;


    if(company.codingLink)
        $("#codingLink").href =
            company.codingLink;


    loadChecklist();

    switchTab("questions");

    renderQuestion();

    $("#practice")
        .scrollIntoView({
            behavior:"smooth"
        });

}*/
function openCompany(id) {

    console.log(
        "Opening company:",
        id
    );


    const company =
        companies.find(
            item => item.id === id
        );


    if (!company) {

        console.error(
            "Company not found:",
            id
        );

        toast(
            "Company data not found."
        );

        return;

    }


    state.company =
        company;


    state.currentQuestion = 0;


    currentQuestions =
        questionBank[company.id] || [];


    console.log(
        "Questions loaded:",
        currentQuestions.length
    );


    /* SHOW INTERVIEW SECTION */

    const practice =
        $("#practice");


    if (!practice) {

        console.error(
            "Practice section not found in HTML"
        );

        return;

    }


    practice.classList.remove(
        "hidden"
    );


    /* COMPANY INFORMATION */

    $("#roomTitle").textContent =
        company.name +
        " Technical Interview Room";


    $("#roomSubtitle").textContent =
        company.focus || "";


    $("#sideCompany").textContent =
        company.name;


    $("#sideType").textContent =
        company.type;


    const roomLogo = $("#roomLogo");
    if (roomLogo) {
        roomLogo.style.display = "flex";
        roomLogo.style.alignItems = "center";
        roomLogo.style.justifyContent = "center";
        roomLogo.style.background = "#ffffff";
        roomLogo.innerHTML = `
            <img src="${company.logo}" alt="${company.name} logo" style="width:52px; height:52px; object-fit:contain; border-radius:10px;" onerror="this.remove(); roomLogo.textContent='${company.initials}';">
        `;
    }


    /* CAREER LINKS */

    $("#officialCareers").href =
        company.careers;


    $("#careersLink2").href =
        company.careers;


    $("#interviewLink").href =
        company.interviewLink ||
        "#";


    $("#codingLink").href =
        company.codingLink ||
        "https://leetcode.com/problemset/";


    /* INFORMATION */

    $("#sideTip").textContent =
        "Explain your approach before coding, then state complexity and test edge cases.";


    $("#focusText").textContent =
        company.focus || "Technical fundamentals";


    $("#patternText").textContent =
        company.pattern ||
        "Interview pattern can vary by role and hiring cycle.";


    $("#prepareText").textContent =
        "Start with fundamentals, solve easy problems first, then move to medium problems. Be ready to explain every project and technology mentioned in your resume.";


    /* LOAD CHECKLIST */

    loadChecklist();


    /* OPEN QUESTIONS TAB */

    switchTab(
        "questions"
    );


    /* LOAD FIRST QUESTION */

    renderQuestion();


    /* UPDATE SCORE */

    renderScore();


    /* SCROLL TO INTERVIEW ROOM */

    setTimeout(() => {

        practice.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }, 100);


    toast(
        company.name +
        " Technical Lab opened!"
    );

}

function renderQuestion(){

    if(
        !state.company ||
        !currentQuestions.length
    ) return;


    const question =
        currentQuestions[
            state.currentQuestion
        ];


    const company =
        state.company;


    const answer =
        state.answers[
            question.id
        ] || {};


    const saved =
        (
            state.bookmarks[
                company.id
            ] || []
        ).includes(
            question.id
        );


    $("#qBadge").textContent =
        question.type;


    $("#qNumber").textContent =
        `Question ${
            state.currentQuestion + 1
        } / ${currentQuestions.length}`;


    $("#questionText").textContent =
        question.question;


    $("#difficultyTag").textContent =
        question.difficulty;


    $("#questionKind").textContent =
        question.type;


    $("#answerInput").value =
        answer.text || "";


    $("#roomProgress").style.width =
        (
            (state.currentQuestion + 1) /
            currentQuestions.length *
            100
        ) + "%";


    $("#hintBox").className =
        "hint-box hidden";

    $("#hintBox").innerHTML = "";


    $("#feedbackBox").className =
        "feedback hidden";

    $("#feedbackBox").textContent = "";


    $("#saveQuestionBtn").textContent =
        saved
            ? "★ Saved"
            : "☆ Save";


    $("#bookmarkBtn").textContent =
        saved
            ? "★"
            : "☆";


    $("#checkBtn").textContent =
        answer.reviewed
            ? "✓ Reviewed"
            : "✓ Review Answer";


    renderScore();

    renderQuestionMap();

}


function renderQuestionMap(){

    const box =
        $("#questionMap");

    box.innerHTML = "";


    currentQuestions.forEach(
        (question, index) => {

            const button =
                document.createElement("button");

            button.textContent =
                index + 1;


            if(
                index ===
                state.currentQuestion
            ){

                button.classList.add(
                    "active"
                );

            }


            if(
                state.answers[
                    question.id
                ]?.reviewed
            ){

                button.classList.add(
                    "done"
                );

            }


            if(
                (
                    state.bookmarks[
                        state.company.id
                    ] || []
                ).includes(
                    question.id
                )
            ){

                button.classList.add(
                    "saved"
                );

            }


            button.onclick = () => {

                state.currentQuestion =
                    index;

                renderQuestion();

            };


            box.appendChild(button);

        }
    );

}


function reviewAnswer(){

    if(!state.company)
        return;


    const text =
        $("#answerInput")
            .value
            .trim();


    if(!text){

        toast(
            "Please type your explanation first."
        );

        return;

    }


    const question =
        currentQuestions[
            state.currentQuestion
        ];


    const old =
        state.answers[
            question.id
        ] || {};


    const stats =
        getStats(state.company);


    const keywords = [

        "because",
        "example",
        "complexity",
        "time",
        "space",
        "project",
        "database",
        "algorithm",
        "edge",
        "result",
        "api",
        "reason"

    ];


    const matches =
        keywords.filter(
            word =>
                text
                    .toLowerCase()
                    .includes(word)
        ).length;


    const strong =
        text.length >= 100 &&
        matches >= 2;


    state.answers[
        question.id
    ] = {

        text,

        reviewed:true,

        strong,

        hintUsed:
            old.hintUsed || false

    };


    if(!old.reviewed)
        stats.reviewed++;


    if(
        strong &&
        !old.strong
    )
        stats.strong++;


    saveData();


    const feedback =
        $("#feedbackBox");


    feedback.className =
        strong
            ? "feedback"
            : "feedback weak";


    feedback.textContent =
        strong

            ? "Good technical explanation. You covered multiple evidence points. In a real interview, keep the answer precise and be ready to defend every claim."

            : "Add your approach, a concrete example, edge cases and time/space complexity. For project questions, explain what YOU implemented.";


    renderQuestion();

    renderCompanies();

    toast(
        "Answer reviewed."
    );

}


function showHint(){

    if(!state.company)
        return;


    const question =
        currentQuestions[
            state.currentQuestion
        ];


    const stats =
        getStats(state.company);


    const old =
        state.answers[
            question.id
        ] || {};


    $("#hintBox").className =
        "hint-box";


    $("#hintBox").innerHTML =
        `<b>💡 Hint</b><br>${question.hint}`;


    if(!old.hintUsed){

        stats.hints++;


        state.answers[
            question.id
        ] = {

            ...old,

            text:
                $("#answerInput")
                    .value,

            hintUsed:true

        };


        saveData();

    }


    renderScore();

}


function toggleBookmark(){

    if(!state.company)
        return;


    const id =
        state.company.id;


    const question =
        currentQuestions[
            state.currentQuestion
        ];


    if(!state.bookmarks[id])
        state.bookmarks[id] = [];


    const saved =
        state.bookmarks[id];


    const index =
        saved.indexOf(
            question.id
        );


    if(index < 0){

        saved.push(
            question.id
        );

        toast(
            "Question saved."
        );

    }else{

        saved.splice(
            index,
            1
        );

        toast(
            "Question removed."
        );

    }


    saveData();

    renderQuestion();

    renderCompanies();

    updateHeader();

}


function nextQuestion(){

    if(
        state.currentQuestion <
        currentQuestions.length - 1
    ){

        state.currentQuestion++;

        renderQuestion();

    }else{

        toast(
            "You reached the last question."
        );

    }

}


function previousQuestion(){

    if(
        state.currentQuestion > 0
    ){

        state.currentQuestion--;

        renderQuestion();

    }else{

        toast(
            "You are on the first question."
        );

    }

}


function renderScore(){

    if(!state.company)
        return;


    const stats =
        getStats(state.company);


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
            stats.reviewed /
            total *
            100
        );


    $("#scorePercent").textContent =
        percentage + "%";


    $("#scoreProgress").style.width =
        percentage + "%";


    $("#scoreSolved").textContent =
        stats.reviewed;


    $("#scoreSaved").textContent =
        saved;


    $("#scoreHints").textContent =
        stats.hints;


    $("#scoreStrong").textContent =
        stats.strong;

}


function loadChecklist(){

    if(!state.company)
        return;


    const id =
        state.company.id;


    if(!state.checklist[id])
        state.checklist[id] = {};


    $$("[data-check]").forEach(
        checkbox => {

            const key =
                checkbox.dataset.check;


            checkbox.checked =
                !!state.checklist[id][key];


            checkbox.onchange = () => {

                state.checklist[id][key] =
                    checkbox.checked;

                saveData();

                toast(
                    "Checklist updated."
                );

            };

        }
    );

}


function switchTab(name){

    $$(".side-tab").forEach(
        button => {

            button.classList.toggle(
                "active",
                button.dataset.tab === name
            );

        }
    );


    $$(".tab-page").forEach(
        page => {

            page.classList.toggle(
                "active",
                page.id === `tab-${name}`
            );

        }
    );


    if(name === "score")
        renderScore();

}


function quickPractice(){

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
            Math.random() * currentQuestions.length
        );


    renderQuestion();

}


function continuePractice(){

    let selected =
        companies[0];

    let highest =
        -1;


    companies.forEach(
        company => {

            const count =
                getStats(company)
                    .reviewed;


            if(count > highest){

                highest =
                    count;

                selected =
                    company;

            }

        }
    );


    openCompany(
        selected.id
    );


    const reviewed =
        getStats(selected)
            .reviewed;


    state.currentQuestion =
        Math.min(
            reviewed,
            QUESTIONS_PER_COMPANY - 1
        );


    renderQuestion();

}


function resetCompanyProgress(){

    if(!state.company)
        return;


    const ok =
        confirm(
            `Reset ${state.company.name} technical progress?`
        );


    if(!ok)
        return;


    const id =
        state.company.id;


    delete state.stats[id];

    delete state.bookmarks[id];

    delete state.checklist[id];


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

    toast(
        "Company progress reset."
    );

}


function setupTheme(){

    const button =
        $("#themeBtn");


    if(state.theme === "light"){

        document.body.classList.add(
            "light"
        );

        button.textContent = "☀";

    }else{

        button.textContent = "☾";

    }


    button.onclick = () => {

        document.body.classList.toggle(
            "light"
        );


        state.theme =
            document.body.classList.contains(
                "light"
            )
                ? "light"
                : "dark";


        localStorage.setItem(
            "techTheme",
            state.theme
        );


        button.textContent =
            state.theme === "light"
                ? "☀"
                : "☾";

    };

}


/* START */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        particles();

        setupTheme();

        renderCompanies();

        updateHeader();


        $("#companySearch")
            .addEventListener(
                "input",
                renderCompanies
            );


        $("#companyFilter")
            .addEventListener(
                "change",
                renderCompanies
            );


        $("#resetFilters").onclick = () => {

            $("#companySearch").value = "";

            $("#companyFilter").value =
                "all";

            renderCompanies();

        };


        $("#quickPracticeBtn")
            .onclick =
            quickPractice;


        $("#resumeBtn")
            .onclick =
            continuePractice;


        $("#backToCompanies")
            .onclick = () => {

                $("#practice")
                    .classList
                    .add("hidden");

                $("#companies")
                    .scrollIntoView({
                        behavior:"smooth"
                    });

            };


        $("#hintBtn")
            .onclick =
            showHint;


        $("#checkBtn")
            .onclick =
            reviewAnswer;


        $("#saveQuestionBtn")
            .onclick =
            toggleBookmark;


        $("#bookmarkBtn")
            .onclick =
            toggleBookmark;


        $("#prevQ")
            .onclick =
            previousQuestion;


        $("#nextQ")
            .onclick =
            nextQuestion;


        $("#resetCompanyBtn")
            .onclick =
            resetCompanyProgress;


        $$(".side-tab").forEach(
            button => {

                button.onclick = () =>
                    switchTab(
                        button.dataset.tab
                    );

            }
        );


        document.addEventListener(
            "keydown",
            event => {

                if(
                    $("#practice")
                        .classList
                        .contains("hidden")
                )
                    return;


                if(
                    event.key === "ArrowRight"
                )
                    nextQuestion();


                if(
                    event.key === "ArrowLeft"
                )
                    previousQuestion();


                if(
                    event.key.toLowerCase() === "h" &&
                    document.activeElement !==
                    $("#answerInput")
                )
                    showHint();

            }
        );

        // Handle URL parameter ?company=
        const urlParams = new URLSearchParams(window.location.search);
        const reqCompany = urlParams.get("company");
        if (reqCompany) {
            setTimeout(() => {
                openCompany(reqCompany);
            }, 300);
        }

    }
);