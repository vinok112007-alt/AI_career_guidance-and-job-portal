/* =========================================================
   FULL STACK WEEKLY DETAILS - 52 WEEKS
   ========================================================= */


/* =========================================================
   52 WEEKS DATA
   ========================================================= */

const weeksData = {

    /* =====================================================
       WEEK 1
       ===================================================== */

    1: {
        title: "HTML5 Fundamentals",
        description: "Learn the foundation of modern web development using HTML5.",
        icon: "fa-brands fa-html5",

        tags: [
            "HTML5",
            "Web Basics",
            "Semantic HTML"
        ],

        objectives: [
            "Understand how websites and web pages are structured.",
            "Learn HTML document structure and common HTML elements.",
            "Create headings, paragraphs, lists, links and images.",
            "Understand semantic HTML elements.",
            "Build a simple multi-section webpage."
        ],

        topics: [
            "HTML Document Structure",
            "Headings",
            "Paragraphs",
            "Lists",
            "Links",
            "Images",
            "Tables",
            "Forms",
            "Semantic HTML",
            "HTML5 Elements"
        ],

        days: [
            ["Monday", "HTML Introduction", "Learn HTML structure, tags and elements.", "1.5 Hours"],
            ["Tuesday", "Text Elements", "Practice headings, paragraphs and text formatting.", "1.5 Hours"],
            ["Wednesday", "Links & Images", "Create navigation links and add images.", "1.5 Hours"],
            ["Thursday", "Lists & Tables", "Practice ordered lists, unordered lists and tables.", "2 Hours"],
            ["Friday", "Forms", "Learn input, label, select, textarea and button.", "2 Hours"],
            ["Saturday", "Semantic HTML", "Learn header, nav, main, section, article and footer.", "2 Hours"],
            ["Sunday", "Mini Project", "Build a personal profile webpage using HTML5.", "3 Hours"]
        ],

        resources: [
            ["HTML Documentation", "Learn HTML syntax and elements.", "https://developer.mozilla.org/en-US/docs/Web/HTML"],
            ["HTML Tutorial", "Practice HTML fundamentals.", "https://www.w3schools.com/html/"],
            ["HTML Practice", "Try beginner HTML exercises.", "https://www.freecodecamp.org/learn/2022/responsive-web-design/"]
        ],

        coding: [
            "Create a personal profile webpage using HTML5.",
            "Include heading, paragraph, image, skills list, education table and contact form."
        ],

        assignment: [
            "Create a Student Portfolio page.",
            "Use semantic HTML elements and organize the page into multiple sections."
        ],

        quiz: [
            {
                question: "Which tag is used for the main heading?",
                options: ["<h1>", "<p>", "<div>", "<head>"],
                answer: 0
            },
            {
                question: "Which tag creates a hyperlink?",
                options: ["<img>", "<a>", "<link>", "<href>"],
                answer: 1
            },
            {
                question: "Which element is used for semantic navigation?",
                options: ["<div>", "<nav>", "<span>", "<aside>"],
                answer: 1
            },
            {
                question: "Which tag is used to display an image?",
                options: ["<picture>", "<src>", "<img>", "<image>"],
                answer: 2
            },
            {
                question: "Which element is used to create a form?",
                options: ["<input>", "<form>", "<button>", "<fieldset>"],
                answer: 1
            }
        ]
    },


    /* =====================================================
       WEEK 2
       ===================================================== */

    2: {
        title: "CSS Fundamentals",
        description: "Learn how CSS styles and designs HTML webpages.",
        icon: "fa-brands fa-css3-alt",

        tags: [
            "CSS",
            "Selectors",
            "Styling"
        ],

        objectives: [
            "Understand CSS syntax and selectors.",
            "Apply colors, fonts and backgrounds.",
            "Understand the CSS box model.",
            "Work with margins, padding and borders.",
            "Create visually attractive webpages."
        ],

        topics: [
            "CSS Syntax",
            "Selectors",
            "Colors",
            "Fonts",
            "Backgrounds",
            "Borders",
            "Margin",
            "Padding",
            "Box Model",
            "CSS Units"
        ],

        days: [
            ["Monday", "CSS Introduction", "Learn inline, internal and external CSS.", "1.5 Hours"],
            ["Tuesday", "Selectors", "Practice element, class and ID selectors.", "1.5 Hours"],
            ["Wednesday", "Colors & Fonts", "Style text using colors and typography.", "1.5 Hours"],
            ["Thursday", "Box Model", "Learn margin, padding, border and content.", "2 Hours"],
            ["Friday", "Backgrounds", "Practice background colors and images.", "1.5 Hours"],
            ["Saturday", "Styling Practice", "Style a complete HTML page.", "2 Hours"],
            ["Sunday", "Mini Project", "Create a styled personal webpage.", "3 Hours"]
        ],

        resources: [
            ["MDN CSS", "CSS reference and documentation.", "https://developer.mozilla.org/en-US/docs/Web/CSS"],
            ["W3Schools CSS", "Beginner CSS tutorials.", "https://www.w3schools.com/css/"],
            ["CSS Practice", "Interactive CSS exercises.", "https://www.freecodecamp.org/learn/2022/responsive-web-design/"]
        ],

        coding: [
            "Create a styled portfolio webpage.",
            "Use selectors, colors, fonts, borders, padding and margins."
        ],

        assignment: [
            "Design a Student Profile Card.",
            "Use the CSS box model and modern typography."
        ],

        quiz: [
            {
                question: "Which property changes text color?",
                options: ["font-color", "text-color", "color", "foreground"],
                answer: 2
            },
            {
                question: "Which property controls inner spacing?",
                options: ["margin", "padding", "border", "space"],
                answer: 1
            },
            {
                question: "Which selector starts with #?",
                options: ["Class", "Element", "ID", "Universal"],
                answer: 2
            },
            {
                question: "Which property changes background color?",
                options: ["background-color", "bg", "color-background", "background"],
                answer: 0
            },
            {
                question: "Which file extension is used for CSS?",
                options: [".html", ".css", ".js", ".style"],
                answer: 1
            }
        ]
    },


    /* =====================================================
       WEEK 3
       ===================================================== */

    3: {
        title: "Responsive Web Design",
        description: "Learn how to create websites that work across mobile, tablet and desktop screens.",
        icon: "fa-solid fa-mobile-screen",

        tags: [
            "Responsive Design",
            "Flexbox",
            "Media Queries"
        ],

        objectives: [
            "Understand responsive web design.",
            "Learn Flexbox fundamentals.",
            "Create flexible layouts.",
            "Use media queries.",
            "Build mobile-friendly interfaces."
        ],

        topics: [
            "Responsive Design",
            "Viewport",
            "Flexbox",
            "Flex Direction",
            "Justify Content",
            "Align Items",
            "Gap",
            "Media Queries",
            "Mobile First",
            "Responsive Cards"
        ],

        days: [
            ["Monday", "Responsive Basics", "Understand viewport and responsive layouts.", "1.5 Hours"],
            ["Tuesday", "Flexbox", "Learn flex containers and flex items.", "2 Hours"],
            ["Wednesday", "Flexbox Alignment", "Practice justify-content and align-items.", "2 Hours"],
            ["Thursday", "Media Queries", "Create layouts for different screen sizes.", "2 Hours"],
            ["Friday", "Responsive Cards", "Build responsive cards.", "2 Hours"],
            ["Saturday", "Mobile Navigation", "Create a responsive navigation layout.", "2 Hours"],
            ["Sunday", "Responsive Project", "Build a responsive portfolio.", "3 Hours"]
        ],

        resources: [
            ["MDN Flexbox", "Learn CSS Flexbox.", "https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Flexbox"],
            ["Responsive Design", "Learn responsive layouts.", "https://web.dev/learn/design/"],
            ["Flexbox Froggy", "Practice Flexbox interactively.", "https://flexboxfroggy.com/"]
        ],

        coding: [
            "Create a responsive navigation bar and card layout.",
            "Make the design work on mobile, tablet and desktop."
        ],

        assignment: [
            "Build a responsive student dashboard.",
            "Use Flexbox and media queries."
        ],

        quiz: [
            {
                question: "Which CSS feature is commonly used for responsive design?",
                options: ["Media Queries", "Variables", "Functions", "Comments"],
                answer: 0
            },
            {
                question: "Which property controls the main axis in Flexbox?",
                options: ["align-items", "justify-content", "position", "display"],
                answer: 1
            },
            {
                question: "Which value activates Flexbox?",
                options: ["display: flex", "flex: true", "layout: flex", "position: flex"],
                answer: 0
            },
            {
                question: "Responsive design mainly adapts to?",
                options: ["Database", "Screen size", "Server", "API"],
                answer: 1
            },
            {
                question: "Which CSS rule is used for breakpoints?",
                options: ["@screen", "@responsive", "@media", "@device"],
                answer: 2
            }
        ]
    }

};


