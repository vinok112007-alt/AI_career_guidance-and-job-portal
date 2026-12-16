/* =========================================================
   AUTHENTICATION & SECURITY
   JAVASCRIPT
========================================================= */


/* =========================================================
   LESSON DATA
========================================================= */

const securityLessons = [

    {
        title: "Authentication Basics",
        time: "45 min",
        description:
            "Understand authentication, identity and login systems."
    },

    {
        title: "JWT Authentication",
        time: "60 min",
        description:
            "Learn JSON Web Tokens and token-based authentication."
    },

    {
        title: "Authorization & RBAC",
        time: "55 min",
        description:
            "Understand roles, permissions and access control."
    },

    {
        title: "Passwords & Sessions",
        time: "50 min",
        description:
            "Learn password hashing, cookies and sessions."
    },

    {
        title: "Web Security",
        time: "65 min",
        description:
            "Learn common web attacks and security protection."
    },

    {
        title: "CORS, CSRF & XSS",
        time: "55 min",
        description:
            "Understand important browser security concepts."
    },

    {
        title: "Secure APIs",
        time: "60 min",
        description:
            "Apply security techniques to real-world APIs."
    }

];


/* =========================================================
   OVERVIEW
========================================================= */

const securityOverview = `
    <p>
        <strong>Authentication</strong> is the process of verifying
        who a user is. For example, when a student enters an email
        and password, the application verifies the credentials
        before allowing access.
    </p>

    <p>
        <strong>Authorization</strong> determines what an authenticated
        user is allowed to do. A normal student may view their profile,
        while an administrator may manage all users.
    </p>

    <p>
        In Full Stack Development, security is important because
        applications handle passwords, personal information,
        payment information and other sensitive data.
    </p>

    <div class="note-highlight">
        <strong>Simple Flow:</strong>
        Register → Login → Verify Credentials → Generate Token →
        Access Protected API → Check Permission
    </div>
`;


/* =========================================================
   CONCEPT DATA
========================================================= */

