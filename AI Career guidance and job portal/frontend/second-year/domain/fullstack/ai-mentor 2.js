"use strict";

/*
 * CareerPath AI Mentor
 * Second-year Full Stack Development
 *
 * This version uses curated, topic-matched mentor responses.
 * It does not call a generative AI API.
 */

const STORAGE_KEY = "careerPathFullStackMentor_v1";

const $ = (selector, root = document) =>
    root.querySelector(selector);

const $$ = (selector, root = document) =>
    [...root.querySelectorAll(selector)];


/* -------------------- ROADMAP DATA -------------------- */

const roadmap = [
    {
        week: 1,
        title: "HTML foundations and web structure",
        topics: "Semantic HTML, headings, links, images, forms, tables and accessibility.",
        task: "Build a student profile page with an education section, skills and contact form.",
        deliverable: "Responsive-ready profile page",
        time: "5–7 hours",
        prompt: "Teach me HTML fundamentals with a small practical exercise."
    },
    {
        week: 2,
        title: "CSS, layouts and responsive design",
        topics: "Selectors, box model, Flexbox, Grid, media queries and reusable styles.",
        task: "Make your profile page responsive for mobile, tablet and desktop.",
        deliverable: "Responsive personal portfolio",
        time: "6–8 hours",
        prompt: "Teach me CSS Flexbox, Grid and responsive design with examples."
    },
    {
        week: 3,
        title: "JavaScript fundamentals",
        topics: "Variables, data types, conditions, loops, functions, arrays and objects.",
        task: "Write 10 small programs using conditions, loops, functions and arrays.",
        deliverable: "JavaScript practice collection",
        time: "7–9 hours",
        prompt: "Create a beginner JavaScript practice plan with exercises and solutions."
    },
    {
        week: 4,
        title: "DOM, events and browser storage",
        topics: "DOM selection, event listeners, form validation, JSON and localStorage.",
        task: "Build a task manager with add, edit, complete, delete and filter actions.",
        deliverable: "Working JavaScript task manager",
        time: "7–9 hours",
        prompt: "Guide me through building a JavaScript task manager step by step."
    },
    {
        week: 5,
        title: "Git, GitHub and developer workflow",
        topics: "Repositories, commits, branches, merge conflicts, README files and pull requests.",
        task: "Upload your portfolio and task manager to separate GitHub repositories.",
        deliverable: "Two documented GitHub projects",
        time: "4–6 hours",
        prompt: "Teach me Git and GitHub commands with beginner-friendly examples."
    },
    {
        week: 6,
        title: "Modern JavaScript and APIs",
        topics: "ES modules, destructuring, array methods, promises, async/await and fetch.",
        task: "Build a page that fetches and displays data from a public API.",
        deliverable: "API-powered webpage",
        time: "7–9 hours",
        prompt: "Explain fetch, promises, async/await and error handling."
    },
    {
        week: 7,
        title: "React fundamentals",
        topics: "Components, JSX, props, state, event handling, lists and conditional rendering.",
        task: "Build a React student dashboard with reusable cards and a search feature.",
        deliverable: "React dashboard",
        time: "8–10 hours",
        prompt: "Teach me React from components and JSX to props and state."
    },
    {
        week: 8,
        title: "React hooks, forms and routing",
        topics: "useState, useEffect, controlled forms, reusable hooks and client-side routing.",
        task: "Add multiple pages, form validation and saved preferences to your React app.",
        deliverable: "Multi-page React application",
        time: "8–10 hours",
        prompt: "Explain React useState and useEffect with practical examples."
    },
    {
        week: 9,
        title: "Node.js and Express backend",
        topics: "Node.js runtime, npm, routes, middleware, request/response and error handling.",
        task: "Create an Express server with health-check and student CRUD routes.",
        deliverable: "Working REST API",
        time: "7–9 hours",
        prompt: "Guide me through creating a Node.js Express REST API."
    },
    {
        week: 10,
        title: "MongoDB and database operations",
        topics: "Documents, collections, CRUD, queries, schema validation and database connection.",
        task: "Connect your API to MongoDB and persist student records.",
        deliverable: "Database-backed REST API",
        time: "7–9 hours",
        prompt: "Teach me MongoDB CRUD and how to connect it to Express."
    },
    {
        week: 11,
        title: "Connect the frontend and backend",
        topics: "API integration, loading states, validation, CORS and safe error handling.",
        task: "Connect your React dashboard to the Express API and database.",
        deliverable: "Full Stack student management app",
        time: "8–12 hours",
        prompt: "Show me how React, Express and MongoDB work together in a MERN app."
    },
    {
        week: 12,
        title: "Testing, deployment and portfolio",
        topics: "Testing basics, environment variables, production builds, deployment and documentation.",
        task: "Test your application, document setup steps and deploy it using suitable services.",
        deliverable: "Documented portfolio-ready Full Stack project",
        time: "7–10 hours",
        prompt: "Give me a deployment and portfolio checklist for my MERN project."
    }
];


