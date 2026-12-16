/* =========================================
   BACKEND LEARNING ENGINE
   Node.js / Express.js / Server
========================================= */


/* =========================================
   GET MODULE
========================================= */

const params =
    new URLSearchParams(window.location.search);

const moduleName =
    params.get("module") ||
    localStorage.getItem("selectedBackendModule") ||
    "node";


/* =========================================
   MODULE DATA
========================================= */

const backendModules = {

    /* =====================================
       NODE.JS
    ===================================== */

    node: {

        title: "Node.js",

        subtitle:
            "Learn how JavaScript runs outside the browser and powers modern backend applications.",

        icon:
            "fab fa-node-js",

        lessons: [

            "Node.js Runtime",
            "Modules & require",
            "npm & package.json",
            "File System",
            "Asynchronous JavaScript",
            "Build a Node Server"

        ],

        overview: `

        <p>
        Node.js is a JavaScript runtime that allows you to
        execute JavaScript outside the browser.
        </p>

        <br>

        <p>
        As a second-year student, you should understand
        Node.js not just as a tool, but as the foundation
        for building backend applications.
        </p>

        <br>

        <p>
        The important idea is:
        <strong>
        Browser JavaScript → Node.js Runtime → Backend
        </strong>
        </p>

        `,

        concepts: [

            {
                icon: "fas fa-microchip",
                title: "Runtime",
                text:
                "Understand how Node.js executes JavaScript outside the browser."
            },

            {
                icon: "fas fa-box",
                title: "Modules",
                text:
                "Learn how require/import and modules help organize backend code."
            },

            {
                icon: "fas fa-cube",
                title: "npm",
                text:
                "Use npm to install packages and manage project dependencies."
            },

            {
                icon: "fas fa-folder",
                title: "File System",
                text:
                "Read and write files using Node's fs module."
            },

            {
                icon: "fas fa-bolt",
                title: "Async Programming",
                text:
                "Understand callbacks, promises and async operations."
            },

            {
                icon: "fas fa-server",
                title: "HTTP Server",
                text:
                "Create a basic backend server using Node's HTTP module."
            }

        ],

        code:

`const http = require("http");

const server = http.createServer((req, res) => {

    res.writeHead(200, {
        "Content-Type": "text/plain"
    });

    res.end("Node.js Server is Running!");

});

server.listen(3000, () => {

    console.log(
        "Server running on port 3000"
    );

});`,

        file:
            "server.js",

        steps: [

            "Node.js loads the HTTP module.",

            "createServer() creates the backend server.",

            "The server receives a request from the client.",

            "The response headers are created.",

            "The server sends a response back.",

            "listen(3000) starts the server on port 3000."

        ],

        resources: [

            {
                icon: "fas fa-book",
                title: "Node.js Notes",

                text:
                "Learn Node.js runtime, modules, npm and asynchronous programming.",

                url:
                "backend-learning.html?module=node#overviewContent"
            },

            {
                icon: "fas fa-terminal",
                title: "Command Practice",

                text:
                "Practice Node.js, npm, package.json and server commands.",

                url:
                "https://nodejs.org/en/learn/command-line/run-nodejs-scripts-from-the-command-line"
            },

            {
                icon: "fas fa-code",
                title: "Code Lab",

                text:
                "Build small Node.js programs and HTTP servers.",

                url:
                "https://nodejs.org/api/http.html"
            }

        ],

        questions: [

            {
                q:
                "What is Node.js?",

                options: [
                    "A JavaScript runtime",
                    "A database",
                    "A CSS framework",
                    "An operating system"
                ],

                answer: 0
            },

            {
                q:
                "Which command creates a package.json file?",

                options: [
                    "node start",
                    "npm init",
                    "npm server",
                    "node package"
                ],

                answer: 1
            },

            {
                q:
                "Which module is used to create a basic HTTP server?",

                options: [
                    "fs",
                    "path",
                    "http",
                    "url"
                ],

                answer: 2
            },

            {
                q:
                "Which object is commonly used to work with files?",

                options: [
                    "fs",
                    "http",
                    "npm",
                    "server"
                ],

                answer: 0
            },

            {
                q:
                "Node.js is mainly based on which JavaScript engine?",

                options: [
                    "SpiderMonkey",
                    "V8",
                    "JavaScriptCore",
                    "Chakra"
                ],

                answer: 1
            }

        ],

        assignment: {

            title:
            "Build a Simple Node.js HTTP Server",

            description:
            "Create a Node.js server that responds differently depending on the requested URL.",

            tasks: [

                "Create server.js",

                "Start a server on port 3000",

                "Return 'Home Page' for /",

                "Return 'About Page' for /about",

                "Return 404 for unknown routes",

                "Test all routes in your browser"

            ]

        }

    },


    /* =====================================
       EXPRESS
    ===================================== */

    express: {

        title: "Express.js",

        subtitle:
            "Build structured backend applications using routes, middleware and request-response handling.",

        icon:
            "fas fa-bolt",

        lessons: [

            "Express Setup",
            "Application Object",
            "Routes",
            "Request & Response",
            "Middleware",
            "Route Parameters",
            "Build a REST API"

        ],

        overview: `

        <p>
        Express.js is a lightweight web framework
        built on top of Node.js.
        </p>

        <br>

        <p>
        Instead of manually handling every HTTP request,
        Express provides clean APIs for routes,
        middleware and responses.
        </p>

        <br>

        <p>
        For a second-year student, the important flow is:
        </p>

        <br>

        <strong>
        Request → Middleware → Route → Controller → Response
        </strong>

        `,

        concepts: [

            {
                icon: "fas fa-download",
                title: "Setup",
                text:
                "Install Express and create your first backend application."
            },

            {
                icon: "fas fa-route",
                title: "Routes",
                text:
                "Create GET, POST, PUT and DELETE endpoints."
            },

            {
                icon: "fas fa-filter",
                title: "Middleware",
                text:
                "Run reusable logic before a request reaches the route."
            },

            {
                icon: "fas fa-arrow-right",
                title: "Request",
                text:
                "Read URL parameters, query parameters and request body."
            },

            {
                icon: "fas fa-reply",
                title: "Response",
                text:
                "Send text, JSON or status codes back to the client."
            },

            {
                icon: "fas fa-code-branch",
                title: "REST API",
                text:
                "Build structured APIs that frontend applications can consume."
            }

        ],

        code:

`const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {

    res.json({
        message: "Backend API is running"
    });

});

app.get("/students/:id", (req, res) => {

    res.json({
        studentId: req.params.id
    });

});

app.listen(3000, () => {

    console.log(
        "Express server running on 3000"
    );

});`,

        file:
            "server.js",

        steps: [

            "Import Express using require().",

            "Create the Express application.",

            "Enable JSON request handling.",

            "Create a GET route.",

            "Read route parameters using req.params.",

            "Send JSON using res.json().",

            "Start the application using app.listen()."

        ],

        resources: [

            {
                icon: "fas fa-book",
                title: "Express Notes",

                text:
                "Learn Express.js, routing, middleware and request-response handling.",

                url:
                "https://expressjs.com/en/guide/routing.html"
            },

            {
                icon: "fas fa-network-wired",
                title: "API Practice",

                text:
                "Practice GET, POST, PUT and DELETE REST API endpoints.",

                url:
                "https://expressjs.com/en/guide/routing.html"
            },

            {
                icon: "fas fa-vial",
                title: "API Testing",

                text:
                "Practice sending API requests and checking responses.",

                url:
                "https://expressjs.com/en/5x/api.html"
            }

        ],

        questions: [

            {
                q:
                "Express.js is built on top of what?",

                options: [
                    "Python",
                    "Node.js",
                    "MySQL",
                    "React"
                ],

                answer: 1
            },

            {
                q:
                "Which method creates a GET route?",

                options: [
                    "app.fetch()",
                    "app.get()",
                    "app.routeGet()",
                    "app.request()"
                ],

                answer: 1
            },

            {
                q:
                "Which object contains route parameters?",

                options: [
                    "req.params",
                    "req.body",
                    "res.params",
                    "app.params"
                ],

                answer: 0
            },

            {
                q:
                "Which method sends JSON?",

                options: [
                    "res.sendJSON()",
                    "res.json()",
                    "res.object()",
                    "res.data()"
                ],

                answer: 1
            },

            {
                q:
                "What is middleware?",

                options: [
                    "Database",
                    "Frontend component",
                    "Function executed during request-response flow",
                    "Operating system"
                ],

                answer: 2
            }

        ],

        assignment: {

            title:
            "Build a Student REST API",

            description:
            "Create a small Express API that manages student information.",

            tasks: [

                "Create an Express project",

                "Create GET /students",

                "Create GET /students/:id",

                "Create POST /students",

                "Return JSON responses",

                "Add a simple logging middleware",

                "Test every endpoint"

            ]

        }

    },


    /* =====================================
       SERVER
    ===================================== */

    server: {

        title: "Server Basics",

        subtitle:
            "Understand HTTP, ports, localhost and how requests travel between client and backend.",

        icon:
            "fas fa-server",

        lessons: [

            "What is a Server?",
            "Client vs Server",
            "HTTP",
            "Request & Response",
            "Ports & localhost",
            "Server Lifecycle"

        ],

        overview: `

        <p>
        A server is a program or computer system that
        receives requests and provides responses or services.
        </p>

        <br>

        <p>
        When you open a website, your browser acts as the
        client and communicates with a server.
        </p>

        <br>

        <p>
        A simple backend flow is:
        </p>

        <br>

        <strong>
        Browser → HTTP Request → Server → HTTP Response → Browser
        </strong>

        `,

        concepts: [

            {
                icon: "fas fa-laptop",
                title: "Client",
                text:
                "The browser or application that sends a request."
            },

            {
                icon: "fas fa-server",
                title: "Server",
                text:
                "The backend system that processes requests."
            },

            {
                icon: "fas fa-globe",
                title: "HTTP",
                text:
                "Protocol used for communication between clients and servers."
            },

            {
                icon: "fas fa-plug",
                title: "Ports",
                text:
                "Logical endpoints such as 3000, 5000 or 8080."
            },

            {
                icon: "fas fa-location-dot",
                title: "localhost",
                text:
                "Refers to the computer currently running the server."
            },

            {
                icon: "fas fa-exchange-alt",
                title: "Request / Response",
                text:
                "The fundamental communication cycle of web applications."
            }

        ],

        code:

`const http = require("http");

const server = http.createServer(
    (req, res) => {

        if (req.url === "/") {

            res.writeHead(200);

            res.end("Home Page");

        } else {

            res.writeHead(404);

            res.end("Page Not Found");

        }

    }
);

server.listen(3000);

console.log(
    "Server running at localhost:3000"
);`,

        file:
            "server.js",

        steps: [

            "The browser sends an HTTP request.",

            "The server receives the request.",

            "The server checks the requested URL.",

            "The server decides the correct response.",

            "HTTP status code is returned.",

            "The response reaches the browser."

        ],

        resources: [

            {
                icon: "fas fa-globe",
                title: "HTTP Notes",

                text:
                "Understand HTTP methods, status codes, headers and request bodies.",

                url:
                "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview"
            },

            {
                icon: "fas fa-network-wired",
                title: "Request Flow",

                text:
                "Understand how a browser request reaches your backend server.",

                url:
                "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work"
            },

            {
                icon: "fas fa-terminal",
                title: "Server Lab",

                text:
                "Run localhost servers and experiment with HTTP and ports.",

                url:
                "https://nodejs.org/api/http.html"
            }

        ],

        questions: [

            {
                q:
                "What does localhost usually refer to?",

                options: [
                    "A remote server",
                    "Your own computer",
                    "A database",
                    "A browser"
                ],

                answer: 1
            },

            {
                q:
                "Which HTTP method is normally used to retrieve data?",

                options: [
                    "GET",
                    "POST",
                    "DELETE",
                    "PATCH"
                ],

                answer: 0
            },

            {
                q:
                "What does HTTP 404 usually mean?",

                options: [
                    "Success",
                    "Server started",
                    "Resource not found",
                    "Database connected"
                ],

                answer: 2
            },

            {
                q:
                "What is port 3000?",

                options: [
                    "A programming language",
                    "A network endpoint",
                    "A database",
                    "A browser"
                ],

                answer: 1
            },

            {
                q:
                "Which side normally sends an HTTP request?",

                options: [
                    "Client",
                    "Database",
                    "CSS",
                    "Compiler"
                ],

                answer: 0
            }

        ],

        assignment: {

            title:
            "Create a Local HTTP Server",

            description:
            "Create a local server and understand the complete request-response cycle.",

            tasks: [

                "Create server.js",

                "Run the server on port 3000",

                "Open localhost:3000",

                "Handle the / route",

                "Create a 404 response",

                "Experiment with different ports",

                "Explain the request-response flow"

            ]

        }

    }

};


