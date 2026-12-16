/* =====================================================
   JAVASCRIPT FUNDAMENTALS MODULE
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* =================================================
       TOPIC DATA
    ================================================= */

    const topics = {

        1: {
            label: "TOPIC 01 • FOUNDATION",
            title: "Variables & Data Types",

            description:
                "Learn how JavaScript stores information using variables and understand the most commonly used data types.",

            learn: [
                "let, const and var",
                "Strings and Numbers",
                "Boolean values",
                "null and undefined",
                "typeof operator"
            ],

            task:
                "Create variables for a student's name, age, department and placement status. Display all values using console.log()."
        },


        2: {
            label: "TOPIC 02 • LOGIC",
            title: "Operators & Conditions",

            description:
                "Learn how JavaScript makes decisions using comparison, logical and conditional operators.",

            learn: [
                "Arithmetic operators",
                "Comparison operators",
                "Logical operators",
                "if, else if and else",
                "Ternary operator"
            ],

            task:
                "Create a program that accepts a student's mark and displays whether the student passed, failed or achieved distinction."
        },


        3: {
            label: "TOPIC 03 • LOGIC",
            title: "Loops & Functions",

            description:
                "Learn how to repeat operations and organize reusable blocks of JavaScript code.",

            learn: [
                "for loop",
                "while loop",
                "do...while loop",
                "Function declaration",
                "Parameters and return values"
            ],

            task:
                "Create a function that receives a number and prints its multiplication table from 1 to 10."
        },


        4: {
            label: "TOPIC 04 • DATA",
            title: "Arrays & Objects",

            description:
                "Learn how to store collections of information using arrays and structured information using objects.",

            learn: [
                "Creating arrays",
                "Array indexing",
                "push(), pop() and splice()",
                "JavaScript objects",
                "map(), filter() and find()"
            ],

            task:
                "Create an array containing five student objects. Use filter() to find students who scored more than 75 marks."
        },


        5: {
            label: "TOPIC 05 • BROWSER",
            title: "DOM Manipulation",

            description:
                "Learn how JavaScript communicates with HTML and dynamically changes webpage content.",

            learn: [
                "What is the DOM?",
                "querySelector()",
                "getElementById()",
                "textContent and innerHTML",
                "classList manipulation"
            ],

            task:
                "Create a button that changes the heading text and adds a CSS class when the user clicks it."
        },


        6: {
            label: "TOPIC 06 • INTERACTION",
            title: "Events & Forms",

            description:
                "Learn how to respond to user actions such as clicks, typing, form submission and keyboard events.",

            learn: [
                "click events",
                "input events",
                "submit events",
                "addEventListener()",
                "preventDefault()"
            ],

            task:
                "Create a registration form and use JavaScript to validate the student's name, email and password before submission."
        },


        7: {
            label: "TOPIC 07 • MODERN JS",
            title: "Async JavaScript & APIs",

            description:
                "Understand asynchronous programming and learn how to retrieve data from APIs.",

            learn: [
                "Synchronous vs asynchronous JavaScript",
                "Promises",
                "async and await",
                "fetch()",
                "JSON data and error handling"
            ],

            task:
                "Use fetch() to retrieve data from a public API and display the returned information inside an HTML card."
        },


        8: {
            label: "TOPIC 08 • ADVANCED",
            title: "Modern JavaScript",

            description:
                "Learn important ES6+ features used in modern frontend development.",

            learn: [
                "Arrow functions",
                "Template literals",
                "Destructuring",
                "Spread and rest operators",
                "localStorage and modules"
            ],

            task:
                "Create a small student preference system that saves the student's selected theme using localStorage."
        }

    };


    /* =================================================
       TEST QUESTIONS
    ================================================= */

    const questions = [

        {
            question:
                "Which keyword is used to declare a variable that cannot be reassigned?",

            options: [
                "var",
                "const",
                "let",
                "static"
            ],

            answer: 1
        },


        {
            question:
                "Which operator checks both value and data type?",

            options: [
                "==",
                "=",
                "===",
                "!="
            ],

            answer: 2
        },


        {
            question:
                "Which method adds an element to the end of an array?",

            options: [
                "push()",
                "pop()",
                "shift()",
                "slice()"
            ],

            answer: 0
        },


        {
            question:
                "Which method is commonly used to select an HTML element using a CSS selector?",

            options: [
                "selectElement()",
                "querySelector()",
                "getCSS()",
                "findElement()"
            ],

            answer: 1
        },


        {
            question:
                "Which event occurs when a user clicks an element?",

            options: [
                "hover",
                "change",
                "click",
                "submit"
            ],

            answer: 2
        },


        {
            question:
                "Which keyword is used to define an asynchronous function?",

            options: [
                "async",
                "await",
                "promise",
                "defer"
            ],

            answer: 0
        },


        {
            question:
                "Which method is commonly used to request data from an API?",

            options: [
                "requestData()",
                "fetch()",
                "getAPI()",
                "loadData()"
            ],

            answer: 1
        },


        {
            question:
                "Which array method creates a new array by transforming every element?",

            options: [
                "filter()",
                "find()",
                "map()",
                "forEach()"
            ],

            answer: 2
        },


        {
            question:
                "Which browser storage API can store data even after the browser is closed?",

            options: [
                "sessionStorage",
                "cookieStorage",
                "localStorage",
                "browserStorage"
            ],

            answer: 2
        },


        {
            question:
                "Which symbol is used for a template literal in JavaScript?",

            options: [
                "' '",
                "\" \"",
                "` `",
                "( )"
            ],

            answer: 2
        }

    ];


    /* =================================================
       DOM ELEMENTS
    ================================================= */

    const moduleProgress =
        document.getElementById("moduleProgress");

    const moduleProgressBar =
        document.getElementById("moduleProgressBar");

    const startLearningBtn =
        document.getElementById("startLearningBtn");

    const continueBtn =
        document.getElementById("continueBtn");

    const topicButtons =
        document.querySelectorAll(".topic-btn");

    const practiceButtons =
        document.querySelectorAll(".practice-btn");

    const assignmentBtn =
        document.getElementById("assignmentBtn");

    const startTestBtn =
        document.getElementById("startTestBtn");

    const nextModuleBtn =
        document.getElementById("nextModuleBtn");

    const toast =
        document.getElementById("toast");


    /* =================================================
       TOPIC MODAL ELEMENTS
    ================================================= */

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


    /* =================================================
       TEST MODAL ELEMENTS
    ================================================= */

    const testModal =
        document.getElementById("testModal");

    const closeTestModal =
        document.getElementById("closeTestModal");

    const testQuestionNumber =
        document.getElementById("testQuestionNumber");

    const testScore =
        document.getElementById("testScore");

    const testQuestion =
        document.getElementById("testQuestion");

    const testOptions =
        document.getElementById("testOptions");

    const testFeedback =
        document.getElementById("testFeedback");

    const nextQuestionBtn =
        document.getElementById("nextQuestionBtn");


    /* =================================================
       LOCAL STORAGE
    ================================================= */

    let completedTopics =
        JSON.parse(
            localStorage.getItem(
                "javascriptCompletedTopics"
            )
        ) || [];

    let currentTopic = null;

    let currentQuestion = 0;

    let score = 0;

    let answerSelected = false;


    /* =================================================
       TOAST
    ================================================= */

    function showToast(message) {

        if (!toast) return;

        toast.textContent = message;

        toast.classList.add("show");

        setTimeout(() => {

            toast.classList.remove("show");

        }, 2500);
    }


    /* =================================================
       UPDATE PROGRESS
    ================================================= */

    function updateProgress() {

        const totalTopics =
            Object.keys(topics).length;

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

        localStorage.setItem(
            "javascriptModuleProgress",
            percentage
        );

    }


    /* =================================================
       UPDATE TOPIC BUTTONS
    ================================================= */

    function updateTopicButtons() {

        topicButtons.forEach(button => {

            const id =
                Number(button.dataset.topicId);

            if (completedTopics.includes(id)) {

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


    /* =================================================
       OPEN TOPIC MODAL
    ================================================= */

    function openTopic(topicId) {

        const topic =
            topics[topicId];

        if (!topic) return;

        currentTopic = topicId;

        modalLabel.textContent =
            topic.label;

        modalTitle.textContent =
            topic.title;

        modalDescription.textContent =
            topic.description;

        modalTask.textContent =
            topic.task;

        modalTopics.innerHTML = "";

        topic.learn.forEach(item => {

            const li =
                document.createElement("li");

            li.textContent =
                item;

            modalTopics.appendChild(li);

        });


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


    /* =================================================
       CLOSE TOPIC MODAL
    ================================================= */

    function closeTopicModal() {

        topicModal.classList.remove(
            "active"
        );

        document.body.classList.remove(
            "modal-open"
        );

    }


    /* =================================================
       TOPIC BUTTON EVENTS
    ================================================= */

    topicButtons.forEach(button => {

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


    /* =================================================
       COMPLETE TOPIC
    ================================================= */

    completeTopicBtn.addEventListener(
        "click",
        () => {

            if (!currentTopic) return;

            if (
                !completedTopics.includes(
                    currentTopic
                )
            ) {

                completedTopics.push(
                    currentTopic
                );

                localStorage.setItem(
                    "javascriptCompletedTopics",
                    JSON.stringify(
                        completedTopics
                    )
                );

                updateProgress();

                updateTopicButtons();

                completeTopicBtn.textContent =
                    "Topic Completed ✓";

                completeTopicBtn.disabled =
                    true;

                showToast(
                    "Topic completed successfully ✓"
                );

            }

        }
    );


    /* =================================================
       CLOSE TOPIC MODAL
    ================================================= */

    closeModal.addEventListener(
        "click",
        closeTopicModal
    );


    /* =================================================
       CLICK OUTSIDE TOPIC MODAL
    ================================================= */

    topicModal.addEventListener(
        "click",
        event => {

            if (
                event.target === topicModal
            ) {

                closeTopicModal();

            }

        }
    );


    /* =================================================
       START LEARNING
    ================================================= */

    startLearningBtn.addEventListener(
        "click",
        () => {

            document
                .getElementById("topics")
                .scrollIntoView({
                    behavior: "smooth"
                });

            showToast(
                "Start with Topic 01 🚀"
            );

        }
    );


    /* =================================================
       CONTINUE LEARNING
    ================================================= */

    continueBtn.addEventListener(
        "click",
        () => {

            let nextTopic = 1;

            for (
                let i = 1;
                i <= 8;
                i++
            ) {

                if (
                    !completedTopics.includes(i)
                ) {

                    nextTopic = i;

                    break;

                }

            }

            openTopic(nextTopic);

        }
    );


    /* =================================================
       PRACTICE BUTTONS
    ================================================= */

    practiceButtons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const practice =
                    button.dataset.practice;

                if (practice === "1") {

                    showToast(
                        "Practice 01: Build a Grade Calculator 🧮"
                    );

                }

                else if (practice === "2") {

                    showToast(
                        "Practice 02: Build a Todo List 📝"
                    );

                }

                else if (practice === "3") {

                    showToast(
                        "Practice 03: Build an API Explorer 🌐"
                    );

                }

                document
                    .getElementById("practice")
                    .scrollIntoView({
                        behavior: "smooth"
                    });

            }
        );

    });


    /* =================================================
       ASSIGNMENT
    ================================================= */

    assignmentBtn.addEventListener(
        "click",
        () => {

            showToast(
                "Interactive Student Dashboard assignment started 🚀"
            );

            localStorage.setItem(
                "javascriptAssignmentStarted",
                "true"
            );

            assignmentBtn.textContent =
                "Assignment Started ✓";

            assignmentBtn.disabled =
                true;

        }
    );


    /* =================================================
       OPEN TEST
    ================================================= */

    startTestBtn.addEventListener(
        "click",
        () => {

            currentQuestion = 0;

            score = 0;

            answerSelected = false;

            testModal.classList.add(
                "active"
            );

            document.body.classList.add(
                "modal-open"
            );

            loadQuestion();

        }
    );


    /* =================================================
       LOAD QUESTION
    ================================================= */

    function loadQuestion() {

        const question =
            questions[currentQuestion];

        if (!question) return;

        answerSelected = false;

        testQuestionNumber.textContent =
            `QUESTION ${currentQuestion + 1} / ${questions.length}`;

        testScore.textContent =
            `Score: ${score}`;

        testQuestion.textContent =
            question.question;

        testFeedback.textContent =
            "Select an answer";

        testFeedback.className = "";

        nextQuestionBtn.disabled =
            true;

        nextQuestionBtn.textContent =
            currentQuestion === questions.length - 1
                ? "Finish Test"
                : "Next →";

        testOptions.innerHTML = "";


        question.options.forEach(
            (option, index) => {

                const optionButton =
                    document.createElement(
                        "button"
                    );

                optionButton.className =
                    "test-option";

                optionButton.textContent =
                    `${String.fromCharCode(65 + index)}. ${option}`;

                optionButton.dataset.index =
                    index;

                optionButton.addEventListener(
                    "click",
                    () => {

                        selectAnswer(
                            index,
                            optionButton
                        );

                    }
                );

                testOptions.appendChild(
                    optionButton
                );

            }
        );

    }


    /* =================================================
       SELECT ANSWER
    ================================================= */

    function selectAnswer(
        selectedIndex,
        selectedButton
    ) {

        if (answerSelected) return;

        answerSelected = true;

        const question =
            questions[currentQuestion];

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

            score++;

            selectedButton.classList.add(
                "correct"
            );

            testFeedback.textContent =
                "Correct answer! ✓";

            testFeedback.classList.add(
                "correct-feedback"
            );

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
                "Wrong answer. Correct answer is highlighted.";

            testFeedback.classList.add(
                "wrong-feedback"
            );

        }


        testScore.textContent =
            `Score: ${score}`;

        nextQuestionBtn.disabled =
            false;

    }


    /* =================================================
       NEXT QUESTION
    ================================================= */

    nextQuestionBtn.addEventListener(
        "click",
        () => {

            if (!answerSelected) {

                showToast(
                    "Please select an answer first."
                );

                return;

            }


            if (
                currentQuestion <
                questions.length - 1
            ) {

                currentQuestion++;

                loadQuestion();

            } else {

                finishTest();

            }

        }
    );


    /* =================================================
       FINISH TEST
    ================================================= */

    function finishTest() {

        const percentage =
            Math.round(
                (score / questions.length) * 100
            );

        localStorage.setItem(
            "javascriptTestScore",
            percentage
        );


        testQuestionNumber.textContent =
            "TEST COMPLETED";

        testQuestion.textContent =
            `You scored ${score} / ${questions.length}`;

        testOptions.innerHTML = "";


        let message = "";

        if (percentage >= 90) {

            message =
                "Excellent! Your JavaScript fundamentals are strong. 🚀";

        }

        else if (percentage >= 70) {

            message =
                "Good job! Revise the weak topics and practice more. 👍";

        }

        else if (percentage >= 50) {

            message =
                "You have the basics, but you need more hands-on coding.";

        }

        else {

            message =
                "Your fundamentals are not strong enough yet. Go back and practice the topics.";

        }


        testFeedback.textContent =
            message;

        testFeedback.className =
            "test-result-message";


        testScore.textContent =
            `Final Score: ${percentage}%`;


        nextQuestionBtn.textContent =
            "Close Test";

        nextQuestionBtn.disabled =
            false;

        nextQuestionBtn.onclick =
            closeTest;

        showToast(
            `Test completed: ${percentage}%`
        );

    }


    /* =================================================
       CLOSE TEST
    ================================================= */

    function closeTest() {

        testModal.classList.remove(
            "active"
        );

        document.body.classList.remove(
            "modal-open"
        );

        nextQuestionBtn.onclick = null;

        nextQuestionBtn.textContent =
            "Next →";

    }


    /* =================================================
       CLOSE TEST BUTTON
    ================================================= */

    closeTestModal.addEventListener(
        "click",
        closeTest
    );


    /* =================================================
       CLICK OUTSIDE TEST MODAL
    ================================================= */

    testModal.addEventListener(
        "click",
        event => {

            if (
                event.target === testModal
            ) {

                closeTest();

            }

        }
    );


    /* =================================================
       ESC KEY
    ================================================= */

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


    /* =================================================
       NEXT MODULE
    ================================================= */

    nextModuleBtn.addEventListener(
        "click",
        () => {

            window.location.href =
                "react-fundamentals.html";

        }
    );


    /* =================================================
       RESTORE ASSIGNMENT STATE
    ================================================= */

    const assignmentStarted =
        localStorage.getItem(
            "javascriptAssignmentStarted"
        );

    if (
        assignmentStarted === "true"
    ) {

        assignmentBtn.textContent =
            "Assignment Started ✓";

        assignmentBtn.disabled =
            true;

    }


    /* =================================================
       RESTORE LAST TEST SCORE
    ================================================= */

    const savedTestScore =
        localStorage.getItem(
            "javascriptTestScore"
        );

    if (savedTestScore !== null) {

        startTestBtn.textContent =
            `Retake JavaScript Test • Last Score ${savedTestScore}%`;

    }


    /* =================================================
       INITIALIZE
    ================================================= */

    updateProgress();

    updateTopicButtons();

});