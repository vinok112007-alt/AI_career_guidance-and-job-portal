const quiz = [

{

question:"HTML stands for?",

options:[

"Hyper Text Markup Language",

"High Text Machine Language",

"Home Tool Markup",

"Hyper Transfer Markup"

],

answer:0

},

{

question:"CSS is used for?",

options:[

"Database",

"Styling",

"Compiler",

"Backend"

],

answer:1

},

{

question:"JavaScript is a?",

options:[

"Programming Language",

"Database",

"Server",

"Browser"

],

answer:0

},

{

question:"Which tag creates hyperlink?",

options:[

"<a>",

"<p>",

"<div>",

"<h1>"

],

answer:0

}

];

let index=0;

let score=0;

const question=document.getElementById("question");

const options=document.getElementById("options");

const result=document.getElementById("result");

const quizBox=document.querySelector(".quiz-box");

function loadQuestion(){

question.innerHTML=

quiz[index].question;

options.innerHTML="";

quiz[index].options.forEach((opt,i)=>{

let btn=document.createElement("button");

btn.className="option";

btn.innerHTML=opt;

btn.onclick=()=>{

if(i===quiz[index].answer){

score++;

}

document.querySelectorAll(".option").forEach(b=>b.disabled=true);

};

options.appendChild(btn);

});

}

loadQuestion();

document.getElementById("nextBtn").onclick=()=>{

index++;

if(index<quiz.length){

loadQuestion();

}

else{

finishQuiz();

}

};

function finishQuiz(){

quizBox.style.display="none";

result.style.display="block";

document.getElementById("score").innerHTML=

score+" / "+quiz.length;

let xp=score*50;

localStorage.setItem("xp",xp);

let completed=

parseInt(localStorage.getItem("completedMonths"))||0;

completed++;

localStorage.setItem("completedMonths",completed);

let level="Beginner";

if(xp>=100) level="Explorer";
if(xp>=250) level="Learner";
if(xp>=500) level="Intermediate";
if(xp>=800) level="Advanced";

document.getElementById("level").innerHTML=

"🏆 "+level;

let feedback="";

if(score===quiz.length){

feedback="Excellent! Keep going.";

}else if(score>=3){

feedback="Very Good. Revise difficult topics.";

}else{

feedback="Need more practice.";

}

document.getElementById("feedback").innerHTML=

feedback;

}

function goHome(){

window.location.href="monthly-planner.html";

}