/* =========================================================
   WEEKS 4 - 52
   ========================================================= */

const remainingWeeks = {

    4: ["Advanced CSS", "Learn Grid, transitions, transforms and advanced styling.", "fa-brands fa-css3-alt"],
    5: ["JavaScript Basics", "Learn JavaScript variables, data types and operators.", "fa-brands fa-js"],
    6: ["JavaScript Control Flow", "Learn conditions, loops and decision making.", "fa-brands fa-js"],
    7: ["JavaScript Functions", "Learn functions, parameters, return values and scope.", "fa-brands fa-js"],
    8: ["Arrays & Objects", "Work with JavaScript arrays and objects.", "fa-brands fa-js"],
    9: ["DOM Manipulation", "Learn how JavaScript interacts with HTML.", "fa-solid fa-code"],
    10: ["JavaScript ES6+", "Learn modern JavaScript syntax and features.", "fa-brands fa-js"],
    11: ["Asynchronous JavaScript", "Understand callbacks, promises and asynchronous programming.", "fa-solid fa-bolt"],
    12: ["Fetch API", "Communicate with APIs using Fetch.", "fa-solid fa-cloud-arrow-down"],
    13: ["Frontend Mini Project", "Build an interactive JavaScript frontend project.", "fa-solid fa-laptop-code"],

    14: ["React Introduction", "Understand React and component-based development.", "fa-brands fa-react"],
    15: ["React Components", "Create reusable React components.", "fa-brands fa-react"],
    16: ["React Props & State", "Manage data using props and state.", "fa-brands fa-react"],
    17: ["React Events & Forms", "Build interactive React forms.", "fa-brands fa-react"],
    18: ["React Hooks", "Learn useState, useEffect and other hooks.", "fa-brands fa-react"],
    19: ["React Router", "Create multi-page navigation using React Router.", "fa-solid fa-route"],
    20: ["React API Integration", "Connect React applications with backend APIs.", "fa-solid fa-plug"],
    21: ["React UI Project", "Build an interactive React user interface.", "fa-brands fa-react"],
    22: ["React Mini Project", "Create a complete React mini project.", "fa-brands fa-react"],

    23: ["Node.js Fundamentals", "Understand Node.js runtime and server-side JavaScript.", "fa-brands fa-node-js"],
    24: ["NPM & Modules", "Learn packages, npm commands and Node modules.", "fa-brands fa-node-js"],
    25: ["Express.js", "Build backend applications using Express.", "fa-server"],
    26: ["REST API", "Create RESTful APIs using Node and Express.", "fa-solid fa-cloud"],
    27: ["Express Middleware", "Understand middleware and request processing.", "fa-solid fa-layer-group"],
    28: ["API Error Handling", "Handle backend errors properly.", "fa-solid fa-triangle-exclamation"],
    29: ["MVC Architecture", "Organize backend applications using MVC architecture.", "fa-solid fa-sitemap"],
    30: ["Authentication Basics", "Understand login, sessions and authentication.", "fa-solid fa-lock"],
    31: ["JWT Authentication", "Implement token-based authentication.", "fa-solid fa-key"],

    32: ["Database Fundamentals", "Understand databases, tables, collections and CRUD.", "fa-solid fa-database"],
    33: ["MongoDB Basics", "Learn MongoDB databases and collections.", "fa-solid fa-database"],
    34: ["MongoDB CRUD", "Perform create, read, update and delete operations.", "fa-solid fa-database"],
    35: ["Mongoose", "Use Mongoose models and schemas with MongoDB.", "fa-solid fa-database"],
    36: ["Backend + Database", "Connect Express applications with MongoDB.", "fa-solid fa-link"],
    37: ["Frontend + Backend", "Connect frontend applications with backend APIs.", "fa-solid fa-plug"],
    38: ["Full Stack CRUD", "Build a complete CRUD application.", "fa-solid fa-code"],
    39: ["Authentication Project", "Build authentication into a full stack application.", "fa-solid fa-user-lock"],
    40: ["Admin Dashboard", "Create an admin dashboard for a full stack application.", "fa-solid fa-gauge-high"],
    41: ["Role Based Access", "Implement different user roles and permissions.", "fa-solid fa-users-gear"],
    42: ["File Upload & Storage", "Implement file uploads and storage in a web application.", "fa-solid fa-file-arrow-up"],
    43: ["Full Stack Project", "Build a complete MERN stack application.", "fa-solid fa-laptop-code"],
    44: ["Project Testing", "Test frontend and backend functionality.", "fa-solid fa-vial"],
    45: ["GitHub Project Management", "Manage and collaborate on full stack projects using GitHub.", "fa-brands fa-github"],
    46: ["Full Stack Final Project", "Develop a complete final full stack project.", "fa-solid fa-rocket"],
    47: ["Git & GitHub Revision", "Revise Git commands and GitHub workflow.", "fa-brands fa-github"],
    48: ["JavaScript Coding Practice", "Solve JavaScript programming problems.", "fa-solid fa-code"],
    49: ["SQL Practice", "Practice SQL queries and database problems.", "fa-solid fa-database"],
    50: ["Full Stack Interview Questions", "Practice common Full Stack interview questions.", "fa-solid fa-comments"],
    51: ["Resume & Portfolio", "Build a professional developer resume and portfolio.", "fa-solid fa-file-lines"],
    52: ["Full Stack Mock Interview", "Prepare for Full Stack technical interviews.", "fa-solid fa-user-tie"]
};


