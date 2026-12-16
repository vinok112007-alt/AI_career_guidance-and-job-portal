// ============================================
// BACKEND FUNDAMENTALS
// Node.js + Express.js + Server
// ============================================


// ===============================
// PARTICLE SYSTEM
// ===============================

const canvas = document.getElementById("particleCanvas");

const ctx = canvas.getContext("2d");

let particles = [];

let mouse = {
    x: null,
    y: null
};


function resizeCanvas() {

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


window.addEventListener("mousemove", function(e) {

    mouse.x = e.clientX;
    mouse.y = e.clientY;

});


window.addEventListener("mouseout", function() {

    mouse.x = null;
    mouse.y = null;

});


// ===============================
// CREATE PARTICLES
// ===============================

class Particle {

    constructor() {

        this.x = Math.random() * canvas.width;

        this.y = Math.random() * canvas.height;

        this.size =
            Math.random() * 2 + 0.5;

        this.speedX =
            (Math.random() - 0.5) * 0.5;

        this.speedY =
            (Math.random() - 0.5) * 0.5;

        this.opacity =
            Math.random() * 0.5 + 0.2;

    }


    update() {

        this.x += this.speedX;

        this.y += this.speedY;


        if(this.x < 0 || this.x > canvas.width)
            this.speedX *= -1;


        if(this.y < 0 || this.y > canvas.height)
            this.speedY *= -1;


        // Mouse interaction

        if(mouse.x !== null) {

            let dx = this.x - mouse.x;

            let dy = this.y - mouse.y;

            let distance =
                Math.sqrt(dx * dx + dy * dy);


            if(distance < 120) {

                this.x += dx / distance * 0.7;

                this.y += dy / distance * 0.7;

            }

        }

    }


    draw() {

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(96,165,250,${this.opacity})`;

        ctx.fill();

    }

}


// ===============================
// INITIALIZE
// ===============================

function createParticles() {

    particles = [];

    const count =
        Math.min(
            100,
            Math.floor(
                window.innerWidth / 15
            )
        );

    for(let i = 0; i < count; i++) {

        particles.push(
            new Particle()
        );

    }

}

createParticles();


// ===============================
// CONNECT PARTICLES
// ===============================

function connectParticles() {

    for(let a = 0; a < particles.length; a++) {

        for(let b = a + 1; b < particles.length; b++) {

            let dx =
                particles[a].x -
                particles[b].x;

            let dy =
                particles[a].y -
                particles[b].y;

            let distance =
                Math.sqrt(dx * dx + dy * dy);


            if(distance < 110) {

                let opacity =
                    0.12 -
                    distance / 1000;

                ctx.strokeStyle =
                    `rgba(96,165,250,${opacity})`;

                ctx.lineWidth = 1;

                ctx.beginPath();

                ctx.moveTo(
                    particles[a].x,
                    particles[a].y
                );

                ctx.lineTo(
                    particles[b].x,
                    particles[b].y
                );

                ctx.stroke();

            }

        }

    }

}


// ===============================
// ANIMATION LOOP
// ===============================

function animateParticles() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    particles.forEach(particle => {

        particle.update();

        particle.draw();

    });


    connectParticles();


    requestAnimationFrame(
        animateParticles
    );

}

animateParticles();


// ===============================
// MODULE DATA
// ===============================

const modules = {

    node: {

        title: "Node.js",

        icon:
            '<i class="fab fa-node-js"></i>',

        description:
            "Learn how JavaScript runs on the server using Node.js. Understand runtime concepts, modules, npm and basic backend programming.",

        topics: [
            "Node Runtime",
            "Modules",
            "npm",
            "File System",
            "Async JavaScript",
            "Environment"
        ]

    },


    express: {

        title: "Express.js",

        icon:
            '<i class="fas fa-bolt"></i>',

        description:
            "Learn how Express.js makes Node.js backend development easier through routes, middleware and request-response handling.",

        topics: [
            "Express Setup",
            "Routes",
            "Middleware",
            "Request",
            "Response",
            "Route Parameters"
        ]

    },


    server: {

        title: "Server Basics",

        icon:
            '<i class="fas fa-server"></i>',

        description:
            "Understand what a server is, how HTTP requests work and how localhost, ports and responses connect your frontend with your backend.",

        topics: [
            "HTTP",
            "localhost",
            "Ports",
            "Request Flow",
            "Response",
            "Server Lifecycle"
        ]

    }

};


// ===============================
// MODAL
// ===============================

let selectedModule = null;


function openModule(moduleName) {

    selectedModule =
        modules[moduleName];


    const modal =
        document.getElementById(
            "moduleModal"
        );


    document.getElementById(
        "modalIcon"
    ).innerHTML =
        selectedModule.icon;


    document.getElementById(
        "modalTitle"
    ).innerText =
        selectedModule.title;


    document.getElementById(
        "modalDescription"
    ).innerText =
        selectedModule.description;


    document.getElementById(
        "modalTopics"
    ).innerHTML =
        selectedModule.topics
        .map(topic =>
            `<span>${topic}</span>`
        )
        .join("");


    modal.classList.add("active");

}


function closeModule() {

    document
        .getElementById("moduleModal")
        .classList.remove("active");

}


window.addEventListener("click", function(e) {

    const modal =
        document.getElementById(
            "moduleModal"
        );

    if(e.target === modal) {

        closeModule();

    }

});


// ===============================
// START MODULE
// ===============================

function completeModule() {

    if(!selectedModule)
        return;


    let progress =
        parseInt(
            localStorage.getItem(
                "backendProgress"
            )
        ) || 0;


    progress += 33;


    if(progress > 100)
        progress = 100;


    localStorage.setItem(
        "backendProgress",
        progress
    );


    updateProgress();


    closeModule();


    alert(
        `🚀 ${selectedModule.title} module started!`
    );

}


// ===============================
// UPDATE PROGRESS
// ===============================

function updateProgress() {

    let progress =
        parseInt(
            localStorage.getItem(
                "backendProgress"
            )
        ) || 0;


    document.getElementById(
        "progressText"
    ).innerText =
        progress + "%";


    document.getElementById(
        "progressFill"
    ).style.width =
        progress + "%";

}

updateProgress();


// ===============================
// SCROLL
// ===============================

function scrollToModules() {

    document
        .getElementById("modules")
        .scrollIntoView({
            behavior: "smooth"
        });

}


// ===============================
// START LEARNING
// ===============================

function startLearning() {

    scrollToModules();

}


// ===============================
// CARD TILT EFFECT
// ===============================

document
    .querySelectorAll(".module-card")
    .forEach(card => {


        card.addEventListener(
            "mousemove",
            function(e) {

                const rect =
                    card.getBoundingClientRect();


                const x =
                    e.clientX -
                    rect.left;


                const y =
                    e.clientY -
                    rect.top;


                const centerX =
                    rect.width / 2;


                const centerY =
                    rect.height / 2;


                const rotateX =
                    (y - centerY) / 20;


                const rotateY =
                    (centerX - x) / 20;


                card.style.transform =
                    `perspective(800px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     translateY(-8px)
                     scale(1.02)`;

            }
        );


        card.addEventListener(
            "mouseleave",
            function() {

                card.style.transform = "";

            }
        );

    });


// ===============================
// CONSOLE
// ===============================

console.log(
    "🚀 Backend Fundamentals Loaded"
);

console.log(
    "Node.js → Express.js → Server"
);
/*function openLearningPage(module) {

    if (module === "node") {

        window.location.href =
            "backend-learning.html?module=nodejs";

        return;
    }

}*/
function openLearningPage(module) {

    localStorage.setItem(
        "selectedBackendModule",
        module
    );

    window.location.href =
        "backend-learning.html?module=" + module;
}