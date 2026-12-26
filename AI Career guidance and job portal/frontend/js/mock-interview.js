/* ============================================================
   AI CAREER GUIDANCE
   1st YEAR MOCK INTERVIEW SYSTEM
   mock-interview.js
============================================================ */

"use strict";

/* ============================================================
   CONFIGURATION
============================================================ */

const STORAGE_KEY = "aiMockInterview";

const DEFAULT_XP =
    parseInt(localStorage.getItem("xp")) || 0;

let interviewType = "mixed";
let selectedTopic = "all";
let selectedDifficulty = "beginner";
let selectedQuestionCount = 5;

let currentQuestionIndex = 0;
let interviewQuestions = [];

let currentQuestion = null;

let timerInterval = null;
let questionStartTime = null;
let remainingTime = 60;

let isInterviewRunning = false;
let isEvaluating = false;

let interviewResults = [];

let totalInterviewXP = 0;
let totalAnswerTime = 0;


/* ============================================================
   1ST YEAR QUESTION DATABASE
============================================================ */

const interviewQuestionsDB = [

/* ================= PYTHON ================= */

{
    id: 1,
    type: "technical",
    topic: "python",
    difficulty: "beginner",

    question:
        "What is Python and why is it popular among developers?",

    keywords: [
        "programming language",
        "high level",
        "interpreted",
        "easy",
        "readable"
    ],

    expected:
        "Python is a high-level, interpreted programming language known for its simple syntax and readability. It is widely used in web development, automation, data science, AI and scripting.",

    hint:
        "Think about Python's simplicity, readability and common applications."
},

{
    id: 2,
    type: "technical",
    topic: "python",
    difficulty: "beginner",

    question:
        "What is the difference between a list and a tuple in Python?",

    keywords: [
        "list",
        "tuple",
        "mutable",
        "immutable"
    ],

    expected:
        "A list is mutable, meaning its elements can be changed after creation. A tuple is immutable, meaning its elements cannot be changed after creation.",

    hint:
        "Focus on whether the collection can be modified."
},

{
    id: 3,
    type: "technical",
    topic: "python",
    difficulty: "beginner",

    question:
        "What are variables in Python?",

    keywords: [
        "variable",
        "value",
        "memory",
        "name"
    ],

    expected:
        "A variable is a name that refers to a value or object in memory. Python variables do not require explicit type declaration.",

    hint:
        "Think about how Python stores and accesses data."
},

{
    id: 4,
    type: "technical",
    topic: "python",
    difficulty: "beginner",

    question:
        "What is the difference between == and = in Python?",

    keywords: [
        "assignment",
        "comparison",
        "equal"
    ],

    expected:
        "The single equals sign is used for assignment, while double equals is used to compare two values.",

    hint:
        "One stores a value; the other checks equality."
},

{
    id: 5,
    type: "technical",
    topic: "python",
    difficulty: "beginner",

    question:
        "What is a function in Python?",

    keywords: [
        "function",
        "block",
        "code",
        "reuse",
        "def"
    ],

    expected:
        "A function is a reusable block of code designed to perform a specific task. In Python, functions are commonly defined using the def keyword.",

    hint:
        "Think about reusable code."
},

/* ================= PROGRAMMING ================= */

{
    id: 6,
    type: "technical",
    topic: "programming",
    difficulty: "beginner",

    question:
        "What is an algorithm?",

    keywords: [
        "algorithm",
        "steps",
        "problem",
        "solution"
    ],

    expected:
        "An algorithm is a finite sequence of well-defined steps used to solve a problem or perform a computation.",

    hint:
        "Think of a recipe for solving a programming problem."
},

{
    id: 7,
    type: "technical",
    topic: "programming",
    difficulty: "beginner",

    question:
        "What is a programming language?",

    keywords: [
        "language",
        "computer",
        "instructions",
        "program"
    ],

    expected:
        "A programming language is a formal language used by programmers to write instructions that a computer can execute.",

    hint:
        "How do humans communicate instructions to computers?"
},

{
    id: 8,
    type: "technical",
    topic: "programming",
    difficulty: "beginner",

    question:
        "What is a loop and why is it used?",

    keywords: [
        "loop",
        "repeat",
        "iteration",
        "condition"
    ],

    expected:
        "A loop repeatedly executes a block of code while a condition is satisfied or for a specified number of iterations.",

    hint:
        "Think about repeating the same operation."
},

{
    id: 9,
    type: "technical",
    topic: "programming",
    difficulty: "beginner",

    question:
        "What is debugging?",

    keywords: [
        "debugging",
        "error",
        "bug",
        "program"
    ],

    expected:
        "Debugging is the process of identifying, analyzing and fixing errors or bugs in a program.",

    hint:
        "What do developers do when their program does not work correctly?"
},

/* ================= HTML ================= */

{
    id: 10,
    type: "technical",
    topic: "html",
    difficulty: "beginner",

    question:
        "What is HTML?",

    keywords: [
        "html",
        "hypertext",
        "markup",
        "web",
        "structure"
    ],

    expected:
        "HTML stands for HyperText Markup Language. It is used to define the structure and content of web pages.",

    hint:
        "HTML is responsible mainly for the structure of a webpage."
},

{
    id: 11,
    type: "technical",
    topic: "html",
    difficulty: "beginner",

    question:
        "What is the difference between HTML and CSS?",

    keywords: [
        "html",
        "css",
        "structure",
        "style",
        "design"
    ],

    expected:
        "HTML defines the structure and content of a webpage, while CSS controls its appearance, layout, colors, fonts and styling.",

    hint:
        "One creates structure and the other controls appearance."
},

{
    id: 12,
    type: "technical",
    topic: "html",
    difficulty: "beginner",

    question:
        "What is a hyperlink in HTML?",

    keywords: [
        "anchor",
        "href",
        "link",
        "webpage"
    ],

    expected:
        "A hyperlink allows users to navigate from one webpage or resource to another. HTML commonly uses the anchor tag with the href attribute.",

    hint:
        "Think about the HTML tag used to create clickable links."
},

/* ================= DBMS ================= */

{
    id: 13,
    type: "technical",
    topic: "dbms",
    difficulty: "beginner",

    question:
        "What is DBMS?",

    keywords: [
        "database",
        "management",
        "data",
        "software"
    ],

    expected:
        "A Database Management System is software used to create, store, organize, retrieve and manage data in databases.",

    hint:
        "Think about software used to manage databases."
},

{
    id: 14,
    type: "technical",
    topic: "dbms",
    difficulty: "beginner",

    question:
        "What is a primary key?",

    keywords: [
        "primary",
        "key",
        "unique",
        "record",
        "row"
    ],

    expected:
        "A primary key is an attribute or combination of attributes that uniquely identifies each record in a table.",

    hint:
        "How can one row be uniquely identified?"
},

{
    id: 15,
    type: "technical",
    topic: "dbms",
    difficulty: "beginner",

    question:
        "What is SQL?",

    keywords: [
        "sql",
        "structured",
        "query",
        "database"
    ],

    expected:
        "SQL stands for Structured Query Language. It is used to create, retrieve, update and manage data in relational databases.",

    hint:
        "SQL is the language commonly used with relational databases."
},

/* ================= OOPS ================= */

{
    id: 16,
    type: "technical",
    topic: "oops",
    difficulty: "beginner",

    question:
        "What is Object-Oriented Programming?",

    keywords: [
        "object",
        "class",
        "oops",
        "programming"
    ],

    expected:
        "Object-Oriented Programming is a programming paradigm that organizes software around objects and classes.",

    hint:
        "Think about classes and objects."
},

{
    id: 17,
    type: "technical",
    topic: "oops",
    difficulty: "beginner",

    question:
        "What is a class?",

    keywords: [
        "class",
        "object",
        "blueprint",
        "properties",
        "methods"
    ],

    expected:
        "A class is a blueprint or template used to create objects. It can define properties and methods.",

    hint:
        "Think of a blueprint used to create objects."
},

{
    id: 18,
    type: "technical",
    topic: "oops",
    difficulty: "beginner",

    question:
        "What is an object?",

    keywords: [
        "object",
        "instance",
        "class"
    ],

    expected:
        "An object is an instance of a class that contains data and behavior defined by that class.",

    hint:
        "An object is created from what?"
},

/* ================= COMPUTER ================= */

{
    id: 19,
    type: "technical",
    topic: "computer",
    difficulty: "beginner",

    question:
        "What is an operating system?",

    keywords: [
        "operating system",
        "hardware",
        "software",
        "resource",
        "application"
    ],

    expected:
        "An operating system is system software that manages computer hardware and software resources and provides services to applications.",

    hint:
        "Windows and Linux are examples."
},

{
    id: 20,
    type: "technical",
    topic: "computer",
    difficulty: "beginner",

    question:
        "What is RAM?",

    keywords: [
        "ram",
        "memory",
        "temporary",
        "volatile"
    ],

    expected:
        "RAM is temporary, volatile memory used by a computer to store data and programs that are currently being used.",

    hint:
        "Think about temporary working memory."
},

/* ================= HR ================= */

{
    id: 21,
    type: "hr",
    topic: "hr",
    difficulty: "beginner",

    question:
        "Tell me about yourself.",

    keywords: [
        "name",
        "student",
        "education",
        "skills",
        "interest",
        "goal"
    ],

    expected:
        "A good answer should briefly introduce yourself, mention your education, technical interests, relevant skills, projects or learning experience, and career goal.",

    hint:
        "Use this structure: Introduction → Education → Skills → Interest → Career Goal."
},

{
    id: 22,
    type: "hr",
    topic: "hr",
    difficulty: "beginner",

    question:
        "Why did you choose Information Technology?",

    keywords: [
        "technology",
        "interest",
        "programming",
        "career",
        "software"
    ],

    expected:
        "Explain your genuine interest in technology, programming or problem solving and connect it with your future career goal.",

    hint:
        "Talk about your interest and future career direction."
},

{
    id: 23,
    type: "hr",
    topic: "hr",
    difficulty: "beginner",

    question:
        "What are your strengths?",

    keywords: [
        "strength",
        "learning",
        "problem",
        "communication",
        "team"
    ],

    expected:
        "Mention two or three genuine strengths and support them with short examples.",

    hint:
        "Do not simply list strengths. Give examples."
},

{
    id: 24,
    type: "hr",
    topic: "hr",
    difficulty: "beginner",

    question:
        "What is one weakness you are currently working on?",

    keywords: [
        "weakness",
        "improve",
        "learning",
        "practice"
    ],

    expected:
        "Mention a genuine but manageable weakness and explain the specific steps you are taking to improve it.",

    hint:
        "The important part is how you are improving."
},

/* ================= COMMUNICATION ================= */

{
    id: 25,
    type: "communication",
    topic: "communication",
    difficulty: "beginner",

    question:
        "How would you explain a technical concept to someone who does not know programming?",

    keywords: [
        "simple",
        "example",
        "explain",
        "understand",
        "communication"
    ],

    expected:
        "Use simple language, avoid unnecessary technical terms and explain the concept using a real-world example or analogy.",

    hint:
        "Imagine explaining programming to a school student."
},

{
    id: 26,
    type: "communication",
    topic: "communication",
    difficulty: "beginner",

    question:
        "How do you handle a question when you do not know the answer?",

    keywords: [
        "honest",
        "learn",
        "research",
        "understand",
        "answer"
    ],

    expected:
        "Be honest that you do not know, explain what you understand if relevant, and show willingness to learn or research the topic.",

    hint:
        "Interviewers value honesty and a learning attitude."
}

];