/* =========================================================
   GENERATE DATA FOR WEEKS 4-52
   ========================================================= */

Object.keys(remainingWeeks).forEach(number => {

    const week = Number(number);

    const [title, description, icon] = remainingWeeks[week];

    const baseTopic = title;

    weeksData[week] = {

        title: title,

        description: description,

        icon: icon,

        tags: [
            "Full Stack",
            "Practical Coding",
            "Project Work"
        ],

        objectives: [
            `Understand the core concepts of ${baseTopic}.`,
            `Learn the important terminology and practical concepts related to ${baseTopic}.`,
            `Practice ${baseTopic} using hands-on coding.`,
            `Apply the concepts in a small practical project.`,
            `Prepare the topic for Full Stack development and interviews.`
        ],

        topics: [
            `${baseTopic} Fundamentals`,
            "Core Concepts",
            "Practical Coding",
            "Best Practices",
            "Common Problems",
            "Project Implementation",
            "Debugging",
            "Revision"
        ],

        days: [
            [
                "Monday",
                `${baseTopic} Introduction`,
                `Understand the fundamentals of ${baseTopic}.`,
                "1.5 Hours"
            ],
            [
                "Tuesday",
                "Core Concepts",
                `Learn the important concepts involved in ${baseTopic}.`,
                "2 Hours"
            ],
            [
                "Wednesday",
                "Practical Coding",
                `Practice ${baseTopic} with small coding examples.`,
                "2 Hours"
            ],
            [
                "Thursday",
                "Advanced Practice",
                `Work with practical examples and common problems.`,
                "2 Hours"
            ],
            [
                "Friday",
                "Project Work",
                `Apply ${baseTopic} in a mini project.`,
                "2 Hours"
            ],
            [
                "Saturday",
                "Revision",
                `Revise all concepts learned during the week.`,
                "1.5 Hours"
            ],
            [
                "Sunday",
                "Assessment",
                `Complete coding practice, assignment and weekly test.`,
                "3 Hours"
            ]
        ],

        resources: [
            [
                "MDN Web Docs",
                "Reference documentation for web development.",
                "https://developer.mozilla.org/"
            ],
            [
                "freeCodeCamp",
                "Interactive coding lessons and practice.",
                "https://www.freecodecamp.org/"
            ],
            [
                "W3Schools",
                "Beginner-friendly tutorials and examples.",
                "https://www.w3schools.com/"
            ]
        ],

        coding: [
            `Create a practical coding example using ${baseTopic}.`,
            `Build a small feature that demonstrates your understanding of ${baseTopic}.`
        ],

        assignment: [
            `Create a mini project based on ${baseTopic}.`,
            `Document the important concepts and explain your implementation.`
        ],

        quiz: [
            {
                question: `What is the primary purpose of ${baseTopic}?`,
                options: [
                    "Building web applications",
                    "Understanding the related development concept",
                    "Managing hardware",
                    "Only designing images"
                ],
                answer: 1
            },
            {
                question: `Which approach is useful when learning ${baseTopic}?`,
                options: [
                    "Only reading",
                    "Only watching videos",
                    "Practice and implementation",
                    "Avoiding coding"
                ],
                answer: 2
            },
            {
                question: "What should a developer do when an error occurs?",
                options: [
                    "Ignore it",
                    "Debug and identify the cause",
                    "Delete the project",
                    "Restart the computer"
                ],
                answer: 1
            },
            {
                question: "Which activity improves programming skills?",
                options: [
                    "Regular coding practice",
                    "Avoiding projects",
                    "Memorizing only",
                    "Skipping revision"
                ],
                answer: 0
            },
            {
                question: "Why are projects important?",
                options: [
                    "They provide practical experience",
                    "They replace learning",
                    "They are unnecessary",
                    "They only improve design"
                ],
                answer: 0
            }
        ]
    };

});


