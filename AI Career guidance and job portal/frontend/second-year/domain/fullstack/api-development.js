const apiModule = {
    title: "API Development",
    subtitle: "Design reliable REST APIs that connect frontend applications, services and data.",
    lessons: [
        "API and Client-Server Architecture",
        "HTTP Methods and Status Codes",
        "REST Resource Design",
        "JSON Requests and Responses",
        "CRUD Operations",
        "Validation and Error Handling",
        "Test an API with Postman"
    ],
    overview: `
        <p>An API, or Application Programming Interface, is a contract that lets one program request data or actions from another program.</p>
        <br>
        <p>In a full stack application, the browser is the client and the backend exposes resources through predictable URLs. A REST API uses HTTP methods to communicate what should happen to a resource.</p>
        <br>
        <p><strong>Client → HTTP Request → API Route → Data Layer → JSON Response</strong></p>
        <br>
        <p>Good API design is consistent, predictable and useful to both people and programs. It includes clear resource names, correct status codes, validation and safe error messages.</p>
    `,
    concepts: [
        { icon: "fas fa-plug", title: "API Contract", text: "Define endpoints, inputs and outputs so frontend and backend teams can work independently.", url: "https://developer.mozilla.org/en-US/docs/Glossary/API" },
        { icon: "fas fa-globe", title: "HTTP", text: "Use methods, headers, URLs and status codes to describe client-server communication.", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP" },
        { icon: "fas fa-route", title: "REST Resources", text: "Model nouns such as /students and /courses instead of action-heavy URLs.", url: "https://developer.mozilla.org/en-US/docs/Glossary/REST" },
        { icon: "fas fa-file-code", title: "JSON", text: "Send structured request and response data that JavaScript clients can read easily.", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON" },
        { icon: "fas fa-arrows-rotate", title: "CRUD", text: "Create, read, update and delete resources with the correct HTTP methods.", url: "https://developer.mozilla.org/en-US/docs/Glossary/CRUD" },
        { icon: "fas fa-shield-halved", title: "Validation", text: "Reject invalid input, return useful errors and protect the API boundary.", url: "https://expressjs.com/en/guide/using-middleware.html" }
    ],
    code: `const express = require("express");
const app = express();

app.use(express.json());

let students = [
    { id: 1, name: "Anitha", course: "Full Stack" }
];

app.get("/api/students", (req, res) => {
    res.status(200).json(students);
});

app.post("/api/students", (req, res) => {
    const { name, course } = req.body;

    if (!name || !course) {
        return res.status(400).json({
            error: "name and course are required"
        });
    }

    const student = {
        id: students.length + 1,
        name,
        course
    };

    students.push(student);
    res.status(201).json(student);
});

app.listen(3000, () => {
    console.log("API running on port 3000");
});`,
    steps: [
        "The frontend sends GET /api/students to request the collection.",
        "Express matches the request to the correct route handler.",
        "The handler reads or changes data in the data layer.",
        "The API chooses a meaningful status code such as 200, 201 or 400.",
        "The response body is serialized as JSON.",
        "The frontend reads the JSON and updates the user interface."
    ],
    resources: [
        { icon: "fas fa-book", title: "REST API Notes", text: "MDN guide to HTTP methods, requests, responses and REST concepts.", url: "https://developer.mozilla.org/en-US/docs/Glossary/REST" },
        { icon: "fas fa-network-wired", title: "HTTP Reference", text: "Study methods, headers, status codes and the complete HTTP message model.", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP" },
        { icon: "fas fa-vial", title: "Postman Learning", text: "Send requests, inspect JSON responses and test API behavior interactively.", url: "https://learning.postman.com/docs/getting-started/first-steps/sending-the-first-request/" },
        { icon: "fas fa-server", title: "Express Routing", text: "Build real API routes with Express request and response objects.", url: "https://expressjs.com/en/guide/routing.html" }
    ],
    questions: [
        { q: "Which HTTP method is normally used to retrieve a resource?", options: ["POST", "GET", "PATCH", "DELETE"], answer: 1 },
        { q: "Which status code means a resource was created successfully?", options: ["200", "201", "400", "404"], answer: 1 },
        { q: "What format is commonly used for REST API data?", options: ["JSON", "MP3", "CSS", "EXE"], answer: 0 },
        { q: "Which method is used to remove a resource?", options: ["GET", "POST", "DELETE", "OPTIONS"], answer: 2 },
        { q: "What should an API return for invalid client input?", options: ["400 Bad Request", "200 OK", "301 Moved", "204 No Content"], answer: 0 },
        { q: "Which URL is the best REST resource design?", options: ["/getAllStudents", "/students", "/makeStudentList", "/runStudents"], answer: 1 },
        { q: "What does CRUD stand for?", options: ["Create, Read, Update, Delete", "Connect, Run, Use, Deploy", "Code, Route, URL, Data", "Create, Route, Use, Debug"], answer: 0 },
        { q: "Which Express middleware parses JSON request bodies?", options: ["express.json()", "express.html()", "express.parseURL()", "express.bodyText()"], answer: 0 },
        { q: "What does a 404 response usually mean?", options: ["Server started", "Created", "Resource not found", "Unauthorized"], answer: 2 },
        { q: "Where should API secrets such as database passwords be stored?", options: ["Public JSON response", "Environment variables", "URL path", "HTML heading"], answer: 1 }
    ],
    assignment: {
        title: "Build a Student REST API",
        description: "Create an Express API that manages student records and can be tested from Postman or the browser.",
        tasks: [
            "Create a new Express project and enable express.json().",
            "Add GET /api/students to return all students.",
            "Add GET /api/students/:id to return one student.",
            "Add POST /api/students with name and course validation.",
            "Add PUT and DELETE routes for a student.",
            "Return 201, 400 and 404 status codes where appropriate.",
            "Test every route and record the request and response in your notes."
        ]
    }
};

const progressKey = "apiDevelopmentProgress";
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");
const lessonList = document.getElementById("lessonList");
const lessonProgress = document.getElementById("lessonProgress");
const overviewContent = document.getElementById("overviewContent");
const conceptGrid = document.getElementById("conceptGrid");
const codeExample = document.getElementById("codeExample");
const resourcesGrid = document.getElementById("resourcesGrid");
const stepsContainer = document.getElementById("stepsContainer");
const quizContainer = document.getElementById("quizContainer");
const assignmentBox = document.getElementById("assignmentBox");

function loadModule() {
    const progress = Number(localStorage.getItem(progressKey)) || 0;
    progressText.textContent = `${progress}%`;
    progressBar.style.width = `${progress}%`;
    overviewContent.innerHTML = apiModule.overview;
    codeExample.textContent = apiModule.code;

    apiModule.lessons.forEach((lesson, index) => {
        const item = document.createElement("button");
        item.className = "lesson-item";
        item.type = "button";
        item.innerHTML = `<span>${String(index + 1).padStart(2, "0")}</span>${lesson}`;
        item.addEventListener("click", () => {
            document.querySelectorAll(".lesson-item").forEach(lessonItem => lessonItem.classList.remove("active"));
            item.classList.add("active", "completed");
            lessonProgress.textContent = `${String(index + 1).padStart(2, "0")} / ${String(apiModule.lessons.length).padStart(2, "0")}`;
            document.querySelectorAll(".content-section")[Math.min(index, 6)].scrollIntoView({ behavior: "smooth" });
        });
        lessonList.appendChild(item);
    });
    lessonList.firstElementChild.classList.add("active");

    conceptGrid.innerHTML = apiModule.concepts.map(concept => `
        <a class="concept-card" href="${concept.url}" target="_blank" rel="noopener noreferrer" aria-label="Open ${concept.title} online notes">
            <i class="${concept.icon}"></i><h3>${concept.title}</h3><p>${concept.text}</p>
            <span class="concept-link"><i class="fas fa-arrow-up-right-from-square"></i> Open notes</span>
        </a>`).join("");

    stepsContainer.innerHTML = apiModule.steps.map((step, index) => `
        <div class="step"><span>${index + 1}</span><div><strong>Step ${index + 1}</strong><p>${step}</p></div></div>`).join("");

    resourcesGrid.innerHTML = apiModule.resources.map(resource => `
        <article class="resource-card">
            <i class="${resource.icon}"></i><h3>${resource.title}</h3><p>${resource.text}</p>
            <button class="resource-btn" type="button" aria-label="Open ${resource.title} online notes">
                <i class="fas fa-book-open"></i> Learn Online <i class="fas fa-arrow-right"></i>
            </button>
        </article>`).join("");

    resourcesGrid.querySelectorAll(".resource-btn").forEach((button, index) => {
        button.addEventListener("click", () => {
            window.open(apiModule.resources[index].url, "_blank", "noopener,noreferrer");
        });
    });

    quizContainer.innerHTML = apiModule.questions.map((question, index) => `
        <div class="quiz-question"><h3>${index + 1}. ${question.q}</h3>${question.options.map((option, optionIndex) => `
            <label class="option"><input type="radio" name="question${index}" value="${optionIndex}"> ${option}</label>`).join("")}</div>`).join("");

    assignmentBox.innerHTML = `<h3>${apiModule.assignment.title}</h3><p>${apiModule.assignment.description}</p><ul>${apiModule.assignment.tasks.map(task => `<li>${task}</li>`).join("")}</ul>`;
}

function copyCode() {
    navigator.clipboard.writeText(apiModule.code).then(() => {
        const button = document.querySelector(".code-header button");
        const original = button.innerHTML;
        button.innerHTML = '<i class="fas fa-check"></i> Copied';
        setTimeout(() => { button.innerHTML = original; }, 1600);
    });
}

function submitQuiz() {
    const score = apiModule.questions.reduce((total, question, index) => {
        const answer = document.querySelector(`input[name="question${index}"]:checked`);
        return total + (answer && Number(answer.value) === question.answer ? 1 : 0);
    }, 0);
    const percentage = Math.round((score / apiModule.questions.length) * 100);
    document.getElementById("quizResult").innerHTML = `<strong>${score}/${apiModule.questions.length}</strong> correct (${percentage}%). ${percentage >= 70 ? "Great work. Review the missed topics and continue." : "Review the notes above and try the test again."}`;
    if (percentage >= 70) setProgress(Math.max(Number(localStorage.getItem(progressKey)) || 0, 70));
}

function completeLearning() {
    setProgress(100);
    document.getElementById("completeBtn").textContent = "Completed ✓";
}

function setProgress(value) {
    localStorage.setItem(progressKey, value);
    progressText.textContent = `${value}%`;
    progressBar.style.width = `${value}%`;
}

function goPrevious() {
    window.location.href = "backend-development.html";
}

function goNext() {
    window.location.href = "fullstack.html";
}

function createParticles() {
    const canvas = document.getElementById("learningParticles");
    const context = canvas.getContext("2d");
    const particles = [];
    const pointer = { x: -1000, y: -1000 };

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function seed() {
        particles.length = 0;
        const count = Math.min(130, Math.floor(window.innerWidth / 9));
        for (let index = 0; index < count; index += 1) {
            particles.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, vx: (Math.random() - 0.5) * 0.45, vy: (Math.random() - 0.5) * 0.45, radius: Math.random() * 1.8 + 0.5 });
        }
    }

    function animate() {
        context.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(particle => {
            const dx = particle.x - pointer.x;
            const dy = particle.y - pointer.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < 150) { particle.x += dx / Math.max(distance, 1) * 0.7; particle.y += dy / Math.max(distance, 1) * 0.7; }
            particle.x += particle.vx;
            particle.y += particle.vy;
            if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;
            context.beginPath();
            context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            context.fillStyle = "rgba(96, 165, 250, .55)";
            context.fill();
        });
        particles.forEach((first, firstIndex) => particles.slice(firstIndex + 1).forEach(second => {
            const dx = first.x - second.x;
            const dy = first.y - second.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < 105) {
                context.strokeStyle = `rgba(56, 189, 248, ${0.16 - distance / 900})`;
                context.beginPath(); context.moveTo(first.x, first.y); context.lineTo(second.x, second.y); context.stroke();
            }
        }));
        requestAnimationFrame(animate);
    }

    resize(); seed(); animate();
    window.addEventListener("resize", () => { resize(); seed(); });
    window.addEventListener("mousemove", event => { pointer.x = event.clientX; pointer.y = event.clientY; });
    window.addEventListener("mouseout", () => { pointer.x = -1000; pointer.y = -1000; });
}

const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.style.opacity = "1"; entry.target.style.transform = "translateY(0)"; }
}), { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(section => {
    section.style.opacity = "0";
    section.style.transform = "translateY(34px)";
    section.style.transition = "opacity .8s ease, transform .8s ease";
    observer.observe(section);
});

loadModule();
createParticles();
