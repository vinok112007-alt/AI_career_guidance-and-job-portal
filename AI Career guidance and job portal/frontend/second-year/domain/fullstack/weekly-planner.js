/* =====================================================
   FULL STACK 2ND YEAR - 52 WEEK PLANNER
===================================================== */


/* =========================
   DOM
========================= */

const weeksGrid =
    document.getElementById("weeksGrid");

const searchWeek =
    document.getElementById("searchWeek");

const clearSearch =
    document.getElementById("clearSearch");

const noResults =
    document.getElementById("noResults");

const progressBar =
    document.getElementById("overallProgress");

const progressText =
    document.getElementById("progressText");

const completedCount =
    document.getElementById("completedCount");

const remainingCount =
    document.getElementById("remainingCount");

const xpCount =
    document.getElementById("xpCount");

const startLearningBtn =
    document.getElementById("startLearningBtn");

const viewProgressBtn =
    document.getElementById("viewProgressBtn");

const feedbackTitle =
    document.getElementById("feedbackTitle");

const feedbackMessage =
    document.getElementById("feedbackMessage");


/* =========================
   52 WEEK DATA
========================= */

const weeks = [

    {
        week: 1,
        category: "frontend",
        title: "HTML5 Fundamentals",
        description: "Build the structure of modern web pages.",
        icon: "fab fa-html5",
        topics: ["HTML5", "Semantic Tags", "Forms"]
    },

    {
        week: 2,
        category: "frontend",
        title: "CSS Fundamentals",
        description: "Learn styling, selectors and the CSS box model.",
        icon: "fab fa-css3-alt",
        topics: ["CSS", "Selectors", "Box Model"]
    },

    {
        week: 3,
        category: "frontend",
        title: "Responsive Web Design",
        description: "Create websites that work on mobile and desktop.",
        icon: "fas fa-mobile-screen",
        topics: ["Flexbox", "Grid", "Media Query"]
    },

    {
        week: 4,
        category: "frontend",
        title: "Advanced CSS",
        description: "Build modern animated and interactive interfaces.",
        icon: "fas fa-palette",
        topics: ["Animation", "Transition", "Transform"]
    },

    {
        week: 5,
        category: "frontend",
        title: "JavaScript Basics",
        description: "Understand variables, data types and operators.",
        icon: "fab fa-js",
        topics: ["Variables", "Data Types", "Operators"]
    },

    {
        week: 6,
        category: "frontend",
        title: "JavaScript Control Flow",
        description: "Master conditions, loops and logical thinking.",
        icon: "fas fa-code-branch",
        topics: ["if", "for", "while"]
    },

    {
        week: 7,
        category: "frontend",
        title: "JavaScript Functions",
        description: "Write reusable JavaScript functions.",
        icon: "fas fa-gears",
        topics: ["Functions", "Arrow Functions", "Scope"]
    },

    {
        week: 8,
        category: "frontend",
        title: "Arrays & Objects",
        description: "Work with real-world JavaScript data structures.",
        icon: "fas fa-layer-group",
        topics: ["Arrays", "Objects", "Methods"]
    },

    {
        week: 9,
        category: "frontend",
        title: "DOM Manipulation",
        description: "Make web pages dynamic using JavaScript.",
        icon: "fas fa-sitemap",
        topics: ["DOM", "Events", "Selectors"]
    },

    {
        week: 10,
        category: "frontend",
        title: "JavaScript ES6+",
        description: "Learn modern JavaScript syntax and features.",
        icon: "fab fa-js",
        topics: ["let/const", "Spread", "Destructuring"]
    },

    {
        week: 11,
        category: "frontend",
        title: "Async JavaScript",
        description: "Understand promises, async and API requests.",
        icon: "fas fa-bolt",
        topics: ["Promise", "Async", "Await"]
    },

    {
        week: 12,
        category: "frontend",
        title: "Fetch API",
        description: "Connect frontend applications with external APIs.",
        icon: "fas fa-cloud-arrow-down",
        topics: ["Fetch", "JSON", "API"]
    },

    {
        week: 13,
        category: "project",
        title: "Frontend Mini Project",
        description: "Build a complete responsive JavaScript project.",
        icon: "fas fa-laptop-code",
        topics: ["UI", "JavaScript", "Project"]
    },


    /* =====================
       REACT
    ===================== */

    {
        week: 14,
        category: "frontend",
        title: "React Introduction",
        description: "Understand React and component-based development.",
        icon: "fab fa-react",
        topics: ["React", "Vite", "Components"]
    },

    {
        week: 15,
        category: "frontend",
        title: "React Components",
        description: "Create reusable functional components.",
        icon: "fab fa-react",
        topics: ["Components", "JSX", "Props"]
    },

    {
        week: 16,
        category: "frontend",
        title: "React Props & State",
        description: "Manage data and state inside React applications.",
        icon: "fas fa-database",
        topics: ["Props", "State", "useState"]
    },

    {
        week: 17,
        category: "frontend",
        title: "React Events & Forms",
        description: "Build interactive forms and user interfaces.",
        icon: "fas fa-keyboard",
        topics: ["Events", "Forms", "Validation"]
    },

    {
        week: 18,
        category: "frontend",
        title: "React Hooks",
        description: "Use powerful React hooks in applications.",
        icon: "fas fa-link",
        topics: ["useEffect", "useState", "Hooks"]
    },

    {
        week: 19,
        category: "frontend",
        title: "React Router",
        description: "Build multi-page experiences using routing.",
        icon: "fas fa-route",
        topics: ["Router", "Routes", "Navigation"]
    },

    {
        week: 20,
        category: "frontend",
        title: "React API Integration",
        description: "Connect React applications with REST APIs.",
        icon: "fas fa-plug",
        topics: ["REST", "Fetch", "Axios"]
    },

    {
        week: 21,
        category: "frontend",
        title: "React UI Project",
        description: "Build a modern React dashboard.",
        icon: "fas fa-chart-pie",
        topics: ["React", "Dashboard", "UI"]
    },

    {
        week: 22,
        category: "project",
        title: "React Mini Project",
        description: "Create and deploy your first React project.",
        icon: "fas fa-rocket",
        topics: ["React", "Project", "Deploy"]
    },


    /* =====================
       BACKEND
    ===================== */

    {
        week: 23,
        category: "backend",
        title: "Node.js Fundamentals",
        description: "Understand server-side JavaScript with Node.js.",
        icon: "fab fa-node-js",
        topics: ["Node.js", "Runtime", "Modules"]
    },

    {
        week: 24,
        category: "backend",
        title: "NPM & Modules",
        description: "Manage packages and organize backend projects.",
        icon: "fab fa-npm",
        topics: ["NPM", "Packages", "Modules"]
    },

    {
        week: 25,
        category: "backend",
        title: "Express.js",
        description: "Create backend applications using Express.",
        icon: "fas fa-server",
        topics: ["Express", "Server", "Routes"]
    },

    {
        week: 26,
        category: "backend",
        title: "REST API",
        description: "Design and develop RESTful APIs.",
        icon: "fas fa-network-wired",
        topics: ["REST", "GET", "POST"]
    },

    {
        week: 27,
        category: "backend",
        title: "Express Middleware",
        description: "Understand middleware and request processing.",
        icon: "fas fa-filter",
        topics: ["Middleware", "Request", "Response"]
    },

    {
        week: 28,
        category: "backend",
        title: "API Error Handling",
        description: "Handle errors and validate backend requests.",
        icon: "fas fa-triangle-exclamation",
        topics: ["Errors", "Validation", "Status"]
    },

    {
        week: 29,
        category: "backend",
        title: "MVC Architecture",
        description: "Structure backend applications professionally.",
        icon: "fas fa-sitemap",
        topics: ["MVC", "Routes", "Controllers"]
    },

    {
        week: 30,
        category: "backend",
        title: "Authentication Basics",
        description: "Understand login, registration and authentication.",
        icon: "fas fa-user-lock",
        topics: ["Login", "Register", "Auth"]
    },

    {
        week: 31,
        category: "backend",
        title: "JWT Authentication",
        description: "Implement token-based authentication.",
        icon: "fas fa-key",
        topics: ["JWT", "Token", "Authorization"]
    },


    /* =====================
       DATABASE
    ===================== */

    {
        week: 32,
        category: "database",
        title: "Database Fundamentals",
        description: "Understand databases and data persistence.",
        icon: "fas fa-database",
        topics: ["Database", "CRUD", "Data"]
    },

    {
        week: 33,
        category: "database",
        title: "MongoDB Basics",
        description: "Learn NoSQL database concepts with MongoDB.",
        icon: "fas fa-leaf",
        topics: ["MongoDB", "Collections", "Documents"]
    },

    {
        week: 34,
        category: "database",
        title: "MongoDB CRUD",
        description: "Create, read, update and delete MongoDB data.",
        icon: "fas fa-database",
        topics: ["CRUD", "Queries", "MongoDB"]
    },

    {
        week: 35,
        category: "database",
        title: "Mongoose",
        description: "Use Mongoose to work with MongoDB in Node.js.",
        icon: "fas fa-code",
        topics: ["Mongoose", "Schema", "Model"]
    },

    {
        week: 36,
        category: "backend",
        title: "Backend + Database",
        description: "Connect Express applications with MongoDB.",
        icon: "fas fa-link",
        topics: ["Express", "MongoDB", "Mongoose"]
    },


    /* =====================
       FULL STACK
    ===================== */

    {
        week: 37,
        category: "project",
        title: "Frontend + Backend",
        description: "Connect React frontend with Node backend.",
        icon: "fas fa-arrows-left-right",
        topics: ["React", "Node", "API"]
    },

    {
        week: 38,
        category: "project",
        title: "Full Stack CRUD",
        description: "Build a complete CRUD full stack application.",
        icon: "fas fa-list-check",
        topics: ["CRUD", "React", "MongoDB"]
    },

    {
        week: 39,
        category: "project",
        title: "Authentication Project",
        description: "Build login and registration for a full stack app.",
        icon: "fas fa-user-shield",
        topics: ["JWT", "Login", "React"]
    },

    {
        week: 40,
        category: "project",
        title: "Admin Dashboard",
        description: "Create an interactive admin management dashboard.",
        icon: "fas fa-chart-column",
        topics: ["Dashboard", "Admin", "CRUD"]
    },

    {
        week: 41,
        category: "project",
        title: "Role Based Access",
        description: "Implement user roles and protected routes.",
        icon: "fas fa-user-lock",
        topics: ["RBAC", "JWT", "Security"]
    },

    {
        week: 42,
        category: "project",
        title: "File Upload & Storage",
        description: "Learn file upload and backend storage concepts.",
        icon: "fas fa-cloud-arrow-up",
        topics: ["Upload", "Files", "API"]
    },

    {
        week: 43,
        category: "project",
        title: "Full Stack Project",
        description: "Develop a complete real-world MERN project.",
        icon: "fas fa-laptop-code",
        topics: ["MERN", "Project", "Database"]
    },

    {
        week: 44,
        category: "project",
        title: "Project Testing",
        description: "Test frontend, backend and API functionality.",
        icon: "fas fa-vial",
        topics: ["Testing", "API", "Debug"]
    },

    {
        week: 45,
        category: "project",
        title: "GitHub Project Management",
        description: "Use Git and GitHub professionally for your project.",
        icon: "fab fa-github",
        topics: ["Git", "GitHub", "Branches"]
    },

    {
        week: 46,
        category: "project",
        title: "Full Stack Final Project",
        description: "Complete your second-year portfolio project.",
        icon: "fas fa-rocket",
        topics: ["MERN", "Project", "Portfolio"]
    },


    /* =====================
       PLACEMENT
    ===================== */

    {
        week: 47,
        category: "placement",
        title: "Git & GitHub Revision",
        description: "Revise Git commands and GitHub workflows.",
        icon: "fab fa-github",
        topics: ["Git", "GitHub", "Revision"]
    },

    {
        week: 48,
        category: "placement",
        title: "JavaScript Coding Practice",
        description: "Solve beginner and intermediate coding problems.",
        icon: "fab fa-js",
        topics: ["JavaScript", "Logic", "DSA"]
    },

    {
        week: 49,
        category: "placement",
        title: "SQL Practice",
        description: "Practice SQL queries and database concepts.",
        icon: "fas fa-database",
        topics: ["SQL", "Queries", "DBMS"]
    },

    {
        week: 50,
        category: "placement",
        title: "Full Stack Interview Questions",
        description: "Prepare frontend, backend and database interview topics.",
        icon: "fas fa-comments",
        topics: ["React", "Node", "MongoDB"]
    },

    {
        week: 51,
        category: "placement",
        title: "Resume & Portfolio",
        description: "Prepare your developer resume and portfolio.",
        icon: "fas fa-file-lines",
        topics: ["Resume", "Portfolio", "GitHub"]
    },

    {
        week: 52,
        category: "placement",
        title: "Full Stack Mock Interview",
        description: "Test your technical knowledge with a mock interview.",
        icon: "fas fa-user-tie",
        topics: ["Interview", "MERN", "HR"]
    }

];