/* -------------------- DAILY TASKS -------------------- */

const dailyTaskData = [
    {
        id: "learn",
        title: "Learn one concept",
        detail: "Spend 25 minutes on the current roadmap topic."
    },
    {
        id: "code",
        title: "Write and run code",
        detail: "Solve one small coding exercise yourself."
    },
    {
        id: "reflect",
        title: "Review your learning",
        detail: "Write down what you learned and one question you still have."
    }
];


/* -------------------- CURATED MENTOR KNOWLEDGE -------------------- */

const knowledge = [
    {
        keywords: ["html", "semantic", "form", "accessibility"],
        title: "HTML foundations",
        content: [
            "HTML defines the structure and meaning of a web page. CSS controls presentation, and JavaScript adds behaviour.",
            "Learn these in order:",
            "1. Document structure: doctype, html, head and body.",
            "2. Text and navigation: headings, paragraphs, links and lists.",
            "3. Media and data: images and tables.",
            "4. Forms: labels, inputs, validation attributes and buttons.",
            "5. Semantic elements: header, nav, main, section, article and footer.",
            "Practical task: create a student portfolio using semantic elements, a skills list, project links and a contact form.",
            "Check your work: every form field should have an associated label, images should have meaningful alt text, and headings should follow a sensible hierarchy."
        ].join("\n\n")
    },
    {
        keywords: ["css", "flexbox", "grid", "responsive", "media query", "layout"],
        title: "CSS and responsive design",
        content: [
            "CSS styles HTML elements. The box model consists of content, padding, border and margin.",
            "Study in this order:",
            "1. Selectors, cascade, specificity and inheritance.",
            "2. Box sizing, spacing, typography and colours.",
            "3. Flexbox for arranging items in one dimension.",
            "4. Grid for layouts with rows and columns.",
            "5. Responsive layouts with flexible widths and media queries.",
            "Practical task: create a three-card project section. Use Grid on larger screens and a single column on small screens.",
            "Tip: use browser developer tools to inspect layout issues instead of guessing CSS values."
        ].join("\n\n")
    },
    {
        keywords: ["javascript", "js", "variable", "function", "array", "object", "loop"],
        title: "JavaScript learning plan",
        content: [
            "JavaScript adds logic and interaction to web applications.",
            "Begin with let and const, primitive values, operators, if/else, loops, functions, arrays and objects.",
            "Then practise array methods such as map(), filter(), find() and reduce(). Learn DOM selection, event listeners and form validation.",
            "After the fundamentals, study modules, promises, async/await, fetch(), error handling and JSON.",
            "Practical exercise: build a list of tasks. Allow users to add a task, mark it complete, filter tasks and save them using localStorage.",
            "Testing idea: try empty input, duplicate tasks, special characters and refreshing the page."
        ].join("\n\n")
    },
    {
        keywords: ["dom", "localstorage", "event listener", "browser storage"],
        title: "DOM and browser storage",
        content: [
            "The DOM represents the document as objects that JavaScript can read and update.",
            "Learn querySelector(), textContent, createElement(), append(), classList and addEventListener().",
            "Use localStorage for small amounts of non-sensitive data that should persist across browser sessions. Values are stored as strings, so use JSON.stringify() and JSON.parse() for objects.",
            "Practical task: create a to-do list with add, edit, delete, complete and filter actions.",
            "Security note: never store passwords, session secrets or other sensitive information in localStorage."
        ].join("\n\n")
    },
    {
        keywords: ["git", "github", "commit", "branch", "repository", "merge conflict"],
        title: "Git and GitHub",
        content: [
            "Git tracks changes in files. GitHub hosts repositories and supports collaboration.",
            "Essential commands:",
            "git init — initialise a local repository.",
            "git status — inspect changed files.",
            "git add . — stage changes.",
            "git commit -m \"Add portfolio section\" — record a commit.",
            "git branch — list branches.",
            "git push — upload committed changes to a configured remote.",
            "Practical task: create a repository, write a useful README, commit small changes and push them to GitHub.",
            "Before committing, inspect git status and make sure credentials, .env files and generated secrets are not included."
        ].join("\n\n")
    },
    {
        keywords: ["react", "component", "jsx", "props", "state"],
        title: "React fundamentals",
        content: [
            "React lets you build interfaces from reusable components.",
            "Learn JSX, functional components, props, state, event handlers, list rendering and conditional rendering.",
            "Props pass data into a component. State represents data that changes over time and affects the UI.",
            "Practical task: create a student dashboard with StudentCard components, a search box and a filter.",
            "Example concept: a StudentCard receives name and course through props. A parent component owns the student list and search state.",
            "Keep components focused and use stable keys when rendering lists. Do not mutate React state directly."
        ].join("\n\n")
    },
    {
        keywords: ["hook", "usestate", "useeffect", "effect", "react state"],
        title: "React hooks",
        content: [
            "useState stores component state. Calling its setter requests a re-render with the new state.",
            "useEffect synchronises a component with external systems, such as a network request, subscription or browser API.",
            "The dependency array controls when an effect is re-run. Cleanup can unsubscribe or cancel work when appropriate.",
            "Example:",
            "const [count, setCount] = useState(0);",
            "Use a button with onClick={() => setCount(c => c + 1)} to increment the count.",
            "Avoid using effects for values that can be calculated directly during rendering. For API requests, consider loading states, errors and cleanup."
        ].join("\n\n")
    },
    {
        keywords: ["node", "nodejs", "express", "middleware", "backend", "server"],
        title: "Node.js and Express",
        content: [
            "Node.js runs JavaScript outside the browser. Express is a web framework commonly used to build HTTP APIs.",
            "Learn npm, package.json, modules, routes, middleware, request parameters, query strings, JSON bodies and error handling.",
            "A typical Express API includes routes such as GET /api/students, GET /api/students/:id, POST /api/students, PUT /api/students/:id and DELETE /api/students/:id.",
            "Practical task: implement student CRUD endpoints. Validate request bodies, return suitable HTTP status codes and centralise error handling.",
            "Do not assume request data is valid. Validate it on the server even if the frontend already validates the form."
        ].join("\n\n")
    },
    {
        keywords: ["mongodb", "database", "collection", "document", "mongoose", "crud"],
        title: "MongoDB and database basics",
        content: [
            "MongoDB stores records as BSON documents grouped into collections.",
            "Learn documents, collections, filters, projections, inserts, updates, deletes, indexes and schema validation.",
            "CRUD means Create, Read, Update and Delete. Build these operations for a Student collection before adding complex features.",
            "If you use Mongoose, learn schemas, models, validation and connection handling.",
            "Practical task: persist student name, email and course. Validate required fields and handle duplicate emails when that rule applies.",
            "Security: keep database credentials in server-side environment variables, not frontend JavaScript or public repositories."
        ].join("\n\n")
    },
    {
        keywords: ["mern", "full stack", "fullstack", "frontend", "connect frontend", "connect react"],
        title: "How a MERN Full Stack app works",
        content: [
            "MERN stands for MongoDB, Express, React and Node.js.",
            "React renders the interface. When a user submits a form, React sends an HTTP request to the Express API. Node.js runs the server. Express validates the request and performs database operations through MongoDB. The API returns a response and React updates the interface.",
            "Build in this order:",
            "1. Create and test the database model.",
            "2. Build and test the API independently.",
            "3. Connect the React frontend to the API using fetch() or another HTTP client.",
            "4. Handle loading, empty, success and error states.",
            "5. Add validation, authentication if required, tests and deployment.",
            "Practical project: Student Management Portal with CRUD, search, course filters and a dashboard."
        ].join("\n\n")
    },
    {
        keywords: ["api", "rest", "fetch", "http", "cors", "status code"],
        title: "REST APIs and HTTP",
        content: [
            "A REST-style API exposes resources through URLs and HTTP methods.",
            "GET reads data, POST creates a resource, PUT commonly replaces a resource, PATCH updates selected fields and DELETE removes a resource.",
            "Common status codes include 200 OK, 201 Created, 204 No Content, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found and 500 Internal Server Error.",
            "When using fetch(), check response.ok because an HTTP error status does not automatically reject the promise.",
            "Practical task: call a public API, display a loading state, show an error message if the request fails and render the returned data.",
            "CORS is a browser security mechanism controlled by server response headers. Configure the backend for the actual frontend origin."
        ].join("\n\n")
    },
    {
        keywords: ["project", "mini project", "portfolio", "idea"],
        title: "Build a portfolio-ready project",
        content: [
            "Choose one problem that you can explain clearly. Avoid starting with too many features.",
            "A useful project workflow:",
            "1. Define the target user and the problem.",
            "2. List the minimum viable features.",
            "3. Sketch the pages and data model.",
            "4. Build the interface and test it.",
            "5. Implement the API and database if the project needs them.",
            "6. Validate inputs and handle errors.",
            "7. Test important user flows.",
            "8. Add a README with setup steps, screenshots, features and technologies.",
            "9. Deploy the project and verify the deployed version.",
            "For a second-year student, a task manager, student management portal, expense tracker or course progress tracker is a reasonable starting point."
        ].join("\n\n")
    },
    {
        keywords: ["resume", "interview", "placement", "job", "career"],
        title: "Full Stack interview preparation",
        content: [
            "Prepare to explain concepts and demonstrate them through small examples.",
            "Core topics: semantic HTML, responsive CSS, JavaScript arrays and objects, asynchronous code, React props/state/hooks, REST APIs, SQL or MongoDB basics, Git and debugging.",
            "Practise explaining one project: problem, features, architecture, data flow, your individual contribution, one challenge and how you solved it.",
            "Write accurate resume bullets describing what you actually built. Include a GitHub repository and a live demo when available.",
            "Weekly routine: review concepts, solve coding exercises, build one feature and explain your solution aloud."
        ].join("\n\n")
    },
    {
        keywords: ["study plan", "roadmap", "where start", "start learning", "beginner", "begin"],
        title: "Your beginner learning path",
        content: [
            "Follow this sequence instead of trying to learn every technology at once:",
            "Weeks 1–2: HTML and CSS.",
            "Weeks 3–4: JavaScript fundamentals, DOM and browser storage.",
            "Week 5: Git and GitHub.",
            "Week 6: modern JavaScript and APIs.",
            "Weeks 7–8: React and hooks.",
            "Weeks 9–10: Node.js, Express and MongoDB.",
            "Weeks 11–12: integrate, test, document and deploy a project.",
            "Study suggestion: use a 60–90 minute session for learning, hands-on coding and reviewing mistakes. Adjust the pace to your college timetable.",
            "Open the roadmap on this page and mark a week complete only after you finish its practical deliverable."
        ].join("\n\n")
    },
    {
        keywords: ["error", "bug", "debug", "not working", "undefined"],
        title: "A practical debugging method",
        content: [
            "Debug systematically rather than changing many things at once.",
            "1. Read the full error message and identify the file and line number.",
            "2. Reproduce the issue with the smallest input possible.",
            "3. Check the browser console or server terminal.",
            "4. Inspect the actual values of variables and API responses.",
            "5. Change one thing at a time and rerun the failing case.",
            "6. Test both the expected case and an edge case.",
            "If you share your code, exact error message and what you expected to happen, I can help analyse the issue."
        ].join("\n\n")
    }
];