/* =========================================================
   GET SELECTED WEEK
   ========================================================= */

let selectedWeek =
    parseInt(localStorage.getItem("selectedFullStackWeek")) || 1;


/* =========================================================
   DOM ELEMENTS
   ========================================================= */

const weekNumber = document.getElementById("weekNumber");
const heroWeek = document.getElementById("heroWeek");
const weekTitle = document.getElementById("weekTitle");
const weekDescription = document.getElementById("weekDescription");
const heroIcon = document.getElementById("heroIcon");
const heroTags = document.getElementById("heroTags");

const objectivesContainer =
    document.getElementById("objectivesContainer");

const dailyPlan =
    document.getElementById("dailyPlan");

const topicsContainer =
    document.getElementById("topicsContainer");

const resourcesContainer =
    document.getElementById("resourcesContainer");

const codingTitle =
    document.getElementById("codingTitle");

const codingDescription =
    document.getElementById("codingDescription");

const assignmentTitle =
    document.getElementById("assignmentTitle");

const assignmentDescription =
    document.getElementById("assignmentDescription");

const codingCompleted =
    document.getElementById("codingCompleted");

const assignmentCompleted =
    document.getElementById("assignmentCompleted");

const quizContainer =
    document.getElementById("quizContainer");

const submitTest =
    document.getElementById("submitTest");

