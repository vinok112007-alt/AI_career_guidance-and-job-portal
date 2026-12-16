// =======================================
// MONTH DETAILS - PART 1
// =======================================

const params = new URLSearchParams(window.location.search);
let currentMonth = parseInt(params.get("month")) || 1;

// HTML Elements
const monthTitle = document.getElementById("monthTitle");
const monthTopic = document.getElementById("monthTopic");
const objectiveList = document.getElementById("objectiveList");
const daysContainer = document.getElementById("daysContainer");
const assignmentText = document.getElementById("assignmentText");
const codingQuestion = document.getElementById("codingQuestion");
const progressValue = document.getElementById("progressValue");

// Quiz Elements
const monthQuestions = document.getElementById("monthQuestions");
const monthQuiz = document.getElementById("monthQuiz");
const monthScore = document.getElementById("monthScore");
const monthFeedback = document.getElementById("monthFeedback");

// =======================================
// Load Month
// =======================================

function loadMonth(monthNumber){

    const monthData = monthlyData.find(item => item.month === monthNumber);

    if(!monthData){

        monthTitle.textContent = "Month Not Found";
        return;

    }

    // ----------------------------
    // Hero
    // ----------------------------

    monthTitle.textContent = monthData.name;
    monthTopic.textContent = monthData.title;

    // ----------------------------
    // Progress
    // ----------------------------

    const savedProgress =
        localStorage.getItem("progress_" + monthNumber) || 0;

    progressValue.textContent = savedProgress + "%";

    // ----------------------------
    // Objectives
    // ----------------------------

    objectiveList.innerHTML = "";

    monthData.objectives.forEach(item=>{

        objectiveList.innerHTML += `

        <div class="glass"
        style="
        padding:15px;
        margin:10px 0;
        border-radius:15px;
        ">

        ✅ ${item}

        </div>

        `;

    });

    // ----------------------------
    // Weekly Planner
    // ----------------------------

    daysContainer.innerHTML = "";

    Object.entries(monthData.planner).forEach(([week,topic],index)=>{

        daysContainer.innerHTML += `

        <div class="day-card glass">

            <h3>📅 Week ${index+1}</h3>

            <p>${topic}</p>

        </div>

        `;

    });

    // ----------------------------
    // Assignment
    // ----------------------------

    assignmentText.textContent =
    monthData.assignment;

    // ----------------------------
    // Project
    // ----------------------------

    codingQuestion.textContent =
    monthData.project;

}
// =======================================
// PART 2
// LOAD QUIZ QUESTIONS
// =======================================

function loadQuiz(monthData){

    monthQuestions.innerHTML = "";

    monthData.assessment.forEach((question,index)=>{

        let optionsHTML = "";

        question.options.forEach(option=>{

            optionsHTML += `

            <label>

                <input
                    type="radio"
                    name="q${index}"
                    value="${option}"
                >

                ${option}

            </label>

            `;

        });

        monthQuestions.innerHTML += `

        <div class="question glass">

            <h4>

                Q${index+1}. ${question.q}

            </h4>

            ${optionsHTML}

        </div>

        `;

    });

}



// =======================================
// UPDATE LOAD MONTH
// =======================================

function loadMonth(monthNumber){

    const monthData =
    monthlyData.find(item=>item.month===monthNumber);

    if(!monthData){

        monthTitle.textContent="Month Not Found";
        return;

    }

    // Hero
    monthTitle.textContent = monthData.name;
    monthTopic.textContent = monthData.title;

    // Progress

    const savedProgress =
    localStorage.getItem("progress_"+monthNumber) || 0;

    progressValue.textContent = savedProgress + "%";

    // Objectives

    objectiveList.innerHTML = "";

    monthData.objectives.forEach(item=>{

        objectiveList.innerHTML += `

        <div class="glass"
        style="padding:15px;
        margin:10px 0;
        border-radius:15px;">

        ✅ ${item}

        </div>

        `;

    });

    // Weekly Planner

    daysContainer.innerHTML="";

    Object.entries(monthData.planner).forEach(([week,topic],index)=>{

        daysContainer.innerHTML += `

        <div class="day-card glass">

            <h3>

                📅 Week ${index+1}

            </h3>

            <p>

                ${topic}

            </p>

        </div>

        `;

    });

    // Assignment

    assignmentText.textContent =
    monthData.assignment;

    // Project

    codingQuestion.textContent =
    monthData.project;

    // Quiz

    loadQuiz(monthData);

}
// =======================================
// PART 3
// QUIZ SUBMIT + SCORE + FEEDBACK
// =======================================

monthQuiz.addEventListener("submit", function(e){

    e.preventDefault();

    const monthData =
    monthlyData.find(item => item.month === currentMonth);

    let score = 0;

    monthData.assessment.forEach((question,index)=>{

        const answer = document.querySelector(
            `input[name="q${index}"]:checked`
        );

        if(answer){

            if(answer.value === question.answer){

                score++;

            }

        }

    });

    // Show Score

    monthScore.textContent =
    `Score : ${score} / ${monthData.assessment.length}`;

    // Progress

    const percent = Math.round(

        (score / monthData.assessment.length) * 100

    );

    progressValue.textContent = percent + "%";

    localStorage.setItem(
        "progress_" + currentMonth,
        percent
    );

    // Feedback

    if(percent >= 90){

        monthFeedback.innerHTML =
        "🏆 Excellent! Outstanding Performance.";

    }

    else if(percent >= 75){

        monthFeedback.innerHTML =
        "🎉 Very Good! Keep Practicing.";

    }

    else if(percent >= 50){

        monthFeedback.innerHTML =
        "👍 Good. Revise Weak Topics.";

    }

    else{

        monthFeedback.innerHTML =
        "📚 Practice More and Try Again.";

    }

    // Scroll to Result

    document.querySelector(".result")
    .scrollIntoView({

        behavior:"smooth"

    });

});
// =======================================
// PART 4
// PREVIOUS / NEXT MONTH
// =======================================

const prevMonth = document.getElementById("prevMonth");
const nextMonth = document.getElementById("nextMonth");

// Previous Button

prevMonth.addEventListener("click", () => {

    if(currentMonth > 1){

        currentMonth--;

        window.location.href =
        "month-details.html?month=" + currentMonth;

    }

});

// Next Button

nextMonth.addEventListener("click", () => {

    if(currentMonth < monthlyData.length){

        currentMonth++;

        window.location.href =
        "month-details.html?month=" + currentMonth;

    }

});

// Disable Buttons

if(currentMonth === 1){

    prevMonth.disabled = true;
    prevMonth.style.opacity = "0.5";

}

if(currentMonth === monthlyData.length){

    nextMonth.disabled = true;
    nextMonth.style.opacity = "0.5";

}

// =======================================
// PAGE LOAD
// =======================================

window.onload = () => {

    loadMonth(currentMonth);

};