/* =========================================
   SELECT MODULE
========================================= */

const currentModule =
    backendModules[moduleName] ||
    backendModules.node;

const currentModuleKey =
    backendModules[moduleName]
        ? moduleName
        : "node";

const conceptNotesUrls = {

    node: {
        "Runtime":
            "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs",
        "Modules":
            "https://nodejs.org/api/modules.html",
        "npm":
            "https://docs.npmjs.com/about-npm",
        "File System":
            "https://nodejs.org/api/fs.html",
        "Async Programming":
            "https://nodejs.org/en/learn/asynchronous-work/asynchronous-flow-control",
        "HTTP Server":
            "https://nodejs.org/api/http.html"
    },

    express: {
        "Setup":
            "https://expressjs.com/en/starter/installing.html",
        "Routes":
            "https://expressjs.com/en/guide/routing.html",
        "Middleware":
            "https://expressjs.com/en/guide/using-middleware.html",
        "Request":
            "https://expressjs.com/en/4x/api.html#req",
        "Response":
            "https://expressjs.com/en/4x/api.html#res",
        "REST API":
            "https://expressjs.com/en/starter/basic-routing.html"
    },

    server: {
        "Client":
            "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Introduction",
        "Server":
            "https://developer.mozilla.org/en-US/docs/Glossary/Server",
        "HTTP":
            "https://developer.mozilla.org/en-US/docs/Web/HTTP",
        "Ports":
            "https://developer.mozilla.org/en-US/docs/Glossary/Port",
        "localhost":
            "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server",
        "Request / Response":
            "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview"
    }

};


