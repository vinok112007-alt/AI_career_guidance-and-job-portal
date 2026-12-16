// ===========================================
// GET SELECTED WEEK
// ===========================================

/*let currentWeek = parseInt(localStorage.getItem("selectedWeek")) || 1;

const weekTitle = document.getElementById("weekTitle");
const weekTopic = document.getElementById("weekTopic");

const monday = document.getElementById("monday");
const tuesday = document.getElementById("tuesday");
const wednesday = document.getElementById("wednesday");
const thursday = document.getElementById("thursday");
const friday = document.getElementById("friday");
const saturday = document.getElementById("saturday");
const sunday = document.getElementById("sunday");

const assignmentText = document.getElementById("assignmentText");
const codingQuestion = document.getElementById("codingQuestion");

const questionsContainer = document.getElementById("questionsContainer");

const score = document.getElementById("score");

const feedback = document.getElementById("feedback");

// ===========================================
// LOAD WEEK
// ===========================================

function loadWeek(){

const week = weeklyData.find(w => w.week === currentWeek);

weekTitle.innerHTML = "Week " + week.week;

weekTopic.innerHTML = week.topics;

// Monday

monday.innerHTML = "";

week.schedule.monday.forEach(item=>{

monday.innerHTML += `<li>${item}</li>`;

});

// Tuesday

tuesday.innerHTML = "";

week.schedule.tuesday.forEach(item=>{

tuesday.innerHTML += `<li>${item}</li>`;

});

// Wednesday

wednesday.innerHTML = "";

week.schedule.wednesday.forEach(item=>{

wednesday.innerHTML += `<li>${item}</li>`;

});

// Thursday

thursday.innerHTML = "";

week.schedule.thursday.forEach(item=>{

thursday.innerHTML += `<li>${item}</li>`;

});

// Friday

friday.innerHTML = "";

week.schedule.friday.forEach(item=>{

friday.innerHTML += `<li>${item}</li>`;

});

// Saturday

saturday.innerHTML = "";

week.schedule.saturday.forEach(item=>{

saturday.innerHTML += `<li>${item}</li>`;

});

// Sunday

sunday.innerHTML = "";

week.schedule.sunday.forEach(item=>{

sunday.innerHTML += `<li>${item}</li>`;

});

assignmentText.innerHTML = week.assignment;

codingQuestion.innerHTML = week.coding;

loadQuestions(week);

}

loadWeek();
// ===========================================
// LOAD QUESTIONS
// ===========================================

function loadQuestions(week){

questionsContainer.innerHTML="";

week.questions.forEach((q,index)=>{

const question=document.createElement("div");

question.className="question";

question.innerHTML=`

<p>${index+1}. ${q.q}</p>

${q.options.map(option=>`

<label>

<input type="radio"

name="q${index}"

value="${option}">

${option}

</label>

`).join("")}

`;

questionsContainer.appendChild(question);

});

}

// ===========================================
// SUBMIT TEST
// ===========================================

const quizForm=document.getElementById("quizForm");

quizForm.addEventListener("submit",function(e){

e.preventDefault();

const week=weeklyData.find(w=>w.week===currentWeek);

let total=0;

week.questions.forEach((q,index)=>{

const answer=document.querySelector(`input[name="q${index}"]:checked`);

if(answer){

if(answer.value===q.answer){

total++;

}

}

});

score.innerHTML=`Score : ${total} / ${week.questions.length}`;

// ==============================
// AI FEEDBACK
// ==============================

if(total==10){

feedback.innerHTML="🌟 Excellent! Outstanding performance. You are ready for the next week's topics.";

}

else if(total>=8){

feedback.innerHTML="✅ Very Good! Revise a few concepts and continue.";

}

else if(total>=6){

feedback.innerHTML="👍 Good. Spend more time on today's coding practice and revise the difficult topics.";

}

else if(total>=4){

feedback.innerHTML="📘 Average. Please revise the weekly schedule once again before moving to the next week.";

}

else{

feedback.innerHTML="📖 You need more practice. Review all lessons, complete assignments, and attempt the test again.";

}

// ==============================
// SAVE PROGRESS
// ==============================

let completedWeeks=

parseInt(localStorage.getItem("completedWeeks"))||0;

if(currentWeek>completedWeeks){

localStorage.setItem("completedWeeks",currentWeek);

}

alert("🎉 Test Submitted Successfully!");

});
// ===========================================
// PREVIOUS WEEK
// ===========================================

const prevBtn = document.getElementById("prevWeek");

prevBtn.addEventListener("click",()=>{

if(currentWeek>1){

currentWeek--;

localStorage.setItem("selectedWeek",currentWeek);

location.reload();

}

else{

alert("This is the First Week.");

}

});

// ===========================================
// NEXT WEEK
// ===========================================

const nextBtn=document.getElementById("nextWeek");

nextBtn.addEventListener("click",()=>{

let completed=parseInt(localStorage.getItem("completedWeeks"))||0;

// Allow only completed + 1 week

if(currentWeek<52){

if(currentWeek<=completed){

currentWeek++;

localStorage.setItem("selectedWeek",currentWeek);

location.reload();

}

else{

alert("⚠ Complete this week's test first.");

}

}

else{

alert("🎉 Congratulations! You have completed all 52 Weeks.");

}

});

// ===========================================
// SAVE WEEK SCORE
// ===========================================

function saveWeekScore(scoreValue){

let scores=JSON.parse(localStorage.getItem("weekScores"))||{};

scores[currentWeek]=scoreValue;

localStorage.setItem("weekScores",JSON.stringify(scores));

}

// ===========================================
// GET WEEK SCORE
// ===========================================

function getWeekScore(){

let scores=JSON.parse(localStorage.getItem("weekScores"))||{};

return scores[currentWeek]||0;

}

// ===========================================
// CALCULATE TOTAL PROGRESS
// ===========================================

function calculateProgress(){

let completed=parseInt(localStorage.getItem("completedWeeks"))||0;

return Math.round((completed/52)*100);

}

// ===========================================
// SHOW PROGRESS
// ===========================================

console.log("Overall Progress : "+calculateProgress()+"%");

// ===========================================
// CERTIFICATE UNLOCK
// ===========================================

function checkCertificate(){

let completed=parseInt(localStorage.getItem("completedWeeks"))||0;

if(completed==52){

alert("🏆 Congratulations!\n\nYou unlocked the First Year Completion Certificate.");

}

}

checkCertificate();

// ===========================================
// BADGE SYSTEM
// ===========================================

function getBadge(){

let completed=parseInt(localStorage.getItem("completedWeeks"))||0;

if(completed>=52){

return "🏆 Master Learner";

}

if(completed>=40){

return "🥇 Gold Learner";

}

if(completed>=25){

return "🥈 Silver Learner";

}

if(completed>=10){

return "🥉 Bronze Learner";

}

return "🌱 Beginner";

}

console.log(getBadge());

// ===========================================
// AUTO SCROLL TOP
// ===========================================

window.scrollTo({

top:0,

behavior:"smooth"

});*/
// ===========================================
// AI CAREER GUIDANCE
// WEEK DETAILS CONTROLLER
// ===========================================


