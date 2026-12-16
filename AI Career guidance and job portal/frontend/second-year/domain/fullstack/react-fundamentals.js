/* =========================================================
   REACT FUNDAMENTALS
   JavaScript
   ========================================================= */


/* =========================================================
   REACT TOPIC DATA
   ========================================================= */

const reactTopics = {

    1: {
        label: "TOPIC 01",
        title: "What is React?",
        description:
            "Understand what React is, why it is used, and how component-based frontend development works.",

        topics: [
            "What is React?",
            "Why React is used",
            "React vs traditional JavaScript",
            "Component-based architecture",
            "Virtual DOM basics"
        ],

        task:
            "Create a simple React application and display a welcome message using a functional component."
    },

    2: {
        label: "TOPIC 02",
        title: "JSX Fundamentals",
        description:
            "Learn JSX syntax and understand how JavaScript and HTML-like syntax work together inside React.",

        topics: [
            "What is JSX?",
            "JSX expressions",
            "Embedding JavaScript",
            "JSX attributes",
            "JSX rules"
        ],

        task:
            "Create a StudentCard component using JSX and display the student's name, department and year."
    },

    3: {
        label: "TOPIC 03",
        title: "Components",
        description:
            "Learn how to divide a user interface into reusable React components.",

        topics: [
            "Functional components",
            "Component naming",
            "Reusable components",
            "Component composition",
            "Parent and child components"
        ],

        task:
            "Build a student dashboard using separate Navbar, ProfileCard, Skills and Footer components."
    },

    4: {
        label: "TOPIC 04",
        title: "Props",
        description:
            "Learn how data moves from parent components to child components using props.",

        topics: [
            "What are props?",
            "Passing data",
            "Multiple props",
            "Props destructuring",
            "Reusable components"
        ],

        task:
            "Create a reusable CourseCard component and pass course name, duration, level and instructor through props."
    },

    5: {
        label: "TOPIC 05",
        title: "State & useState",
        description:
            "Understand component state and learn how useState allows React interfaces to respond to user actions.",

        topics: [
            "What is state?",
            "useState hook",
            "Updating state",
            "Event-driven UI",
            "State vs props"
        ],

        task:
            "Create a counter application with Increment, Decrement and Reset buttons using useState."
    },

    6: {
        label: "TOPIC 06",
        title: "Events & Forms",
        description:
            "Learn how React handles user interactions, buttons, inputs and form submissions.",

        topics: [
            "Click events",
            "Change events",
            "Submit events",
            "Controlled inputs",
            "Form validation basics"
        ],

        task:
            "Build a student registration form with name, email, department and year fields."
    },

    7: {
        label: "TOPIC 07",
        title: "Conditional Rendering & Lists",
        description:
            "Learn how React displays different UI based on conditions and dynamically renders arrays of data.",

        topics: [
            "Conditional rendering",
            "Ternary operator",
            "Logical &&",
            "map()",
            "React keys"
        ],

        task:
            "Create a task list where completed tasks display a different style and users can filter completed tasks."
    },

    8: {
        label: "TOPIC 08",
        title: "useEffect & API Basics",
        description:
            "Understand side effects and learn the basic pattern for fetching data from an API.",

        topics: [
            "What is useEffect?",
            "Dependency array",
            "Side effects",
            "Fetching API data",
            "Loading and error states"
        ],

        task:
            "Create a user dashboard that fetches users from a public API and displays loading, success and error states."
    }
};


/* =========================================================
   TEST QUESTIONS
   ========================================================= */