/* =========================================
   DOM
========================================= */

const heroTitle =
    document.getElementById("heroTitle");

const heroSubtitle =
    document.getElementById("heroSubtitle");

const navTitle =
    document.getElementById("navTitle");

const navIcon =
    document.getElementById("navIcon");

const lessonList =
    document.getElementById("lessonList");

const overviewContent =
    document.getElementById("overviewContent");

const overviewTitle =
    document.getElementById("overviewTitle");

const conceptGrid =
    document.getElementById("conceptGrid");

const codeExample =
    document.getElementById("codeExample");

const fileName =
    document.getElementById("fileName");

const stepsContainer =
    document.getElementById("stepsContainer");

const resourcesGrid =
    document.getElementById("resourcesGrid");

const quizContainer =
    document.getElementById("quizContainer");

const assignmentBox =
    document.getElementById("assignmentBox");


/* =========================================
   RESOURCE BUTTON ANIMATION
   ONLY RESOURCE BUTTON IS STYLED
========================================= */

const resourceButtonStyle =
    document.createElement("style");

resourceButtonStyle.innerHTML = `

    .resource-btn {

        display: inline-flex;

        align-items: center;

        justify-content: center;

        gap: 8px;

        margin-top: 14px;

        min-height: 42px;

        padding: 0 16px;

        border: 1px solid
        rgba(34,211,238,0.42);

        border-radius: 10px;

        background:
        linear-gradient(110deg, rgba(8,145,178,.28), rgba(37,99,235,.3));

        color: #e0f2fe;

        color: inherit;

        font-family: inherit;

        font-size: 12px;

        font-weight: 600;

        cursor: pointer;

        transition:
        transform .3s ease,
        box-shadow .3s ease,
        background .3s ease,
        border-color .3s ease;

    }


    .resource-btn:hover {

        transform:
        translateY(-3px);

        background:
        linear-gradient(110deg, rgba(8,145,178,.55), rgba(37,99,235,.55));

        border-color:
        #22d3ee;

        box-shadow:
        0 0 24px rgba(34,211,238,.20);

        box-shadow:
        0 8px 25px
        rgba(0,0,0,.20);

    }


    .resource-btn i:last-child {

        transition:
        transform .3s ease;

    }


    .resource-btn:hover i:last-child {

        transform:
        translateX(4px);

    }

`;