let currentWeek =
parseInt(localStorage.getItem("selectedWeek")) || 1;



// DOM ELEMENTS

const weekTitle =
document.getElementById("weekTitle");

const weekTopic =
document.getElementById("weekTopic");


const days = {

monday: document.getElementById("monday"),

tuesday: document.getElementById("tuesday"),

wednesday: document.getElementById("wednesday"),

thursday: document.getElementById("thursday"),

friday: document.getElementById("friday"),

saturday: document.getElementById("saturday"),

sunday: document.getElementById("sunday")

};


const assignmentText =
document.getElementById("assignmentText");


const codingQuestion =
document.getElementById("codingQuestion");


const questionsContainer =
document.getElementById("questionsContainer");


const score =
document.getElementById("score");


const feedback =
document.getElementById("feedback");




// ===========================================
// LOAD WEEK DATA
// ===========================================


function loadWeek(){


const week =
weeklyData.find(
item=>item.week===currentWeek
);



if(!week){

console.log("Week data not found");

return;

}



weekTitle.innerHTML =
`Week ${week.week}`;



weekTopic.innerHTML =
week.topics;




Object.keys(days).forEach(day=>{


days[day].innerHTML="";


week.schedule[day].forEach(task=>{


days[day].innerHTML +=

`
<li>
<i class="fas fa-circle-check"></i>
${task}
</li>
`;


});


});



assignmentText.innerHTML =
week.assignment;



codingQuestion.innerHTML =
week.coding;



loadQuestions(week);



}




loadWeek();
// ===========================================
// LOAD QUIZ QUESTIONS
// ===========================================

function loadQuestions(week){

    questionsContainer.innerHTML="";


    week.questions.forEach((q,index)=>{


        let question =
        document.createElement("div");


        question.className="question glass";


        question.innerHTML = `

        <h4>
        ${index+1}. ${q.q}
        </h4>


        ${q.options.map(option=>`

            <label>

                <input type="radio"

                name="q${index}"

                value="${option}">

                ${option}

            </label>

        `).join("")}

        `;


        questionsContainer.appendChild(question);


    });


}





// ===========================================
// QUIZ SUBMIT
// ===========================================


const quizForm =
document.getElementById("quizForm");