const reactQuestions = [

    {
        question:
            "What is React mainly used for?",

        options: [
            "Database management",
            "Building user interfaces",
            "Operating systems",
            "Server hardware"
        ],

        answer: 1
    },

    {
        question:
            "Which syntax is commonly used inside React components?",

        options: [
            "SQL",
            "JSX",
            "XML only",
            "PHP"
        ],

        answer: 1
    },

    {
        question:
            "Which of the following is a React component?",

        options: [
            "StudentCard",
            "SELECT DATABASE",
            "CREATE TABLE",
            "localhost"
        ],

        answer: 0
    },

    {
        question:
            "What are props mainly used for?",

        options: [
            "Styling only",
            "Passing data between components",
            "Creating databases",
            "Installing React"
        ],

        answer: 1
    },

    {
        question:
            "Which hook is commonly used to manage state?",

        options: [
            "useState",
            "useStyle",
            "useHTML",
            "useClass"
        ],

        answer: 0
    },

    {
        question:
            "Which hook is commonly used for side effects?",

        options: [
            "useEffect",
            "useEvent",
            "useComponent",
            "useRender"
        ],

        answer: 0
    },

    {
        question:
            "Which JavaScript method is commonly used to render a list in React?",

        options: [
            "filterHTML()",
            "map()",
            "renderList()",
            "createList()"
        ],

        answer: 1
    },

    {
        question:
            "Why are keys used when rendering React lists?",

        options: [
            "To add CSS",
            "To identify list elements efficiently",
            "To connect MySQL",
            "To create routes"
        ],

        answer: 1
    },

    {
        question:
            "Which component normally passes props to another component?",

        options: [
            "Parent component",
            "Database",
            "Browser",
            "CSS file"
        ],

        answer: 0
    },

    {
        question:
            "Which hook can be used to fetch API data when a component loads?",

        options: [
            "useEffect",
            "useDatabase",
            "useFetchOnly",
            "useHTML"
        ],

        answer: 0
    }
];


/* =========================================================
   DOM ELEMENTS
   ========================================================= */

const topicModal =
    document.getElementById("topicModal");

const closeModal =
    document.getElementById("closeModal");

const modalLabel =
    document.getElementById("modalLabel");

const modalTitle =
    document.getElementById("modalTitle");

const modalDescription =
    document.getElementById("modalDescription");

const modalTopics =
    document.getElementById("modalTopics");

const modalTask =
    document.getElementById("modalTask");

const completeTopicBtn =
    document.getElementById("completeTopicBtn");

const testModal =
    document.getElementById("testModal");

const closeTestModal =
    document.getElementById("closeTestModal");

const testQuestionNumber =
    document.getElementById("testQuestionNumber");

const testQuestion =
    document.getElementById("testQuestion");

const testOptions =
    document.getElementById("testOptions");

const testScore =
    document.getElementById("testScore");

const testFeedback =
    document.getElementById("testFeedback");

const nextQuestionBtn =
    document.getElementById("nextQuestionBtn");

const moduleProgress =
    document.getElementById("moduleProgress");

const moduleProgressBar =
    document.getElementById("moduleProgressBar");

const toast =
    document.getElementById("toast");

const startLearningBtn =
    document.getElementById("startLearningBtn");

const continueBtn =
    document.getElementById("continueBtn");

const startTestBtn =
    document.getElementById("startTestBtn");

const assignmentBtn =
    document.getElementById("assignmentBtn");

const nextModuleBtn =
    document.getElementById("nextModuleBtn");


/* =========================================================
   PROGRESS STORAGE
   ========================================================= */

const STORAGE_KEY =
    "reactFundamentalsProgress";

const TEST_SCORE_KEY =
    "reactFundamentalsTestScore";


let completedTopics =
    JSON.parse(
        localStorage.getItem(STORAGE_KEY)
    ) || [];


/* =========================================================
   UPDATE MODULE PROGRESS
   ========================================================= */

function updateProgress() {

    const totalTopics =
        Object.keys(reactTopics).length;

    const completed =
        completedTopics.length;

    const percentage =
        Math.round(
            (completed / totalTopics) * 100
        );

    if (moduleProgress) {

        moduleProgress.textContent =
            `${percentage}%`;

    }

    if (moduleProgressBar) {

        moduleProgressBar.style.width =
            `${percentage}%`;

    }

    updateTopicButtons();

}


/* =========================================================
   UPDATE TOPIC BUTTONS
   ========================================================= */

function updateTopicButtons() {

    const buttons =
        document.querySelectorAll(
            ".topic-btn"
        );

    buttons.forEach(button => {

        const topicId =
            Number(
                button.dataset.topicId
            );

        if (
            completedTopics.includes(topicId)
        ) {

            button.textContent =
                "Completed ✓";

            button.classList.add(
                "completed"
            );

        } else {

            button.textContent =
                "Learn Topic →";

            button.classList.remove(
                "completed"
            );

        }

    });

}


/* =========================================================
   SHOW TOAST
   ========================================================= */