/* ============================================================
   DOM ELEMENTS
============================================================ */

const welcomeScreen =
    document.getElementById("welcomeScreen");

const setupScreen =
    document.getElementById("setupScreen");

const interviewScreen =
    document.getElementById("interviewScreen");

const evaluationScreen =
    document.getElementById("evaluationScreen");

const reportScreen =
    document.getElementById("reportScreen");

const startInterviewBtn =
    document.getElementById("startInterview");

const submitAnswerBtn =
    document.getElementById("submitAnswer");

const nextQuestionBtn =
    document.getElementById("nextQuestion");

const retryQuestionBtn =
    document.getElementById("retryQuestion");

const skipQuestionBtn =
    document.getElementById("skipQuestion");

const restartInterviewBtn =
    document.getElementById("restartInterview");

const backDashboardBtn =
    document.getElementById("backDashboard");

const answerInput =
    document.getElementById("answerInput");

const questionText =
    document.getElementById("questionText");

const questionCategory =
    document.getElementById("questionCategory");

const questionDifficulty =
    document.getElementById("questionDifficulty");

const timerElement =
    document.getElementById("timer");

const hintBtn =
    document.getElementById("hintBtn");

const hintBox =
    document.getElementById("hintBox");

const hintText =
    document.getElementById("hintText");

