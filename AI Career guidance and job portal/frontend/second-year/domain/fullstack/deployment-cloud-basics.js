"use strict";

/* =========================================================
   DEPLOYMENT & CLOUD BASICS
   ========================================================= */


/* =========================================================
   LESSONS
   ========================================================= */

const lessons = [

    {
        id: 1,
        title: "Hosting Fundamentals",
        duration: "20 min",
        icon: "fa-server"
    },

    {
        id: 2,
        title: "Deployment Basics",
        duration: "25 min",
        icon: "fa-rocket"
    },

    {
        id: 3,
        title: "Cloud Computing",
        duration: "30 min",
        icon: "fa-cloud"
    },

    {
        id: 4,
        title: "Frontend Deployment",
        duration: "30 min",
        icon: "fa-laptop-code"
    },

    {
        id: 5,
        title: "Backend Deployment",
        duration: "35 min",
        icon: "fa-code"
    },

    {
        id: 6,
        title: "Database & Environment Variables",
        duration: "35 min",
        icon: "fa-database"
    },

    {
        id: 7,
        title: "Domains, CI/CD & Production",
        duration: "35 min",
        icon: "fa-globe"
    }

];


/* =========================================================
   OVERVIEW
   ========================================================= */

const overview = {

    title: "What You Will Learn",

    description:
        "Deployment & Cloud Basics teaches you how a web application moves from your local computer to a real production environment.",

    points: [

        "Understand hosting and servers",

        "Understand deployment",

        "Learn cloud computing fundamentals",

        "Deploy frontend applications",

        "Deploy backend APIs",

        "Use environment variables",

        "Connect production databases",

        "Understand domains and HTTPS",

        "Learn CI/CD basics"

    ]

};


/* =========================================================
   CONCEPTS
   ========================================================= */

const concepts = [

    {
        title: "Hosting",
        icon: "fa-server",

        description:
            "Hosting means storing your website or application on a server so users can access it through the internet.",

        notes:
            "A web hosting server stores your application files and provides access to users. Static websites contain HTML, CSS and JavaScript files."
    },

    {
        title: "Deployment",
        icon: "fa-rocket",

        description:
            "Deployment is the process of making an application available in a production environment.",

        notes:
            "A common deployment process is: develop locally → test → build → push code → configure environment → deploy → monitor."
    },

    {
        title: "Cloud Computing",
        icon: "fa-cloud",

        description:
            "Cloud computing provides computing resources through the internet.",

        notes:
            "Cloud platforms can provide servers, storage, databases, networking and other computing services without requiring you to physically maintain the infrastructure."
    },

    {
        title: "Frontend Deployment",
        icon: "fa-laptop-code",

        description:
            "Frontend deployment publishes the user interface of your application.",

        notes:
            "For a React project, npm run build creates optimized production files. Those files can then be hosted on a suitable deployment platform."
    },

    {
        title: "Backend Deployment",
        icon: "fa-code",

        description:
            "Backend deployment makes your API and server-side application available online.",

        notes:
            "Node.js applications need a server environment. Dependencies are installed and the server process is started using the appropriate command."
    },

    {
        title: "Environment Variables",
        icon: "fa-key",

        description:
            "Environment variables store configuration values outside your source code.",

        notes:
            "Database connection strings, API keys and other configuration values can be provided using environment variables. Avoid exposing sensitive secrets in public repositories."
    },

    {
        title: "Database",
        icon: "fa-database",

        description:
            "A production application often needs a remotely accessible database.",

        notes:
            "Before deployment, make sure the backend can connect to the production database and that the correct database URL is configured."
    },

    {
        title: "CI/CD",
        icon: "fa-gears",

        description:
            "CI/CD automates parts of the process of building, testing and delivering software.",

        notes:
            "A CI/CD pipeline can automatically build and deploy your application whenever new code is pushed to a repository."
    },

    {
        title: "Domain & HTTPS",
        icon: "fa-globe",

        description:
            "A domain gives your application a human-readable web address.",

        notes:
            "HTTPS encrypts communication between the user's browser and the website. Production applications should use secure HTTPS connections."
    }

];


/* =========================================================
   COMMANDS
   ========================================================= */