const testResult =
    document.getElementById("testResult");

const weekProgressText =
    document.getElementById("weekProgressText");

const progressPercentage =
    document.getElementById("progressPercentage");

const weekProgressBar =
    document.getElementById("weekProgressBar");

const dayProgress =
    document.getElementById("dayProgress");

const taskProgress =
    document.getElementById("taskProgress");

const testProgress =
    document.getElementById("testProgress");

const aiFeedback =
    document.getElementById("aiFeedback");

const completionMessage =
    document.getElementById("completionMessage");


/* =========================================================
   LOAD WEEK
   ========================================================= */

function loadWeek() {

    const data = weeksData[selectedWeek];

    if (!data) {
        selectedWeek = 1;
        return loadWeek();
    }


    /* ---------------- HERO ---------------- */

    weekNumber.textContent = `Week ${selectedWeek}`;

    heroWeek.textContent =
        `WEEK ${String(selectedWeek).padStart(2, "0")}`;

    weekTitle.textContent = data.title;

    weekDescription.textContent =
        data.description;


    heroIcon.innerHTML =
        `<i class="${data.icon}"></i>`;


    heroTags.innerHTML =
        data.tags.map(tag => `
            <span class="hero-tag">
                ${tag}
            </span>
        `).join("");


    /* ---------------- OBJECTIVES ---------------- */

    objectivesContainer.innerHTML =
        data.objectives.map(item => `
            <div class="objective-card">
                <i class="fa-solid fa-circle-check"></i>

                <p>${item}</p>
            </div>
        `).join("");


    /* ---------------- DAILY PLAN ---------------- */

    const savedDays =
        JSON.parse(
            localStorage.getItem(
                `fullstackDays_${selectedWeek}`
            )
        ) || [];

    dailyPlan.innerHTML =
        data.days.map((day, index) => {

            const checked =
                savedDays.includes(index);

            return `
                <div class="day-card">

                    <div class="day-top">

                        <span class="day-name">
                            ${day[0]}
                        </span>

                        <span class="day-time">
                            <i class="fa-regular fa-clock"></i>
                            ${day[3]}
                        </span>

                    </div>

                    <h3>${day[1]}</h3>

                    <p>${day[2]}</p>

                    <div class="day-complete">

                        <label>

                            <input
                                type="checkbox"
                                class="day-checkbox"
                                data-day="${index}"
                                ${checked ? "checked" : ""}
                            >

                            <span>
                                Mark as completed
                            </span>

                        </label>

                    </div>

                </div>
            `;
        }).join("");


    document
        .querySelectorAll(".day-checkbox")
        .forEach(box => {

            box.addEventListener("change", saveDayProgress);

        });


    /* ---------------- TOPICS ---------------- */

    topicsContainer.innerHTML =
        data.topics.map(topic => `
            <span class="topic-pill">
                <i class="fa-solid fa-code"></i>
                ${topic}
            </span>
        `).join("");


    /* ---------------- RESOURCES ---------------- */

    resourcesContainer.innerHTML =
        data.resources.map(resource => `
            <div class="resource-card">

                <div class="resource-icon">
                    <i class="fa-solid fa-book"></i>
                </div>

                <h3>${resource[0]}</h3>

                <p>${resource[1]}</p>

                <a
                    href="${resource[2]}"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Open Resource
                    <i class="fa-solid fa-arrow-up-right-from-square"></i>
                </a>

            </div>
        `).join("");


    /* ---------------- CODING ---------------- */

    codingTitle.textContent =
        data.coding[0];

    codingDescription.textContent =
        data.coding[1];


    /* ---------------- ASSIGNMENT ---------------- */

    assignmentTitle.textContent =
        data.assignment[0];

    assignmentDescription.textContent =
        data.assignment[1];


    /* ---------------- SAVED TASKS ---------------- */

    const savedProgress =
        JSON.parse(
            localStorage.getItem(
                `fullstackWeekProgress_${selectedWeek}`
            )
        ) || {};

    codingCompleted.checked =
        savedProgress.coding || false;

    assignmentCompleted.checked =
        savedProgress.assignment || false;


    /* ---------------- QUIZ ---------------- */

    loadQuiz(data.quiz);


    /* ---------------- SAVED TEST ---------------- */

    const savedTest =
        JSON.parse(
            localStorage.getItem(
                `fullstackTest_${selectedWeek}`
            )
        );

    if (savedTest) {

        testResult.innerHTML =
            `Previous Score: ${savedTest.score}/${savedTest.total}`;

        testResult.style.color =
            "var(--green)";

    } else {

        testResult.innerHTML = "";

    }


    updateProgress();

    updateNavigation();

    updateAIFeedback();

}