const securityConcepts = [

    {
        title: "Authentication",
        icon: "fa-user-check",
        description:
            "The process of verifying the identity of a user.",
        notes: `
            <h3>What is Authentication?</h3>

            <p>
                Authentication means checking whether a user is
                really the person they claim to be.
            </p>

            <h3>Common Authentication Methods</h3>

            <ul>
                <li>Email and password</li>
                <li>OTP authentication</li>
                <li>JWT authentication</li>
                <li>OAuth login</li>
                <li>Biometric authentication</li>
            </ul>

            <h3>Example</h3>

            <p>
                A student enters email and password. The backend
                verifies the credentials and allows the student
                to access the dashboard.
            </p>

            <div class="note-highlight">
                Authentication answers:
                <strong>"Who are you?"</strong>
            </div>
        `
    },


    {
        title: "JWT",
        icon: "fa-key",
        description:
            "A signed token used to identify authenticated users.",
        notes: `
            <h3>What is JWT?</h3>

            <p>
                JWT stands for JSON Web Token. It is commonly used
                in modern REST APIs for authentication.
            </p>

            <h3>JWT Structure</h3>

            <p>
                A JWT contains three main parts:
            </p>

            <ul>
                <li>Header</li>
                <li>Payload</li>
                <li>Signature</li>
            </ul>

            <h3>JWT Flow</h3>

            <ol>
                <li>User logs in.</li>
                <li>Backend verifies credentials.</li>
                <li>Backend creates JWT.</li>
                <li>Client stores the token safely.</li>
                <li>Client sends token with protected requests.</li>
                <li>Backend verifies the token.</li>
            </ol>

            <div class="note-highlight">
                JWT is normally sent using the
                <strong>Authorization: Bearer token</strong>
                header.
            </div>
        `
    },


    {
        title: "Authorization",
        icon: "fa-user-shield",
        description:
            "Controls what an authenticated user is allowed to access.",
        notes: `
            <h3>Authentication vs Authorization</h3>

            <p>
                Authentication verifies identity.
                Authorization controls permissions.
            </p>

            <h3>Example</h3>

            <ul>
                <li>Student → View own profile</li>
                <li>Teacher → Manage student records</li>
                <li>Admin → Manage users and system settings</li>
            </ul>

            <h3>Role-Based Access Control</h3>

            <p>
                RBAC means Role-Based Access Control.
                Instead of assigning every permission separately,
                permissions are grouped into roles.
            </p>

            <div class="note-highlight">
                Authorization answers:
                <strong>"What are you allowed to do?"</strong>
            </div>
        `
    },


    {
        title: "Password Hashing",
        icon: "fa-lock",
        description:
            "Protects passwords by storing hashes instead of plain text.",
        notes: `
            <h3>Why Hash Passwords?</h3>

            <p>
                Passwords should never be stored directly in a
                database as plain text.
            </p>

            <h3>Hashing</h3>

            <p>
                A hashing algorithm converts a password into a
                fixed representation called a hash.
            </p>

            <h3>bcrypt</h3>

            <p>
                bcrypt is commonly used in Node.js applications
                to hash passwords and compare login passwords.
            </p>

            <h3>Important Rule</h3>

            <div class="note-highlight">
                Never store:
                <strong>password = "mypassword123"</strong>
                directly in the database.
            </div>
        `
    },


    {
        title: "Cookies & Sessions",
        icon: "fa-cookie-bite",
        description:
            "Browser mechanisms commonly used for maintaining login state.",
        notes: `
            <h3>Cookies</h3>

            <p>
                Cookies are small pieces of data stored by the
                browser and sent with matching requests.
            </p>

            <h3>Sessions</h3>

            <p>
                A session allows the server to maintain information
                about a logged-in user across multiple requests.
            </p>

            <h3>Security Options</h3>

            <ul>
                <li>HttpOnly</li>
                <li>Secure</li>
                <li>SameSite</li>
                <li>Short session lifetime</li>
            </ul>

            <div class="note-highlight">
                HttpOnly cookies help prevent JavaScript from directly
                reading the cookie value.
            </div>
        `
    },


    {
        title: "XSS & CSRF",
        icon: "fa-bug-slash",
        description:
            "Two important web security threats developers must understand.",
        notes: `
            <h3>XSS — Cross-Site Scripting</h3>

            <p>
                XSS occurs when an attacker manages to inject
                malicious script content into a web page.
            </p>

            <h4>Protection</h4>

            <ul>
                <li>Escape user-generated content</li>
                <li>Validate input</li>
                <li>Use Content Security Policy</li>
                <li>Avoid unsafe HTML injection</li>
            </ul>

            <h3>CSRF — Cross-Site Request Forgery</h3>

            <p>
                CSRF tricks a user's browser into sending an unwanted
                authenticated request.
            </p>

            <h4>Protection</h4>

            <ul>
                <li>CSRF tokens</li>
                <li>SameSite cookies</li>
                <li>Origin validation</li>
            </ul>
        `
    },


    {
        title: "CORS",
        icon: "fa-globe",
        description:
            "Controls which origins can access resources from a server.",
        notes: `
            <h3>What is CORS?</h3>

            <p>
                CORS stands for Cross-Origin Resource Sharing.
                Browsers use it to control cross-origin requests.
            </p>

            <h3>Example</h3>

            <p>
                Suppose your frontend runs on:
            </p>

            <div class="note-highlight">
                http://localhost:5173
            </div>

            <p>
                and your backend runs on:
            </p>

            <div class="note-highlight">
                http://localhost:5000
            </div>

            <p>
                The backend can configure CORS to allow requests
                from the frontend origin.
            </p>
        `
    },


    {
        title: "API Security",
        icon: "fa-shield-halved",
        description:
            "Protect REST APIs against unauthorized and malicious requests.",
        notes: `
            <h3>Important API Security Practices</h3>

            <ul>
                <li>Validate user input</li>
                <li>Authenticate protected routes</li>
                <li>Check authorization</li>
                <li>Hash passwords</li>
                <li>Use HTTPS</li>
                <li>Use environment variables</li>
                <li>Apply rate limiting</li>
                <li>Return safe error messages</li>
                <li>Keep dependencies updated</li>
            </ul>

            <h3>Example</h3>

            <p>
                A profile API should not return data simply because
                someone knows the URL. The API should verify the
                user's authentication and permissions first.
            </p>

            <div class="note-highlight">
                Secure API =
                Authentication + Authorization + Validation +
                Safe Data Handling
            </div>
        `
    }

];


