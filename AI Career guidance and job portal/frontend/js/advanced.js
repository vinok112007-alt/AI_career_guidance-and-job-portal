/* ======================================
   LOADING SCREEN
====================================== */

window.addEventListener("load", () => {

const loader=document.querySelector(".loader");

if(loader){

loader.style.opacity="0";

setTimeout(()=>{

loader.style.display="none";

},700);

}

});

/* ======================================
   TYPING EFFECT
====================================== */

const words=[
"AI Career Guidance",
"Dream Jobs",
"Top Companies",
"Internships",
"Placements",
"Resume Analyzer"
];

let wordIndex=0;
let charIndex=0;
let isDeleting=false;

const typing=document.getElementById("typing");

function typeEffect(){

if(!typing) return;

const current=words[wordIndex];

if(isDeleting){

typing.textContent=current.substring(0,charIndex--);

}else{

typing.textContent=current.substring(0,charIndex++);

}

let speed=120;

if(isDeleting) speed=60;

if(!isDeleting && charIndex===current.length+1){

speed=1500;

isDeleting=true;

}

if(isDeleting && charIndex===0){

isDeleting=false;

wordIndex++;

if(wordIndex>=words.length){

wordIndex=0;

}

}

setTimeout(typeEffect,speed);

}

typeEffect();

/* ======================================
   SCROLL PROGRESS BAR
====================================== */

window.addEventListener("scroll",()=>{

const progress=document.querySelector(".progress-bar");

if(!progress) return;

const total=document.documentElement.scrollHeight-window.innerHeight;

const current=(window.scrollY/total)*100;

progress.style.width=current+"%";

});

/* ======================================
   MOUSE GLOW
====================================== */

const glow=document.querySelector(".cursor-glow");

document.addEventListener("mousemove",(e)=>{

if(glow){

glow.style.left=e.clientX+"px";

glow.style.top=e.clientY+"px";

}

});

/* ======================================
   FLOATING BUTTON
====================================== */

const chatbot=document.querySelector(".chatbot-btn");

if(chatbot){

chatbot.addEventListener("mouseenter",()=>{

chatbot.style.transform="scale(1.15)";

});

chatbot.addEventListener("mouseleave",()=>{

chatbot.style.transform="scale(1)";

});

}

/* ======================================
   RANDOM COUNTER GLOW
====================================== */

setInterval(()=>{

document.querySelectorAll(".counter").forEach(counter=>{

counter.style.textShadow="0 0 20px #00d4ff";

setTimeout(()=>{

counter.style.textShadow="none";

},600);

});

},3000);
/* ===========================
Animated Counter
=========================== */

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");

        const count = +counter.innerText;

        const increment = Math.ceil(target / 150);

        if (count < target) {

            counter.innerText = count + increment;

            setTimeout(updateCounter,15);

        } else {

            counter.innerText = target.toLocaleString();

        }

    };

    updateCounter();

});
const faqItems=document.querySelectorAll(".faq-item");

faqItems.forEach(item=>{

const question=item.querySelector(".faq-question");

question.addEventListener("click",()=>{

faqItems.forEach(i=>{
if(i!==item){
i.classList.remove("active");
}
});

item.classList.toggle("active");

});

});
/* Back To Top Button */

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.style.display="block";

}

else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};