/* =========================
   LOCAL STORAGE
========================= */

let completedWeeks =
    JSON.parse(
        localStorage.getItem("fullstackCompletedWeeks")
    ) || [];


/* =========================
   LOAD CARDS
========================= */

function loadWeeks(data) {

    weeksGrid.innerHTML = "";

    if (data.length === 0) {

        noResults.style.display = "block";

        return;

    }

    noResults.style.display = "none";


    data.forEach((item, index) => {

        const completed =
            completedWeeks.includes(item.week);


        const card =
            document.createElement("div");


        card.className =
            `week-card ${completed ? "completed" : ""}`;


        card.style.animationDelay =
            `${index * 0.04}s`;


        card.innerHTML = `

            ${
                completed
                ?
                `<div class="completed-label">
                    ✓ Completed
                </div>`
                :
                ""
            }

            <div class="week-top">

                <span class="week-number">
                    WEEK ${item.week}
                </span>

                <span class="week-status">

                    <i class="${
                        completed
                        ? "fas fa-check"
                        : "fas fa-lock"
                    }"></i>

                </span>

            </div>


            <div class="week-icon">

                <i class="${item.icon}"></i>

            </div>


            <h3>
                ${item.title}
            </h3>


            <p>
                ${item.description}
            </p>


            <div class="week-topics">

                ${
                    item.topics
                    .map(
                        topic =>
                        `<span class="topic">
                            ${topic}
                        </span>`
                    )
                    .join("")
                }

            </div>


            <button
                class="week-btn"
                data-week="${item.week}">

                <i class="fas fa-arrow-right"></i>

                ${
                    completed
                    ? "Review Week"
                    : "Open Week"
                }

            </button>

        `;


        const button =
            card.querySelector(".week-btn");


        button.addEventListener(
            "click",
            () => {

                openWeek(item);

            }
        );


        weeksGrid.appendChild(card);

    });

}


