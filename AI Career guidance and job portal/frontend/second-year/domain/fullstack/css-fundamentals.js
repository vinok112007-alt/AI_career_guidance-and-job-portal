/* =========================================================
   CSS FUNDAMENTALS
   AI CAREER GUIDANCE
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {


    /* =====================================================
       ELEMENTS
       ===================================================== */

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


    /* =====================================================
       MODAL ELEMENTS
       ===================================================== */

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


    /* =====================================================
       TEST ELEMENTS
       ===================================================== */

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


    /* =====================================================
       TOAST
       ===================================================== */

    const toast =
        document.getElementById("toast");


    /* =====================================================
       STORAGE
       ===================================================== */

    const STORAGE_KEY =
        "aiCareer_cssFundamentals_progress";


    let savedProgress =
        JSON.parse(
            localStorage.getItem(STORAGE_KEY)
        ) || {

            completedTopics: [],

            completedPractices: [],

            assignmentCompleted: false,

            testCompleted: false,

            testScore: 0
        };


    /* =====================================================
       TOPIC DATA
       ===================================================== */

    const topics = {

        1: {

            label: "TOPIC 01 • FOUNDATION",

            title: "CSS Syntax & Selectors",

            description:
                "Learn how CSS connects with HTML and how selectors determine which elements receive styles.",

            topics: [

                "CSS syntax: selector, property and value",

                "Element selectors",

                "Class selectors",

                "ID selectors",

                "Attribute selectors",

                "Pseudo-classes",

                "CSS specificity",

                "How the cascade works"
            ],

            task:
                "Create a student profile page containing a heading, paragraph, button and image. Style each element using element, class and ID selectors. Then experiment with specificity and observe which rule wins."
        },


        2: {

            label: "TOPIC 02 • FOUNDATION",

            title: "Box Model",

            description:
                "Understand how every HTML element occupies space through content, padding, border and margin.",

            topics: [

                "Content area",

                "Width and height",

                "Padding",

                "Border",

                "Margin",

                "box-sizing",

                "content-box vs border-box",

                "Spacing problems"
            ],

            task:
                "Create three cards with different padding, border and margin values. Use box-sizing: border-box and compare the final dimensions of each card."
        },


        3: {

            label: "TOPIC 03 • STYLING",

            title: "Colors & Typography",

            description:
                "Learn how colors, fonts, text spacing, shadows and gradients create visual hierarchy.",

            topics: [

                "HEX colors",

                "RGB and RGBA",

                "HSL colors",

                "Font family",

                "Font size",

                "Font weight",

                "Line height",

                "Letter spacing",

                "Text shadows",

                "Gradients"
            ],

            task:
                "Design a student profile card using a primary color, secondary color, heading font, paragraph font and a subtle box-shadow. Make sure the text remains readable."
        },


        4: {

            label: "TOPIC 04 • LAYOUT",

            title: "Flexbox",

            description:
                "Use Flexbox to create flexible one-dimensional layouts such as navigation bars, card rows and aligned components.",

            topics: [

                "display: flex",

                "flex-direction",

                "justify-content",

                "align-items",

                "gap",

                "flex-wrap",

                "flex-grow",

                "flex-shrink",

                "align-self",

                "Responsive Flexbox"
            ],

            task:
                "Build a navigation bar with a logo on the left and navigation links on the right. Make the layout responsive using Flexbox and flex-wrap."
        },


        5: {

            label: "TOPIC 05 • LAYOUT",

            title: "CSS Grid",

            description:
                "Learn two-dimensional layout systems for dashboards, galleries and complex application interfaces.",

            topics: [

                "display: grid",

                "grid-template-columns",

                "grid-template-rows",

                "gap",

                "grid-column",

                "grid-row",

                "repeat()",

                "minmax()",

                "grid-template-areas",

                "Responsive Grid"
            ],

            task:
                "Create a student dashboard containing six cards. Use CSS Grid to create three columns on desktop and one column on mobile."
        },


        6: {

            label: "TOPIC 06 • RESPONSIVE",

            title: "Responsive Design",

            description:
                "Make your interface usable across phones, tablets, laptops and large desktop screens.",

            topics: [

                "Viewport concept",

                "Mobile-first design",

                "Media queries",

                "Breakpoints",

                "Flexible widths",

                "Responsive typography",

                "Responsive images",

                "CSS Grid responsiveness",

                "Flexbox responsiveness"
            ],

            task:
                "Take your dashboard and make it responsive. Use a mobile-first approach and create layouts for mobile, tablet and desktop."
        },


        7: {

            label: "TOPIC 07 • INTERACTION",

            title: "Transitions & Animations",

            description:
                "Create smooth UI interactions using transitions, transforms and CSS keyframe animations.",

            topics: [

                "transition",

                "transition-duration",

                "transition-timing-function",

                "transform",

                "translate",

                "scale",

                "rotate",

                "animation",

                "@keyframes",

                "Animation timing"
            ],

            task:
                "Create a project card with a hover effect. Move the card upward slightly, increase its shadow and animate a button when the user hovers over it."
        },


        8: {

            label: "TOPIC 08 • ADVANCED",

            title: "Modern CSS",

            description:
                "Learn modern CSS techniques that help you create maintainable and scalable interfaces.",

            topics: [

                "CSS custom properties",

                ":root variables",

                "Pseudo-elements",

                "::before",

                "::after",

                "position: relative",

                "position: absolute",

                "z-index",

                "CSS functions",

                "Maintainable CSS"
            ],

            task:
                "Create a reusable theme using CSS variables. Use pseudo-elements to add decorative effects and z-index to control the visual layering."
        }

    };


    /* =====================================================
       TEST QUESTIONS
       ===================================================== */

    const questions = [

        {

            question:
                "Which CSS property is used to create space inside an element?",

            options: [
                "margin",
                "padding",
                "spacing",
                "gap"
            ],

            answer: 1
        },

        {

            question:
                "Which property is used to change the text color?",

            options: [
                "font-color",
                "text-color",
                "color",
                "foreground"
            ],

            answer: 2
        },

        {

            question:
                "Which CSS value enables Flexbox?",

            options: [
                "display: block",
                "display: flex",
                "position: flex",
                "layout: flex"
            ],

            answer: 1
        },

        {

            question:
                "Which property controls horizontal alignment in a Flexbox row?",

            options: [
                "align-items",
                "justify-content",
                "text-align",
                "horizontal-align"
            ],

            answer: 1
        },

        {

            question:
                "Which CSS layout system is designed for two-dimensional layouts?",

            options: [
                "Flexbox",
                "Float",
                "Grid",
                "Inline"
            ],

            answer: 2
        },

        {

            question:
                "Which CSS rule is used to create responsive breakpoints?",

            options: [
                "@responsive",
                "@screen",
                "@media",
                "@breakpoint"
            ],

            answer: 2
        },

        {

            question:
                "Which property controls the stacking order of positioned elements?",

            options: [
                "stack",
                "layer",
                "z-index",
                "position-index"
            ],

            answer: 2
        },

        {

            question:
                "Which property creates smooth changes between CSS states?",

            options: [
                "animation",
                "transition",
                "movement",
                "smooth"
            ],

            answer: 1
        },

        {

            question:
                "Which syntax creates a CSS custom property?",

            options: [
                "--primary-color",
                "$primary-color",
                "@primary-color",
                "var-primary-color"
            ],

            answer: 0
        },

        {

            question:
                "Which CSS property controls the space between Grid or Flexbox items?",

            options: [
                "space",
                "margin",
                "gap",
                "item-spacing"
            ],

            answer: 2
        }

    ];


    /* =====================================================
       STATE
       ===================================================== */

    let currentTopic = null;

    let currentQuestion = 0;

    let score = 0;

    let questionAnswered = false;


    /* =====================================================
       SAVE PROGRESS
       ===================================================== */

    function saveProgress() {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(savedProgress)
        );
    }


    /* =====================================================
       CALCULATE PROGRESS
       ===================================================== */

    function calculateProgress() {

        const topicProgress =
            savedProgress.completedTopics.length;

        const practiceProgress =
            savedProgress.completedPractices.length;

        const assignmentProgress =
            savedProgress.assignmentCompleted
                ? 1
                : 0;

        const testProgress =
            savedProgress.testCompleted
                ? 1
                : 0;


        const totalUnits = 8 + 3 + 1 + 1;

        const completedUnits =
            topicProgress +
            practiceProgress +
            assignmentProgress +
            testProgress;


        return Math.round(
            (completedUnits / totalUnits) * 100
        );
    }


    /* =====================================================
       UPDATE PROGRESS UI
       ===================================================== */

    function updateProgress() {

        const progress =
            calculateProgress();


        moduleProgress.textContent =
            `${progress}%`;


        moduleProgressBar.style.width =
            `${progress}%`;


        updateTopicCards();


        if (progress === 100) {

            showToast(
                "CSS Fundamentals completed! 🚀"
            );

        }

    }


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
                button.closest(".topic-card");


            if (
                savedProgress
                    .completedTopics
                    .includes(topicId)
            ) {

                card.classList.add(
                    "completed"
                );

                button.textContent =
                    "Completed ✓";

            }

        });

    }


    /* =====================================================
       TOAST
       ===================================================== */

    let toastTimer;


    function showToast(message) {

        toast.textContent = message;

        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer =
            setTimeout(() => {

                toast.classList.remove(
                    "show"
                );

            }, 2500);

    }


    /* =====================================================
       OPEN TOPIC MODAL
       ===================================================== */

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


        const isCompleted =
            savedProgress
                .completedTopics
                .includes(topicId);


        completeTopicBtn.textContent =
            isCompleted
                ? "Topic Completed ✓"
                : "Mark Topic Complete ✓";


        topicModal.classList.add(
            "active"
        );


        document.body.classList.add(
            "modal-open"
        );

    }


    /* =====================================================
       CLOSE TOPIC MODAL
       ===================================================== */

    function closeTopicModal() {

        topicModal.classList.remove(
            "active"
        );

        document.body.classList.remove(
            "modal-open"
        );

    }


    /* =====================================================
       TOPIC BUTTONS
       ===================================================== */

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


            if (
                !savedProgress
                    .completedTopics
                    .includes(currentTopic)
            ) {

                savedProgress
                    .completedTopics
                    .push(currentTopic);

                saveProgress();

                updateProgress();

                completeTopicBtn.textContent =
                    "Topic Completed ✓";

                showToast(
                    `Topic ${currentTopic} completed! +XP`
                );

            } else {

                showToast(
                    "You already completed this topic."
                );

            }

        }
    );


    /* =====================================================
       CLOSE MODAL
       ===================================================== */

    closeModal.addEventListener(
        "click",
        closeTopicModal
    );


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


    /* =====================================================
       START LEARNING
       ===================================================== */

    startLearningBtn.addEventListener(
        "click",
        () => {

            document
                .getElementById("topics")
                .scrollIntoView({
                    behavior: "smooth"
                });

            setTimeout(() => {

                openTopic(1);

            }, 500);

        }
    );


    /* =====================================================
       CONTINUE LEARNING
       ===================================================== */

    continueBtn.addEventListener(
        "click",
        () => {

            const completed =
                savedProgress.completedTopics;


            let nextTopic = 1;


            for (
                let i = 1;
                i <= 8;
                i++
            ) {

                if (
                    !completed.includes(i)
                ) {

                    nextTopic = i;

                    break;

                }

            }


            document
                .getElementById("topics")
                .scrollIntoView({
                    behavior: "smooth"
                });


            setTimeout(() => {

                openTopic(nextTopic);

            }, 500);

        }
    );


    /* =====================================================
       PRACTICE DATA
       ===================================================== */

    const practiceData = {

        1: {

            title:
                "Style a Student Profile",

            message:
                "Create a profile card using the box model, typography, colors and border-radius. Build it yourself instead of copying a template."
        },

        2: {

            title:
                "Build a Flexbox Navbar",

            message:
                "Create a navigation bar using display:flex, justify-content, align-items and gap. Test it at different screen sizes."
        },

        3: {

            title:
                "Create a Dashboard Grid",

            message:
                "Build a six-card dashboard using CSS Grid. Use three columns on desktop and one column on mobile."
        }

    };


    /* =====================================================
       PRACTICE BUTTONS
       ===================================================== */

    practiceButtons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const practiceId =
                    Number(
                        button.dataset.practice
                    );


                if (
                    !savedProgress
                        .completedPractices
                        .includes(practiceId)
                ) {

                    savedProgress
                        .completedPractices
                        .push(practiceId);

                    saveProgress();

                    updateProgress();

                }


                const practice =
                    practiceData[practiceId];


                if (practice) {

                    showToast(
                        `${practice.title} started!`
                    );

                    setTimeout(() => {

                        alert(
                            `${practice.title}\n\n${practice.message}\n\nBuild it in your VS Code project and come back after completing it.`
                        );

                    }, 300);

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

            if (
                !savedProgress.assignmentCompleted
            ) {

                savedProgress.assignmentCompleted =
                    true;

                saveProgress();

                updateProgress();

                showToast(
                    "Portfolio assignment started! 💻"
                );

            } else {

                showToast(
                    "Assignment already marked as started."
                );

            }


            document
                .getElementById("practice")
                .scrollIntoView({
                    behavior: "smooth"
                });

        }
    );


    /* =====================================================
       OPEN TEST
       ===================================================== */

    function openTest() {

        currentQuestion = 0;

        score = 0;

        questionAnswered = false;

        testScore.textContent =
            "Score: 0";

        renderQuestion();

        testModal.classList.add(
            "active"
        );

        document.body.classList.add(
            "modal-open"
        );

    }


    /* =====================================================
       RENDER QUESTION
       ===================================================== */

    function renderQuestion() {

        const question =
            questions[currentQuestion];


        if (!question) return;


        questionAnswered = false;


        testQuestionNumber.textContent =
            `QUESTION ${String(
                currentQuestion + 1
            ).padStart(2, "0")} / ${questions.length}`;


        testScore.textContent =
            `Score: ${score}`;


        testQuestion.textContent =
            question.question;


        testFeedback.textContent =
            "Select an answer";


        testOptions.innerHTML = "";


        question.options.forEach(
            (option, index) => {

                const button =
                    document.createElement(
                        "button"
                    );


                button.className =
                    "test-option";


                button.textContent =
                    `${String.fromCharCode(
                        65 + index
                    )}. ${option}`;


                button.dataset.index =
                    index;


                button.addEventListener(
                    "click",
                    () => {

                        selectAnswer(
                            index,
                            button
                        );

                    }
                );


                testOptions.appendChild(
                    button
                );

            }
        );


        if (
            currentQuestion ===
            questions.length - 1
        ) {

            nextQuestionBtn.textContent =
                "Finish Test ✓";

        } else {

            nextQuestionBtn.textContent =
                "Next →";

        }

    }


    /* =====================================================
       SELECT ANSWER
       ===================================================== */

    function selectAnswer(
        selectedIndex,
        selectedButton
    ) {

        if (questionAnswered) return;


        questionAnswered = true;


        const question =
            questions[currentQuestion];


        const allOptions =
            document.querySelectorAll(
                ".test-option"
            );


        allOptions.forEach(
            button => {

                button.disabled = true;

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
                "Correct! 🎯";

            testFeedback.style.color =
                "#86efac";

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
                "Incorrect. Review this concept.";

            testFeedback.style.color =
                "#fca5a5";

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

            if (!questionAnswered) {

                showToast(
                    "Choose an answer first."
                );

                return;

            }


            if (
                currentQuestion <
                questions.length - 1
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

        const percentage =
            Math.round(
                (score / questions.length) * 100
            );


        savedProgress.testCompleted =
            true;


        savedProgress.testScore =
            percentage;


        saveProgress();

        updateProgress();


        let message;


        if (percentage >= 90) {

            message =
                "Excellent CSS knowledge! 🔥";

        } else if (percentage >= 70) {

            message =
                "Good job! Strengthen a few concepts.";

        } else if (percentage >= 50) {

            message =
                "You need more practice before moving on.";

        } else {

            message =
                "Go back to the topics and rebuild your fundamentals.";

        }


        testQuestionNumber.textContent =
            "TEST COMPLETED";


        testQuestion.textContent =
            `You scored ${score}/${questions.length} (${percentage}%)`;


        testOptions.innerHTML = `

            <div class="preview-option correct">

                ${message}

            </div>

            <div class="preview-option">

                Keep practicing Flexbox, Grid,
                responsive design and CSS architecture.

            </div>

        `;


        testFeedback.textContent =
            "Your result has been saved.";


        nextQuestionBtn.textContent =
            "Close Test";


        nextQuestionBtn.onclick =
            closeTest;

    }


    /* =====================================================
       START TEST
       ===================================================== */

    startTestBtn.addEventListener(
        "click",
        openTest
    );


    /* =====================================================
       CLOSE TEST
       ===================================================== */

    function closeTest() {

        testModal.classList.remove(
            "active"
        );

        document.body.classList.remove(
            "modal-open"
        );

        nextQuestionBtn.onclick = null;

        nextQuestionBtn.addEventListener(
            "click",
            nextQuestionHandler
        );

    }


    function nextQuestionHandler() {

        if (!questionAnswered) {

            showToast(
                "Choose an answer first."
            );

            return;

        }


        if (
            currentQuestion <
            questions.length - 1
        ) {

            currentQuestion++;

            renderQuestion();

        } else {

            finishTest();

        }

    }


    closeTestModal.addEventListener(
        "click",
        closeTest
    );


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


    /* =====================================================
       NEXT MODULE
       ===================================================== */

    nextModuleBtn.addEventListener(
        "click",
        () => {

            const nextModulePath =
                "javascript-fundamentals.html";


            showToast(
                "Opening JavaScript Fundamentals..."
            );


            setTimeout(() => {

                window.location.href =
                    nextModulePath;

            }, 700);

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

                if (
                    topicModal.classList.contains(
                        "active"
                    )
                ) {

                    closeTopicModal();

                }


                if (
                    testModal.classList.contains(
                        "active"
                    )
                ) {

                    closeTest();

                }

            }

        }
    );


    /* =====================================================
       CLOSE TEST WITH ORIGINAL HANDLER
       ===================================================== */

    nextQuestionBtn.addEventListener(
        "click",
        nextQuestionHandler
    );


    /* =====================================================
       INITIALIZE
       ===================================================== */

    updateProgress();


    /* =====================================================
       WELCOME MESSAGE
       ===================================================== */

    setTimeout(() => {

        if (
            savedProgress.completedTopics.length === 0
        ) {

            showToast(
                "CSS Fundamentals ready. Start learning! 🎨"
            );

        }

    }, 1200);


});