document.head.appendChild(
    resourceButtonStyle
);


/* =========================================
   LOAD PAGE
========================================= */

function loadModule() {

    document.title =
        currentModule.title +
        " | AI Career Guidance";


    heroTitle.innerText =
        currentModule.title;


    heroSubtitle.innerText =
        currentModule.subtitle;


    navTitle.innerText =
        currentModule.title;


    navIcon.className =
        currentModule.icon;


    fileName.innerText =
        currentModule.file;


    /* =====================================
       ONLY HEADING CHANGES HERE
    ===================================== */

    if(moduleName === "node") {

        overviewTitle.innerText =
            "What is Node.js?";

    }

    else if(moduleName === "express") {

        overviewTitle.innerText =
            "What is Express.js?";

    }

    else if(moduleName === "server") {

        overviewTitle.innerText =
            "What is a Server?";

    }


    overviewContent.innerHTML =
        currentModule.overview;


    codeExample.textContent =
        currentModule.code;


    loadLessons();

    loadConcepts();

    loadSteps();

    loadResources();

    loadQuiz();

    loadAssignment();

    updateProgress();

}


loadModule();


/* =========================================
   LESSONS
========================================= */

function loadLessons() {

    lessonList.innerHTML = "";

    currentModule.lessons.forEach(
        (lesson, index) => {

            const div =
                document.createElement("div");

            div.className =
                "lesson-item";


            if(index === 0) {

                div.classList.add(
                    "active"
                );

            }


            div.innerHTML = `

                <span>
                    ${String(index + 1).padStart(2,"0")}
                </span>

                &nbsp;

                ${lesson}

            `;


            div.onclick = () => {

                document
                    .querySelectorAll(
                        ".lesson-item"
                    )
                    .forEach(
                        x =>
                            x.classList.remove(
                                "active"
                            )
                    );


                div.classList.add(
                    "active"
                );

            };


            lessonList.appendChild(
                div
            );

        }
    );

}