/* =========================
   OPEN WEEK
========================= */

function openWeek(item) {

    localStorage.setItem(
        "selectedFullStackWeek",
        item.week
    );

    /*
        Change this filename if your
        detailed page has another name.
    */

    window.location.href =
        "fullstack-weekly-details.html";

}


/* =========================
   SEARCH
========================= */

function filterWeeks() {

    const value =
        searchWeek.value
            .toLowerCase()
            .trim();


    const activeFilter =
        document
            .querySelector(".filter.active")
            .dataset.filter;


    const filtered =
        weeks.filter(item => {

            const matchesSearch =

                item.title
                    .toLowerCase()
                    .includes(value)

                ||

                item.description
                    .toLowerCase()
                    .includes(value)

                ||

                item.topics
                    .join(" ")
                    .toLowerCase()
                    .includes(value)

                ||

                item.week
                    .toString()
                    .includes(value);


            const matchesFilter =

                activeFilter === "all"

                ||

                item.category === activeFilter;


            return (
                matchesSearch &&
                matchesFilter
            );

        });


    loadWeeks(filtered);

}


searchWeek.addEventListener(
    "input",
    filterWeeks
);


clearSearch.addEventListener(
    "click",
    () => {

        searchWeek.value = "";

        filterWeeks();

    }
);


