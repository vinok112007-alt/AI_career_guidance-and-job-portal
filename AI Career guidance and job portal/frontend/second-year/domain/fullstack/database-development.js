/* =========================================================
   DATABASE DEVELOPMENT MODULE
   2ND YEAR FULL STACK DEVELOPMENT
   ========================================================= */

const databaseModule = {

    title: "Database Development",

    subtitle:
        "Learn how applications store, organize, search and manage data using SQL and MongoDB.",

    lessons: [

        "Database Fundamentals",

        "Tables, Documents and Data Types",

        "SQL Basics and Queries",

        "MongoDB and Collections",

        "CRUD Operations",

        "Relationships, Indexes and Validation",

        "Connect Database with Node.js"

    ],

    overview: `
        <p>
            A <strong>database</strong> is an organized system used to store,
            manage and retrieve application data efficiently.
        </p>

        <br>

        <p>
            For example, when a student creates an account in a college
            application, the name, email, password and course information
            must be stored somewhere. A database handles that data.
        </p>

        <br>

        <p>
            In a full stack application, the basic flow is:
        </p>

        <br>

        <p>
            <strong>
                User → Frontend → Backend → Database → Backend → Frontend
            </strong>
        </p>

        <br>

        <p>
            In MERN applications, MongoDB is commonly used as the database,
            while Node.js and Express.js handle the backend logic.
        </p>
    `,

    concepts: [

        {
            icon: "fas fa-database",

            title: "Database",

            text:
                "A database stores application information in an organized and searchable form.",

            url:
                "https://www.mongodb.com/docs/manual/introduction/"
        },

        {
            icon: "fas fa-table",

            title: "Tables",

            text:
                "SQL databases organize structured data using tables, rows and columns.",

            url:
                "https://www.w3schools.com/sql/sql_intro.asp"
        },

        {
            icon: "fas fa-file-code",

            title: "Documents",

            text:
                "MongoDB stores data as flexible JSON-like documents inside collections.",

            url:
                "https://www.mongodb.com/docs/manual/core/document/"
        },

        {
            icon: "fas fa-magnifying-glass",

            title: "Queries",

            text:
                "Queries allow applications to search, filter and retrieve required data.",

            url:
                "https://www.w3schools.com/sql/sql_select.asp"
        },

        {
            icon: "fas fa-arrows-rotate",

            title: "CRUD",

            text:
                "CRUD represents Create, Read, Update and Delete database operations.",

            url:
                "https://www.mongodb.com/docs/manual/crud/"
        },

        {
            icon: "fas fa-bolt",

            title: "Indexes",

            text:
                "Indexes improve query performance by helping the database find data faster.",

            url:
                "https://www.mongodb.com/docs/manual/indexes/"
        }

    ],

    code: `// MongoDB Database Example
// Node.js + Mongoose

const mongoose = require("mongoose");

// 1. Connect to MongoDB
mongoose.connect(
    "mongodb://127.0.0.1:27017/studentDB"
)
.then(() => {
    console.log("MongoDB Connected");
})
.catch((error) => {
    console.log("Database Error:", error);
});

// 2. Create Schema
const studentSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    course: {
        type: String,
        required: true
    },

    age: {
        type: Number
    }

});

// 3. Create Model
const Student = mongoose.model(
    "Student",
    studentSchema
);

// 4. Create Student
async function createStudent() {

    const student = await Student.create({

        name: "Anitha",

        email: "anitha@gmail.com",

        course: "Full Stack",

        age: 20

    });

    console.log(student);
}

createStudent();`,

    steps: [

        "The user enters information through the frontend form.",

        "The frontend sends the data to the backend using an API request.",

        "The backend validates the received information.",

        "The backend communicates with the database using a driver or ODM such as Mongoose.",

        "The database stores, searches or modifies the requested data.",

        "The database sends the result back to the backend.",

        "The backend sends a response to the frontend and the UI displays the result."

    ],

    resources: [

        {
            icon: "fas fa-leaf",

            title: "MongoDB Documentation",

            text:
                "Official MongoDB documentation for databases, collections, documents and queries.",

            url:
                "https://www.mongodb.com/docs/"
        },

        {
            icon: "fas fa-table",

            title: "SQL Tutorial",

            text:
                "Beginner-friendly SQL tutorial covering SELECT, INSERT, UPDATE and DELETE.",

            url:
                "https://www.w3schools.com/sql/"
        },

        {
            icon: "fas fa-server",

            title: "Mongoose Guide",

            text:
                "Learn how Node.js applications connect MongoDB using schemas and models.",

            url:
                "https://mongoosejs.com/docs/guide.html"
        },

        {
            icon: "fas fa-bolt",

            title: "MongoDB CRUD",

            text:
                "Practice creating, reading, updating and deleting MongoDB documents.",

            url:
                "https://www.mongodb.com/docs/manual/crud/"
        },

        {
            icon: "fas fa-gauge-high",

            title: "MongoDB Indexes",

            text:
                "Understand how indexes improve database query performance.",

            url:
                "https://www.mongodb.com/docs/manual/indexes/"
        },

        {
            icon: "fas fa-diagram-project",

            title: "Database Design",

            text:
                "Learn the fundamentals of designing databases and organizing application data.",

            url:
                "https://www.mongodb.com/docs/manual/data-modeling/"
        }

    ],

    questions: [

        {
            q:
                "What is the main purpose of a database?",

            options: [
                "Design webpages",
                "Store and manage data",
                "Create animations",
                "Compile Java code"
            ],

            answer: 1
        },

        {
            q:
                "Which database is commonly used in the MERN stack?",

            options: [
                "MongoDB",
                "Oracle Forms",
                "MS Access",
                "SQLite only"
            ],

            answer: 0
        },

        {
            q:
                "What does CRUD stand for?",

            options: [
                "Create, Read, Update, Delete",
                "Connect, Run, Upload, Deploy",
                "Code, Route, User, Data",
                "Create, Run, Use, Debug"
            ],

            answer: 0
        },

        {
            q:
                "What is a collection in MongoDB?",

            options: [
                "A CSS file",
                "A group of MongoDB documents",
                "An HTML element",
                "A JavaScript function"
            ],

            answer: 1
        },

        {
            q:
                "Which MongoDB method is commonly used to retrieve documents?",

            options: [
                "find()",
                "createPage()",
                "selectHTML()",
                "getCSS()"
            ],

            answer: 0
        },

        {
            q:
                "Which operation adds a new document?",

            options: [
                "insertOne()",
                "deleteOne()",
                "find()",
                "updateOne()"
            ],

            answer: 0
        },

        {
            q:
                "What is the purpose of an index?",

            options: [
                "Make CSS colorful",
                "Improve query performance",
                "Create passwords",
                "Start the server"
            ],

            answer: 1
        },

        {
            q:
                "Which library is commonly used to work with MongoDB in Node.js?",

            options: [
                "Mongoose",
                "Bootstrap",
                "Font Awesome",
                "React Router"
            ],

            answer: 0
        },

        {
            q:
                "What is a schema?",

            options: [
                "A structure that defines data fields and rules",
                "A CSS animation",
                "A server port",
                "A browser extension"
            ],

            answer: 0
        },

        {
            q:
                "Which operation modifies an existing MongoDB document?",

            options: [
                "updateOne()",
                "insertOne()",
                "find()",
                "createServer()"
            ],

            answer: 0
        },

        {
            q:
                "Which operation removes a MongoDB document?",

            options: [
                "removePage()",
                "deleteOne()",
                "dropCSS()",
                "eraseHTML()"
            ],

            answer: 1
        },

        {
            q:
                "Where should a MongoDB connection string normally be stored in a real application?",

            options: [
                "Environment variables",
                "HTML heading",
                "Public CSS file",
                "Browser title"
            ],

            answer: 0
        }

    ],

    assignment: {

        title:
            "Build a Student Database",

        description:
            "Create a MongoDB-based student management system and connect it with a Node.js backend.",

        tasks: [

            "Install MongoDB or create a MongoDB Atlas database.",

            "Create a database named studentDB.",

            "Create a students collection.",

            "Create a student schema containing name, email, course and age.",

            "Create a POST API to insert a new student.",

            "Create a GET API to retrieve all students.",

            "Create a GET API to retrieve a student by ID.",

            "Create a PUT API to update student information.",

            "Create a DELETE API to remove a student.",

            "Add validation for required fields.",

            "Test every operation using Postman.",

            "Display the database records in a frontend page."

        ]

    }

};