/* =========================================
   CONCEPTS
   ORIGINAL UI - UNCHANGED
========================================= */

function loadConcepts() {

    conceptGrid.innerHTML = "";

    currentModule.concepts.forEach(
        concept => {

            conceptGrid.innerHTML += `

            <article
                class="concept-card"
                data-notes-url="${
                    conceptNotesUrls[currentModuleKey]?.[concept.title] ||
                    currentModule.resources[0].url
                }"
                tabindex="0"
                role="link">

                <i class="${concept.icon}"></i>

                <h3>
                    ${concept.title}
                </h3>

                <p>
                    ${concept.text}
                </p>

            </article>

            `;

        }
    );

    conceptGrid
        .querySelectorAll(".concept-card")
        .forEach(card => {

            const openNotes = () => {

                window.location.href =
                    card.dataset.notesUrl;

            };

            card.addEventListener(
                "click",
                openNotes
            );

            card.addEventListener(
                "keydown",
                event => {

                    if (
                        event.key === "Enter" ||
                        event.key === " "
                    ) {

                        event.preventDefault();
                        openNotes();

                    }

                }
            );

        });

}


/* =========================================
   STEPS
   ORIGINAL UI - UNCHANGED
========================================= */

function loadSteps() {

    stepsContainer.innerHTML = "";

    currentModule.steps.forEach(
        (step,index) => {

            stepsContainer.innerHTML += `

            <div class="step">

                <div class="step-number">

                    ${index + 1}

                </div>

                <div>

                    <strong>
                        Step ${index + 1}
                    </strong>

                    <p>
                        ${step}
                    </p>

                </div>

            </div>

            `;

        }
    );

}


/* =========================================
   RESOURCES
   SAME CARD + ONLINE NOTES BUTTON
========================================= */

function loadResources() {

    resourcesGrid.innerHTML = "";

    currentModule.resources.forEach(
        resource => {

            resourcesGrid.innerHTML += `

            <article class="resource-card">

                <i class="${resource.icon}"></i>

                <h3>
                    ${resource.title}
                </h3>

                <p>
                    ${resource.text}
                </p>

                <button
                    type="button"
                    class="resource-btn"
                    aria-label="Open ${resource.title} online notes">

                    <i class="fas fa-book-open"></i>

                    Learn Online

                    <i class="fas fa-arrow-right"></i>

                </button>

            </article>

            `;


            const cards =
                resourcesGrid.querySelectorAll(
                    ".resource-card"
                );


            const currentCard =
                cards[cards.length - 1];


            const button =
                currentCard.querySelector(
                    ".resource-btn"
                );

            button.addEventListener(
                "click",
                () => {
                    window.location.assign(resource.url);
                }
            );

        }
    );

}