/* -------------------- PROJECT PLANS -------------------- */

const projectPlans = {
    portfolio: {
        title: "Personal Portfolio — project plan",
        steps: [
            "Create Home, About, Skills, Projects and Contact sections.",
            "Use semantic HTML and responsive CSS layouts.",
            "Add navigation, project links and form validation.",
            "Make the layout work on mobile, tablet and desktop.",
            "Test keyboard navigation, link destinations and form behaviour.",
            "Publish the code to GitHub and deploy a static build."
        ],
        outcome: "A shareable portfolio showing your skills and projects."
    },

    task: {
        title: "Task Manager — project plan",
        steps: [
            "Define a task model with id, title, completed and createdAt fields.",
            "Build an add-task form with validation.",
            "Implement edit, delete and completion controls.",
            "Add filters for all, active and completed tasks.",
            "Persist non-sensitive task data with localStorage.",
            "Test empty input, refresh persistence and edge cases."
        ],
        outcome: "A practical JavaScript application demonstrating DOM, events and state."
    },

    portal: {
        title: "Student Learning Portal — project plan",
        steps: [
            "Design student, course and progress data models.",
            "Build a React interface with reusable course and progress cards.",
            "Create Express API endpoints and validate request data.",
            "Connect the API to MongoDB and test CRUD operations.",
            "Add loading, empty, success and error states to the UI.",
            "Add authentication only after the basic app works; hash passwords and enforce authorisation on the server.",
            "Write a README, test key flows and deploy the app securely."
        ],
        outcome: "A Full Stack project demonstrating frontend, backend, database and API integration."
    }
};