/* =========================================================
   DOM ELEMENTS
   ========================================================= */

const progressKey =
    "databaseDevelopmentProgress";

const progressText =
    document.getElementById("progressText");

const progressBar =
    document.getElementById("progressBar");

const lessonList =
    document.getElementById("lessonList");

const lessonProgress =
    document.getElementById("lessonProgress");

const overviewContent =
    document.getElementById("overviewContent");

const conceptGrid =
    document.getElementById("conceptGrid");

const codeExample =
    document.getElementById("codeExample");

const resourcesGrid =
    document.getElementById("resourcesGrid");

const stepsContainer =
    document.getElementById("stepsContainer");

const quizContainer =
    document.getElementById("quizContainer");

const assignmentBox =
    document.getElementById("assignmentBox");

const quizProgressBar =
    document.getElementById("quizProgressBar");

const sidebarProgressText =
    document.getElementById(
        "sidebarProgressText"
    );


/* =========================================================
   LOAD MODULE
   ========================================================= */

function loadModule() {

    const progress =
        Number(
            localStorage.getItem(progressKey)
        ) || 0;

    updateProgressUI(progress);

    overviewContent.innerHTML =
        databaseModule.overview;

    codeExample.textContent =
        databaseModule.code;


    /* -----------------------------------------------------
       LESSONS
       ----------------------------------------------------- */

    lessonList.innerHTML = "";

    databaseModule.lessons.forEach(
        (lesson, index) => {

            const item =
                document.createElement("button");

            item.className =
                "lesson-item";

            item.type = "button";

            item.innerHTML = `
                <span>
                    ${String(index + 1).padStart(2, "0")}
                </span>

                <strong>
                    ${lesson}
                </strong>
            `;

            item.addEventListener(
                "click",
                () => {

                    document
                        .querySelectorAll(".lesson-item")
                        .forEach(
                            lessonItem => {
                                lessonItem.classList.remove(
                                    "active"
                                );
                            }
                        );

                    item.classList.add(
                        "active",
                        "completed"
                    );

                    lessonProgress.textContent =
                        `${String(index + 1).padStart(2, "0")} / ${String(databaseModule.lessons.length).padStart(2, "0")}`;

                    const sections =
                        document.querySelectorAll(
                            ".content-section"
                        );

                    if (sections[index]) {

                        sections[index].scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });

                    }

                    animateLessonClick(item);
                }
            );

            lessonList.appendChild(item);
        }
    );

    if (lessonList.firstElementChild) {

        lessonList
            .firstElementChild
            .classList.add("active");

    }


    /* -----------------------------------------------------
       CONCEPTS
       ----------------------------------------------------- */

    conceptGrid.innerHTML =
        databaseModule.concepts
            .map(
                concept => `

                <a
                    class="concept-card"
                    href="${concept.url}"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open ${concept.title} notes"
                >

                    <i class="${concept.icon}"></i>

                    <h3>
                        ${concept.title}
                    </h3>

                    <p>
                        ${concept.text}
                    </p>

                    <span class="concept-link">

                        <i class="fas fa-arrow-up-right-from-square"></i>

                        Open Notes

                    </span>

                </a>

            `
            )
            .join("");


    /* -----------------------------------------------------
       STEPS
       ----------------------------------------------------- */

    stepsContainer.innerHTML =
        databaseModule.steps
            .map(
                (step, index) => `

                <div
                    class="step database-step"
                    style="--step-index:${index}"
                >

                    <span>
                        ${index + 1}
                    </span>

                    <div>

                        <strong>
                            Step ${index + 1}
                        </strong>

                        <p>
                            ${step}
                        </p>

                    </div>

                </div>

            `
            )
            .join("");


    /* -----------------------------------------------------
       RESOURCES
       ----------------------------------------------------- */

    resourcesGrid.innerHTML =
        databaseModule.resources
            .map(
                resource => `

                <article
                    class="resource-card"
                >

                    <i class="${resource.icon}"></i>

                    <h3>
                        ${resource.title}
                    </h3>

                    <p>
                        ${resource.text}
                    </p>

                    <button
                        class="resource-btn"
                        type="button"
                    >

                        <i class="fas fa-book-open"></i>

                        Learn Online

                        <i class="fas fa-arrow-right"></i>

                    </button>

                </article>

            `
            )
            .join("");


    /* -----------------------------------------------------
       RESOURCE BUTTON EVENTS
       ----------------------------------------------------- */

    resourcesGrid
        .querySelectorAll(".resource-btn")
        .forEach(
            (button, index) => {

                button.addEventListener(
                    "click",
                    () => {

                        window.open(
                            databaseModule
                                .resources[index]
                                .url,

                            "_blank",

                            "noopener,noreferrer"
                        );

                    }
                );

            }
        );


    /* -----------------------------------------------------
       QUIZ
       ----------------------------------------------------- */

    renderQuiz();


    /* -----------------------------------------------------
       ASSIGNMENT
       ----------------------------------------------------- */

    assignmentBox.innerHTML = `

        <h3>
            ${databaseModule.assignment.title}
        </h3>

        <p>
            ${databaseModule.assignment.description}
        </p>

        <ul>

            ${databaseModule.assignment.tasks
                .map(
                    task => `
                        <li>
                            ${task}
                        </li>
                    `
                )
                .join("")}

        </ul>

    `;

}