/* =========================================
   QUIZ
========================================= */

function loadQuiz() {

    quizContainer.innerHTML = "";

    currentModule.questions.forEach(
        (question,index) => {

            let optionsHTML = "";

            question.options.forEach(
                (option,optionIndex) => {

                    optionsHTML += `

                    <label class="option">

                        <input
                            type="radio"
                            name="question${index}"
                            value="${optionIndex}"
                        >

                        ${option}

                    </label>

                    `;

                }
            );


            quizContainer.innerHTML += `

            <div class="quiz-card">

                <h3>

                    ${index + 1}.

                    ${question.q}

                </h3>

                ${optionsHTML}

            </div>

            `;

        }
    );

}


/* =========================================
   QUIZ SUBMIT
========================================= */

function submitQuiz() {

    let score = 0;

    currentModule.questions.forEach(
        (question,index) => {

            const selected =
                document.querySelector(
                    `input[name="question${index}"]:checked`
                );


            if(
                selected &&
                Number(selected.value) ===
                question.answer
            ) {

                score++;

            }

        }
    );


    const percentage =
        Math.round(
            (
                score /
                currentModule.questions.length
            ) * 100
        );


    const result =
        document.getElementById(
            "quizResult"
        );


    if(percentage >= 80) {

        result.innerHTML =
            `🎉 Excellent! ${score}/${currentModule.questions.length} — ${percentage}%`;

        result.style.color =
            "#22c55e";

    }

    else {

        result.innerHTML =
            `Keep practicing. ${score}/${currentModule.questions.length} — ${percentage}%`;

        result.style.color =
            "#f59e0b";

    }

}


/* =========================================
   ASSIGNMENT
========================================= */

function loadAssignment() {

    const assignment =
        currentModule.assignment;


    assignmentBox.innerHTML = `

        <h3>
            ${assignment.title}
        </h3>

        <p>
            ${assignment.description}
        </p>

        <div class="assignment-list">

            ${assignment.tasks.map(
                task => `

                <div>

                    <i class="fas fa-circle-check"></i>

                    ${task}

                </div>

                `
            ).join("")}

        </div>

    `;

}


/* =========================================
   COPY CODE
========================================= */

function copyCode() {

    navigator.clipboard.writeText(
        currentModule.code
    );


    const button =
        document.querySelector(
            ".code-header button"
        );


    button.innerHTML =
        '<i class="fas fa-check"></i> Copied';


    setTimeout(
        () => {

            button.innerHTML =
                '<i class="fas fa-copy"></i> Copy';

        },
        1500
    );

}


/* =========================================
   PROGRESS
========================================= */

function updateProgress() {

    const key =
        "backendModuleProgress_" +
        moduleName;


    const progress =
        Number(
            localStorage.getItem(key)
        ) || 0;


    document.getElementById(
        "progressBar"
    ).style.width =
        progress + "%";


    document.getElementById(
        "progressText"
    ).innerText =
        progress + "%";

}


/* =========================================
   COMPLETE
========================================= */

function completeLearning() {

    const key =
        "backendModuleProgress_" +
        moduleName;


    localStorage.setItem(
        key,
        "100"
    );


    updateProgress();


    const button =
        document.getElementById(
            "completeBtn"
        );


    button.innerHTML =
        "✓ Module Completed";


    button.style.background =
        "linear-gradient(135deg,#16a34a,#22c55e)";


    alert(
        "🎉 " +
        currentModule.title +
        " completed!"
    );

}


/* =========================================
   PREVIOUS
========================================= */

function goPrevious() {

    if(moduleName === "express") {

        window.location.href =
            "backend-learning.html?module=node";

    }

    else if(moduleName === "server") {

        window.location.href =
            "backend-learning.html?module=express";

    }

    else {

        window.location.href =
            "backend-development.html";

    }

}


/* =========================================
   NEXT
========================================= */

function goNext() {

    if(moduleName === "node") {

        window.location.href =
            "backend-learning.html?module=express";

    }

    else if(moduleName === "express") {

        window.location.href =
            "backend-learning.html?module=server";

    }

    else {

        window.location.href =
            "backend-development.html";

    }

}