/* -------------------- QUIZ DATA -------------------- */

const quizzes = [
    {
        question: "Which JavaScript keyword declares a block-scoped variable that can be reassigned?",
        options: ["const", "let", "function", "import"],
        answer: 1,
        explanation: "let declares a block-scoped variable that can be reassigned. const is also block-scoped but cannot be reassigned."
    },
    {
        question: "Which CSS layout system is designed primarily for two-dimensional rows and columns?",
        options: ["CSS Grid", "HTML forms", "localStorage", "Node.js"],
        answer: 0,
        explanation: "CSS Grid is designed for two-dimensional layouts. Flexbox is often useful for one-dimensional arrangements."
    },
    {
        question: "In React, what is the usual purpose of props?",
        options: [
            "To store database passwords",
            "To define CSS media queries",
            "To pass data to a component",
            "To deploy the application"
        ],
        answer: 2,
        explanation: "Props pass data from a parent component to a child component."
    },
    {
        question: "Which HTTP method is commonly used to retrieve a resource?",
        options: ["DELETE", "GET", "PATCH", "POST"],
        answer: 1,
        explanation: "GET is commonly used to retrieve a resource without requesting a change to its state."
    },
    {
        question: "Which operation creates a new document in a MongoDB collection?",
        options: ["insertOne()", "find()", "deleteOne()", "countDocuments()"],
        answer: 0,
        explanation: "insertOne() inserts a document into a collection."
    },
    {
        question: "Where should a server-side database password be stored?",
        options: [
            "Inside a public React component",
            "Inside a committed source file",
            "In a server-side environment variable or secret manager",
            "In the webpage title"
        ],
        answer: 2,
        explanation: "Keep database credentials on the server, outside public frontend code and version-controlled source files."
    }
];