/* =========================================================
   RESOURCE DATA
========================================================= */

const securityResources = [

    {
        title: "MDN Web Security",
        type: "WEB DOCUMENTATION",
        icon: "fa-brands fa-firefox-browser",
        description:
            "Learn browser security, HTTP, cookies, CORS and web platform security.",
        url:
            "https://developer.mozilla.org/en-US/docs/Web/Security"
    },


    {
        title: "JWT Introduction",
        type: "ONLINE NOTES",
        icon: "fa-key",
        description:
            "Understand JWT structure, claims, signing and token-based authentication.",
        url:
            "https://jwt.io/introduction"
    },


    {
        title: "OWASP Top 10",
        type: "SECURITY NOTES",
        icon: "fa-shield-halved",
        description:
            "Study the most important web application security risks.",
        url:
            "https://owasp.org/www-project-top-ten/"
    },


    {
        title: "Express Security",
        type: "NODE.JS DOCUMENTATION",
        icon: "fa-node-js",
        description:
            "Learn recommended security practices for Express applications.",
        url:
            "https://expressjs.com/en/advanced/best-practice-security.html"
    },


    {
        title: "MDN HTTP Authentication",
        type: "ONLINE GUIDE",
        icon: "fa-globe",
        description:
            "Understand authentication mechanisms used by HTTP applications.",
        url:
            "https://developer.mozilla.org/en-US/docs/Web/HTTP/Authentication"
    },


    {
        title: "OWASP Authentication",
        type: "SECURITY GUIDE",
        icon: "fa-user-lock",
        description:
            "Study secure authentication concepts and common implementation mistakes.",
        url:
            "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html"
    }

];


/* =========================================================
   AUTHENTICATION FLOW STEPS
========================================================= */

const securitySteps = [

    {
        title: "User Registration",
        description:
            "The user enters registration details. The backend validates the input and securely hashes the password before storing the user."
    },

    {
        title: "User Login",
        description:
            "The user sends email and password. The backend finds the account and compares the entered password with the stored hash."
    },

    {
        title: "JWT Creation",
        description:
            "After successful login, the backend creates a signed JWT containing information such as the user ID and role."
    },

    {
        title: "Protected Request",
        description:
            "The frontend sends the JWT with requests to protected APIs, commonly through the Authorization Bearer header."
    },

    {
        title: "Token Verification",
        description:
            "The backend verifies the JWT signature and checks whether the token is valid and not expired."
    },

    {
        title: "Authorization Check",
        description:
            "The backend checks the user's role or permissions before allowing access to restricted operations."
    }

];


/* =========================================================
   QUIZ DATA
========================================================= */