/* =========================================================
   SAVE DAY PROGRESS
   ========================================================= */

function saveDayProgress() {

    const completedDays = [];

    document
        .querySelectorAll(".day-checkbox")
        .forEach(box => {

            if (box.checked) {
                completedDays.push(
                    Number(box.dataset.day)
                );
            }

        });

    localStorage.setItem(
        `fullstackDays_${selectedWeek}`,
        JSON.stringify(completedDays)
    );

    updateProgress();
}


/* =========================================================
   SAVE TASK PROGRESS
   ========================================================= */

codingCompleted.addEventListener(
    "change",
    saveTaskProgress
);

assignmentCompleted.addEventListener(
    "change",
    saveTaskProgress
);


function saveTaskProgress() {

    const progress = {

        coding:
            codingCompleted.checked,

        assignment:
            assignmentCompleted.checked

    };

    localStorage.setItem(
        `fullstackWeekProgress_${selectedWeek}`,
        JSON.stringify(progress)
    );

    updateProgress();

    updateAIFeedback();
}


/* =========================================================
   QUIZ
   ========================================================= */

function loadQuiz(questions) {

    quizContainer.innerHTML =
        questions.map((question, index) => {

            return `
                <div class="quiz-question">

                    <h3>
                        ${index + 1}.
                        ${question.question}
                    </h3>

                    <div class="quiz-options">

                        ${question.options.map(
                            (option, optionIndex) => `

                            <label class="quiz-option">

                                <input
                                    type="radio"
                                    name="question${index}"
                                    value="${optionIndex}"
                                >

                                <span>
                                    ${option}
                                </span>

                            </label>

                        `).join("")}

                    </div>

                </div>
            `;

        }).join("");
}