const voiceBtn =
    document.getElementById("voiceBtn");

const wordCount =
    document.getElementById("wordCount");

const clearAnswerBtn =
    document.getElementById("clearAnswer");

const themeBtn =
    document.getElementById("themeBtn");


/* ============================================================
   UTILITY
============================================================ */

function hideAllScreens() {

    welcomeScreen?.classList.add("hidden");
    setupScreen?.classList.add("hidden");
    interviewScreen?.classList.add("hidden");
    evaluationScreen?.classList.add("hidden");
    reportScreen?.classList.add("hidden");

}


function showScreen(screen) {

    hideAllScreens();

    screen?.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* ============================================================
   SETUP - INTERVIEW TYPE
============================================================ */

document
    .querySelectorAll(".option-btn")
    .forEach(button => {

        button.addEventListener("click", () => {

            document
                .querySelectorAll(".option-btn")
                .forEach(btn =>
                    btn.classList.remove("active")
                );

            button.classList.add("active");

            interviewType =
                button.dataset.type;

        });

    });


/* ============================================================
   SETUP - DIFFICULTY
============================================================ */

document
    .querySelectorAll(".difficulty-btn")
    .forEach(button => {

        button.addEventListener("click", () => {

            document
                .querySelectorAll(".difficulty-btn")
                .forEach(btn =>
                    btn.classList.remove("active")
                );

            button.classList.add("active");

            selectedDifficulty =
                button.dataset.difficulty;

        });

    });


/* ============================================================
   SETUP - QUESTION COUNT
============================================================ */

document
    .querySelectorAll(".count-btn")
    .forEach(button => {

        button.addEventListener("click", () => {

            document
                .querySelectorAll(".count-btn")
                .forEach(btn =>
                    btn.classList.remove("active")
                );

            button.classList.add("active");

            selectedQuestionCount =
                Number(button.dataset.count);

        });

    });


/* ============================================================
   TOPIC
============================================================ */

const topicSelect =
    document.getElementById("topicSelect");

topicSelect?.addEventListener("change", () => {

    selectedTopic =
        topicSelect.value;

});


/* ============================================================
   QUESTION FILTERING
============================================================ */

function getQuestions() {

    let questions =
        [...interviewQuestionsDB];


    /* TYPE */

    if (interviewType !== "mixed") {

        questions =
            questions.filter(q => {

                if (interviewType === "technical") {

                    return q.type === "technical";

                }

                return q.type === interviewType;

            });

    }


    /* TOPIC */

    if (selectedTopic !== "all") {

        questions =
            questions.filter(q =>
                q.topic === selectedTopic
            );

    }


    /*
       The current database is primarily
       beginner-focused because this module
       targets first-year students.

       If a difficulty does not have enough
       questions, we gracefully fall back
       to beginner questions.
    */

    let difficultyQuestions =
        questions.filter(q =>
            q.difficulty === selectedDifficulty
        );


    if (difficultyQuestions.length >= 1) {

        questions = difficultyQuestions;

    }


    return shuffle(questions);

}


/* ============================================================
   SHUFFLE
============================================================ */

function shuffle(array) {

    for (
        let i = array.length - 1;
        i > 0;
        i--
    ) {

        const j =
            Math.floor(Math.random() * (i + 1));

        [
            array[i],
            array[j]
        ] =
        [
            array[j],
            array[i]
        ];

    }

    return array;

}


/* ============================================================
   START INTERVIEW
============================================================ */

startInterviewBtn?.addEventListener(
    "click",
    startInterview
);


function startInterview() {

    let available =
        getQuestions();


    if (!available.length) {

        alert(
            "No questions available for this combination."
        );

        return;

    }


    interviewQuestions =
        available.slice(
            0,
            Math.min(
                selectedQuestionCount,
                available.length
            )
        );


    /*
       If user asks for more questions than
       the database currently has, repeat
       shuffled questions.
    */

    while (
        interviewQuestions.length <
        selectedQuestionCount
    ) {

        interviewQuestions.push(
            ...shuffle([...available])
        );

        interviewQuestions =
            interviewQuestions.slice(
                0,
                selectedQuestionCount
            );

    }


    currentQuestionIndex = 0;

    interviewResults = [];

    totalInterviewXP = 0;

    totalAnswerTime = 0;

    isInterviewRunning = true;


    showScreen(interviewScreen);

    loadQuestion();

}


/* ============================================================
   LOAD QUESTION
============================================================ */

function loadQuestion() {

    currentQuestion =
        interviewQuestions[
            currentQuestionIndex
        ];


    if (!currentQuestion) {

        finishInterview();

        return;

    }


    questionText.textContent =
        currentQuestion.question;


    questionCategory.textContent =
        currentQuestion.topic.toUpperCase();


    questionDifficulty.textContent =
        currentQuestion.difficulty.toUpperCase();


    document.getElementById(
        "questionNumber"
    ).textContent =
        currentQuestionIndex + 1;


    document.getElementById(
        "currentQuestionNumber"
    ).textContent =
        currentQuestionIndex + 1;


    document.getElementById(
        "totalQuestions"
    ).textContent =
        interviewQuestions.length;


    const percentage =
        Math.round(
            (
                currentQuestionIndex /
                interviewQuestions.length
            ) * 100
        );


    document.getElementById(
        "interviewProgress"
    ).style.width =
        percentage + "%";


    document.getElementById(
        "progressText"
    ).textContent =
        percentage + "%";


    answerInput.value = "";

    updateWordCount();


    hintBox.classList.add("hidden");

    hintText.textContent =
        currentQuestion.hint;


    clearInterval(timerInterval);

    remainingTime = 60;

    questionStartTime =
        Date.now();

    updateTimer();

    timerInterval =
        setInterval(() => {

            remainingTime--;

            updateTimer();

            if (remainingTime <= 0) {

                clearInterval(timerInterval);

                autoSubmit();

            }

        }, 1000);

}


/* ============================================================
   TIMER
============================================================ */

function updateTimer() {

    const minutes =
        Math.floor(
            remainingTime / 60
        )
        .toString()
        .padStart(2, "0");


    const seconds =
        (
            remainingTime % 60
        )
        .toString()
        .padStart(2, "0");


    timerElement.textContent =
        `${minutes}:${seconds}`;


    if (remainingTime <= 15) {

        timerElement.classList.add(
            "danger"
        );

    } else {

        timerElement.classList.remove(
            "danger"
        );

    }

}


/* ============================================================
   AUTO SUBMIT
============================================================ */

function autoSubmit() {

    if (!isEvaluating) {

        submitCurrentAnswer();

    }

}


/* ============================================================
   HINT
============================================================ */

hintBtn?.addEventListener(
    "click",
    () => {

        hintBox.classList.toggle(
            "hidden"
        );

    }
);


/* ============================================================
   WORD COUNT
============================================================ */

answerInput?.addEventListener(
    "input",
    updateWordCount
);


function updateWordCount() {

    const length =
        answerInput.value.length;


    wordCount.textContent =
        `${length} / 2000`;

}


/* ============================================================
   CLEAR ANSWER
============================================================ */

clearAnswerBtn?.addEventListener(
    "click",
    () => {

        answerInput.value = "";

        updateWordCount();

    }
);


/* ============================================================
   SUBMIT ANSWER
============================================================ */

submitAnswerBtn?.addEventListener(
    "click",
    submitCurrentAnswer
);


async function submitCurrentAnswer() {

    if (isEvaluating) return;

    isEvaluating = true;


    clearInterval(timerInterval);


    const answer =
        answerInput.value.trim();


    const timeTaken =
        Math.round(
            (
                Date.now() -
                questionStartTime
            ) / 1000
        );


    totalAnswerTime +=
        timeTaken;


    if (!answer) {

        /*
           Empty answer gets a very low score,
           but the student can continue.
        */

        const result =
            evaluateAnswer(
                "",
                currentQuestion
            );

        interviewResults.push(result);

        displayEvaluation(result);

        isEvaluating = false;

        return;

    }


    const result =
        evaluateAnswer(
            answer,
            currentQuestion
        );


    interviewResults.push(result);


    displayEvaluation(result);


    isEvaluating = false;

}


/* ============================================================
   ANSWER EVALUATION
============================================================ */

function evaluateAnswer(
    answer,
    question
) {

    const normalized =
        answer.toLowerCase();


    const words =
        normalized
            .split(/\s+/)
            .filter(Boolean);


    /* ========================================
       KEYWORD SCORE
    ======================================== */

    let matched = 0;


    question.keywords.forEach(
        keyword => {

            if (
                normalized.includes(
                    keyword.toLowerCase()
                )
            ) {

                matched++;

            }

        }
    );


    let knowledge =
        Math.round(
            (
                matched /
                question.keywords.length
            ) * 100
        );


    knowledge =
        Math.min(
            100,
            knowledge
        );


    /* ========================================
       COMPLETENESS
    ======================================== */

    let completeness;


    if (words.length === 0) {

        completeness = 5;

    }

    else if (words.length < 8) {

        completeness = 35;

    }

    else if (words.length < 20) {

        completeness = 65;

    }

    else if (words.length < 50) {

        completeness = 85;

    }

    else {

        completeness = 95;

    }


    /* ========================================
       COMMUNICATION
    ======================================== */

    const sentenceCount =
        Math.max(
            1,
            (
                answer.match(
                    /[.!?]/g
                ) || []
            ).length
        );


    let communication = 40;


    if (words.length >= 8) {

        communication += 20;

    }


    if (sentenceCount >= 2) {

        communication += 15;

    }


    if (
        normalized.includes("because") ||
        normalized.includes("for example") ||
        normalized.includes("such as")
    ) {

        communication += 15;

    }


    if (
        !normalized.includes(
            "i don't know"
        )
    ) {

        communication += 5;

    }


    communication =
        Math.min(
            100,
            communication
        );


    /* ========================================
       CONFIDENCE
    ======================================== */

    let confidence = 45;


    if (words.length >= 10) {

        confidence += 15;

    }


    if (words.length >= 25) {

        confidence += 15;

    }


    if (
        normalized.includes("i can") ||
        normalized.includes("i have") ||
        normalized.includes("i learned")
    ) {

        confidence += 15;

    }


    confidence =
        Math.min(
            100,
            confidence
        );


    /* ========================================
       OVERALL
    ======================================== */

    const overall =
        Math.round(
            (
                knowledge +
                communication +
                completeness +
                confidence
            ) / 4
        );


    /* ========================================
       XP
    ======================================== */

    const xp =
        Math.max(
            5,
            Math.round(
                overall * 0.5
            )
        );


    return {

        questionId:
            question.id,

        question:
            question.question,

        answer,

        knowledge,

        communication,

        completeness,

        confidence,

        overall,

        xp,

        timeTaken:
            Math.max(
                1,
                Math.round(
                    (
                        Date.now() -
                        questionStartTime
                    ) / 1000
                )
            )

    };

}


/* ============================================================
   DISPLAY EVALUATION
============================================================ */

function displayEvaluation(result) {

    document.getElementById(
        "knowledgeScore"
    ).textContent =
        result.knowledge;


    document.getElementById(
        "communicationScore"
    ).textContent =
        result.communication;


    document.getElementById(
        "completenessScore"
    ).textContent =
        result.completeness;


    document.getElementById(
        "confidenceScore"
    ).textContent =
        result.confidence;


    animateScore(
        "knowledgeBar",
        result.knowledge
    );

    animateScore(
        "communicationBar",
        result.communication
    );

    animateScore(
        "completenessBar",
        result.completeness
    );

    animateScore(
        "confidenceBar",
        result.confidence
    );


    const feedback =
        generateFeedback(result);


    document.getElementById(
        "feedbackContent"
    ).innerHTML =
        feedback;


    document.getElementById(
        "expectedAnswer"
    ).textContent =
        currentQuestion.expected;


    showScreen(evaluationScreen);

}


/* ============================================================
   SCORE BAR
============================================================ */

function animateScore(
    id,
    value
) {

    const element =
        document.getElementById(id);


    if (!element) return;


    element.style.width = "0%";


    setTimeout(() => {

        element.style.width =
            value + "%";

    }, 100);

}


/* ============================================================
   FEEDBACK GENERATOR
============================================================ */

function generateFeedback(result) {

    let feedback = "";


    if (result.overall >= 80) {

        feedback += `
            <div class="feedback-positive">
                <i class="fas fa-circle-check"></i>
                <div>
                    <strong>Excellent answer!</strong>
                    <p>
                        Your answer shows good understanding
                        and interview confidence.
                    </p>
                </div>
            </div>
        `;

    }

    else if (result.overall >= 60) {

        feedback += `
            <div class="feedback-warning">
                <i class="fas fa-lightbulb"></i>
                <div>
                    <strong>Good attempt!</strong>
                    <p>
                        You have the basic idea.
                        Add more explanation and examples
                        to make your answer stronger.
                    </p>
                </div>
            </div>
        `;

    }

    else {

        feedback += `
            <div class="feedback-negative">
                <i class="fas fa-circle-exclamation"></i>
                <div>
                    <strong>Keep practicing!</strong>
                    <p>
                        Your answer needs more technical
                        details. Review the expected answer
                        and try again.
                    </p>
                </div>
            </div>
        `;

    }


    if (result.knowledge < 60) {

        feedback += `
            <div class="tip">
                <span>🧠</span>
                <p>
                    Improve your technical knowledge
                    of this topic.
                </p>
            </div>
        `;

    }


    if (result.communication < 60) {

        feedback += `
            <div class="tip">
                <span>💬</span>
                <p>
                    Try explaining your answer using
                    complete sentences and simple examples.
                </p>
            </div>
        `;

    }


    if (result.completeness < 60) {

        feedback += `
            <div class="tip">
                <span>📝</span>
                <p>
                    Add more relevant details instead of
                    giving a one-line answer.
                </p>
            </div>
        `;

    }


    if (result.confidence < 60) {

        feedback += `
            <div class="tip">
                <span>🚀</span>
                <p>
                    Practice speaking your answers aloud
                    to improve confidence.
                </p>
            </div>
        `;

    }


    return feedback;

}


/* ============================================================
   RETRY
============================================================ */

retryQuestionBtn?.addEventListener(
    "click",
    () => {

        isEvaluating = false;

        showScreen(interviewScreen);

        loadQuestion();

    }
);


/* ============================================================
   NEXT QUESTION
============================================================ */

nextQuestionBtn?.addEventListener(
    "click",
    () => {

        currentQuestionIndex++;

        if (
            currentQuestionIndex >=
            interviewQuestions.length
        ) {

            finishInterview();

            return;

        }


        isEvaluating = false;

        showScreen(interviewScreen);

        loadQuestion();

    }
);


/* ============================================================
   SKIP QUESTION
============================================================ */

skipQuestionBtn?.addEventListener(
    "click",
    () => {

        clearInterval(timerInterval);


        interviewResults.push({

            questionId:
                currentQuestion.id,

            question:
                currentQuestion.question,

            answer:
                "",

            knowledge: 0,

            communication: 0,

            completeness: 0,

            confidence: 0,

            overall: 0,

            xp: 0,

            skipped: true

        });


        currentQuestionIndex++;


        if (
            currentQuestionIndex >=
            interviewQuestions.length
        ) {

            finishInterview();

        }

        else {

            loadQuestion();

        }

    }
);


/* ============================================================
   FINISH INTERVIEW
============================================================ */

function finishInterview() {

    clearInterval(timerInterval);

    isInterviewRunning = false;


    calculateFinalReport();


    saveInterview();


    showScreen(reportScreen);

}


/* ============================================================
   FINAL REPORT
============================================================ */

function calculateFinalReport() {

    const answered =
        interviewResults.filter(
            result =>
                !result.skipped
        );


    const answeredCount =
        answered.length;


    let averageScore = 0;


    if (answeredCount > 0) {

        averageScore =
            Math.round(
                answered.reduce(
                    (sum, result) =>
                        sum + result.overall,
                    0
                ) / answeredCount
            );

    }


    totalInterviewXP =
        answered.reduce(
            (sum, result) =>
                sum + result.xp,
            0
        );


    /*
       Bonus for completing interview.
    */

    if (
        answeredCount ===
        interviewQuestions.length
    ) {

        totalInterviewXP += 25;

    }


    /* ========================================
       SAVE XP
    ======================================== */

    let currentXP =
        parseInt(
            localStorage.getItem("xp")
        ) || 0;


    currentXP +=
        totalInterviewXP;


    localStorage.setItem(
        "xp",
        currentXP
    );


    /* ========================================
       STREAK
    ======================================== */

    updateStreak();


    /* ========================================
       REPORT UI
    ======================================== */

    document.getElementById(
        "overallScore"
    ).textContent =
        averageScore + "%";


    document.getElementById(
        "answeredCount"
    ).textContent =
        `${answeredCount}/${interviewQuestions.length}`;


    document.getElementById(
        "earnedXP"
    ).textContent =
        `+${totalInterviewXP} XP`;


    const averageTime =
        answered.length
            ? Math.round(
                totalAnswerTime /
                answered.length
            )
            : 0;


    document.getElementById(
        "averageTime"
    ).textContent =
        `${averageTime}s`;


    document.getElementById(
        "reportStreak"
    ).textContent =
        localStorage.getItem("streak") || 1;


    createReportLists(
        answered
    );


    document.getElementById(
        "learningRecommendation"
    ).textContent =
        getRecommendation(
            averageScore
        );


    checkAchievements(
        averageScore
    );


    updateNavbar();

}


/* ============================================================
   REPORT LISTS
============================================================ */

function createReportLists(results) {

    const strengths =
        document.getElementById(
            "strengthList"
        );

    const improvements =
        document.getElementById(
            "improvementList"
        );


    if (!results.length) {

        strengths.innerHTML =
            "<li>Complete more questions to receive feedback.</li>";

        improvements.innerHTML =
            "<li>Start practicing regularly.</li>";

        return;

    }


    const avgKnowledge =
        average(
            results.map(
                r => r.knowledge
            )
        );


    const avgCommunication =
        average(
            results.map(
                r => r.communication
            )
        );


    const avgCompleteness =
        average(
            results.map(
                r => r.completeness
            )
        );


    const avgConfidence =
        average(
            results.map(
                r => r.confidence
            )
        );


    const metrics = [

        {
            name: "Technical Knowledge",
            value: avgKnowledge
        },

        {
            name: "Communication",
            value: avgCommunication
        },

        {
            name: "Answer Completeness",
            value: avgCompleteness
        },

        {
            name: "Confidence",
            value: avgConfidence
        }

    ];


    const sorted =
        [...metrics].sort(
            (a,b) =>
                b.value - a.value
        );


    const strengthsList =
        sorted
            .slice(0,2);


    const weakList =
        sorted
            .slice(-2);


    strengths.innerHTML =
        strengthsList
            .map(item => `
                <li>
                    <i class="fas fa-circle-check"></i>
                    ${item.name}
                    <strong>${Math.round(item.value)}%</strong>
                </li>
            `)
            .join("");


    improvements.innerHTML =
        weakList
            .map(item => `
                <li>
                    <i class="fas fa-arrow-trend-up"></i>
                    ${item.name}
                    <strong>${Math.round(item.value)}%</strong>
                </li>
            `)
            .join("");

}


/* ============================================================
   AVERAGE
============================================================ */

function average(values) {

    if (!values.length) return 0;

    return (
        values.reduce(
            (a,b) => a + b,
            0
        ) / values.length
    );

}


/* ============================================================
   AI RECOMMENDATION
============================================================ */

function getRecommendation(score) {

    if (score >= 85) {

        return `
            Excellent performance! You are developing
            strong interview fundamentals. Start practicing
            intermediate technical questions and real project
            discussions. Continue speaking your answers aloud
            to improve professional communication.
        `;

    }


    if (score >= 70) {

        return `
            Good progress! Strengthen your fundamentals,
            practice explaining concepts with real-world
            examples and complete a few mock interviews
            every week.
        `;

    }


    if (score >= 50) {

        return `
            You have started well. Focus on Python/programming
            fundamentals, communication and structured answers.
            Try the beginner interview again after reviewing
            the expected answers.
        `;

    }


    return `
        Start with the fundamentals. Study one topic at a
        time, practice basic programming questions and answer
        simple HR questions aloud. Consistent daily practice
        will improve your interview confidence.
    `;

}


/* ============================================================
   STREAK
============================================================ */

function updateStreak() {

    const today =
        new Date()
            .toDateString();


    const lastDate =
        localStorage.getItem(
            "mockInterviewLastDate"
        );


    let streak =
        parseInt(
            localStorage.getItem(
                "streak"
            )
        ) || 0;


    if (lastDate !== today) {

        streak++;

        localStorage.setItem(
            "streak",
            streak
        );

        localStorage.setItem(
            "mockInterviewLastDate",
            today
        );

    }


    updateNavbar();

}


/* ============================================================
   SAVE INTERVIEW
============================================================ */

function saveInterview() {

    const history =
        JSON.parse(
            localStorage.getItem(
                STORAGE_KEY
            )
        ) || [];


    history.unshift({

        date:
            new Date()
                .toLocaleString(),

        type:
            interviewType,

        topic:
            selectedTopic,

        difficulty:
            selectedDifficulty,

        score:
            calculateInterviewScore(),

        xp:
            totalInterviewXP

    });


    /*
       Keep last 20 interviews.
    */

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(
            history.slice(0,20)
        )
    );

    const token = localStorage.getItem("access_token");
    if (token && localStorage.getItem("user_role") === "student") {
        const apiBase = window.getVpApiBase
            ? window.getVpApiBase()
            : (window.location.port === "8000"
                ? window.location.origin
                : (["127.0.0.1", "localhost", ""].includes(window.location.hostname)
                    ? "http://127.0.0.1:8000"
                    : "https://ai-career-guidance-and-job-portal-1.onrender.com"));
        fetch(`${apiBase}/students/mock-interview`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                category: `${interviewType} - ${selectedTopic}`,
                questions_count: interviewQuestions.length || selectedQuestionCount || 0,
                overall_score: Number(calculateInterviewScore() || 0),
                feedback: `Difficulty: ${selectedDifficulty}, XP: ${totalInterviewXP}`,
            }),
        }).catch(() => {});
    }

}


