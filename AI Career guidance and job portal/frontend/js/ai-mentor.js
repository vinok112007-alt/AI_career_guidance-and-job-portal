/* =====================================================
   AI MENTOR JAVASCRIPT
===================================================== */


/* =====================================================
   ELEMENTS
===================================================== */

const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

const typing = document.getElementById("typing");

const questionCount =
    document.getElementById("questionCount");

const topicCount =
    document.getElementById("topicCount");

const streak =
    document.getElementById("streak");

const clearChat =
    document.getElementById("clearChat");

const saveTip =
    document.getElementById("saveTip");

const completeGoal =
    document.getElementById("completeGoal");

const goalPercent =
    document.getElementById("goalPercent");

const motivationText =
    document.getElementById("motivationText");

const nextTip =
    document.getElementById("nextTip");


/* =====================================================
   LOCAL STORAGE DATA
===================================================== */

let stats = JSON.parse(
    localStorage.getItem("mentorStats")
) || {

    questions: 0,
    topics: 0,
    streak: 1,
    goal: 35

};


questionCount.textContent = stats.questions;
topicCount.textContent = stats.topics;
streak.textContent = stats.streak;
goalPercent.textContent = stats.goal + "%";


function saveStats() {

    localStorage.setItem(
        "mentorStats",
        JSON.stringify(stats)
    );

}


/* =====================================================
   AI KNOWLEDGE BASE
===================================================== */