const commands = [

    {
        title: "Install Dependencies",
        command: "npm install",
        description:
            "Install packages listed in package.json."
    },

    {
        title: "Run Development Server",
        command: "npm run dev",
        description:
            "Start the project in development mode."
    },

    {
        title: "Create Production Build",
        command: "npm run build",
        description:
            "Create an optimized production build."
    },

    {
        title: "Start Node Backend",
        command: "node server.js",
        description:
            "Start a Node.js backend server."
    },

    {
        title: "Check Git Status",
        command: "git status",
        description:
            "Check changed and untracked files."
    },

    {
        title: "Push Code",
        command: "git push origin main",
        description:
            "Push your latest code to the main branch."
    }

];


/* =========================================================
   WORKFLOW
   ========================================================= */

const workflow = [

    {
        number: 1,
        title: "Develop",
        icon: "fa-code",
        description:
            "Build your application locally using your preferred technology."
    },

    {
        number: 2,
        title: "Test",
        icon: "fa-vial",
        description:
            "Test frontend, backend, API requests and database operations."
    },

    {
        number: 3,
        title: "Commit",
        icon: "fa-code-commit",
        description:
            "Save your changes using Git."
    },

    {
        number: 4,
        title: "Push",
        icon: "fa-cloud-arrow-up",
        description:
            "Push the project to GitHub or another Git repository."
    },

    {
        number: 5,
        title: "Build",
        icon: "fa-gears",
        description:
            "Create the production version of your application."
    },

    {
        number: 6,
        title: "Deploy",
        icon: "fa-rocket",
        description:
            "Publish your application to a production hosting environment."
    },

    {
        number: 7,
        title: "Monitor",
        icon: "fa-chart-line",
        description:
            "Check logs, errors, performance and availability."
    }

];


/* =========================================================
   RESOURCES
   ========================================================= */

const resources = [

    {
        title: "MDN Web Docs",
        icon: "fa-book",
        description: "Web development documentation",
        url: "https://developer.mozilla.org/"
    },

    {
        title: "React Documentation",
        icon: "fa-atom",
        description: "Official React documentation",
        url: "https://react.dev/"
    },

    {
        title: "Node.js Documentation",
        icon: "fa-node-js",
        description: "Official Node.js documentation",
        url: "https://nodejs.org/docs/latest/api/"
    },

    {
        title: "GitHub",
        icon: "fa-github",
        description: "Git repository hosting",
        url: "https://github.com/"
    },

    {
        title: "Vercel",
        icon: "fa-cloud",
        description: "Frontend deployment platform",
        url: "https://vercel.com/"
    },

    {
        title: "Render",
        icon: "fa-server",
        description: "Web service deployment platform",
        url: "https://render.com/"
    }

];


/* =========================================================
   QUIZ
   ========================================================= */

const quiz = [

    {
        question:
            "What is hosting?",

        options: [
            "Writing CSS",
            "Making application files available through a server",
            "Deleting a website",
            "Creating a database"
        ],

        answer: 1
    },

    {
        question:
            "What is deployment?",

        options: [
            "Moving an application to a production environment",
            "Deleting source code",
            "Changing a keyboard",
            "Writing HTML"
        ],

        answer: 0
    },

    {
        question:
            "What is cloud computing?",

        options: [
            "A CSS framework",
            "Computing resources delivered through the internet",
            "A programming language",
            "A database table"
        ],

        answer: 1
    },

    {
        question:
            "Which command creates a production build in many frontend projects?",

        options: [
            "npm delete",
            "npm run build",
            "npm stop",
            "npm install build"
        ],

        answer: 1
    },

    {
        question:
            "Why are environment variables useful?",

        options: [
            "For storing configuration values",
            "For creating HTML",
            "For changing monitor brightness",
            "For writing CSS"
        ],

        answer: 0
    },

    {
        question:
            "Which file commonly stores Node.js dependencies?",

        options: [
            "index.html",
            "style.css",
            "package.json",
            "server.png"
        ],

        answer: 2
    },

    {
        question:
            "What does HTTPS help provide?",

        options: [
            "Encrypted communication",
            "More storage",
            "A database",
            "A programming language"
        ],

        answer: 0
    },

    {
        question:
            "What is CI/CD used for?",

        options: [
            "Automating software integration and delivery",
            "Creating images",
            "Changing CSS colors",
            "Creating databases only"
        ],

        answer: 0
    },

    {
        question:
            "Where should sensitive production configuration normally be kept?",

        options: [
            "Public source code",
            "Environment variables or secure configuration",
            "HTML comments",
            "CSS files"
        ],

        answer: 1
    },

    {
        question:
            "What is a domain name?",

        options: [
            "A human-readable web address",
            "A database password",
            "A JavaScript function",
            "A CSS selector"
        ],

        answer: 0
    }

];