/* =========================
   FILTER BUTTONS
========================= */

document
    .querySelectorAll(".filter")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                document
                    .querySelectorAll(".filter")
                    .forEach(btn =>
                        btn.classList.remove("active")
                    );


                button.classList.add("active");

                filterWeeks();

            }
        );

    });


/* =========================
   PROGRESS
========================= */

function updateProgress() {

    const completed =
        completedWeeks.length;


    const percentage =
        Math.round(
            (completed / 52) * 100
        );


    const remaining =
        52 - completed;


    const xp =
        completed * 100;


    progressBar.style.width =
        percentage + "%";


    progressText.textContent =
        percentage + "%";


    completedCount.textContent =
        completed;


    remainingCount.textContent =
        remaining;


    xpCount.textContent =
        xp;


    updateAchievements(completed);

    updateFeedback(completed);

}


/* =========================
   ACHIEVEMENTS
========================= */

function updateAchievements(count) {

    const badges = [

        {
            id: "badge1",
            required: 1
        },

        {
            id: "badge2",
            required: 10
        },

        {
            id: "badge3",
            required: 20
        },

        {
            id: "badge4",
            required: 40
        }

    ];


    badges.forEach(badge => {

        const element =
            document.getElementById(
                badge.id
            );


        if (count >= badge.required) {

            element.textContent =
                "Unlocked ✓";


            element
                .closest(".achievement-card")
                .classList.add("unlocked");

        }

        else {

            element.textContent =
                "Locked";

        }

    });

}