function showToast(message) {

    if (!toast) return;

    toast.textContent =
        message;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


/* =========================================================
   OPEN TOPIC MODAL
   ========================================================= */

function openTopic(topicId) {

    const topic =
        reactTopics[topicId];

    if (!topic || !topicModal) return;


    modalLabel.textContent =
        topic.label;

    modalTitle.textContent =
        topic.title;

    modalDescription.textContent =
        topic.description;

    modalTopics.innerHTML = "";


    topic.topics.forEach(item => {

        const li =
            document.createElement("li");

        li.textContent =
            item;

        modalTopics.appendChild(li);

    });


    modalTask.textContent =
        topic.task;


    completeTopicBtn.dataset.topicId =
        topicId;


    if (
        completedTopics.includes(topicId)
    ) {

        completeTopicBtn.textContent =
            "Topic Completed ✓";

        completeTopicBtn.disabled =
            true;

    } else {

        completeTopicBtn.textContent =
            "Mark Topic Complete ✓";

        completeTopicBtn.disabled =
            false;

    }


    topicModal.classList.add("active");

    document.body.classList.add(
        "modal-open"
    );

}


/* =========================================================
   CLOSE TOPIC MODAL
   ========================================================= */

function closeTopicModal() {

    if (!topicModal) return;

    topicModal.classList.remove(
        "active"
    );

    document.body.classList.remove(
        "modal-open"
    );

}


/* =========================================================
   TOPIC BUTTON EVENTS
   ========================================================= */

document
    .querySelectorAll(".topic-btn")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const topicId =
                    Number(
                        button.dataset.topicId
                    );

                openTopic(topicId);

            }
        );

    });


/* =========================================================
   COMPLETE TOPIC
   ========================================================= */

if (completeTopicBtn) {

    completeTopicBtn.addEventListener(
        "click",
        () => {

            const topicId =
                Number(
                    completeTopicBtn.dataset.topicId
                );


            if (
                !completedTopics.includes(
                    topicId
                )
            ) {

                completedTopics.push(
                    topicId
                );

                localStorage.setItem(
                    STORAGE_KEY,
                    JSON.stringify(
                        completedTopics
                    )
                );


                completeTopicBtn.textContent =
                    "Topic Completed ✓";

                completeTopicBtn.disabled =
                    true;


                updateProgress();

                showToast(
                    `Topic ${topicId} completed! +10 XP 🎉`
                );

            }

        }
    );

}


/* =========================================================
   CLOSE MODAL EVENTS
   ========================================================= */

if (closeModal) {

    closeModal.addEventListener(
        "click",
        closeTopicModal
    );

}


if (closeTestModal) {

    closeTestModal.addEventListener(
        "click",
        closeTest
    );

}


/* =========================================================
   CLICK OUTSIDE MODAL
   ========================================================= */

window.addEventListener(
    "click",
    event => {

        if (
            event.target === topicModal
        ) {

            closeTopicModal();

        }

        if (
            event.target === testModal
        ) {

            closeTest();

        }

    }
);


/* =========================================================
   ESC KEY
   ========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape"
        ) {

            closeTopicModal();

            closeTest();

        }

    }
);


/* =========================================================
   START LEARNING
   ========================================================= */

if (startLearningBtn) {

    startLearningBtn.addEventListener(
        "click",
        () => {

            const firstIncomplete =
                Object.keys(reactTopics)
                    .map(Number)
                    .find(
                        id =>
                            !completedTopics.includes(id)
                    );


            if (firstIncomplete) {

                openTopic(
                    firstIncomplete
                );

            } else {

                showToast(
                    "All React topics completed! 🚀"
                );

            }

        }
    );

}


/* =========================================================
   CONTINUE LEARNING
   ========================================================= */

if (continueBtn) {

    continueBtn.addEventListener(
        "click",
        () => {

            const nextTopic =
                Object.keys(reactTopics)
                    .map(Number)
                    .find(
                        id =>
                            !completedTopics.includes(id)
                    );


            if (nextTopic) {

                openTopic(nextTopic);

            } else {

                showToast(
                    "React Fundamentals completed! 🎉"
                );

            }

        }
    );

}


/* =========================================================
   TEST VARIABLES
   ========================================================= */

let currentQuestion =
    0;

let score =
    0;

let answerSelected =
    false;


/* =========================================================
   START TEST
   ========================================================= */

if (startTestBtn) {

    startTestBtn.addEventListener(
        "click",
        startTest
    );

}