/* =========================================================
   LOCAL STORAGE
   ========================================================= */

let completedLessons =
    JSON.parse(
        localStorage.getItem(
            "deploymentCompletedLessons"
        ) || "[]"
    );

let assignmentCompleted =
    localStorage.getItem(
        "deploymentAssignmentCompleted"
    ) === "true";


/* =========================================================
   DOM READY
   ========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        loadLessons();

        loadOverview();

        loadConcepts();

        loadCommands();

        loadWorkflow();

        loadResources();

        loadQuiz();

        restoreAssignment();

        updateProgress();

        setupReveal();

        setupParticles();

        console.log(
            "Deployment & Cloud Basics loaded successfully."
        );

    }
);


/* =========================================================
   LESSONS
   ========================================================= */

function loadLessons() {

    const container =
        document.getElementById(
            "lessonList"
        );

    if (!container) return;

    container.innerHTML = "";

    lessons.forEach(
        function (lesson) {

            const isCompleted =
                completedLessons.includes(
                    lesson.id
                );

            const item =
                document.createElement(
                    "div"
                );

            item.className =
                "lesson-item" +
                (
                    isCompleted
                        ? " completed"
                        : ""
                );

            item.innerHTML = `

                <div class="lesson-icon">

                    <i class="fas ${lesson.icon}"></i>

                </div>

                <div class="lesson-info">

                    <h4>
                        ${lesson.title}
                    </h4>

                    <p>
                        ${lesson.duration}
                    </p>

                </div>

                <div class="lesson-status">

                    ${
                        isCompleted

                        ? `<i class="fas fa-check-circle"></i>`

                        : `<i class="far fa-circle"></i>`
                    }

                </div>
            `;

            item.addEventListener(
                "click",
                function () {

                    markLessonCompleted(
                        lesson.id
                    );

                }
            );

            container.appendChild(item);

        }
    );
}


/* =========================================================
   MARK LESSON
   ========================================================= */

function markLessonCompleted(id) {

    if (
        !completedLessons.includes(id)
    ) {

        completedLessons.push(id);

        localStorage.setItem(
            "deploymentCompletedLessons",
            JSON.stringify(
                completedLessons
            )
        );

        showToast(
            "Lesson completed!",
            "success"
        );

    } else {

        showToast(
            "Lesson already completed.",
            "success"
        );

    }

    loadLessons();

    updateProgress();
}


/* =========================================================
   OVERVIEW
   ========================================================= */

function loadOverview() {

    const container =
        document.getElementById(
            "overviewContent"
        );

    if (!container) return;

    container.innerHTML = `

        <h2>
            ${overview.title}
        </h2>

        <p>
            ${overview.description}
        </p>

        <div class="overview-points">

            ${overview.points
                .map(
                    function (point) {

                        return `

                            <div class="overview-point">

                                <i class="fas fa-circle-check"></i>

                                <span>
                                    ${point}
                                </span>

                            </div>
                        `;

                    }
                )
                .join("")}

        </div>
    `;
}


/* =========================================================
   CONCEPTS
   ========================================================= */

function loadConcepts() {

    const container =
        document.getElementById(
            "conceptGrid"
        );

    if (!container) return;

    container.innerHTML = "";

    concepts.forEach(
        function (concept, index) {

            const card =
                document.createElement(
                    "div"
                );

            card.className =
                "concept-card reveal";

            card.innerHTML = `

                <div class="concept-icon">

                    <i class="fas ${concept.icon}"></i>

                </div>

                <h3>
                    ${concept.title}
                </h3>

                <p>
                    ${concept.description}
                </p>

                <button
                    class="notes-button"
                    onclick="openNotes(${index})">

                    <i class="fas fa-book-open"></i>

                    Open Notes

                </button>

            `;

            container.appendChild(card);

        }
    );
}


/* =========================================================
   NOTES
   ========================================================= */

function openNotes(index) {

    const concept =
        concepts[index];

    if (!concept) return;

    const modal =
        document.getElementById(
            "notesModal"
        );

    const title =
        document.getElementById(
            "notesTitle"
        );

    const content =
        document.getElementById(
            "notesContent"
        );

    const icon =
        document.getElementById(
            "notesIcon"
        );

    title.textContent =
        concept.title;

    icon.innerHTML = `
        <i class="fas ${concept.icon}"></i>
    `;

    content.innerHTML = `

        <p>
            ${concept.notes}
        </p>

        <br>

        <p>
            <strong>
                Key Point:
            </strong>
            ${concept.description}
        </p>
    `;

    modal.classList.add(
        "active"
    );
}