/* =========================================================
   QUIZ
   ========================================================= */

function renderQuiz() {

    quizContainer.innerHTML =
        databaseModule.questions
            .map(
                (question, index) => `

                <div
                    class="quiz-question"
                    data-question="${index}"
                >

                    <h3>
                        ${index + 1}.
                        ${question.q}
                    </h3>

                    ${question.options
                        .map(
                            (option, optionIndex) => `

                            <label
                                class="option"
                            >

                                <input
                                    type="radio"
                                    name="question${index}"
                                    value="${optionIndex}"
                                >

                                <span>
                                    ${option}
                                </span>

                            </label>

                        `
                        )
                        .join("")}

                </div>

            `
            )
            .join("");


    quizContainer
        .querySelectorAll(
            'input[type="radio"]'
        )
        .forEach(
            input => {

                input.addEventListener(
                    "change",
                    updateQuizProgress
                );

            }
        );

}


/* =========================================================
   QUIZ PROGRESS
   ========================================================= */

function updateQuizProgress() {

    const answered =
        databaseModule.questions
            .filter(
                (_, index) =>
                    document.querySelector(
                        `input[name="question${index}"]:checked`
                    )
            )
            .length;

    const percentage =
        Math.round(
            (answered /
                databaseModule.questions.length) *
                100
        );

    if (quizProgressBar) {

        quizProgressBar.style.width =
            `${percentage}%`;

    }

}


