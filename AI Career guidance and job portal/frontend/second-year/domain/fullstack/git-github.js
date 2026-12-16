/* =========================================================
   GIT & GITHUB
   JAVASCRIPT
========================================================= */


/* =========================================================
   LESSON DATA
========================================================= */

const gitLessons = [

    {
        title: "Git Fundamentals",
        time: "45 min",
        description:
            "Understand Git, repositories, commits and version control."
    },

    {
        title: "Git Installation & Setup",
        time: "35 min",
        description:
            "Install Git and configure username, email and basic settings."
    },

    {
        title: "Git Commands",
        time: "60 min",
        description:
            "Learn init, clone, add, commit, status, log and other commands."
    },

    {
        title: "Git Branching",
        time: "55 min",
        description:
            "Create, switch, merge and manage Git branches."
    },

    {
        title: "GitHub Basics",
        time: "45 min",
        description:
            "Understand GitHub repositories, remote repositories and collaboration."
    },

    {
        title: "Push, Pull & Clone",
        time: "50 min",
        description:
            "Learn how local repositories communicate with GitHub."
    },

    {
        title: "Pull Requests & Collaboration",
        time: "65 min",
        description:
            "Learn pull requests, issues, forks and team collaboration."
    }

];


/* =========================================================
   OVERVIEW
========================================================= */

const gitOverview = `
    <p>
        <strong>Git</strong> is a distributed version control system
        used to track changes in source code. It allows developers
        to create commits, branches and restore previous versions.
    </p>

    <p>
        <strong>GitHub</strong> is a cloud platform where Git
        repositories can be hosted, shared and collaboratively
        developed by multiple developers.
    </p>

    <p>
        Git works mainly on your local computer, while GitHub
        provides remote hosting and collaboration features such as
        Pull Requests, Issues, Actions and repository management.
    </p>

    <div class="note-highlight">
        <strong>Simple Flow:</strong>
        Create Project → git init → git add → git commit →
        Create GitHub Repository → git remote add → git push
    </div>
`;


/* =========================================================
   CONCEPT DATA
========================================================= */