/* =========================================================
   SUBMIT TEST
   ========================================================= */

submitTest.addEventListener(
    "click",
    submitWeeklyTest
);


function submitWeeklyTest() {

    const data =
        weeksData[selectedWeek];

    let score = 0;

    let answered = 0;

    data.quiz.forEach((question, index) => {

        const selected =
            document.querySelector(
                `input[name="question${index}"]:checked`
            );

        if (selected) {

            answered++;

            if (
                Number(selected.value) ===
                question.answer
            ) {
                score++;
            }

        }

    });


    if (answered < data.quiz.length) {

        testResult.innerHTML =
            "⚠️ Please answer all questions.";

        testResult.style.color =
            "var(--orange)";

        return;
    }


    const result = {

        score: score,

        total: data.quiz.length,

        attempted: true

    };


    localStorage.setItem(
        `fullstackTest_${selectedWeek}`,
        JSON.stringify(result)
    );


    testResult.innerHTML =
        `🎉 Your Score: ${score}/${data.quiz.length}`;

    testResult.style.color =
        "var(--green)";


    updateProgress();

    updateAIFeedback();

}


/* =========================================================
   UPDATE PROGRESS
   ========================================================= */

function updateProgress() {

    const days =
        JSON.parse(
            localStorage.getItem(
                `fullstackDays_${selectedWeek}`
            )
        ) || [];


    const taskData =
        JSON.parse(
            localStorage.getItem(
                `fullstackWeekProgress_${selectedWeek}`
            )
        ) || {};


    const testData =
        JSON.parse(
            localStorage.getItem(
                `fullstackTest_${selectedWeek}`
            )
        );


    const completedDays =
        days.length;


    const completedTasks =
        Number(Boolean(taskData.coding)) +
        Number(Boolean(taskData.assignment));


    const testCompleted =
        testData && testData.attempted;


    /*
       Progress calculation

       Days = 40%
       Tasks = 40%
       Test = 20%
    */

    const dayPercentage =
        (completedDays / 7) * 40;

    const taskPercentage =
        (completedTasks / 2) * 40;

    const testPercentage =
        testCompleted ? 20 : 0;


    const percentage =
        Math.round(
            dayPercentage +
            taskPercentage +
            testPercentage
        );


    weekProgressBar.style.width =
        `${percentage}%`;

    progressPercentage.textContent =
        `${percentage}%`;

    weekProgressText.textContent =
        `${percentage}% Completed`;


    dayProgress.textContent =
        `${completedDays} / 7`;

    taskProgress.textContent =
        `${completedTasks} / 2`;

    testProgress.textContent =
        testCompleted
            ? "Completed"
            : "Not Attempted";


    updateOverallCompletion();

}


/* =========================================================
   OVERALL 52 WEEK PROGRESS
   ========================================================= */

function updateOverallCompletion() {

    let completedWeeks = [];

    try {

        completedWeeks =
            JSON.parse(
                localStorage.getItem(
                    "fullstackCompletedWeeks"
                )
            ) || [];

    } catch {

        completedWeeks = [];

    }


    localStorage.setItem(
        "fullstackCompletedWeeks",
        JSON.stringify(completedWeeks)
    );
}


/* =========================================================
   COMPLETE WEEK
   ========================================================= */

document
    .getElementById("completeWeek")
    .addEventListener(
        "click",
        completeCurrentWeek
    );