/* -------------------- STATE -------------------- */

const state = {
    completedWeeks: [],
    dailyDone: [],
    theme: "dark",
    quizIndex: 0,
    quizAnswered: false
};

let toastTimer;


/* -------------------- STORAGE -------------------- */

function loadState() {
    try {
        const saved = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "{}"
        );

        state.completedWeeks =
            Array.isArray(saved.completedWeeks)
                ? saved.completedWeeks
                : [];

        state.dailyDone =
            saved.dailyDate === getLocalDate()
                ? (Array.isArray(saved.dailyDone) ? saved.dailyDone : [])
                : [];

        state.theme =
            saved.theme === "light" ? "light" : "dark";

    } catch (error) {
        console.warn("Could not load mentor progress.", error);
    }
}

function saveState() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({
                completedWeeks: state.completedWeeks,
                dailyDone: state.dailyDone,
                dailyDate: getLocalDate(),
                theme: state.theme
            })
        );
    } catch (error) {
        toast("Progress could not be saved in this browser.");
    }
}

function getLocalDate() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


/* -------------------- TOAST -------------------- */

function toast(message) {
    const element = $("#toast");

    if (!element) return;

    element.textContent = message;
    element.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        element.classList.remove("show");
    }, 2600);
}


/* -------------------- PARTICLES -------------------- */