/* =========================================================
   SUBMIT QUIZ
   ========================================================= */

function submitQuiz() {

    let score = 0;

    databaseModule.questions.forEach(
        (question, index) => {

            const answer =
                document.querySelector(
                    `input[name="question${index}"]:checked`
                );

            if (
                answer &&
                Number(answer.value) ===
                    question.answer
            ) {

                score++;

            }

        }
    );


    const total =
        databaseModule.questions.length;

    const percentage =
        Math.round(
            (score / total) * 100
        );


    let message = "";

    if (percentage >= 90) {

        message =
            "Excellent! Your database fundamentals are strong.";

    } else if (percentage >= 70) {

        message =
            "Good job! You are ready to continue learning.";

    } else if (percentage >= 50) {

        message =
            "Not bad, but revise CRUD, MongoDB and database basics.";

    } else {

        message =
            "You need more practice. Review the lessons and try again.";

    }


    document.getElementById(
        "quizResult"
    ).innerHTML = `

        <div class="quiz-result-card">

            <div class="result-icon">
                <i class="fas fa-database"></i>
            </div>

            <div>

                <strong>
                    ${score}/${total}
                </strong>

                <span>
                    ${percentage}% Score
                </span>

                <p>
                    ${message}
                </p>

            </div>

        </div>

    `;


    if (percentage >= 70) {

        setProgress(
            Math.max(
                Number(
                    localStorage.getItem(
                        progressKey
                    )
                ) || 0,

                70
            )
        );

    }


    document
        .querySelectorAll(".quiz-question")
        .forEach(
            question => {

                question.classList.add(
                    "quiz-reviewed"
                );

            }
        );

}