/* =========================================
   SCROLL REVEAL
   ORIGINAL
========================================= */

const observer =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if(entry.isIntersecting) {

                    entry.target.style.opacity =
                        "1";

                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        },
        {
            threshold: .12
        }
    );


document
    .querySelectorAll(".reveal")
    .forEach(section => {

        section.style.opacity =
            "0";

        section.style.transform =
            "translateY(40px)";

        section.style.transition =
            "1s ease";

        observer.observe(section);

    });


/* =========================================
   PARTICLE SYSTEM
   ORIGINAL - UNCHANGED
========================================= */

const canvas =
    document.getElementById(
        "learningParticles"
    );


const ctx =
    canvas.getContext("2d");


let particles = [];


let mouse = {

    x: null,

    y: null

};


/* =========================================
   RESIZE CANVAS
========================================= */

function resizeCanvas() {

    canvas.width =
        window.innerWidth;

    canvas.height =
        window.innerHeight;

}


resizeCanvas();


window.addEventListener(
    "resize",
    () => {

        resizeCanvas();

        createParticles();

    }
);


/* =========================================
   MOUSE
========================================= */

window.addEventListener(
    "mousemove",
    e => {

        mouse.x =
            e.clientX;

        mouse.y =
            e.clientY;

    }
);


/* =========================================
   PARTICLE CLASS
========================================= */

class LearningParticle {

    constructor() {

        this.x =
            Math.random() *
            canvas.width;


        this.y =
            Math.random() *
            canvas.height;


        this.size =
            Math.random() * 2 + .5;


        this.speedX =
            (Math.random() - .5) * .35;


        this.speedY =
            (Math.random() - .5) * .35;


        this.alpha =
            Math.random() * .5 + .15;

    }


    update() {

        this.x +=
            this.speedX;


        this.y +=
            this.speedY;


        if(
            this.x < 0 ||
            this.x > canvas.width
        ) {

            this.speedX *= -1;

        }


        if(
            this.y < 0 ||
            this.y > canvas.height
        ) {

            this.speedY *= -1;

        }


        if(
            mouse.x !== null
        ) {

            const dx =
                this.x - mouse.x;


            const dy =
                this.y - mouse.y;


            const distance =
                Math.sqrt(
                    dx * dx +
                    dy * dy
                );


            if(
                distance < 120
            ) {

                this.x +=
                    dx / distance * .5;


                this.y +=
                    dy / distance * .5;

            }

        }

    }


    draw() {

        ctx.beginPath();


        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );


        ctx.fillStyle =
            `rgba(96,165,250,${this.alpha})`;


        ctx.fill();

    }

}


/* =========================================
   CREATE PARTICLES
========================================= */

function createParticles() {

    particles = [];


    const count =
        Math.min(
            100,
            Math.floor(
                window.innerWidth / 14
            )
        );


    for(
        let i = 0;
        i < count;
        i++
    ) {

        particles.push(
            new LearningParticle()
        );

    }

}


/* =========================================
   CONNECT PARTICLES
========================================= */

function connectParticles() {

    for(
        let i = 0;
        i < particles.length;
        i++
    ) {

        for(
            let j = i + 1;
            j < particles.length;
            j++
        ) {

            const dx =
                particles[i].x -
                particles[j].x;


            const dy =
                particles[i].y -
                particles[j].y;


            const distance =
                Math.sqrt(
                    dx * dx +
                    dy * dy
                );


            if(
                distance < 120
            ) {

                ctx.beginPath();


                ctx.strokeStyle =
                    `rgba(96,165,250,${.08 - distance / 1800})`;


                ctx.lineWidth =
                    .7;


                ctx.moveTo(
                    particles[i].x,
                    particles[i].y
                );


                ctx.lineTo(
                    particles[j].x,
                    particles[j].y
                );


                ctx.stroke();

            }

        }

    }

}


/* =========================================
   ANIMATE PARTICLES
========================================= */

function animateParticles() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    particles.forEach(
        particle => {

            particle.update();

            particle.draw();

        }
    );


    connectParticles();


    requestAnimationFrame(
        animateParticles
    );

}


/* =========================================
   START PARTICLES
========================================= */

createParticles();

animateParticles();