function createParticles() {
    const container = $("#particles");

    if (!container) return;

    container.replaceChildren();

    for (let i = 0; i < 32; i++) {
        const particle = document.createElement("span");

        particle.className = "particle";
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 12}s`;
        particle.style.animationDuration = `${8 + Math.random() * 14}s`;

        container.appendChild(particle);
    }
}


/* -------------------- ROADMAP -------------------- */

function renderRoadmap() {
    const container = $("#roadmapList");

    container.replaceChildren();

    roadmap.forEach(item => {
        const done = state.completedWeeks.includes(item.week);

        const nextWeek = roadmap.find(
            week => !state.completedWeeks.includes(week.week)
        );

        const active = !done && nextWeek && nextWeek.week === item.week;

        const article = document.createElement("article");
        article.className = "roadmap-item";

        if (done) article.classList.add("is-done");
        if (active) article.classList.add("is-active");

        const number = document.createElement("div");
        number.className = "week-number";
        number.textContent = done ? "✓" : String(item.week).padStart(2, "0");

        const info = document.createElement("div");
        info.className = "week-info";

        const title = document.createElement("h3");
        title.textContent = item.title;

        const description = document.createElement("p");
        description.textContent = item.topics;

        const meta = document.createElement("div");
        meta.className = "week-meta";
        meta.textContent = `${item.time} · Deliverable: ${item.deliverable}`;

        info.append(title, description, meta);

        const actions = document.createElement("div");
        actions.className = "week-actions";

        const learnButton = document.createElement("button");
        learnButton.type = "button";
        learnButton.textContent = "Learn week →";

        learnButton.addEventListener("click", () => {
            addUserMessage(item.prompt);
            respondToMentor(item.prompt);
            $("#mentorChat").scrollIntoView({ behavior: "smooth" });
        });

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = done;
        checkbox.setAttribute(
            "aria-label",
            `Mark week ${item.week} complete`
        );

        checkbox.addEventListener("change", () => {
            if (checkbox.checked) {
                if (!state.completedWeeks.includes(item.week)) {
                    state.completedWeeks.push(item.week);
                }
            } else {
                state.completedWeeks =
                    state.completedWeeks.filter(week => week !== item.week);
            }

            saveState();
            renderRoadmap();
            updateProgress();

            toast(
                checkbox.checked
                    ? `Week ${item.week} marked complete.`
                    : `Week ${item.week} marked incomplete.`
            );
        });

        actions.append(learnButton, checkbox);
        article.append(number, info, actions);
        container.appendChild(article);
    });
}

function updateProgress() {
    const completed = state.completedWeeks.length;
    const percent = Math.round((completed / roadmap.length) * 100);

    $("#progressValue").textContent = `${percent}%`;
    $("#progressBar").style.width = `${percent}%`;
    $("#completedValue").innerHTML =
        `${completed} <small>/ ${roadmap.length}</small>`;
}


/* -------------------- DAILY TASKS -------------------- */

function renderDailyTasks() {
    const container = $("#dailyTasks");
    container.replaceChildren();

    dailyTaskData.forEach(task => {
        const done = state.dailyDone.includes(task.id);

        const row = document.createElement("div");
        row.className = "daily-task";

        if (done) row.classList.add("is-done");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = done;
        checkbox.id = `daily-${task.id}`;

        const label = document.createElement("label");
        label.htmlFor = checkbox.id;
        label.appendChild(document.createTextNode(task.title));

        const detail = document.createElement("small");
        detail.textContent = task.detail;
        label.appendChild(detail);

        checkbox.addEventListener("change", () => {
            if (checkbox.checked) {
                if (!state.dailyDone.includes(task.id)) {
                    state.dailyDone.push(task.id);
                }
            } else {
                state.dailyDone =
                    state.dailyDone.filter(id => id !== task.id);
            }

            saveState();
            renderDailyTasks();
        });

        row.append(checkbox, label);
        container.appendChild(row);
    });

    const completed = state.dailyDone.length;
    const total = dailyTaskData.length;

    $("#dailySummary").textContent =
        `${completed} of ${total} completed`;

    $("#dailyProgress").style.width =
        `${(completed / total) * 100}%`;
}


/* -------------------- CHAT UI -------------------- */

function addMessage(role, text) {
    const container = $("#chatMessages");

    const row = document.createElement("div");
    row.className = `message ${role === "user" ? "user-message" : "mentor-message"}`;

    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.textContent = role === "user" ? "YOU" : "AI";

    const body = document.createElement("div");
    body.className = "message-body";

    const name = document.createElement("div");
    name.className = "message-name";
    name.textContent = role === "user" ? "You" : "Your Full Stack Mentor";

    const bubble = document.createElement("div");
    bubble.className = "message-bubble";

    // Use text nodes rather than inserting user-provided text as HTML.
    const paragraphs = text.split(/\n\s*\n/);

    paragraphs.forEach((paragraph, index) => {
        if (index > 0) bubble.appendChild(document.createElement("br"));

        const block = document.createElement("span");
        block.textContent = paragraph;
        block.style.whiteSpace = "pre-wrap";
        bubble.appendChild(block);

        if (index < paragraphs.length - 1) {
            bubble.appendChild(document.createElement("br"));
            bubble.appendChild(document.createElement("br"));
        }
    });

    body.append(name, bubble);
    row.append(avatar, body);
    container.appendChild(row);

    container.scrollTop = container.scrollHeight;
}

function addUserMessage(text) {
    addMessage("user", text);
}

function showTyping() {
    const container = $("#chatMessages");

    const row = document.createElement("div");
    row.className = "message mentor-message";
    row.id = "typingMessage";

    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.textContent = "AI";

    const body = document.createElement("div");
    body.className = "message-body";

    const name = document.createElement("div");
    name.className = "message-name";
    name.textContent = "Your mentor is preparing guidance";

    const bubble = document.createElement("div");
    bubble.className = "message-bubble";

    const dots = document.createElement("span");
    dots.className = "typing-indicator";

    for (let i = 0; i < 3; i++) {
        dots.appendChild(document.createElement("span"));
    }

    bubble.appendChild(dots);
    body.append(name, bubble);
    row.append(avatar, body);
    container.appendChild(row);

    container.scrollTop = container.scrollHeight;
}

function removeTyping() {
    $("#typingMessage")?.remove();
}


/* -------------------- MENTOR RESPONSE MATCHING -------------------- */

function findKnowledge(question) {
    const normalized = question.toLowerCase();

    let bestMatch = null;
    let bestScore = 0;

    for (const item of knowledge) {
        const score = item.keywords.reduce((total, keyword) => {
            return total + (normalized.includes(keyword) ? keyword.length : 0);
        }, 0);

        if (score > bestScore) {
            bestScore = score;
            bestMatch = item;
        }
    }

    return bestMatch;
}

function createMentorResponse(question) {
    const normalized = question.toLowerCase().trim();

    if (!normalized) {
        return "Please type a question. You can ask about JavaScript, React, APIs, Node.js, MongoDB, projects or interview preparation.";
    }

    if (
        /\b(hello|hi|hey|vanakkam)\b/.test(normalized)
    ) {
        return [
            "Hi! Welcome back to your Full Stack learning journey.",
            "I can guide you through the 12-week roadmap, explain a concept, suggest a project or help you debug an error.",
            "Which topic would you like to work on today?"
        ].join("\n\n");
    }

    if (
        normalized.includes("today") ||
        normalized.includes("what should i learn")
    ) {
        const nextWeek = roadmap.find(
            item => !state.completedWeeks.includes(item.week)
        );

        if (!nextWeek) {
            return [
                "You've marked all 12 roadmap weeks complete. Well done!",
                "Next, review your project, add tests, check accessibility, update your README and verify the deployed application.",
                "Make sure you can explain your code and your own contribution."
            ].join("\n\n");
        }

        return [
            `Your current suggested focus is Week ${nextWeek.week}: ${nextWeek.title}.`,
            `Topics: ${nextWeek.topics}`,
            `Today's practical task: ${nextWeek.task}`,
            `Expected deliverable: ${nextWeek.deliverable}.`,
            "Use the roadmap checklist to track completion after you have actually finished the work."
        ].join("\n\n");
    }

    if (
        normalized.includes("project idea") ||
        normalized.includes("which project") ||
        normalized.includes("suggest a project")
    ) {
        return [
            "Here are three suitable second-year project options:",
            "1. Personal Portfolio — HTML, CSS and JavaScript. Focus on responsive design and accessibility.",
            "2. Task Manager — JavaScript, DOM and localStorage. Focus on CRUD operations and state.",
            "3. Student Learning Portal — React, Express and MongoDB. Focus on API integration and database-backed records.",
            "Start with one project and complete its core features before adding advanced functionality."
        ].join("\n\n");
    }

    if (
        normalized.includes("study plan") ||
        normalized.includes("roadmap") ||
        normalized.includes("beginner") ||
        normalized.includes("where should i start")
    ) {
        return knowledge.find(item =>
            item.title === "Your beginner learning path"
        ).content;
    }

    if (
        normalized.includes("interview") ||
        normalized.includes("placement") ||
        normalized.includes("resume") ||
        normalized.includes("job")
    ) {
        return knowledge.find(item =>
            item.title === "Full Stack interview preparation"
        ).content;
    }

    if (
        normalized.includes("error") ||
        normalized.includes("bug") ||
        normalized.includes("undefined") ||
        normalized.includes("not working") ||
        normalized.includes("debug")
    ) {
        return knowledge.find(item =>
            item.title === "A practical debugging method"
        ).content;
    }

    const match = findKnowledge(normalized);

    if (match) {
        return `${match.title}\n\n${match.content}\n\nIf you want, ask a follow-up question or describe the practical task you're working on.`;
    }

    return [
        "I can help you plan this as part of your second-year Full Stack journey.",
        "Try asking a more specific question about one of these topics:",
        "• HTML and CSS",
        "• JavaScript and DOM",
        "• Git and GitHub",
        "• React and hooks",
        "• Node.js and Express",
        "• MongoDB and REST APIs",
        "• Full Stack projects",
        "• Resume and technical interviews",
        "For an exact code fix, share the relevant code and the complete error message."
    ].join("\n\n");
}