const gitConcepts = [

    {
        title: "What is Git?",
        icon: "fa-code-branch",
        description:
            "A distributed version control system used to track source code changes.",
        notes: `
            <h3>What is Git?</h3>

            <p>
                Git is a version control system that helps developers
                track changes made to files in a project.
            </p>

            <h3>Why use Git?</h3>

            <ul>
                <li>Track code changes</li>
                <li>Restore previous versions</li>
                <li>Work with branches</li>
                <li>Collaborate with developers</li>
                <li>Maintain project history</li>
            </ul>

            <h3>Important Terms</h3>

            <ul>
                <li>Repository</li>
                <li>Commit</li>
                <li>Branch</li>
                <li>Merge</li>
                <li>Remote</li>
            </ul>

            <div class="note-highlight">
                Git answers:
                <strong>"How can I track and manage changes in my project?"</strong>
            </div>
        `
    },


    {
        title: "Repository",
        icon: "fa-folder-tree",
        description:
            "A repository contains project files together with their version history.",
        notes: `
            <h3>What is a Repository?</h3>

            <p>
                A Git repository is a project directory that contains
                the files being tracked by Git and the project's history.
            </p>

            <h3>Local Repository</h3>

            <p>
                A repository stored on your own computer.
            </p>

            <h3>Remote Repository</h3>

            <p>
                A repository hosted on a remote service such as GitHub.
            </p>

            <h3>Create a Repository</h3>

            <pre class="notes-code">git init</pre>

            <p>
                The command initializes the current folder as a Git repository.
            </p>
        `
    },


    {
        title: "Commit",
        icon: "fa-code-commit",
        description:
            "A commit records a snapshot of changes in a Git repository.",
        notes: `
            <h3>What is a Commit?</h3>

            <p>
                A commit is a saved snapshot of changes in your
                Git repository.
            </p>

            <h3>Basic Flow</h3>

            <pre class="notes-code">git add .
git commit -m "Add login page"</pre>

            <p>
                The first command stages changes and the second command
                records them in the repository history.
            </p>

            <h3>Good Commit Messages</h3>

            <ul>
                <li>Add user registration</li>
                <li>Fix login validation</li>
                <li>Update dashboard UI</li>
                <li>Add GitHub integration</li>
            </ul>

            <div class="note-highlight">
                A commit should describe a meaningful change.
            </div>
        `
    },


    {
        title: "Branching",
        icon: "fa-code-fork",
        description:
            "Branches allow developers to work on features independently.",
        notes: `
            <h3>What is a Branch?</h3>

            <p>
                A branch is an independent line of development.
                Developers can create branches without directly
                changing the main branch.
            </p>

            <h3>Create a Branch</h3>

            <pre class="notes-code">git branch feature-login</pre>

            <h3>Switch Branch</h3>

            <pre class="notes-code">git switch feature-login</pre>

            <h3>Create and Switch</h3>

            <pre class="notes-code">git switch -c feature-login</pre>

            <h3>Why Branch?</h3>

            <ul>
                <li>Develop features separately</li>
                <li>Fix bugs safely</li>
                <li>Work with multiple developers</li>
                <li>Keep main branch stable</li>
            </ul>
        `
    },


    {
        title: "GitHub Repository",
        icon: "fa-brands fa-github",
        description:
            "A remote repository hosted on GitHub for storage and collaboration.",
        notes: `
            <h3>What is GitHub?</h3>

            <p>
                GitHub is a platform for hosting Git repositories
                and collaborating on software projects.
            </p>

            <h3>GitHub Features</h3>

            <ul>
                <li>Remote repositories</li>
                <li>Pull Requests</li>
                <li>Issues</li>
                <li>Forks</li>
                <li>Actions</li>
                <li>Code review</li>
                <li>Project collaboration</li>
            </ul>

            <div class="note-highlight">
                Git = Version Control<br>
                GitHub = Hosting + Collaboration Platform
            </div>
        `
    },


    {
        title: "Push & Pull",
        icon: "fa-cloud-arrow-up",
        description:
            "Push sends local commits to a remote repository and pull gets remote changes.",
        notes: `
            <h3>Git Push</h3>

            <p>
                Push uploads local commits to a remote repository.
            </p>

            <pre class="notes-code">git push origin main</pre>

            <h3>Git Pull</h3>

            <p>
                Pull fetches changes from the remote repository and
                integrates them into the current branch.
            </p>

            <pre class="notes-code">git pull origin main</pre>

            <h3>Clone</h3>

            <p>
                Clone creates a local copy of an existing remote repository.
            </p>

            <pre class="notes-code">git clone https://github.com/user/project.git</pre>
        `
    },


    {
        title: "Pull Request",
        icon: "fa-code-pull-request",
        description:
            "A Pull Request proposes changes from one branch to another.",
        notes: `
            <h3>What is a Pull Request?</h3>

            <p>
                A Pull Request is a GitHub feature used to propose
                changes and request code review before merging them.
            </p>

            <h3>Typical Workflow</h3>

            <ol>
                <li>Create a feature branch</li>
                <li>Develop the feature</li>
                <li>Commit the changes</li>
                <li>Push the branch to GitHub</li>
                <li>Create a Pull Request</li>
                <li>Review the code</li>
                <li>Merge the Pull Request</li>
            </ol>

            <div class="note-highlight">
                Pull Request = Proposal to merge code changes
            </div>
        `
    },


    {
        title: "Git Merge",
        icon: "fa-code-merge",
        description:
            "Merge combines changes from one branch into another branch.",
        notes: `
            <h3>What is Merge?</h3>

            <p>
                Git merge combines the history and changes of another
                branch into the current branch.
            </p>

            <pre class="notes-code">git switch main
git merge feature-login</pre>

            <h3>Merge Conflict</h3>

            <p>
                A conflict can happen when Git cannot automatically
                determine which version of a change should be kept.
            </p>

            <h3>Basic Conflict Process</h3>

            <ol>
                <li>Open the conflicting file</li>
                <li>Review the conflict markers</li>
                <li>Choose the correct content</li>
                <li>Save the file</li>
                <li>Stage the file</li>
                <li>Commit the resolution</li>
            </ol>
        `
    }

];


/* =========================================================
   GIT COMMAND DATA
========================================================= */

const gitCommands = [

    {
        command: "git init",
        purpose: "Initialize a new Git repository."
    },

    {
        command: "git status",
        purpose: "Show the current state of tracked and untracked files."
    },

    {
        command: "git add .",
        purpose: "Stage all changed files."
    },

    {
        command: 'git commit -m "message"',
        purpose: "Create a commit with a message."
    },

    {
        command: "git log",
        purpose: "View commit history."
    },

    {
        command: "git branch",
        purpose: "List existing branches."
    },

    {
        command: "git switch -c feature",
        purpose: "Create and switch to a new branch."
    },

    {
        command: "git merge feature",
        purpose: "Merge a branch into the current branch."
    },

    {
        command: "git remote -v",
        purpose: "View configured remote repositories."
    },

    {
        command: "git push origin main",
        purpose: "Push local main branch commits to GitHub."
    },

    {
        command: "git pull origin main",
        purpose: "Fetch and integrate changes from GitHub."
    },

    {
        command: "git clone <url>",
        purpose: "Clone an existing remote repository."
    }

];