/* ============================================================
   CALCULATE SCORE
============================================================ */

function calculateInterviewScore() {

    const results =
        interviewResults.filter(
            r => !r.skipped
        );


    if (!results.length) return 0;


    return Math.round(
        results.reduce(
            (sum,r) =>
                sum + r.overall,
            0
        ) / results.length
    );

}


/* ============================================================
   ACHIEVEMENTS
============================================================ */

function checkAchievements(score) {

    const achievements =
        JSON.parse(
            localStorage.getItem(
                "mockAchievements"
            )
        ) || [];


    let achievement = null;


    if (
        achievements.length === 0
    ) {

        achievement =
            "🎤 First Mock Interview";

    }


    if (
        score >= 80 &&
        !achievements.includes(
            "High Performer"
        )
    ) {

        achievement =
            "🏆 High Performer";

    }


    if (
        score >= 90 &&
        !achievements.includes(
            "Interview Master"
        )
    ) {

        achievement =
            "👑 Interview Master";

    }


    if (achievement) {

        const cleanName =
            achievement
                .replace(
                    /^[^\w]+/,
                    ""
                );


        if (
            !achievements.includes(
                cleanName
            )
        ) {

            achievements.push(
                cleanName
            );

        }


        localStorage.setItem(
            "mockAchievements",
            JSON.stringify(
                achievements
            )
        );


        showAchievement(
            achievement
        );

    }

}