function closeNotes() {

    const modal =
        document.getElementById(
            "notesModal"
        );

    if (modal) {

        modal.classList.remove(
            "active"
        );

    }
}


/* =========================================================
   COMMANDS
   ========================================================= */

function loadCommands() {

    const container =
        document.getElementById(
            "commandGrid"
        );

    if (!container) return;

    container.innerHTML = "";

    commands.forEach(
        function (command) {

            const card =
                document.createElement(
                    "div"
                );

            card.className =
                "command-card reveal";

            card.innerHTML = `

                <div class="command-header">

                    <h3>
                        ${command.title}
                    </h3>

                    <button
                        class="copy-command"
                        data-command="${encodeURIComponent(command.command)}">

                        <i class="fas fa-copy"></i>

                    </button>

                </div>

                <code>
                    ${command.command}
                </code>

                <p>
                    ${command.description}
                </p>
            `;

            const copyButton =
                card.querySelector(
                    ".copy-command"
                );

            copyButton.addEventListener(
                "click",
                function () {

                    copyText(
                        command.command
                    );

                }
            );

            container.appendChild(card);

        }
    );
}


/* =========================================================
   COPY
   ========================================================= */

function copyText(text) {

    if (
        navigator.clipboard &&
        window.isSecureContext
    ) {

        navigator.clipboard
            .writeText(text)
            .then(
                function () {

                    showToast(
                        "Copied!",
                        "success"
                    );

                }
            )
            .catch(
                function () {

                    fallbackCopy(text);

                }
            );

    } else {

        fallbackCopy(text);

    }
}


function fallbackCopy(text) {

    const textarea =
        document.createElement(
            "textarea"
        );

    textarea.value = text;

    textarea.style.position =
        "fixed";

    textarea.style.left =
        "-9999px";

    document.body.appendChild(
        textarea
    );

    textarea.select();

    try {

        document.execCommand(
            "copy"
        );

        showToast(
            "Copied!",
            "success"
        );

    } catch (error) {

        showToast(
            "Copy failed.",
            "error"
        );

    }

    textarea.remove();
}


/* =========================================================
   WORKFLOW
   ========================================================= */

function loadWorkflow() {

    const container =
        document.getElementById(
            "stepsContainer"
        );

    if (!container) return;

    container.innerHTML = "";

    workflow.forEach(
        function (step) {

            const element =
                document.createElement(
                    "div"
                );

            element.className =
                "workflow-step reveal";

            element.innerHTML = `

                <div class="step-number">
                    ${step.number}
                </div>

                <div class="step-icon">

                    <i class="fas ${step.icon}"></i>

                </div>

                <div class="step-content">

                    <h3>
                        ${step.title}
                    </h3>

                    <p>
                        ${step.description}
                    </p>

                </div>

            `;

            container.appendChild(
                element
            );

        }
    );
}


function copyWorkflowCode() {

    const element =
        document.getElementById(
            "deploymentWorkflowCode"
        );

    if (!element) return;

    copyText(
        element.innerText
    );
}


/* =========================================================
   RESOURCES
   ========================================================= */

function loadResources() {

    const container =
        document.getElementById(
            "resourcesGrid"
        );

    if (!container) return;

    container.innerHTML = "";

    resources.forEach(
        function (resource) {

            const link =
                document.createElement(
                    "a"
                );

            link.className =
                "resource-card reveal";

            link.href =
                resource.url;

            link.target =
                "_blank";

            link.rel =
                "noopener noreferrer";

            link.innerHTML = `

                <div class="resource-icon">

                    <i class="fas ${resource.icon}"></i>

                </div>

                <div class="resource-info">

                    <h3>
                        ${resource.title}
                    </h3>

                    <p>
                        ${resource.description}
                    </p>

                </div>

                <i class="fas fa-arrow-up-right-from-square"></i>

            `;

            container.appendChild(
                link
            );

        }
    );
}


/* =========================================================
   QUIZ
   ========================================================= */

function loadQuiz() {

    const container =
        document.getElementById(
            "quizContainer"
        );

    if (!container) return;

    container.innerHTML = "";

    quiz.forEach(
        function (question, index) {

            const element =
                document.createElement(
                    "div"
                );

            element.className =
                "quiz-question reveal";

            element.innerHTML = `

                <div class="question-number">

                    QUESTION ${index + 1}

                </div>

                <h3>
                    ${question.question}
                </h3>

                <div class="quiz-options">

                    ${question.options
                        .map(
                            function (
                                option,
                                optionIndex
                            ) {

                                return `

                                    <label class="quiz-option">

                                        <input
                                            type="radio"
                                            name="quiz-${index}"
                                            value="${optionIndex}">

                                        <span>
                                            ${option}
                                        </span>

                                    </label>

                                `;

                            }
                        )
                        .join("")}

                </div>
            `;

            container.appendChild(
                element
            );

        }
    );
}