/* =========================================================
   GIT WORKFLOW
========================================================= */

const gitSteps = [

    {
        title: "Create Project",
        description:
            "Create your project folder and add your HTML, CSS, JavaScript or application source files."
    },

    {
        title: "Initialize Git",
        description:
            "Run git init inside the project folder to create a local Git repository."
    },

    {
        title: "Check Changes",
        description:
            "Use git status to understand which files are untracked, modified or staged."
    },

    {
        title: "Stage Files",
        description:
            "Use git add to select the changes that should be included in the next commit."
    },

    {
        title: "Create Commit",
        description:
            "Use git commit to save a snapshot of the staged changes in the repository history."
    },

    {
        title: "Connect GitHub",
        description:
            "Add a GitHub repository as the remote origin for your local repository."
    },

    {
        title: "Push Code",
        description:
            "Push your local commits to GitHub so the remote repository contains your latest code."
    }

];


/* =========================================================
   RESOURCES
========================================================= */

const gitResources = [

    {
        title: "Git Official Documentation",
        type: "OFFICIAL DOCUMENTATION",
        icon: "fa-code-branch",
        description:
            "Official Git documentation covering commands, concepts and configuration.",
        url:
            "https://git-scm.com/doc"
    },

    {
        title: "Git Reference",
        type: "GIT COMMAND REFERENCE",
        icon: "fa-terminal",
        description:
            "Detailed reference for Git commands and their options.",
        url:
            "https://git-scm.com/docs"
    },

    {
        title: "GitHub Docs",
        type: "OFFICIAL GITHUB DOCUMENTATION",
        icon: "fa-brands fa-github",
        description:
            "Official GitHub documentation for repositories, collaboration and GitHub features.",
        url:
            "https://docs.github.com/"
    },

    {
        title: "GitHub Hello World",
        type: "INTERACTIVE GUIDE",
        icon: "fa-hand-wave",
        description:
            "A beginner-friendly GitHub guide for creating repositories, branches and pull requests.",
        url:
            "https://docs.github.com/en/get-started/start-your-journey/hello-world"
    },

    {
        title: "GitHub Git Cheat Sheet",
        type: "COMMAND CHEAT SHEET",
        icon: "fa-file-code",
        description:
            "Quick reference for commonly used Git commands.",
        url:
            "https://education.github.com/git-cheat-sheet-education.pdf"
    },

    {
        title: "Git Book",
        type: "ONLINE BOOK",
        icon: "fa-book-open",
        description:
            "The Pro Git book provides detailed explanations of Git concepts and workflows.",
        url:
            "https://git-scm.com/book/en/v2"
    }

];


/* =========================================================
   QUIZ
========================================================= */

const gitQuiz = [

    {
        question:
            "1. What is Git?",
        options: [
            "A database",
            "A distributed version control system",
            "A programming language",
            "A web browser"
        ],
        answer: 1
    },

    {
        question:
            "2. Which command initializes a Git repository?",
        options: [
            "git start",
            "git create",
            "git init",
            "git new"
        ],
        answer: 2
    },

    {
        question:
            "3. Which command shows the current repository status?",
        options: [
            "git check",
            "git status",
            "git state",
            "git info"
        ],
        answer: 1
    },

    {
        question:
            "4. Which command stages all files?",
        options: [
            "git stage all",
            "git add .",
            "git save .",
            "git upload ."
        ],
        answer: 1
    },

    {
        question:
            "5. Which command creates a commit?",
        options: [
            "git commit -m \"message\"",
            "git save",
            "git record",
            "git snapshot"
        ],
        answer: 0
    },

    {
        question:
            "6. What is GitHub mainly used for?",
        options: [
            "Only writing code",
            "Hosting Git repositories and collaboration",
            "Replacing JavaScript",
            "Creating databases"
        ],
        answer: 1
    },

    {
        question:
            "7. Which command sends local commits to GitHub?",
        options: [
            "git send",
            "git upload",
            "git push",
            "git transfer"
        ],
        answer: 2
    },

    {
        question:
            "8. Which command downloads an existing repository?",
        options: [
            "git clone",
            "git download",
            "git copy",
            "git fetch-project"
        ],
        answer: 0
    },

    {
        question:
            "9. What is a Pull Request?",
        options: [
            "A request to install Git",
            "A proposal to merge code changes",
            "A database query",
            "A Git password"
        ],
        answer: 1
    },

    {
        question:
            "10. Which command creates and switches to a new branch?",
        options: [
            "git branch new",
            "git switch -c new",
            "git create new",
            "git checkout-new new"
        ],
        answer: 1
    }

];