/* ============================================================
   ACHIEVEMENT POPUP
============================================================ */

function showAchievement(name) {

    const popup =
        document.getElementById(
            "achievementPopup"
        );


    const nameElement =
        document.getElementById(
            "achievementName"
        );


    nameElement.textContent =
        name;


    popup.classList.remove(
        "hidden"
    );


    setTimeout(() => {

        popup.classList.add(
            "hidden"
        );

    }, 4000);

}


/* ============================================================
   RESTART
============================================================ */

restartInterviewBtn?.addEventListener(
    "click",
    () => {

        showScreen(setupScreen);

    }
);


/* ============================================================
   DASHBOARD
============================================================ */

backDashboardBtn?.addEventListener(
    "click",
    () => {

        window.location.href =
            "coding-dashboard.html";

    }
);


/* ============================================================
   VOICE RECOGNITION
============================================================ */

let recognition = null;
let isRecording = false;


const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;


if (SpeechRecognition) {

    recognition =
        new SpeechRecognition();


    recognition.continuous = true;

    recognition.interimResults = true;

    recognition.lang = "en-IN";


    recognition.onstart =
        () => {

            isRecording = true;

            voiceBtn.classList.add(
                "recording"
            );

            voiceBtn.innerHTML =
                `
                <i class="fas fa-stop"></i>
                Stop Speaking
                `;


            document.getElementById(
                "recordingStatus"
            ).textContent =
                "🎙 Listening...";

        };


    recognition.onresult =
        event => {

            let transcript = "";


            for (
                let i = event.resultIndex;
                i < event.results.length;
                i++
            ) {

                transcript +=
                    event.results[i][0]
                        .transcript;

            }


            answerInput.value =
                transcript;

            updateWordCount();

        };


    recognition.onend =
        () => {

            isRecording = false;

            voiceBtn.classList.remove(
                "recording"
            );

            voiceBtn.innerHTML =
                `
                <i class="fas fa-microphone"></i>
                Start Speaking
                `;


            document.getElementById(
                "recordingStatus"
            ).textContent = "";

        };


    voiceBtn?.addEventListener(
        "click",
        () => {

            if (isRecording) {

                recognition.stop();

            }

            else {

                recognition.start();

            }

        }
    );

}