const mentorKnowledge = [

    {
        keywords: [
            "programming",
            "start programming",
            "learn coding",
            "coding start"
        ],

        response: `

        <strong>💻 How to Start Programming</strong>

        <br><br>

        As a 1st-year IT student, don't try to learn
        multiple programming languages at once.

        <br><br>

        <strong>Recommended path:</strong>

        <ol>
            <li>Choose C or Python.</li>
            <li>Learn variables and data types.</li>
            <li>Learn operators.</li>
            <li>Practice if/else.</li>
            <li>Learn loops.</li>
            <li>Learn functions.</li>
            <li>Practice arrays and strings.</li>
            <li>Solve small problems every day.</li>
        </ol>

        <br>

        🎯 <strong>My advice:</strong>
        Spend 45–60 minutes coding every day instead
        of studying for many hours only before exams.

        `
    },


    {
        keywords: [
            "python"
        ],

        response: `

        <strong>🐍 Python Beginner Roadmap</strong>

        <br><br>

        <strong>Week 1:</strong>
        Variables, data types, input/output and operators.

        <br><br>

        <strong>Week 2:</strong>
        if/else, loops and basic problem solving.

        <br><br>

        <strong>Week 3:</strong>
        Functions, lists, tuples, dictionaries and sets.

        <br><br>

        <strong>Week 4:</strong>
        File handling, exceptions and a mini project.

        <br><br>

        💡 Start with simple projects like:

        <ul>
            <li>Calculator</li>
            <li>Number guessing game</li>
            <li>To-do list</li>
            <li>Student grade calculator</li>
        </ul>

        `
    },


    {
        keywords: [
            "dsa",
            "data structure",
            "algorithm"
        ],

        response: `

        <strong>🧠 Beginner DSA Roadmap</strong>

        <br><br>

        Don't start with advanced Dynamic Programming.

        <br><br>

        Follow this order:

        <ol>
            <li>Time & Space Complexity</li>
            <li>Arrays</li>
            <li>Strings</li>
            <li>Searching</li>
            <li>Sorting</li>
            <li>Linked Lists</li>
            <li>Stacks</li>
            <li>Queues</li>
            <li>Hashing</li>
            <li>Trees</li>
            <li>Graphs</li>
        </ol>

        <br>

        🎯 First-year target:
        Solve 3–5 easy problems every week.

        `
    },


    {
        keywords: [
            "html",
            "css",
            "web development",
            "website"
        ],

        response: `

        <strong>🌐 Web Development Roadmap</strong>

        <br><br>

        Start with:

        <ol>
            <li>HTML structure</li>
            <li>Forms and semantic HTML</li>
            <li>CSS selectors</li>
            <li>Flexbox</li>
            <li>CSS Grid</li>
            <li>Responsive design</li>
            <li>JavaScript basics</li>
            <li>DOM manipulation</li>
            <li>APIs</li>
        </ol>

        <br>

        🚀 After learning these,
        build 3 projects instead of only watching tutorials.

        `
    },


    {
        keywords: [
            "database",
            "sql",
            "dbms"
        ],

        response: `

        <strong>🗄️ Database Learning Path</strong>

        <br><br>

        Learn these concepts in order:

        <ul>
            <li>Database basics</li>
            <li>Tables and records</li>
            <li>Primary keys</li>
            <li>Foreign keys</li>
            <li>SELECT</li>
            <li>WHERE</li>
            <li>ORDER BY</li>
            <li>GROUP BY</li>
            <li>JOIN</li>
            <li>Normalization</li>
        </ul>

        <br>

        💡 Practice SQL by creating a simple
        Student Management Database.

        `
    },


    {
        keywords: [
            "project",
            "projects",
            "mini project"
        ],

        response: `

        <strong>🚀 Your First IT Project</strong>

        <br><br>

        Start small.

        <br><br>

        Good first-year projects:

        <ul>
            <li>Student Management System</li>
            <li>To-Do Application</li>
            <li>Quiz Application</li>
            <li>Weather Application</li>
            <li>Expense Tracker</li>
            <li>Course Management Website</li>
            <li>AI Career Guidance Portal</li>
        </ul>

        <br>

        🎯 Project rule:

        <br>

        <strong>
        Learn → Build → Debug → Deploy → Document
        </strong>

        `
    },


    {
        keywords: [
            "aptitude",
            "quantitative",
            "reasoning"
        ],

        response: `

        <strong>🧮 Aptitude Preparation</strong>

        <br><br>

        Start with:

        <ul>
            <li>Percentages</li>
            <li>Ratio and Proportion</li>
            <li>Averages</li>
            <li>Profit and Loss</li>
            <li>Simple Interest</li>
            <li>Time and Work</li>
            <li>Time, Speed and Distance</li>
            <li>Probability</li>
            <li>Logical Reasoning</li>
        </ul>

        <br>

        🎯 Daily target:
        5–10 questions with proper analysis.

        `
    },


    {
        keywords: [
            "placement",
            "placements",
            "job",
            "career"
        ],

        response: `

        <strong>💼 Start Placement Preparation From First Year</strong>

        <br><br>

        You don't need to prepare for interviews
        immediately.

        Build your foundation first.

        <br><br>

        <strong>Year 1:</strong>
        Programming + communication + aptitude basics.

        <br><br>

        <strong>Year 2:</strong>
        DSA + projects + Git/GitHub.

        <br><br>

        <strong>Year 3:</strong>
        Advanced DSA + internships + resume.

        <br><br>

        <strong>Year 4:</strong>
        Mock interviews + company-specific preparation.

        <br><br>

        ⭐ Start early, but don't rush.

        `
    },


    {
        keywords: [
            "interview",
            "mock interview",
            "interview preparation"
        ],

        response: `

        <strong>🎤 Interview Preparation</strong>

        <br><br>

        For a beginner, practice these first:

        <ul>
            <li>Tell me about yourself.</li>
            <li>Why did you choose IT?</li>
            <li>What are your strengths?</li>
            <li>Explain your project.</li>
            <li>What programming language do you know?</li>
            <li>What is OOP?</li>
            <li>What is a database?</li>
        </ul>

        <br>

        🎯 Don't memorize answers word-for-word.
        Understand the concept and answer naturally.

        `
    },


    {
        keywords: [
            "subjects",
            "first year subjects",
            "study"
        ],

        response: `

        <strong>📚 First-Year Study Strategy</strong>

        <br><br>

        Give attention to both academic subjects
        and practical skills.

        <br><br>

        <strong>Academic:</strong>

        <ul>
            <li>Programming</li>
            <li>Mathematics</li>
            <li>Digital / Computer Fundamentals</li>
            <li>Engineering subjects</li>
        </ul>

        <br>

        <strong>Skill Development:</strong>

        <ul>
            <li>C / Python</li>
            <li>HTML + CSS + JavaScript</li>
            <li>Git + GitHub</li>
            <li>Problem solving</li>
            <li>Communication</li>
        </ul>

        `
    }

];


/* =====================================================
   FALLBACK RESPONSES
===================================================== */