/* =========================================================
   COPY CODE
   ========================================================= */

function copyCode() {

    navigator.clipboard
        .writeText(
            databaseModule.code
        )
        .then(
            () => {

                const button =
                    document.querySelector(
                        ".code-header button"
                    );

                if (!button) return;

                const original =
                    button.innerHTML;

                button.innerHTML = `
                    <i class="fas fa-check"></i>
                    Copied
                `;

                setTimeout(
                    () => {

                        button.innerHTML =
                            original;

                    },

                    1600
                );

            }
        )
        .catch(
            () => {

                alert(
                    "Unable to copy code. Please copy it manually."
                );

            }
        );

}


/* =========================================================
   QUERY PLAYGROUND
   ========================================================= */

function runQuery() {

    const input =
        document.getElementById(
            "queryInput"
        );

    const output =
        document.getElementById(
            "queryOutput"
        );

    const query =
        input.value.trim();


    if (!query) {

        output.innerHTML = `
            <div class="query-error">
                <i class="fas fa-circle-exclamation"></i>
                Please enter a database query.
            </div>
        `;

        return;
    }


    output.innerHTML = `
        <div class="query-loading">

            <i class="fas fa-spinner fa-spin"></i>

            Executing query...

        </div>
    `;


    setTimeout(
        () => {

            const lower =
                query.toLowerCase();

            let result;


            /* ---------------------------------------------
               FIND QUERY
               --------------------------------------------- */

            if (
                lower.includes(".find")
            ) {

                result = {

                    operation: "READ",

                    matchedDocuments: 3,

                    data: [

                        {
                            _id: "STU001",
                            name: "Anitha",
                            course: "Full Stack",
                            age: 20
                        },

                        {
                            _id: "STU002",
                            name: "Priya",
                            course: "Full Stack",
                            age: 21
                        },

                        {
                            _id: "STU003",
                            name: "Kavin",
                            course: "Full Stack",
                            age: 20
                        }

                    ]

                };

            }


            /* ---------------------------------------------
               INSERT QUERY
               --------------------------------------------- */

            else if (
                lower.includes("insert")
            ) {

                result = {

                    operation: "CREATE",

                    acknowledged: true,

                    insertedId:
                        "STU" +
                        Math.floor(
                            Math.random() *
                            900
                        ) +
                        100

                };

            }


            /* ---------------------------------------------
               UPDATE QUERY
               --------------------------------------------- */

            else if (
                lower.includes("update")
            ) {

                result = {

                    operation: "UPDATE",

                    acknowledged: true,

                    matchedCount: 1,

                    modifiedCount: 1

                };

            }


            /* ---------------------------------------------
               DELETE QUERY
               --------------------------------------------- */

            else if (
                lower.includes("delete")
            ) {

                result = {

                    operation: "DELETE",

                    acknowledged: true,

                    deletedCount: 1

                };

            }


            /* ---------------------------------------------
               UNKNOWN QUERY
               --------------------------------------------- */

            else {

                result = {

                    message:
                        "Query recognized. Try find(), insertOne(), updateOne() or deleteOne()."

                };

            }


            output.innerHTML = `

                <div class="query-success">

                    <div class="query-success-title">

                        <i class="fas fa-check-circle"></i>

                        Query executed successfully

                    </div>

                    <pre>${JSON.stringify(
                        result,
                        null,
                        4
                    )}</pre>

                </div>

            `;

        },

        850
    );

}