else {

    voiceBtn?.addEventListener(
        "click",
        () => {

            alert(
                "Voice recognition is not supported in this browser. Please use Chrome or Edge."
            );

        }
    );

}


/* ============================================================
   THEME
============================================================ */

themeBtn?.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
            "light-mode"
        );


        const isLight =
            document.body.classList.contains(
                "light-mode"
            );


        localStorage.setItem(
            "mockTheme",
            isLight
                ? "light"
                : "dark"
        );


        themeBtn.innerHTML =
            isLight
                ? `<i class="fas fa-sun"></i>`
                : `<i class="fas fa-moon"></i>`;

    }
);


/* ============================================================
   LOAD THEME
============================================================ */

if (
    localStorage.getItem(
        "mockTheme"
    ) === "light"
) {

    document.body.classList.add(
        "light-mode"
    );

    themeBtn.innerHTML =
        `<i class="fas fa-sun"></i>`;

}


/* ============================================================
   NAVBAR XP / STREAK
============================================================ */

function updateNavbar() {

    const xp =
        parseInt(
            localStorage.getItem("xp")
        ) || 0;


    const streak =
        parseInt(
            localStorage.getItem("streak")
        ) || 0;


    document.getElementById(
        "navXP"
    ).textContent =
        `${xp} XP`;


    document.getElementById(
        "navStreak"
    ).textContent =
        `${streak} Days`;

}


