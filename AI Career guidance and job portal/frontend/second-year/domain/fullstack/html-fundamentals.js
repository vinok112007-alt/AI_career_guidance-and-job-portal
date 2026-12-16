/* =========================================================
   HTML FUNDAMENTALS
   AI CAREER GUIDANCE
   Interactive Learning Module
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       STORAGE
    ===================================================== */

    const STORAGE_KEY = "htmlFundamentalsProgress";

    const defaultProgress = {
        topics: [],
        practices: [],
        assignmentStarted: false,
        testCompleted: false,
        testScore: 0
    };

    let progress = loadProgress();


    function loadProgress() {

        try {

            const saved =
                localStorage.getItem(STORAGE_KEY);

            if (!saved) {
                return { ...defaultProgress };
            }

            return {
                ...defaultProgress,
                ...JSON.parse(saved)
            };

        } catch (error) {

            console.error(
                "Could not load progress:",
                error
            );

            return { ...defaultProgress };
        }
    }


    function saveProgress() {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(progress)
        );

        updateProgress();
    }



    /* =====================================================
       DOM ELEMENTS
    ===================================================== */

    const moduleProgress =
        document.getElementById("moduleProgress");

    const moduleProgressBar =
        document.getElementById("moduleProgressBar");

    const startLearningBtn =
        document.getElementById("startLearningBtn");

    const continueBtn =
        document.getElementById("continueBtn");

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

    const practiceSection =
        document.getElementById("practice");

    const assignmentBtn =
        document.getElementById("assignmentBtn");

    const startTestBtn =
        document.getElementById("startTestBtn");

    const testModal =
        document.getElementById("testModal");

    const closeTestModal =
        document.getElementById("closeTestModal");

    const testQuestionNumber =
        document.getElementById(
            "testQuestionNumber"
        );

    const testScore =
        document.getElementById("testScore");

    const testQuestion =
        document.getElementById("testQuestion");

    const testOptions =
        document.getElementById("testOptions");

    const testFeedback =
        document.getElementById("testFeedback");

    const nextQuestionBtn =
        document.getElementById(
            "nextQuestionBtn"
        );

    const nextModuleBtn =
        document.getElementById(
            "nextModuleBtn"
        );

    const toast =
        document.getElementById("toast");



    /* =====================================================
       TOPIC DATA
    ===================================================== */

    const topics = {

        1: {

            title:
                "HTML Document Structure",

            description:
                "Learn how a browser understands an HTML document and why every HTML page follows a basic structure.",

            points: [

                "Understand <!DOCTYPE html>",

                "Understand the <html> root element",

                "Learn the purpose of <head>",

                "Learn the purpose of <body>",

                "Understand metadata and page title"

            ],

            task:
                "Create a basic HTML document from scratch containing a title, heading and paragraph."
        },


        2: {

            title:
                "HTML Elements & Attributes",

            description:
                "Learn how HTML elements represent content and how attributes provide additional information.",

            points: [

                "Understand opening and closing tags",

                "Learn nested elements",

                "Understand attributes",

                "Use class and id attributes",

                "Understand parent and child elements"

            ],

            task:
                "Create a student profile using headings, paragraphs, div elements, class attributes and id attributes."
        },


        3: {

            title:
                "Semantic HTML",

            description:
                "Semantic HTML gives meaning to your page structure and improves accessibility, SEO and maintainability.",

            points: [

                "Use <header>",

                "Use <nav>",

                "Use <main>",

                "Use <section> and <article>",

                "Use <aside> and <footer>"

            ],

            task:
                "Build a simple college website structure using semantic HTML elements instead of using only <div>."
        },


        4: {

            title:
                "Links & Media",

            description:
                "Learn how to connect webpages and display images, audio and video content.",

            points: [

                "Create links with <a>",

                "Use relative and absolute URLs",

                "Add images using <img>",

                "Understand alt text",

                "Embed audio and video"

            ],

            task:
                "Create a personal webpage containing profile image, GitHub link, LinkedIn link and one video."
        },


        5: {

            title:
                "Forms & Input",

            description:
                "Forms allow websites to collect information from users. Learn how real-world registration forms are structured.",

            points: [

                "Understand <form>",

                "Use <label>",

                "Use different input types",

                "Use radio buttons and checkboxes",

                "Use select and textarea",

                "Understand required validation"

            ],

            task:
                "Build a student registration form with name, email, phone, gender, department, skills and message."
        },


        6: {

            title:
                "Tables & Lists",

            description:
                "Learn how to display structured information using ordered lists, unordered lists and HTML tables.",

            points: [

                "Create unordered lists",

                "Create ordered lists",

                "Understand table rows",

                "Use table headings",

                "Use colspan and rowspan",

                "Structure data accessibly"

            ],

            task:
                "Create a student marks table containing name, subject, marks, grade and total."
        }

    };



    /* =====================================================
       TOPIC MODAL
    ===================================================== */

    let currentTopic = null;


    function openTopic(topicId) {

        const topic =
            topics[topicId];

        if (!topic) return;

        currentTopic = topicId;

        modalLabel.textContent =
            `TOPIC ${String(topicId).padStart(2, "0")}`;

        modalTitle.textContent =
            topic.title;

        modalDescription.textContent =
            topic.description;

        modalTopics.innerHTML = "";

        topic.points.forEach(point => {

            const li =
                document.createElement("li");

            li.textContent = point;

            modalTopics.appendChild(li);

        });

        modalTask.textContent =
            topic.task;


        const isCompleted =
            progress.topics.includes(
                Number(topicId)
            );


        completeTopicBtn.textContent =
            isCompleted
                ? "Topic Completed ✓"
                : "Mark Topic Complete ✓";


        completeTopicBtn.disabled =
            isCompleted;


        if (isCompleted) {

            completeTopicBtn.style.opacity =
                "0.55";

            completeTopicBtn.style.cursor =
                "not-allowed";

        } else {

            completeTopicBtn.style.opacity =
                "1";

            completeTopicBtn.style.cursor =
                "pointer";
        }


        topicModal.classList.add("show");

        document.body.style.overflow =
            "hidden";
    }



    function closeTopicModal() {

        topicModal.classList.remove("show");

        document.body.style.overflow =
            "";
    }



    /* =====================================================
       TOPIC BUTTONS
    ===================================================== */

    const topicButtons =
        document.querySelectorAll(
            ".topic-btn"
        );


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



    /* =====================================================
       COMPLETE TOPIC
    ===================================================== */

    completeTopicBtn.addEventListener(
        "click",
        () => {

            if (!currentTopic) return;

            const topicId =
                Number(currentTopic);


            if (
                !progress.topics.includes(
                    topicId
                )
            ) {

                progress.topics.push(
                    topicId
                );

                saveProgress();

                showToast(
                    "Topic completed successfully ✓"
                );

                updateTopicCards();

                closeTopicModal();

            }

        }
    );



    /* =====================================================
       UPDATE TOPIC CARDS
    ===================================================== */

    function updateTopicCards() {

        topicButtons.forEach(button => {

            const topicId =
                Number(
                    button.dataset.topicId
                );

            const card =
                button.closest(
                    ".topic-card"
                );


            if (
                progress.topics.includes(
                    topicId
                )
            ) {

                card.classList.add(
                    "completed"
                );

                button.textContent =
                    "Completed ✓";

            } else {

                card.classList.remove(
                    "completed"
                );

                button.textContent =
                    "Learn Topic →";
            }

        });

    }



    /* =====================================================
       START LEARNING
    ===================================================== */

    startLearningBtn.addEventListener(
        "click",
        () => {

            const firstIncomplete =
                topicsOrder().find(
                    id =>
                        !progress.topics.includes(
                            id
                        )
                );


            if (firstIncomplete) {

                openTopic(
                    firstIncomplete
                );

            } else {

                showToast(
                    "All HTML topics completed! 🎉"
                );

            }

        }
    );



    function topicsOrder() {

        return [1, 2, 3, 4, 5, 6];

    }



    /* =====================================================
       CONTINUE LEARNING
    ===================================================== */

    continueBtn.addEventListener(
        "click",
        () => {

            const nextTopic =
                topicsOrder().find(
                    id =>
                        !progress.topics.includes(
                            id
                        )
                );


            if (nextTopic) {

                openTopic(nextTopic);

            } else {

                practiceSection.scrollIntoView({
                    behavior: "smooth"
                });

                showToast(
                    "Topics completed. Start practicing! 🚀"
                );

            }

        }
    );



    /* =====================================================
       PRACTICE DATA
    ===================================================== */

    const practiceButtons =
        document.querySelectorAll(
            ".practice-btn"
        );


    practiceButtons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const practiceId =
                    Number(
                        button.dataset.practice
                    );


                if (
                    !progress.practices.includes(
                        practiceId
                    )
                ) {

                    progress.practices.push(
                        practiceId
                    );

                    saveProgress();

                    button.textContent =
                        "Practice Started ✓";

                    showToast(
                        `Practice ${practiceId} started`
                    );

                } else {

                    button.textContent =
                        "Practice In Progress ✓";

                    showToast(
                        "This practice is already started"
                    );

                }

            }
        );

    });



    /* =====================================================
       ASSIGNMENT
    ===================================================== */

    assignmentBtn.addEventListener(
        "click",
        () => {

            progress.assignmentStarted =
                true;

            saveProgress();

            assignmentBtn.textContent =
                "Assignment In Progress ✓";

            assignmentBtn.disabled =
                true;

            assignmentBtn.style.opacity =
                "0.65";

            showToast(
                "Assignment added to your learning progress"
            );

        }
    );



    /* =====================================================
       TEST DATA
    ===================================================== */

    const testQuestions = [

        {

            question:
                "Which declaration tells the browser that the document uses HTML5?",

            options: [

                "<html5>",

                "<doctype>",

                "<!DOCTYPE html>",

                "<html version='5'>"

            ],

            answer: 2

        },


        {

            question:
                "Which element contains the visible content of a webpage?",

            options: [

                "<head>",

                "<body>",

                "<meta>",

                "<title>"

            ],

            answer: 1

        },


        {

            question:
                "Which element is used for the main content of a webpage?",

            options: [

                "<main>",

                "<section>",

                "<content>",

                "<article>"

            ],

            answer: 0

        },


        {

            question:
                "Which attribute provides alternative text for an image?",

            options: [

                "src",

                "title",

                "alt",

                "href"

            ],

            answer: 2

        },


        {

            question:
                "Which element is used to create a hyperlink?",

            options: [

                "<link>",

                "<a>",

                "<href>",

                "<url>"

            ],

            answer: 1

        },


        {

            question:
                "Which element is used to create a form?",

            options: [

                "<input>",

                "<form>",

                "<fieldset>",

                "<collect>"

            ],

            answer: 1

        },


        {

            question:
                "Which input type is used for an email address?",

            options: [

                'type="mail"',

                'type="email"',

                'type="text-email"',

                'type="address"'

            ],

            answer: 1

        },


        {

            question:
                "Which element creates an unordered list?",

            options: [

                "<ol>",

                "<list>",

                "<ul>",

                "<li>"

            ],

            answer: 2

        },


        {

            question:
                "Which element represents a table heading cell?",

            options: [

                "<td>",

                "<tr>",

                "<th>",

                "<theadcell>"

            ],

            answer: 2

        },


        {

            question:
                "Which semantic element normally contains website navigation?",

            options: [

                "<navigate>",

                "<navigation>",

                "<nav>",

                "<links>"

            ],

            answer: 2

        }

    ];



    let currentQuestion = 0;

    let score = 0;

    let selectedAnswer = null;

    let answerLocked = false;



    /* =====================================================
       START TEST
    ===================================================== */

    startTestBtn.addEventListener(
        "click",
        startTest
    );


    function startTest() {

        currentQuestion = 0;

        score = 0;

        selectedAnswer = null;

        answerLocked = false;

        testModal.classList.add(
            "show"
        );

        document.body.style.overflow =
            "hidden";

        renderQuestion();

    }



    /* =====================================================
       RENDER QUESTION
    ===================================================== */

    function renderQuestion() {

        const question =
            testQuestions[
                currentQuestion
            ];


        testQuestionNumber.textContent =
            `QUESTION ${
                currentQuestion + 1
            } / ${
                testQuestions.length
            }`;


        testScore.textContent =
            `Score: ${score}`;


        testQuestion.textContent =
            question.question;


        testOptions.innerHTML = "";


        testFeedback.textContent =
            "Select an answer";


        nextQuestionBtn.textContent =
            currentQuestion ===
            testQuestions.length - 1

                ? "Finish Test"

                : "Next →";


        selectedAnswer = null;

        answerLocked = false;


        question.options.forEach(
            (option, index) => {

                const button =
                    document.createElement(
                        "button"
                    );


                button.className =
                    "test-option";


                button.textContent =
                    option;


                button.dataset.index =
                    index;


                button.addEventListener(
                    "click",
                    () =>
                        selectAnswer(
                            index
                        )
                );


                testOptions.appendChild(
                    button
                );

            }
        );

    }



    /* =====================================================
       SELECT ANSWER
    ===================================================== */

    function selectAnswer(index) {

        if (answerLocked) return;

        selectedAnswer = index;

        const question =
            testQuestions[
                currentQuestion
            ];


        const options =
            document.querySelectorAll(
                ".test-option"
            );


        options.forEach(
            option => {

                option.classList.remove(
                    "selected"
                );

            }
        );


        options[index].classList.add(
            "selected"
        );


        answerLocked = true;


        if (
            index === question.answer
        ) {

            score++;

            options[index].classList.add(
                "correct"
            );

            testFeedback.textContent =
                "Correct answer ✓";

            testFeedback.style.color =
                "#3ee4a3";

        } else {

            options[index].classList.add(
                "wrong"
            );

            options[
                question.answer
            ].classList.add(
                "correct"
            );

            testFeedback.textContent =
                "Incorrect. Correct answer highlighted.";

            testFeedback.style.color =
                "#ff9eb3";
        }


        testScore.textContent =
            `Score: ${score}`;
    }



    /* =====================================================
       NEXT QUESTION
    ===================================================== */

    nextQuestionBtn.addEventListener(
        "click",
        () => {

            if (!answerLocked) {

                testFeedback.textContent =
                    "Please select an answer first.";

                testFeedback.style.color =
                    "#ffb76b";

                return;
            }


            if (
                currentQuestion <
                testQuestions.length - 1
            ) {

                currentQuestion++;

                renderQuestion();

            } else {

                finishTest();

            }

        }
    );



    /* =====================================================
       FINISH TEST
    ===================================================== */

    function finishTest() {

        progress.testCompleted =
            true;

        progress.testScore =
            score;

        saveProgress();


        const percentage =
            Math.round(
                (
                    score /
                    testQuestions.length
                ) * 100
            );


        testQuestion.textContent =
            "HTML Test Completed 🎉";


        testQuestion.style.color =
            "#ffffff";


        testOptions.innerHTML = `

            <div
                style="
                    padding:25px;
                    text-align:center;
                    border:1px solid rgba(62,228,163,.2);
                    border-radius:16px;
                    background:rgba(62,228,163,.06);
                "
            >

                <div
                    style="
                        font-size:45px;
                        font-weight:900;
                        color:#3ee4a3;
                    "
                >
                    ${percentage}%
                </div>

                <p
                    style="
                        margin-top:8px;
                        color:#aeb9d5;
                        font-size:13px;
                    "
                >
                    You scored
                    ${score}
                    out of
                    ${testQuestions.length}
                </p>

            </div>

        `;


        testQuestionNumber.textContent =
            "TEST COMPLETED";


        testScore.textContent =
            `Final Score: ${score}`;


        testFeedback.textContent =
            getTestMessage(
                percentage
            );


        testFeedback.style.color =
            "#3ee4a3";


        nextQuestionBtn.textContent =
            "Close";


        nextQuestionBtn.onclick =
            closeTestModal;


        showToast(
            `Test completed: ${percentage}%`
        );

    }



    function getTestMessage(
        percentage
    ) {

        if (percentage >= 90) {

            return "Excellent HTML understanding. You are ready for CSS.";

        }

        if (percentage >= 70) {

            return "Good job. Review the missed concepts before moving on.";

        }

        if (percentage >= 50) {

            return "You understand the basics, but you need more practice.";

        }

        return "Do not rush to CSS. Revise HTML fundamentals and retake the test.";

    }



    /* =====================================================
       CLOSE TEST
    ===================================================== */

    closeTestModal.addEventListener(
        "click",
        closeTestModalHandler
    );


    function closeTestModalHandler() {

        testModal.classList.remove(
            "show"
        );

        document.body.style.overflow =
            "";

        resetTestButton();

    }


    function resetTestButton() {

        nextQuestionBtn.onclick =
            null;

        nextQuestionBtn.textContent =
            "Next →";

        nextQuestionBtn.addEventListener(
            "click",
            nextQuestionHandler
        );

    }


    function nextQuestionHandler() {

        if (!answerLocked) {

            testFeedback.textContent =
                "Please select an answer first.";

            return;
        }


        if (
            currentQuestion <
            testQuestions.length - 1
        ) {

            currentQuestion++;

            renderQuestion();

        } else {

            finishTest();

        }

    }


    /* Replace initial listener with clean handler */

    nextQuestionBtn.removeEventListener(
        "click",
        () => {}
    );

    nextQuestionBtn.addEventListener(
        "click",
        nextQuestionHandler
    );



    /* =====================================================
       CLOSE TOPIC MODAL
    ===================================================== */

    closeModal.addEventListener(
        "click",
        closeTopicModal
    );



    /* =====================================================
       CLOSE MODALS WHEN CLICKING OUTSIDE
    ===================================================== */

    topicModal.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                topicModal
            ) {

                closeTopicModal();

            }

        }
    );


    testModal.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                testModal
            ) {

                closeTestModalHandler();

            }

        }
    );



    /* =====================================================
       ESC KEY
    ===================================================== */

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape"
            ) {

                closeTopicModal();

                closeTestModalHandler();

            }

        }
    );



    /* =====================================================
       NEXT MODULE
    ===================================================== */

    nextModuleBtn.addEventListener(
        "click",
        () => {

            window.location.href =
                "css-fundamentals.html";

        }
    );



    /* =====================================================
       PROGRESS CALCULATION
       ===================================================== */

    function calculateProgress() {

        /*
         * 6 topics
         * 3 practices
         * assignment
         * test
         *
         * Total = 11 learning milestones
         */

        const total =
            6 + 3 + 1 + 1;


        let completed = 0;


        completed +=
            progress.topics.length;


        completed +=
            progress.practices.length;


        if (
            progress.assignmentStarted
        ) {

            completed++;

        }


        if (
            progress.testCompleted
        ) {

            completed++;

        }


        return Math.min(
            100,
            Math.round(
                (completed / total) * 100
            )
        );

    }



    /* =====================================================
       UPDATE PROGRESS UI
       ===================================================== */

    function updateProgress() {

        const percentage =
            calculateProgress();


        moduleProgress.textContent =
            `${percentage}%`;


        moduleProgressBar.style.width =
            `${percentage}%`;


        updateAssignmentUI();

        updateTestUI();

        updateTopicCards();

        updatePracticeUI();

    }



    /* =====================================================
       ASSIGNMENT UI
       ===================================================== */

    function updateAssignmentUI() {

        if (
            progress.assignmentStarted
        ) {

            assignmentBtn.textContent =
                "Assignment In Progress ✓";

            assignmentBtn.disabled =
                true;

            assignmentBtn.style.opacity =
                "0.65";

        } else {

            assignmentBtn.textContent =
                "Mark Assignment Started";

            assignmentBtn.disabled =
                false;

            assignmentBtn.style.opacity =
                "1";

        }

    }



    /* =====================================================
       TEST UI
       ===================================================== */

    function updateTestUI() {

        if (
            progress.testCompleted
        ) {

            const percentage =
                Math.round(
                    (
                        progress.testScore /
                        testQuestions.length
                    ) * 100
                );


            startTestBtn.textContent =
                `Retake Test • ${percentage}%`;

        } else {

            startTestBtn.textContent =
                "Start HTML Test 🧠";

        }

    }



    /* =====================================================
       PRACTICE UI
       ===================================================== */

    function updatePracticeUI() {

        practiceButtons.forEach(
            button => {

                const practiceId =
                    Number(
                        button.dataset.practice
                    );


                if (
                    progress.practices.includes(
                        practiceId
                    )
                ) {

                    button.textContent =
                        "Practice In Progress ✓";

                } else {

                    button.textContent =
                        "Start Practice →";

                }

            }
        );

    }



    /* =====================================================
       TOAST
       ===================================================== */

    let toastTimer;


    function showToast(message) {

        toast.textContent =
            message;


        toast.classList.add(
            "show"
        );


        clearTimeout(
            toastTimer
        );


        toastTimer =
            setTimeout(
                () => {

                    toast.classList.remove(
                        "show"
                    );

                },
                2600
            );

    }



    /* =====================================================
       KEYBOARD SHORTCUTS
       ===================================================== */

    document.addEventListener(
        "keydown",
        event => {

            /*
             * Press L to start/continue learning
             */

            if (
                event.key.toLowerCase() ===
                "l"
            ) {

                if (
                    document.activeElement.tagName !==
                    "INPUT" &&
                    document.activeElement.tagName !==
                    "TEXTAREA"
                ) {

                    continueBtn.click();

                }

            }

        }
    );



    /* =====================================================
       INITIALIZE
    ===================================================== */

    updateProgress();

    updateTopicCards();

    updatePracticeUI();

    updateAssignmentUI();

    updateTestUI();



    /* =====================================================
       CONSOLE INFO
    ===================================================== */

    console.log(
        "%cHTML Fundamentals loaded successfully 🚀",
        "color:#43d7ff;font-size:14px;font-weight:bold;"
    );

    console.log(
        "Progress:",
        progress
    );

});