const fallbackResponses = [

    `
    🤖 I understand your question.

    <br><br>

    Since you're a first-year student, my recommendation
    is to focus on fundamentals before jumping into advanced
    technologies.

    <br><br>

    Tell me specifically whether you need help with
    <strong>Programming, DSA, Web Development, Database,
    Projects, Aptitude, Interview or Career</strong>.
    `,

    `
    💡 Here's a simple mentor rule:

    <br><br>

    <strong>Learn → Practice → Build → Reflect → Repeat</strong>

    <br><br>

    Don't compare your learning speed with other students.
    Consistency is more important during first year.
    `,

    `
    🎯 For first year, focus on three things:

    <ul>
        <li>Strong programming fundamentals</li>
        <li>Problem-solving ability</li>
        <li>Communication skills</li>
    </ul>

    <br>

    Projects and advanced frameworks can come gradually.
    `
];


/* =====================================================
   GET AI RESPONSE
===================================================== */

function getAIResponse(question) {

    const text = question.toLowerCase();

    for (const item of mentorKnowledge) {

        const found = item.keywords.some(keyword =>
            text.includes(keyword)
        );

        if (found) {
            return item.response;
        }

    }

    return fallbackResponses[
        Math.floor(
            Math.random() * fallbackResponses.length
        )
    ];

}


/* =====================================================
   ADD USER MESSAGE
===================================================== */

function addUserMessage(text) {

    const message = document.createElement("div");

    message.className =
        "message user-message";

    message.innerHTML = `

        <div class="avatar">
            👨‍🎓
        </div>

        <div class="message-content">

            <div class="sender">
                You
                <span>Now</span>
            </div>

            <div class="bubble">
                ${escapeHTML(text)}
            </div>

        </div>

    `;

    chatBox.appendChild(message);

    scrollChat();

}


/* =====================================================
   ADD AI MESSAGE
===================================================== */

function addAIMessage(text) {

    const message = document.createElement("div");

    message.className =
        "message ai-message";

    message.innerHTML = `

        <div class="avatar">
            🤖
        </div>

        <div class="message-content">

            <div class="sender">
                AI Mentor
                <span>Now</span>
            </div>

            <div class="bubble">
                ${text}
            </div>

        </div>

    `;

    chatBox.appendChild(message);

    scrollChat();

}


/* =====================================================
   SEND MESSAGE
===================================================== */

function sendMessage() {

    const text =
        userInput.value.trim();

    if (!text) return;

    addUserMessage(text);

    userInput.value = "";

    userInput.style.height = "auto";

    stats.questions++;

    stats.topics++;

    questionCount.textContent =
        stats.questions;

    topicCount.textContent =
        stats.topics;

    saveStats();

    const token = localStorage.getItem("access_token");
    if (token && localStorage.getItem("user_role") === "student") {
        const apiBase = window.getVpApiBase
            ? window.getVpApiBase()
            : (window.location.port === "8000"
                ? window.location.origin
                : (["127.0.0.1", "localhost", ""].includes(window.location.hostname)
                    ? "http://127.0.0.1:8000"
                    : "https://ai-career-guidance-and-job-portal-1.onrender.com"));
        fetch(`${apiBase}/students/ai-activity`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                feature_type: "chatbot",
                prompt_summary: String(text || "").slice(0, 200),
                model_or_engine: "AI Mentor Engine",
            }),
        }).catch(() => {});
    }

    typing.classList.remove("hidden");

    scrollChat();


    setTimeout(() => {

        typing.classList.add("hidden");

        const response =
            getAIResponse(text);

        addAIMessage(response);

    }, 900 + Math.random() * 800);

}


/* =====================================================
   SEND BUTTON
===================================================== */

sendBtn.addEventListener(
    "click",
    sendMessage
);


/* =====================================================
   ENTER KEY
===================================================== */

userInput.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key === "Enter" &&
            !event.shiftKey
        ) {

            event.preventDefault();

            sendMessage();

        }

    }
);


/* =====================================================
   AUTO RESIZE TEXTAREA
===================================================== */

userInput.addEventListener(
    "input",
    function() {

        this.style.height = "auto";

        this.style.height =
            Math.min(this.scrollHeight, 120)
            + "px";

    }
);