const securityQuiz = [

    {
        question:
            "1. What does authentication verify?",
        options: [
            "What a user can do",
            "Who the user is",
            "Database size",
            "API speed"
        ],
        answer: 1
    },


    {
        question:
            "2. What does JWT stand for?",
        options: [
            "Java Web Token",
            "JSON Web Token",
            "JavaScript Web Transfer",
            "JSON Website Tool"
        ],
        answer: 1
    },


    {
        question:
            "3. What does authorization control?",
        options: [
            "User identity",
            "Password hashing",
            "User permissions",
            "Database connection"
        ],
        answer: 2
    },


    {
        question:
            "4. Why should passwords be hashed?",
        options: [
            "To make them shorter",
            "To protect stored passwords",
            "To increase internet speed",
            "To create database tables"
        ],
        answer: 1
    },


    {
        question:
            "5. Which library is commonly used for bcrypt hashing in Node.js?",
        options: [
            "bcryptjs",
            "express",
            "cors",
            "mongoose"
        ],
        answer: 0
    },


    {
        question:
            "6. What does CORS control?",
        options: [
            "Database indexes",
            "Cross-origin browser requests",
            "Password length",
            "JWT expiration only"
        ],
        answer: 1
    },


    {
        question:
            "7. What does XSS mean?",
        options: [
            "Cross-Site Scripting",
            "Cross Server Security",
            "XML Secure System",
            "External Script Server"
        ],
        answer: 0
    },


    {
        question:
            "8. What does RBAC mean?",
        options: [
            "Role-Based Access Control",
            "Request-Based API Control",
            "Remote Browser Access Code",
            "Role-Based Authentication Cookie"
        ],
        answer: 0
    },


    {
        question:
            "9. Which header is commonly used to send a JWT?",
        options: [
            "Content-Type",
            "Authorization",
            "Accept-Language",
            "Host"
        ],
        answer: 1
    },


    {
        question:
            "10. Which is a good API security practice?",
        options: [
            "Store plain passwords",
            "Expose secret keys",
            "Validate input",
            "Disable authentication"
        ],
        answer: 2
    }

];


/* =========================================================
   DOM ELEMENTS
========================================================= */

const lessonList =
    document.getElementById("lessonList");

const conceptGrid =
    document.getElementById("conceptGrid");

const stepsContainer =
    document.getElementById("stepsContainer");

const resourcesGrid =
    document.getElementById("resourcesGrid");

const quizContainer =
    document.getElementById("quizContainer");

const overviewContent =
    document.getElementById("overviewContent");

const notesModal =
    document.getElementById("notesModal");

const notesTitle =
    document.getElementById("notesTitle");

const notesContent =
    document.getElementById("notesContent");

const notesIcon =
    document.getElementById("notesIcon");

const toast =
    document.getElementById("securityToast");

const toastMessage =
    document.getElementById("toastMessage");


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    loadOverview();

    loadLessons();

    loadConcepts();

    loadSteps();

    loadResources();

    loadQuiz();

    initializeRevealAnimations();

    initializeParticles();

    updateProgress();

});


/* =========================================================
   OVERVIEW
========================================================= */

function loadOverview() {

    overviewContent.innerHTML =
        securityOverview;

}


/* =========================================================
   LESSONS
========================================================= */

function loadLessons() {

    const savedLessons =
        JSON.parse(
            localStorage.getItem(
                "securityCompletedLessons"
            )
        ) || [];

    lessonList.innerHTML = "";

    securityLessons.forEach(
        (lesson, index) => {

            const item =
                document.createElement("div");

            item.className =
                "lesson-item";

            if (index === 0) {
                item.classList.add("active");
            }

            if (savedLessons.includes(index)) {
                item.classList.add("completed");
            }

            item.innerHTML = `

                <div class="lesson-number">
                    ${String(index + 1).padStart(2, "0")}
                </div>

                <div class="lesson-info">

                    <strong>
                        ${lesson.title}
                    </strong>

                    <span>
                        ${lesson.time}
                    </span>

                </div>

                <i class="fa-solid fa-circle-check lesson-check"></i>

            `;


            item.addEventListener(
                "click",
                () => {

                    document
                        .querySelectorAll(".lesson-item")
                        .forEach(el =>
                            el.classList.remove("active")
                        );

                    item.classList.add("active");

                    markLessonCompleted(index);

                    showToast(
                        `${lesson.title} selected`
                    );

                    window.scrollTo({
                        top: 0,
                        behavior: "smooth"
                    });

                }
            );


            lessonList.appendChild(item);

        }
    );

}


/* =========================================================
   MARK LESSON
========================================================= */