/* =========================
   AI FEEDBACK
========================= */

function updateFeedback(count) {

    if (count === 0) {

        feedbackTitle.textContent =
            "Start Your Full Stack Journey";

        feedbackMessage.textContent =
            "Complete Week 1 to begin your Full Stack Development journey.";

    }

    else if (count < 10) {

        feedbackTitle.textContent =
            "Frontend Foundation in Progress";

        feedbackMessage.textContent =
            "Keep building your HTML, CSS and JavaScript fundamentals before moving deeper into React.";

    }

    else if (count < 22) {

        feedbackTitle.textContent =
            "React Developer Mode";

        feedbackMessage.textContent =
            "You are building strong frontend skills. Focus on components, hooks, routing and API integration.";

    }

    else if (count < 36) {

        feedbackTitle.textContent =
            "Backend Developer Mode";

        feedbackMessage.textContent =
            "Now strengthen Node.js, Express, REST APIs, authentication and MongoDB.";

    }

    else if (count < 47) {

        feedbackTitle.textContent =
            "Full Stack Builder";

        feedbackMessage.textContent =
            "You are connecting frontend, backend and database skills. Focus heavily on real-world projects.";

    }

    else {

        feedbackTitle.textContent =
            "Placement Preparation Mode";

        feedbackMessage.textContent =
            "Revise your projects, JavaScript, SQL, GitHub and Full Stack interview concepts.";

    }

}


/* =========================
   START LEARNING
========================= */

startLearningBtn.addEventListener(
    "click",
    () => {

        document
            .getElementById("weeksSection")
            .scrollIntoView({
                behavior: "smooth"
            });

    }
);


/* =========================
   VIEW PROGRESS
========================= */

viewProgressBtn.addEventListener(
    "click",
    () => {

        document
            .getElementById("progressSection")
            .scrollIntoView({
                behavior: "smooth"
            });

    }
);


/* =========================
   INITIAL LOAD
========================= */

loadWeeks(weeks);

updateProgress();