updateNavbar();


/* ============================================================
   KEYBOARD SHORTCUTS
============================================================ */

document.addEventListener(
    "keydown",
    event => {

        if (
            !isInterviewRunning
        ) return;


        /* Ctrl + Enter */

        if (
            event.ctrlKey &&
            event.key === "Enter"
        ) {

            event.preventDefault();

            submitCurrentAnswer();

        }


        /* Ctrl + H */

        if (
            event.ctrlKey &&
            event.key.toLowerCase() === "h"
        ) {

            event.preventDefault();

            hintBtn?.click();

        }


        /* Escape */

        if (
            event.key === "Escape"
        ) {

            if (isRecording) {

                recognition?.stop();

            }

        }

    }
);


/* ============================================================
   PARTICLES
============================================================ */

function initializeParticles() {

    if (
        typeof tsParticles ===
        "undefined"
    ) {

        return;

    }


    tsParticles.load(
        "particles-js",
        {

            fpsLimit: 60,

            particles: {

                number: {
                    value: 70
                },

                color: {
                    value: [
                        "#38bdf8",
                        "#8b5cf6",
                        "#22c55e"
                    ]
                },

                links: {

                    enable: true,

                    distance: 140,

                    color: "#38bdf8",

                    opacity: 0.25,

                    width: 1

                },

                move: {

                    enable: true,

                    speed: 1.2,

                    direction: "none",

                    outModes: {
                        default: "bounce"
                    }

                },

                opacity: {

                    value: 0.45

                },

                size: {

                    value: {
                        min: 1,
                        max: 4
                    }

                }

            },

            interactivity: {

                events: {

                    onHover: {

                        enable: true,

                        mode: "repulse"

                    },

                    onClick: {

                        enable: true,

                        mode: "push"

                    }

                },

                modes: {

                    repulse: {

                        distance: 100

                    },

                    push: {

                        quantity: 3

                    }

                }

            }

        }
    );

}


/* ============================================================
   INITIALIZATION
============================================================ */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        initializeParticles();

        updateNavbar();

    }
);

console.log(
    "AI Mock Interview System Loaded 🚀"
);