function markLessonCompleted(index) {

    let completed =
        JSON.parse(
            localStorage.getItem(
                "securityCompletedLessons"
            )
        ) || [];

    if (!completed.includes(index)) {

        completed.push(index);

        localStorage.setItem(
            "securityCompletedLessons",
            JSON.stringify(completed)
        );

    }

    updateProgress();

}


/* =========================================================
   PROGRESS
========================================================= */

function updateProgress() {

    const completed =
        JSON.parse(
            localStorage.getItem(
                "securityCompletedLessons"
            )
        ) || [];

    const percentage =
        Math.round(
            (completed.length /
                securityLessons.length) *
            100
        );

    const progressFill =
        document.getElementById("progressFill");

    const progressText =
        document.getElementById("progressText");

    if (progressFill) {
        progressFill.style.width =
            percentage + "%";
    }

    if (progressText) {
        progressText.textContent =
            `${percentage}% Complete`;
    }

}


/* =========================================================
   CONCEPTS
========================================================= */

function loadConcepts() {

    conceptGrid.innerHTML = "";

    securityConcepts.forEach(
        (concept, index) => {

            const card =
                document.createElement("article");

            card.className =
                "security-concept-card";


            card.innerHTML = `

                <div class="concept-icon">

                    <i class="fa-solid ${concept.icon}"></i>

                </div>

                <h3>
                    ${concept.title}
                </h3>

                <p>
                    ${concept.description}
                </p>

                <button
                    class="open-notes-btn"
                    onclick="openNotes(${index})">

                    <i class="fa-solid fa-book-open"></i>

                    Open Notes

                </button>

            `;


            conceptGrid.appendChild(card);

        }
    );

}


/* =========================================================
   OPEN NOTES
========================================================= */

function openNotes(index) {

    const concept =
        securityConcepts[index];

    if (!concept) return;

    notesTitle.textContent =
        concept.title;

    notesContent.innerHTML =
        concept.notes;

    notesIcon.innerHTML =
        `<i class="fa-solid ${concept.icon}"></i>`;

    notesModal.classList.add("active");

    notesModal.setAttribute(
        "aria-hidden",
        "false"
    );

    document.body.style.overflow =
        "hidden";

}


/* =========================================================
   CLOSE NOTES
========================================================= */

function closeNotes() {

    notesModal.classList.remove("active");

    notesModal.setAttribute(
        "aria-hidden",
        "true"
    );

    document.body.style.overflow =
        "";

}


/* =========================================================
   ESCAPE KEY
========================================================= */

document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Escape" &&
            notesModal.classList.contains("active")
        ) {

            closeNotes();

        }

    }
);


/* =========================================================
   STEPS
========================================================= */

function loadSteps() {

    stepsContainer.innerHTML = "";

    securitySteps.forEach(
        (step, index) => {

            const element =
                document.createElement("div");

            element.className =
                "security-step";


            element.innerHTML = `

                <div class="step-number">

                    ${String(index + 1).padStart(2, "0")}

                </div>

                <div>

                    <h3>
                        ${step.title}
                    </h3>

                    <p>
                        ${step.description}
                    </p>

                </div>

            `;


            stepsContainer.appendChild(element);

        }
    );

}


/* =========================================================
   RESOURCES
========================================================= */

function loadResources() {

    resourcesGrid.innerHTML = "";

    securityResources.forEach(
        resource => {

            const box =
                document.createElement("article");

            box.className =
                "resource-box";


            box.innerHTML = `

                <div class="resource-top">

                    <div class="resource-icon">

                        <i class="${resource.icon.includes("fa-brands")
                            ? resource.icon
                            : "fa-solid " + resource.icon}">
                        </i>

                    </div>

                    <div>

                        <h3>
                            ${resource.title}
                        </h3>

                        <span class="resource-type">
                            ${resource.type}
                        </span>

                    </div>

                </div>


                <p>
                    ${resource.description}
                </p>


                <a
                    href="${resource.url}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="open-resource-btn">

                    <i class="fa-solid fa-arrow-up-right-from-square"></i>

                    Open Online Notes

                </a>

            `;


            resourcesGrid.appendChild(box);

        }
    );

}