/* =========================================================
   SUBMIT QUIZ
   ========================================================= */

function submitDeploymentQuiz() {

    let score = 0;

    let answered = 0;


    quiz.forEach(
        function (question, index) {

            const selected =
                document.querySelector(
                    `input[name="quiz-${index}"]:checked`
                );

            if (selected) {

                answered++;

                if (
                    Number(
                        selected.value
                    ) === question.answer
                ) {

                    score++;

                }

            }

        }
    );


    if (
        answered !== quiz.length
    ) {

        showToast(
            "Please answer all 10 questions!",
            "error"
        );

        return;
    }


    const percentage =
        Math.round(
            (score / quiz.length) * 100
        );


    localStorage.setItem(
        "deploymentQuizScore",
        percentage
    );


    const result =
        document.getElementById(
            "quizResult"
        );


    result.innerHTML = `

        <div class="quiz-result-card">

            <div class="result-icon">

                <i class="fas fa-trophy"></i>

            </div>

            <h2>
                Quiz Completed!
            </h2>

            <p>
                Your score:
                <strong>
                    ${score}/${quiz.length}
                </strong>
            </p>

            <div class="result-percentage">
                ${percentage}%
            </div>

            <p>
                ${
                    percentage >= 70
                        ? "Great! You passed the quiz."
                        : "You need 70% or above to pass."
                }
            </p>

        </div>

    `;


    if (
        percentage >= 70
    ) {

        showToast(
            `Quiz passed! ${percentage}%`,
            "success"
        );

    } else {

        showToast(
            `Quiz score: ${percentage}%`,
            "error"
        );

    }


    updateProgress();
}


/* =========================================================
   ASSIGNMENT
   ========================================================= */

function completeAssignment() {

    assignmentCompleted =
        true;

    localStorage.setItem(
        "deploymentAssignmentCompleted",
        "true"
    );

    restoreAssignment();

    updateProgress();

    showToast(
        "Assignment completed!",
        "success"
    );
}


function restoreAssignment() {

    const button =
        document.getElementById(
            "assignmentButton"
        );

    if (!button) return;


    if (assignmentCompleted) {

        button.innerHTML = `

            <i class="fas fa-check-circle"></i>

            Assignment Completed

        `;

        button.disabled =
            true;

        button.classList.add(
            "assignment-button-completed"
        );

    }

}


/* =========================================================
   PROGRESS
   ========================================================= */

function updateProgress() {

    const lessonPercentage =
        (
            completedLessons.length /
            lessons.length
        ) * 70;


    const quizScore =
        Number(
            localStorage.getItem(
                "deploymentQuizScore"
            ) || 0
        );


    const quizPercentage =
        quizScore * 0.20;


    const assignmentPercentage =
        assignmentCompleted
            ? 10
            : 0;


    const total =
        Math.round(
            lessonPercentage +
            quizPercentage +
            assignmentPercentage
        );


    const progress =
        Math.min(
            total,
            100
        );


    const fill =
        document.getElementById(
            "progressFill"
        );

    const text =
        document.getElementById(
            "progressText"
        );


    if (fill) {

        fill.style.width =
            progress + "%";

    }


    if (text) {

        text.textContent =
            progress + "% Complete";

    }

}


/* =========================================================
   COMPLETE MODULE
   ========================================================= */

function completeModule() {

    const allLessons =
        completedLessons.length ===
        lessons.length;


    const quizScore =
        Number(
            localStorage.getItem(
                "deploymentQuizScore"
            ) || 0
        );


    if (!allLessons) {

        showToast(
            "Complete all 7 lessons first!",
            "error"
        );

        return;
    }


    if (quizScore < 70) {

        showToast(
            "Pass the quiz with at least 70%!",
            "error"
        );

        return;
    }


    if (!assignmentCompleted) {

        showToast(
            "Complete the assignment first!",
            "error"
        );

        return;
    }


    localStorage.setItem(
        "deploymentModuleCompleted",
        "true"
    );


    updateProgress();

    createConfetti();


    showToast(
        "🎉 Module Completed Successfully!",
        "success"
    );


    setTimeout(
        function () {

            alert(
                "Congratulations! 🎉\n\nDeployment & Cloud Basics module completed successfully."
            );

        },
        500
    );

}