/* =========================================================
   PROGRESS
   ========================================================= */

function setProgress(value) {

    value =
        Math.max(
            0,
            Math.min(
                100,
                value
            )
        );

    localStorage.setItem(
        progressKey,
        value
    );

    updateProgressUI(value);

}


function updateProgressUI(value) {

    progressText.textContent =
        `${value}%`;

    progressBar.style.width =
        `${value}%`;

    if (sidebarProgressText) {

        if (value === 100) {

            sidebarProgressText.textContent =
                "Module completed ✓";

        } else if (value >= 70) {

            sidebarProgressText.textContent =
                "Almost completed";

        } else if (value >= 30) {

            sidebarProgressText.textContent =
                "Good progress";

        } else {

            sidebarProgressText.textContent =
                "Keep learning";

        }

    }

}


/* =========================================================
   COMPLETE MODULE
   ========================================================= */

function completeLearning() {

    setProgress(100);

    const button =
        document.getElementById(
            "completeBtn"
        );

    button.innerHTML = `
        <i class="fas fa-check"></i>
        Completed
    `;

    button.classList.add(
        "completed-button"
    );


    createCompletionParticles();

}


/* =========================================================
   LESSON CLICK ANIMATION
   ========================================================= */

function animateLessonClick(item) {

    item.animate(

        [
            {
                transform:
                    "translateX(0) scale(1)"
            },

            {
                transform:
                    "translateX(8px) scale(1.03)"
            },

            {
                transform:
                    "translateX(0) scale(1)"
            }
        ],

        {
            duration: 450,

            easing:
                "cubic-bezier(.2,.8,.2,1)"
        }

    );

}


/* =========================================================
   COMPLETION PARTICLES
   ========================================================= */

function createCompletionParticles() {

    for (
        let index = 0;
        index < 18;
        index++
    ) {

        const particle =
            document.createElement(
                "div"
            );

        particle.className =
            "completion-particle";

        particle.style.left =
            `${50 + (Math.random() - .5) * 30}%`;

        particle.style.top =
            `${50 + (Math.random() - .5) * 20}%`;

        particle.style.setProperty(
            "--particle-x",
            `${(Math.random() - .5) * 300}px`
        );

        particle.style.setProperty(
            "--particle-y",
            `${(Math.random() - .5) * 250}px`
        );

        document.body.appendChild(
            particle
        );

        setTimeout(
            () => particle.remove(),
            1400
        );

    }

}


/* =========================================================
   NAVIGATION
   ========================================================= */

function goPrevious() {

    window.location.href =
        "api-development.html";

}


function goNext() {

    window.location.href =
        "fullstack.html";

}


/* =========================================================
   DATABASE PARTICLES
   ========================================================= */