function startTest() {

    currentQuestion =
        0;

    score =
        0;

    answerSelected =
        false;

    testModal.classList.add(
        "active"
    );

    document.body.classList.add(
        "modal-open"
    );

    loadQuestion();

}


/* =========================================================
   LOAD QUESTION
   ========================================================= */

function loadQuestion() {

    const question =
        reactQuestions[
            currentQuestion
        ];

    if (!question) return;


    answerSelected =
        false;


    testQuestionNumber.textContent =
        `QUESTION ${currentQuestion + 1} / ${reactQuestions.length}`;


    testScore.textContent =
        `Score: ${score}`;


    testQuestion.textContent =
        question.question;


    testFeedback.textContent =
        "Select an answer";


    nextQuestionBtn.disabled =
        true;


    nextQuestionBtn.textContent =
        currentQuestion ===
        reactQuestions.length - 1
            ? "Finish Test ✓"
            : "Next →";


    testOptions.innerHTML =
        "";


    question.options.forEach(
        (option, index) => {

            const button =
                document.createElement(
                    "button"
                );


            button.className =
                "test-option";


            button.textContent =
                `${String.fromCharCode(65 + index)}. ${option}`;


            button.dataset.answer =
                index;


            button.addEventListener(
                "click",
                () =>
                    selectAnswer(
                        button,
                        index
                    )
            );


            testOptions.appendChild(
                button
            );

        }
    );

}


/* =========================================================
   SELECT ANSWER
   ========================================================= */

function selectAnswer(
    selectedButton,
    selectedIndex
) {

    if (answerSelected) return;

    answerSelected =
        true;


    const question =
        reactQuestions[
            currentQuestion
        ];


    const allOptions =
        document.querySelectorAll(
            ".test-option"
        );


    allOptions.forEach(
        button => {

            button.disabled =
                true;

        }
    );


    if (
        selectedIndex ===
        question.answer
    ) {

        selectedButton.classList.add(
            "correct"
        );

        testFeedback.textContent =
            "Correct! 🎉";

        score++;

    } else {

        selectedButton.classList.add(
            "wrong"
        );


        allOptions[
            question.answer
        ].classList.add(
            "correct"
        );


        testFeedback.textContent =
            "Incorrect. Review the concept.";

    }


    testScore.textContent =
        `Score: ${score}`;


    nextQuestionBtn.disabled =
        false;

}


/* =========================================================
   NEXT QUESTION
   ========================================================= */

if (nextQuestionBtn) {

    nextQuestionBtn.addEventListener(
        "click",
        () => {

            if (!answerSelected) return;


            currentQuestion++;


            if (
                currentQuestion >=
                reactQuestions.length
            ) {

                finishTest();

            } else {

                loadQuestion();

            }

        }
    );

}


/* =========================================================
   FINISH TEST
   ========================================================= */

function finishTest() {

    const total =
        reactQuestions.length;

    const percentage =
        Math.round(
            (score / total) * 100
        );


    localStorage.setItem(
        TEST_SCORE_KEY,
        JSON.stringify({
            score: score,
            total: total,
            percentage: percentage
        })
    );


    let message = "";


    if (percentage >= 80) {

        message =
            `Excellent! ${percentage}% 🚀`;

    } else if (percentage >= 60) {

        message =
            `Good job! ${percentage}%. Keep practicing 👍`;

    } else {

        message =
            `${percentage}%. Revise React fundamentals and try again.`;

    }


    testQuestion.textContent =
        "React Fundamentals Test Completed!";


    testQuestionNumber.textContent =
        "TEST COMPLETED";


    testOptions.innerHTML =
        `
        <div class="test-result">
            <div class="result-score">
                ${score}/${total}
            </div>

            <div class="result-percentage">
                ${percentage}%
            </div>

            <p>
                ${message}
            </p>
        </div>
        `;


    testFeedback.textContent =
        "Your result has been saved.";


    nextQuestionBtn.textContent =
        "Close Test";


    nextQuestionBtn.disabled =
        false;


    nextQuestionBtn.onclick =
        closeTest;


    showToast(
        `React Test completed: ${percentage}%`
    );

}


/* =========================================================
   CLOSE TEST
   ========================================================= */