quizForm.addEventListener(
"submit",
function(e){


e.preventDefault();



const week =
weeklyData.find(
item=>item.week===currentWeek
);



let total=0;



week.questions.forEach(
(q,index)=>{


const selected =
document.querySelector(
`input[name="q${index}"]:checked`
);



if(selected &&
selected.value===q.answer){

total++;

}


});




// SHOW SCORE


score.innerHTML =
`
Score : ${total} / ${week.questions.length}
`;




// SAVE SCORE

saveWeekScore(total);




// AI FEEDBACK


if(total===10){

feedback.innerHTML =
`
🌟 AI Analysis:
Excellent performance!

You mastered this week's concepts.
You are ready for advanced topics 🚀
`;

}


else if(total>=8){

feedback.innerHTML =
`
🔥 Great Work!

Your understanding is strong.
Practice coding problems to become placement ready.
`;

}


else if(total>=6){

feedback.innerHTML =
`
👍 Good Progress!

Revise important concepts and complete the assignment.
`;

}


else if(total>=4){

feedback.innerHTML =
`
📘 Need Improvement.

Review the weekly roadmap and practice again.
`;

}


else{

feedback.innerHTML =
`
📚 Keep Learning!

Watch lessons again and solve more practice problems.
`;

}



// UPDATE COMPLETED WEEKS


let completed =
parseInt(
localStorage.getItem("completedWeeks")
)||0;



if(currentWeek>completed){

localStorage.setItem(
"completedWeeks",
currentWeek
);

}




// UPDATE PROGRESS


updateProgress();



// CONFETTI


createConfetti();



alert(
"🎉 Test Submitted Successfully!"
);



});




// ===========================================
// SAVE SCORE
// ===========================================


function saveWeekScore(value){


let scores =
JSON.parse(
localStorage.getItem("weekScores")
)
||{};



scores[currentWeek]=value;



localStorage.setItem(
"weekScores",
JSON.stringify(scores)
);


}





// ===========================================
// UPDATE PROGRESS BAR
// ===========================================


function updateProgress(){


let completed =
parseInt(
localStorage.getItem("completedWeeks")
)
||0;



let percentage =
Math.round(
(completed/52)*100
);



const bar =
document.querySelector(
".progress span"
);



if(bar){

bar.style.width =
percentage+"%";

}



}



// Load progress initially

updateProgress();
// ===========================================
// WEEK NAVIGATION
// ===========================================


const prevBtn =
document.getElementById("prevWeek");


const nextBtn =
document.getElementById("nextWeek");



// Previous Week

prevBtn.addEventListener(
"click",
()=>{


if(currentWeek > 1){


currentWeek--;


localStorage.setItem(
"selectedWeek",
currentWeek
);


pageTransition();


}


else{


alert(
"📘 You are already in First Week"
);


}


});




// Next Week

nextBtn.addEventListener(
"click",
()=>{


let completed =
parseInt(
localStorage.getItem("completedWeeks")
)
||0;



if(currentWeek < 52){



if(currentWeek <= completed){


currentWeek++;


localStorage.setItem(
"selectedWeek",
currentWeek
);



pageTransition();


}


else{


alert(
"⚠ Complete this week's assessment first!"
);


}



}

else{


alert(
"🏆 Congratulations! You completed all 52 weeks!"
);


checkCertificate();


}


});





// ===========================================
// PAGE TRANSITION
// ===========================================


function pageTransition(){


document.body.style.opacity="0";



setTimeout(()=>{


location.reload();



},400);


}





// ===========================================
// CONFETTI EFFECT
// ===========================================


function createConfetti(){



for(
let i=0;
i<80;
i++
){


const confetti =
document.createElement("span");



confetti.className =
"confetti";



confetti.style.left =
Math.random()*100+"vw";



confetti.style.animationDuration =
(2+Math.random()*3)+"s";



confetti.style.background =
[
"#3b82f6",
"#8b5cf6",
"#10b981",
"#06b6d4"
]
[
Math.floor(
Math.random()*4
)
];



document.body.appendChild(confetti);



setTimeout(()=>{


confetti.remove();


},5000);



}



}





// ===========================================
// BADGE SYSTEM
// ===========================================


function getBadge(){


let completed =
parseInt(
localStorage.getItem("completedWeeks")
)
||0;



if(completed>=52){

return "🏆 Master Learner";

}


if(completed>=40){

return "🥇 Gold Career Explorer";

}


if(completed>=25){

return "🥈 Skill Builder";

}


if(completed>=10){

return "🥉 Consistent Learner";

}


return "🌱 Beginner";

}




console.log(
"Current Badge : ",
getBadge()
);





// ===========================================
// CERTIFICATE CHECK
// ===========================================


function checkCertificate(){


let completed =
parseInt(
localStorage.getItem("completedWeeks")
)
||0;



if(completed===52){


localStorage.setItem(
"certificateUnlocked",
"true"
);



alert(
`
🎓 Congratulations!

You unlocked:

AI Career Guidance
First Year Completion Certificate 🏆
`
);



}


}




// ===========================================
// PAGE LOAD ANIMATION
// ===========================================


window.addEventListener(
"load",
()=>{


document.body.style.opacity="1";


}
);




// ===========================================
// AUTO SCROLL TOP
// ===========================================


window.scrollTo({

top:0,

behavior:"smooth"

});