function createDatabaseParticles() {

    const canvas =
        document.getElementById(
            "databaseParticles"
        );

    if (!canvas) return;

    const context =
        canvas.getContext("2d");

    const particles = [];

    const pointer = {

        x: -1000,

        y: -1000

    };


    function resize() {

        canvas.width =
            window.innerWidth;

        canvas.height =
            window.innerHeight;

    }


    function seed() {

        particles.length = 0;

        const count =
            Math.min(
                150,
                Math.floor(
                    window.innerWidth / 8
                )
            );


        for (
            let index = 0;
            index < count;
            index++
        ) {

            particles.push({

                x:
                    Math.random() *
                    canvas.width,

                y:
                    Math.random() *
                    canvas.height,

                vx:
                    (Math.random() - .5) *
                    .5,

                vy:
                    (Math.random() - .5) *
                    .5,

                radius:
                    Math.random() *
                    1.8 +
                    .5

            });

        }

    }


    function animate() {

        context.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );


        particles.forEach(
            particle => {

                const dx =
                    particle.x -
                    pointer.x;

                const dy =
                    particle.y -
                    pointer.y;

                const distance =
                    Math.sqrt(
                        dx * dx +
                        dy * dy
                    );


                if (distance < 150) {

                    particle.x +=
                        (dx /
                            Math.max(
                                distance,
                                1
                            )) *
                        .7;

                    particle.y +=
                        (dy /
                            Math.max(
                                distance,
                                1
                            )) *
                        .7;

                }


                particle.x +=
                    particle.vx;

                particle.y +=
                    particle.vy;


                if (
                    particle.x < 0 ||
                    particle.x >
                        canvas.width
                ) {

                    particle.vx *= -1;

                }


                if (
                    particle.y < 0 ||
                    particle.y >
                        canvas.height
                ) {

                    particle.vy *= -1;

                }


                context.beginPath();

                context.arc(
                    particle.x,
                    particle.y,
                    particle.radius,
                    0,
                    Math.PI * 2
                );

                context.fillStyle =
                    "rgba(34, 197, 94, .55)";

                context.fill();

            }
        );


        particles.forEach(
            (first, firstIndex) => {

                particles
                    .slice(
                        firstIndex + 1
                    )
                    .forEach(
                        second => {

                            const dx =
                                first.x -
                                second.x;

                            const dy =
                                first.y -
                                second.y;

                            const distance =
                                Math.sqrt(
                                    dx * dx +
                                    dy * dy
                                );


                            if (
                                distance < 105
                            ) {

                                context.strokeStyle =
                                    `rgba(34, 211, 238, ${0.15 - distance / 900})`;

                                context.beginPath();

                                context.moveTo(
                                    first.x,
                                    first.y
                                );

                                context.lineTo(
                                    second.x,
                                    second.y
                                );

                                context.stroke();

                            }

                        }
                    );

            }
        );


        requestAnimationFrame(
            animate
        );

    }


    resize();

    seed();

    animate();


    window.addEventListener(
        "resize",
        () => {

            resize();

            seed();

        }
    );


    window.addEventListener(
        "mousemove",
        event => {

            pointer.x =
                event.clientX;

            pointer.y =
                event.clientY;

        }
    );


    window.addEventListener(
        "mouseout",
        () => {

            pointer.x = -1000;

            pointer.y = -1000;

        }
    );

}


/* =========================================================
   SCROLL REVEAL
   ========================================================= */

const databaseObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(
                entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.style.opacity =
                            "1";

                        entry.target.style.transform =
                            "translateY(0)";

                        entry.target.classList.add(
                            "revealed"
                        );

                    }

                }
            );

        },

        {
            threshold: .12
        }

    );


document
    .querySelectorAll(".reveal")
    .forEach(
        section => {

            section.style.opacity =
                "0";

            section.style.transform =
                "translateY(35px)";

            section.style.transition =
                "opacity .8s ease, transform .8s ease";

            databaseObserver.observe(
                section
            );

        }
    );


/* =========================================================
   INITIALIZE
   ========================================================= */

loadModule();

createDatabaseParticles();