/* =========================================================
   QUIZ
========================================================= */

function loadQuiz() {

    quizContainer.innerHTML = "";

    securityQuiz.forEach(
        (question, index) => {

            const questionElement =
                document.createElement("div");

            questionElement.className =
                "quiz-question";


            let optionsHTML = "";


            question.options.forEach(
                (option, optionIndex) => {

                    optionsHTML += `

                        <label class="quiz-option">

                            <input
                                type="radio"
                                name="question-${index}"
                                value="${optionIndex}">

                            <span>
                                ${option}
                            </span>

                        </label>

                    `;

                }
            );


            questionElement.innerHTML = `

                <h3>
                    ${question.question}
                </h3>

                <div class="quiz-options">

                    ${optionsHTML}

                </div>

            `;


            quizContainer.appendChild(
                questionElement
            );

        }
    );

}


/* =========================================================
   SUBMIT QUIZ
========================================================= */

function submitQuiz() {

    let score = 0;

    let answered = 0;


    securityQuiz.forEach(
        (question, index) => {

            const selected =
                document.querySelector(
                    `input[name="question-${index}"]:checked`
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

        }
    );


    if (answered < securityQuiz.length) {

        showToast(
            `Please answer all ${securityQuiz.length} questions`
        );

        return;

    }


    const percentage =
        Math.round(
            (score /
                securityQuiz.length) *
            100
        );


    const result =
        document.getElementById(
            "quizResult"
        );


    let message;


    if (percentage >= 80) {

        message =
            "Excellent! Your security fundamentals are strong.";

    } else if (percentage >= 60) {

        message =
            "Good job! Review a few concepts and try again.";

    } else {

        message =
            "Keep learning! Revisit the notes and try the test again.";

    }


    result.innerHTML = `

        <div class="quiz-result-card">

            <strong>
                ${score}/${securityQuiz.length}
            </strong>

            <div>
                Score: ${percentage}%
            </div>

            <p>
                ${message}
            </p>

        </div>

    `;


    result.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });


    showToast(
        `Test completed: ${score}/${securityQuiz.length}`
    );

}


/* =========================================================
   COPY CODE
========================================================= */

function copyCode() {

    const code =
        document.getElementById(
            "securityCode"
        ).innerText;


    navigator.clipboard
        .writeText(code)
        .then(() => {

            showToast(
                "Code copied successfully!"
            );

        })
        .catch(() => {

            showToast(
                "Unable to copy code"
            );

        });

}


/* =========================================================
   ASSIGNMENT
========================================================= */

function completeAssignment() {

    localStorage.setItem(
        "securityAssignmentCompleted",
        "true"
    );

    showToast(
        "Assignment marked as complete!"
    );

}


/* =========================================================
   COMPLETE MODULE
========================================================= */

function completeModule() {

    const completed =
        JSON.parse(
            localStorage.getItem(
                "securityCompletedLessons"
            )
        ) || [];


    if (
        completed.length <
        securityLessons.length
    ) {

        showToast(
            "Complete all 7 lessons first!"
        );

        return;

    }


    localStorage.setItem(
        "securityModuleCompleted",
        "true"
    );


    showToast(
        "🎉 Authentication & Security completed!"
    );


    createConfetti();

}


/* =========================================================
   TOAST
========================================================= */

let toastTimer;


function showToast(message) {

    toastMessage.textContent =
        message;

    toast.classList.add("show");


    clearTimeout(toastTimer);


    toastTimer =
        setTimeout(() => {

            toast.classList.remove("show");

        }, 3000);

}


/* =========================================================
   SCROLL REVEAL
========================================================= */

function initializeRevealAnimations() {

    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(
                    entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target
                                .classList
                                .add("visible");

                        }

                    }
                );

            },
            {
                threshold: 0.12
            }
        );


    document
        .querySelectorAll(".reveal")
        .forEach(
            element => observer.observe(element)
        );

}