function closeTest() {

    if (!testModal) return;


    testModal.classList.remove(
        "active"
    );


    document.body.classList.remove(
        "modal-open"
    );


    nextQuestionBtn.onclick =
        null;


    nextQuestionBtn.removeEventListener(
        "click",
        closeTest
    );


    /* Re-add normal next-question behavior */

    nextQuestionBtn.addEventListener(
        "click",
        handleNextQuestion
    );

}


/* =========================================================
   NORMAL NEXT BUTTON HANDLER
   ========================================================= */

function handleNextQuestion() {

    if (!answerSelected) return;


    currentQuestion++;


    if (
        currentQuestion >=
        reactQuestions.length
    ) {

        finishTest();

    } else {

        loadQuestion();

    }

}


/* =========================================================
   ASSIGNMENT
   ========================================================= */

if (assignmentBtn) {

    assignmentBtn.addEventListener(
        "click",
        () => {

            showToast(
                "React Portfolio Assignment started 🚀"
            );


            assignmentBtn.textContent =
                "Assignment Started ✓";


            assignmentBtn.classList.add(
                "started"
            );


            localStorage.setItem(
                "reactAssignmentStarted",
                "true"
            );

        }
    );

}


/* =========================================================
   NEXT MODULE
   ========================================================= */

if (nextModuleBtn) {

    nextModuleBtn.addEventListener(
        "click",
        () => {

            /*
             * Change this path according
             * to your actual folder structure.
             */

            window.location.href =
                "javascript-fundamentals.html";

        }
    );

}


/* =========================================================
   SCROLL TO TOPICS
   ========================================================= */

const topicSection =
    document.getElementById("topics");


if (topicSection) {

    document
        .querySelectorAll(
            '[href="#topics"]'
        )
        .forEach(link => {

            link.addEventListener(
                "click",
                event => {

                    event.preventDefault();

                    topicSection.scrollIntoView({
                        behavior: "smooth"
                    });

                }
            );

        });

}


/* =========================================================
   TOPIC CARD REVEAL ANIMATION
   ========================================================= */

const topicCards =
    document.querySelectorAll(
        ".topic-card"
    );


const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (
                    entry.isIntersecting
                ) {

                    entry.target.classList.add(
                        "visible"
                    );

                }

            });

        },
        {
            threshold: 0.12
        }
    );


topicCards.forEach(card => {

    revealObserver.observe(card);

});


/* =========================================================
   PRACTICE BUTTONS
   ========================================================= */

document
    .querySelectorAll(".practice-btn")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const practiceId =
                    button.dataset.practice;


                const practiceMessages = {

                    1:
                        "Practice 01: Build a reusable React Student Profile component.",

                    2:
                        "Practice 02: Build a React navigation component using props and state.",

                    3:
                        "Practice 03: Build a responsive React dashboard using reusable cards."

                };


                showToast(
                    practiceMessages[
                        practiceId
                    ] ||
                    "Practice started!"
                );


                button.textContent =
                    "Practice Started ✓";

            }
        );

    });


/* =========================================================
   KEYBOARD SHORTCUT
   ========================================================= */

document.addEventListener(
    "keydown",
    event => {

        /*
         * Press T to open React test
         */

        if (
            event.key.toLowerCase() === "t" &&
            !testModal.classList.contains("active")
        ) {

            startTest();

        }

    }
);


/* =========================================================
   INITIALIZE
   ========================================================= */

updateProgress();


/* =========================================================
   RESTORE ASSIGNMENT STATE
   ========================================================= */

if (
    localStorage.getItem(
        "reactAssignmentStarted"
    ) === "true"
) {

    if (assignmentBtn) {

        assignmentBtn.textContent =
            "Continue Assignment →";

        assignmentBtn.classList.add(
            "started"
        );

    }

}


/* =========================================================
   RESTORE TEST SCORE
   ========================================================= */

const savedTest =
    localStorage.getItem(
        TEST_SCORE_KEY
    );


if (savedTest) {

    try {

        const result =
            JSON.parse(savedTest);

        console.log(
            `Previous React Test Score: ${result.score}/${result.total} (${result.percentage}%)`
        );

    } catch (error) {

        console.error(
            "Unable to restore test result.",
            error
        );

    }

}


/* =========================================================
   PAGE READY MESSAGE
   ========================================================= */

console.log(
    "React Fundamentals module loaded successfully 🚀"
);