function completeCurrentWeek() {

    const progress =
        JSON.parse(
            localStorage.getItem(
                `fullstackWeekProgress_${selectedWeek}`
            )
        ) || {};

    const test =
        JSON.parse(
            localStorage.getItem(
                `fullstackTest_${selectedWeek}`
            )
        );


    const days =
        JSON.parse(
            localStorage.getItem(
                `fullstackDays_${selectedWeek}`
            )
        ) || [];


    if (
        days.length < 7 ||
        !progress.coding ||
        !progress.assignment ||
        !test
    ) {

        completionMessage.innerHTML =
            "⚠️ Complete all 7 days, coding task, assignment and weekly test first.";

        completionMessage.style.color =
            "var(--orange)";

        return;
    }


    let completedWeeks =
        JSON.parse(
            localStorage.getItem(
                "fullstackCompletedWeeks"
            )
        ) || [];


    if (!completedWeeks.includes(selectedWeek)) {

        completedWeeks.push(selectedWeek);

    }


    localStorage.setItem(
        "fullstackCompletedWeeks",
        JSON.stringify(completedWeeks)
    );


    completionMessage.innerHTML =
        "🎉 Congratulations! This week is completed!";

    completionMessage.style.color =
        "var(--green)";


    updateAIFeedback();

}


/* =========================================================
   AI FEEDBACK
   ========================================================= */

function updateAIFeedback() {

    const progress =
        JSON.parse(
            localStorage.getItem(
                `fullstackWeekProgress_${selectedWeek}`
            )
        ) || {};


    const days =
        JSON.parse(
            localStorage.getItem(
                `fullstackDays_${selectedWeek}`
            )
        ) || [];


    const test =
        JSON.parse(
            localStorage.getItem(
                `fullstackTest_${selectedWeek}`
            )
        );


    if (
        days.length === 7 &&
        progress.coding &&
        progress.assignment &&
        test
    ) {

        aiFeedback.textContent =
            "Excellent work! You completed all learning activities for this week. Keep building projects and continue to the next week.";

    }

    else if (
        progress.coding &&
        progress.assignment
    ) {

        aiFeedback.textContent =
            "Good progress! Your practical tasks are completed. Finish the daily learning plan and weekly test.";

    }

    else if (days.length >= 4) {

        aiFeedback.textContent =
            "You are making good progress. Continue your daily practice and complete the coding and assignment tasks.";

    }

    else if (days.length > 0) {

        aiFeedback.textContent =
            "You have started this week's learning journey. Try to follow the 7-day schedule consistently.";

    }

    else {

        aiFeedback.textContent =
            "Start this week's learning plan. Study the concepts, practice coding and complete the weekly assessment.";

    }

}


/* =========================================================
   NAVIGATION
   ========================================================= */

function updateNavigation() {

    const previousWeek =
        selectedWeek > 1
            ? selectedWeek - 1
            : null;

    const nextWeek =
        selectedWeek < 52
            ? selectedWeek + 1
            : null;


    const previousTitle =
        document.getElementById("previousTitle");

    const nextTitle =
        document.getElementById("nextTitle");


    previousTitle.textContent =
        previousWeek
            ? `Week ${previousWeek}: ${weeksData[previousWeek].title}`
            : "No Previous Week";


    nextTitle.textContent =
        nextWeek
            ? `Week ${nextWeek}: ${weeksData[nextWeek].title}`
            : "No Next Week";


    document.getElementById(
        "previousWeek"
    ).disabled = !previousWeek;


    document.getElementById(
        "nextWeek"
    ).disabled = !nextWeek;

}


/* =========================================================
   GO TO PREVIOUS
   ========================================================= */

function goPrevious() {

    if (selectedWeek <= 1) return;

    selectedWeek--;

    localStorage.setItem(
        "selectedFullStackWeek",
        selectedWeek
    );

    loadWeek();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================================================
   GO TO NEXT
   ========================================================= */

function goNext() {

    if (selectedWeek >= 52) return;

    selectedWeek++;

    localStorage.setItem(
        "selectedFullStackWeek",
        selectedWeek
    );

    loadWeek();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================================================
   BUTTON EVENTS
   ========================================================= */

document
    .getElementById("previousWeek")
    .addEventListener(
        "click",
        goPrevious
    );


document
    .getElementById("nextWeek")
    .addEventListener(
        "click",
        goNext
    );


document
    .getElementById("bottomPrevious")
    .addEventListener(
        "click",
        goPrevious
    );


document
    .getElementById("bottomNext")
    .addEventListener(
        "click",
        goNext
    );


/* =========================================================
   BACK TO PLANNER
   ========================================================= */

document
    .getElementById("backPlanner")
    .addEventListener(
        "click",
        () => {

            window.location.href =
                "weekly-planner.html";

        }
    );


/* =========================================================
   INITIAL LOAD
   ========================================================= */

loadWeek();