/* =====================================================
   QUICK QUESTIONS
===================================================== */

document.querySelectorAll(
    ".quick-btn"
).forEach(button => {

    button.addEventListener(
        "click",
        function() {

            userInput.value =
                this.dataset.question;

            sendMessage();

        }
    );

});


/* =====================================================
   LEARNING AREA BUTTONS
===================================================== */

document.querySelectorAll(
    ".area-btn"
).forEach(button => {

    button.addEventListener(
        "click",
        function() {

            const topic =
                this.dataset.topic;

            const questions = {

                programming:
                    "How should I learn programming as a beginner?",

                dsa:
                    "Give me a beginner DSA roadmap",

                web:
                    "How should I start web development?",

                database:
                    "How should I learn SQL and databases?",

                career:
                    "How should a first year student start career preparation?",

                interview:
                    "How should I start interview preparation?"

            };

            userInput.value =
                questions[topic];

            sendMessage();

        }
    );

});


/* =====================================================
   COMPLETE GOAL
===================================================== */

completeGoal.addEventListener(
    "click",
    function() {

        stats.goal = 100;

        goalPercent.textContent =
            "100%";

        saveStats();

        addAIMessage(`

            🎉 <strong>Great job!</strong>

            <br><br>

            You completed today's learning goal.

            <br><br>

            🌟 Remember:
            One productive day becomes a productive habit.

        `);

        completeGoal.textContent =
            "✓ Goal Completed";

        completeGoal.disabled = true;

    }
);


/* =====================================================
   MOTIVATION TIPS
===================================================== */

const motivationTips = [

    "Don't try to learn everything at once. Build one skill consistently.",

    "Your first project doesn't have to be perfect. It has to be completed.",

    "Learn programming by writing code, not only watching tutorials.",

    "DSA becomes easier when you practice regularly.",

    "GitHub is not only for storing code. Use it to show your learning journey.",

    "Communication is a technical career skill too.",

    "Don't compare your beginning with someone else's advanced stage.",

    "A small project completed today is better than ten projects planned for tomorrow.",

    "Understand concepts instead of memorizing interview answers.",

    "Consistency beats motivation."
];

let tipIndex = 0;

nextTip.addEventListener(
    "click",
    function() {

        tipIndex++;

        if (
            tipIndex >= motivationTips.length
        ) {
            tipIndex = 0;
        }

        motivationText.textContent =
            motivationTips[tipIndex];

    }
);


/* =====================================================
   SAVE TIP
===================================================== */

saveTip.addEventListener(
    "click",
    function() {

        const saved =
            JSON.parse(
                localStorage.getItem(
                    "savedMentorTips"
                )
            ) || [];

        saved.push(
            motivationText.textContent
        );

        localStorage.setItem(
            "savedMentorTips",
            JSON.stringify(saved)
        );

        this.innerHTML =
            '<i class="fa-solid fa-bookmark"></i>';

        setTimeout(() => {

            this.innerHTML =
                '<i class="fa-regular fa-bookmark"></i>';

        }, 1200);

    }
);


/* =====================================================
   CLEAR CHAT
===================================================== */

clearChat.addEventListener(
    "click",
    function() {

        const confirmClear =
            confirm(
                "Clear your mentor conversation?"
            );

        if (!confirmClear) return;

        chatBox.innerHTML = "";

        addAIMessage(`

            👋 Chat cleared!

            <br><br>

            I'm ready for your next question.

            <br><br>

            What would you like to learn today? 🚀

        `);

    }
);


/* =====================================================
   SCROLL
===================================================== */

function scrollChat() {

    chatBox.scrollTop =
        chatBox.scrollHeight;

}


/* =====================================================
   SECURITY HELPER
===================================================== */

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}


/* =====================================================
   WELCOME ANIMATION
===================================================== */

window.addEventListener(
    "load",
    () => {

        setTimeout(() => {

            addAIMessage(`

                🌟 <strong>Mentor Recommendation</strong>

                <br><br>

                Since you're in first year,
                start with <strong>programming fundamentals</strong>
                and build small projects alongside your studies.

                <br><br>

                Ask me:
                <strong>"Give me my weekly study plan"</strong>
                to get started.

            `);

        }, 1200);

    }
);