/* =========================================================
   TOAST
   ========================================================= */

function showToast(
    message,
    type = "success"
) {

    const toast =
        document.getElementById(
            "cloudToast"
        );

    const text =
        document.getElementById(
            "toastMessage"
        );


    if (!toast || !text) {

        alert(message);

        return;
    }


    text.textContent =
        message;


    const icon =
        toast.querySelector(
            "i"
        );


    if (type === "error") {

        icon.className =
            "fas fa-circle-exclamation";

    } else {

        icon.className =
            "fas fa-circle-check";

    }


    toast.classList.add(
        "show"
    );


    clearTimeout(
        window.toastTimer
    );


    window.toastTimer =
        setTimeout(
            function () {

                toast.classList.remove(
                    "show"
                );

            },
            3000
        );

}


/* =========================================================
   REVEAL ANIMATION
   ========================================================= */

function setupReveal() {

    const elements =
        document.querySelectorAll(
            ".reveal"
        );


    if (
        !("IntersectionObserver" in window)
    ) {

        elements.forEach(
            function (element) {

                element.classList.add(
                    "visible"
                );

            }
        );

        return;
    }


    const observer =
        new IntersectionObserver(
            function (entries) {

                entries.forEach(
                    function (entry) {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "visible"
                            );

                        }

                    }
                );

            },
            {
                threshold: 0.1
            }
        );


    elements.forEach(
        function (element) {

            observer.observe(
                element
            );

        }
    );
}


/* =========================================================
   PARTICLES
   ========================================================= */

function setupParticles() {

    const canvas =
        document.getElementById(
            "particlesCanvas"
        );


    if (!canvas) return;


    const ctx =
        canvas.getContext(
            "2d"
        );


    let particles = [];


    function resize() {

        canvas.width =
            window.innerWidth;

        canvas.height =
            window.innerHeight;

    }


    resize();


    window.addEventListener(
        "resize",
        resize
    );


    const count =
        window.innerWidth < 600
            ? 25
            : 55;


    for (
        let i = 0;
        i < count;
        i++
    ) {

        particles.push({

            x:
                Math.random() *
                canvas.width,

            y:
                Math.random() *
                canvas.height,

            radius:
                Math.random() * 2 + 0.5,

            speedX:
                (Math.random() - 0.5) *
                0.35,

            speedY:
                (Math.random() - 0.5) *
                0.35

        });

    }


    function animate() {

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );


        particles.forEach(
            function (particle) {

                particle.x +=
                    particle.speedX;

                particle.y +=
                    particle.speedY;


                if (
                    particle.x < 0 ||
                    particle.x >
                    canvas.width
                ) {

                    particle.x =
                        Math.random() *
                        canvas.width;

                }


                if (
                    particle.y < 0 ||
                    particle.y >
                    canvas.height
                ) {

                    particle.y =
                        Math.random() *
                        canvas.height;

                }


                ctx.beginPath();


                ctx.arc(
                    particle.x,
                    particle.y,
                    particle.radius,
                    0,
                    Math.PI * 2
                );


                ctx.fillStyle =
                    "rgba(147,197,253,0.45)";


                ctx.fill();

            }
        );


        requestAnimationFrame(
            animate
        );

    }


    animate();
}


/* =========================================================
   MODAL EVENTS
   ========================================================= */

window.addEventListener(
    "click",
    function (event) {

        const modal =
            document.getElementById(
                "notesModal"
            );


        if (
            event.target === modal
        ) {

            closeNotes();

        }

    }
);


document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape"
        ) {

            closeNotes();

        }

    }
);


/* =========================================================
   GLOBAL FUNCTIONS
   ========================================================= */

window.openNotes =
    openNotes;

window.closeNotes =
    closeNotes;

window.copyWorkflowCode =
    copyWorkflowCode;

window.submitDeploymentQuiz =
    submitDeploymentQuiz;

window.completeAssignment =
    completeAssignment;

window.completeModule =
    completeModule;

window.markLessonCompleted =
    markLessonCompleted;

window.showToast =
    showToast;


/* =========================================================
   END
   ========================================================= */

console.log(
    "%c Deployment & Cloud Basics Loaded Successfully ",
    "background:#2563eb;color:#ffffff;padding:10px;border-radius:8px;font-weight:bold;"
);