function respondToMentor(question) {
    const sendButton = $("#sendBtn");
    sendButton.disabled = true;

    showTyping();

    // Simulates a short response delay. This is not a real AI API call.
    window.setTimeout(() => {
        removeTyping();

        const response = createMentorResponse(question);
        addMessage("mentor", response);

        sendButton.disabled = false;
        $("#chatInput").focus();
    }, 350);
}

function submitChat(event) {
    event.preventDefault();

    const input = $("#chatInput");
    const question = input.value.trim();

    if (!question) {
        toast("Type a question for your mentor.");
        return;
    }

    if ($("#sendBtn").disabled) return;

    addUserMessage(question);
    input.value = "";
    input.style.height = "auto";
    $("#charCount").textContent = "0 / 1000";

    respondToMentor(question);
}


/* -------------------- QUIZ -------------------- */

function renderQuiz() {
    const quiz = quizzes[state.quizIndex];

    state.quizAnswered = false;

    $("#quizQuestion").textContent = quiz.question;
    $("#quizFeedback").textContent = "";
    $("#nextQuiz").classList.add("hidden");

    const options = $("#quizOptions");
    options.replaceChildren();

    quiz.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.textContent = option;
        button.dataset.answer = String(index);

        button.addEventListener("click", () => {
            if (state.quizAnswered) return;

            state.quizAnswered = true;

            const correct = index === quiz.answer;

            [...options.querySelectorAll("button")].forEach(
                (optionButton, optionIndex) => {
                    optionButton.disabled = true;

                    if (optionIndex === quiz.answer) {
                        optionButton.classList.add("correct");
                    } else if (optionIndex === index && !correct) {
                        optionButton.classList.add("incorrect");
                    }
                }
            );

            $("#quizFeedback").textContent =
                `${correct ? "Correct! " : "Not quite. "}${quiz.explanation}`;

            $("#nextQuiz").classList.remove("hidden");
        });

        options.appendChild(button);
    });
}