/* =========================================================
   DOM ELEMENTS
========================================================= */

const lessonList =
    document.getElementById("lessonList");

const conceptGrid =
    document.getElementById("conceptGrid");

const commandGrid =
    document.getElementById("commandGrid");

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
    document.getElementById("gitToast");

const toastMessage =
    document.getElementById("toastMessage");


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    loadOverview();

    loadLessons();

    loadConcepts();

    loadCommands();

    loadSteps();

    loadResources();

    loadQuiz();

    initializeRevealAnimations();

    initializeParticles();

    updateProgress();

    restoreAssignmentState();

});


/* =========================================================
   OVERVIEW
========================================================= */

function loadOverview() {

    overviewContent.innerHTML =
        gitOverview;

}


/* =========================================================
   LESSONS
========================================================= */

function loadLessons() {

    const savedLessons =
        JSON.parse(
            localStorage.getItem(
                "gitCompletedLessons"
            )
        ) || [];

    lessonList.innerHTML = "";

    gitLessons.forEach(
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
                        .forEach(
                            el =>
                                el.classList.remove("active")
                        );

                    item.classList.add("active");

                    markLessonCompleted(index);

                    showToast(
                        `${lesson.title} completed`
                    );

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
                "gitCompletedLessons"
            )
        ) || [];

    if (!completed.includes(index)) {

        completed.push(index);

        localStorage.setItem(
            "gitCompletedLessons",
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
                "gitCompletedLessons"
            )
        ) || [];

    const percentage =
        Math.round(
            (completed.length /
                gitLessons.length) *
            100
        );

    const progressFill =
        document.getElementById(
            "progressFill"
        );

    const progressText =
        document.getElementById(
            "progressText"
        );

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

    gitConcepts.forEach(
        (concept, index) => {

            const card =
                document.createElement("article");

            card.className =
                "git-concept-card";

            card.innerHTML = `

                <div class="concept-icon">

                    <i class="${
                        concept.icon.includes("fa-brands")
                            ? concept.icon
                            : "fa-solid " + concept.icon
                    }"></i>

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
        gitConcepts[index];

    if (!concept) return;

    notesTitle.textContent =
        concept.title;

    notesContent.innerHTML =
        concept.notes;

    notesIcon.innerHTML = `
        <i class="${
            concept.icon.includes("fa-brands")
                ? concept.icon
                : "fa-solid " + concept.icon
        }"></i>
    `;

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
    event => {

        if (
            event.key === "Escape" &&
            notesModal.classList.contains("active")
        ) {

            closeNotes();

        }

    }
);


/* =========================================================
   GIT COMMANDS
========================================================= */

function loadCommands() {

    commandGrid.innerHTML = "";

    gitCommands.forEach(
        item => {

            const card =
                document.createElement("article");

            card.className =
                "command-card";

            card.innerHTML = `

                <div class="command-icon">

                    <i class="fa-solid fa-terminal"></i>

                </div>

                <code>
                    ${item.command}
                </code>

                <p>
                    ${item.purpose}
                </p>

                <button
                    onclick="copyCommand('${escapeCommand(item.command)}')"
                    class="copy-command-btn">

                    <i class="fa-regular fa-copy"></i>

                    Copy Command

                </button>

            `;

            commandGrid.appendChild(card);

        }
    );

}


/* =========================================================
   ESCAPE COMMAND
========================================================= */

function escapeCommand(command) {

    return command
        .replace(/\\/g, "\\\\")
        .replace(/'/g, "\\'");

}


/* =========================================================
   COPY COMMAND
========================================================= */

function copyCommand(command) {

    navigator.clipboard
        .writeText(command)
        .then(() => {

            showToast(
                "Git command copied!"
            );

        })
        .catch(() => {

            showToast(
                "Unable to copy command"
            );

        });

}


/* =========================================================
   COPY WORKFLOW CODE
========================================================= */

function copyWorkflowCode() {

    const code =
        document.getElementById(
            "gitWorkflowCode"
        );

    if (!code) return;

    navigator.clipboard
        .writeText(code.innerText)
        .then(() => {

            showToast(
                "Git workflow copied!"
            );

        })
        .catch(() => {

            showToast(
                "Unable to copy code"
            );

        });

}


/* =========================================================
   STEPS
========================================================= */

function loadSteps() {

    stepsContainer.innerHTML = "";

    gitSteps.forEach(
        (step, index) => {

            const element =
                document.createElement("div");

            element.className =
                "git-step";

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

            stepsContainer.appendChild(
                element
            );

        }
    );

}


/* =========================================================
   RESOURCES
========================================================= */

function loadResources() {

    resourcesGrid.innerHTML = "";

    gitResources.forEach(
        resource => {

            const box =
                document.createElement("article");

            box.className =
                "resource-box";

            const iconClass =
                resource.icon.includes("fa-brands")
                    ? resource.icon
                    : "fa-solid " + resource.icon;

            box.innerHTML = `

                <div class="resource-top">

                    <div class="resource-icon">

                        <i class="${iconClass}"></i>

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

    gitQuiz.forEach(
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
                                name="git-question-${index}"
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

function submitGitQuiz() {

    let score = 0;

    let answered = 0;

    gitQuiz.forEach(
        (question, index) => {

            const selected =
                document.querySelector(
                    `input[name="git-question-${index}"]:checked`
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


    if (answered < gitQuiz.length) {

        showToast(
            `Please answer all ${gitQuiz.length} questions`
        );

        return;

    }


    const percentage =
        Math.round(
            (score /
                gitQuiz.length) *
            100
        );


    const result =
        document.getElementById(
            "quizResult"
        );


    let message;

    if (percentage >= 80) {

        message =
            "Excellent! Your Git and GitHub fundamentals are strong.";

    } else if (percentage >= 60) {

        message =
            "Good job! Review a few Git commands and try again.";

    } else {

        message =
            "Keep learning! Review the notes and practice the commands.";

    }


    result.innerHTML = `

        <div class="quiz-result-card">

            <strong>
                ${score}/${gitQuiz.length}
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
        `Test completed: ${score}/${gitQuiz.length}`
    );

}


/* =========================================================
   ASSIGNMENT
========================================================= */

function completeAssignment() {

    localStorage.setItem(
        "gitAssignmentCompleted",
        "true"
    );

    restoreAssignmentState();

    showToast(
        "Assignment marked as complete!"
    );

}


function restoreAssignmentState() {

    const completed =
        localStorage.getItem(
            "gitAssignmentCompleted"
        );

    const button =
        document.getElementById(
            "assignmentButton"
        );

    if (
        completed === "true" &&
        button
    ) {

        button.innerHTML = `
            <i class="fa-solid fa-circle-check"></i>
            Assignment Completed
        `;

        button.classList.add(
            "assignment-done"
        );

    }

}


/* =========================================================
   COMPLETE MODULE
========================================================= */

function completeModule() {

    const completed =
        JSON.parse(
            localStorage.getItem(
                "gitCompletedLessons"
            )
        ) || [];


    if (
        completed.length <
        gitLessons.length
    ) {

        showToast(
            "Complete all 7 lessons first!"
        );

        return;

    }


    localStorage.setItem(
        "gitModuleCompleted",
        "true"
    );


    showToast(
        "🎉 Git & GitHub module completed!"
    );


    createConfetti();

}


/* =========================================================
   TOAST
========================================================= */

let toastTimer;


function showToast(message) {

    if (!toast || !toastMessage) return;

    toastMessage.textContent =
        message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer =
        setTimeout(
            () => {

                toast.classList.remove(
                    "show"
                );

            },
            3000
        );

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
            element =>
                observer.observe(element)
        );

}


/* =========================================================
   PARTICLES
========================================================= */

function initializeParticles() {

    const canvas =
        document.getElementById(
            "gitParticles"
        );

    if (!canvas) return;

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
                    `rgba(255, 255, 255, ${particle.alpha})`;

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
                        0.08 *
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
                        `rgba(255, 255, 255, ${opacity})`;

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
                duration:
                    duration,

                easing:
                    "cubic-bezier(.2,.7,.3,1)"
            }
        );


        setTimeout(
            () => piece.remove(),
            duration
        );

    }

}


/* =========================================================
   MOUSE PARALLAX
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