/* =========================================================
   PARTICLES
========================================================= */

function initializeParticles() {

    const canvas =
        document.getElementById(
            "securityParticles"
        );


    const ctx =
        canvas.getContext("2d");


    let particles = [];


    function resizeCanvas() {

        canvas.width =
            window.innerWidth;

        canvas.height =
            window.innerHeight;

    }


    resizeCanvas();


    window.addEventListener(
        "resize",
        resizeCanvas
    );


    const particleCount =
        Math.min(
            75,
            Math.floor(
                window.innerWidth / 18
            )
        );


    for (
        let i = 0;
        i < particleCount;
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
                Math.random() * 1.7 + 0.5,

            speedX:
                (Math.random() - 0.5) *
                0.25,

            speedY:
                (Math.random() - 0.5) *
                0.25,

            alpha:
                Math.random() * 0.5 + 0.15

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
            particle => {

                particle.x +=
                    particle.speedX;

                particle.y +=
                    particle.speedY;


                if (
                    particle.x < 0 ||
                    particle.x > canvas.width
                ) {

                    particle.speedX *= -1;

                }


                if (
                    particle.y < 0 ||
                    particle.y > canvas.height
                ) {

                    particle.speedY *= -1;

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
                    `rgba(0,245,212,${particle.alpha})`;


                ctx.fill();

            }
        );


        connectParticles();

        requestAnimationFrame(
            animate
        );

    }


    function connectParticles() {

        for (
            let i = 0;
            i < particles.length;
            i++
        ) {

            for (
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


                if (distance < 120) {

                    const opacity =
                        0.09 *
                        (1 - distance / 120);


                    ctx.beginPath();

                    ctx.moveTo(
                        particles[i].x,
                        particles[i].y
                    );

                    ctx.lineTo(
                        particles[j].x,
                        particles[j].y
                    );


                    ctx.strokeStyle =
                        `rgba(0,245,212,${opacity})`;


                    ctx.lineWidth =
                        0.5;

                    ctx.stroke();

                }

            }

        }

    }


    animate();

}


/* =========================================================
   CONFETTI
========================================================= */

function createConfetti() {

    const pieces = 35;


    for (
        let i = 0;
        i < pieces;
        i++
    ) {

        const piece =
            document.createElement("span");


        piece.style.position =
            "fixed";

        piece.style.left =
            Math.random() * 100 + "%";

        piece.style.top =
            "-20px";

        piece.style.width =
            "8px";

        piece.style.height =
            "14px";

        piece.style.background =
            "hsl(" +
            Math.random() * 360 +
            ", 90%, 60%)";

        piece.style.zIndex =
            "10001";

        piece.style.borderRadius =
            "3px";

        piece.style.pointerEvents =
            "none";


        document.body.appendChild(
            piece
        );


        const duration =
            Math.random() * 1800 + 1200;


        piece.animate(
            [
                {
                    transform:
                        "translateY(0) rotate(0deg)",
                    opacity: 1
                },

                {
                    transform:
                        `translateY(${window.innerHeight + 100}px)
                         rotate(${Math.random() * 720}deg)`,
                    opacity: 0
                }
            ],
            {
                duration: duration,
                easing: "cubic-bezier(.2,.7,.3,1)"
            }
        );


        setTimeout(
            () => piece.remove(),
            duration
        );

    }

}


/* =========================================================
   MOUSE PARALLAX FOR FLOATING ICONS
========================================================= */

document.addEventListener(
    "mousemove",
    event => {

        const icons =
            document.querySelectorAll(
                ".float-icon"
            );


        const mouseX =
            event.clientX /
            window.innerWidth -
            0.5;


        const mouseY =
            event.clientY /
            window.innerHeight -
            0.5;


        icons.forEach(
            (icon, index) => {

                const strength =
                    (index + 1) * 3;


                icon.style.marginLeft =
                    `${mouseX * strength}px`;

                icon.style.marginTop =
                    `${mouseY * strength}px`;

            }
        );

    }
);