function nextQuiz() {
    state.quizIndex = (state.quizIndex + 1) % quizzes.length;
    renderQuiz();
}


/* -------------------- PROJECT PLANS -------------------- */

function showProjectPlan(projectId) {
    const project = projectPlans[projectId];

    if (!project) return;

    const panel = $("#projectPlan");
    panel.replaceChildren();
    panel.classList.remove("hidden");

    const title = document.createElement("h3");
    title.textContent = project.title;

    const list = document.createElement("ol");

    project.steps.forEach(step => {
        const item = document.createElement("li");
        item.textContent = step;
        list.appendChild(item);
    });

    const outcome = document.createElement("p");
    outcome.textContent = `Outcome: ${project.outcome}`;

    const askButton = document.createElement("button");
    askButton.className = "secondary-btn";
    askButton.type = "button";
    askButton.textContent = "Ask mentor about this project";

    askButton.addEventListener("click", () => {
        const prompt = `Give me a beginner-friendly step-by-step implementation guide for the ${project.title}. Include folder structure, tasks and testing.`;

        addUserMessage(prompt);
        respondToMentor(prompt);

        $("#mentorChat").scrollIntoView({ behavior: "smooth" });
    });

    panel.append(title, list, outcome, askButton);
    panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}


/* -------------------- THEME -------------------- */

function applyTheme() {
    document.body.classList.toggle(
        "light",
        state.theme === "light"
    );

    $("#themeBtn").textContent =
        state.theme === "light" ? "☾" : "☼";
}

function toggleTheme() {
    state.theme =
        state.theme === "light" ? "dark" : "light";

    applyTheme();
    saveState();
}


/* -------------------- RESET -------------------- */

function resetProgress() {
    const confirmed = window.confirm(
        "Reset your 12-week roadmap and today's tasks? This cannot be undone."
    );

    if (!confirmed) return;

    state.completedWeeks = [];
    state.dailyDone = [];

    saveState();
    renderRoadmap();
    renderDailyTasks();
    updateProgress();

    toast("Your learning progress has been reset.");
}


/* -------------------- EVENT LISTENERS -------------------- */

function bindEvents() {
    $("#chatForm").addEventListener("submit", submitChat);

    $("#chatInput").addEventListener("input", event => {
        const input = event.currentTarget;

        $("#charCount").textContent =
            `${input.value.length} / 1000`;

        input.style.height = "auto";
        input.style.height =
            `${Math.min(input.scrollHeight, 115)}px`;
    });

    $$(".suggestion").forEach(button => {
        button.addEventListener("click", () => {
            const prompt = button.dataset.prompt;

            addUserMessage(prompt);
            respondToMentor(prompt);
        });
    });

    $("#startLearningBtn").addEventListener("click", () => {
        $("#roadmap").scrollIntoView({ behavior: "smooth" });
    });

    $("#askMentorBtn").addEventListener("click", () => {
        $("#mentorChat").scrollIntoView({ behavior: "smooth" });
        $("#chatInput").focus();
    });

    $$("[data-project]").forEach(button => {
        button.addEventListener("click", () => {
            showProjectPlan(button.dataset.project);
        });
    });

    $("#themeBtn").addEventListener("click", toggleTheme);
    $("#nextQuiz").addEventListener("click", nextQuiz);
    $("#resetProgress").addEventListener("click", resetProgress);
}


/* -------------------- INITIALISE -------------------- */

function init() {
    loadState();
    applyTheme();
    createParticles();
    renderRoadmap();
    renderDailyTasks();
    updateProgress();
    renderQuiz();
    bindEvents();
}

document.addEventListener("DOMContentLoaded", init);