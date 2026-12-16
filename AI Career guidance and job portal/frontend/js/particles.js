// ================================
// AI PARTICLE BACKGROUND
// ================================

const container = document.getElementById("particles");

if (container) {

    for (let i = 0; i < 120; i++) {

        const particle = document.createElement("span");

        particle.className = "particle";

        const size = Math.random() * 6 + 2;

        particle.style.width = size + "px";
        particle.style.height = size + "px";

        particle.style.left = Math.random() * 100 + "%";

        particle.style.animationDuration =
            (10 + Math.random() * 20) + "s";

        particle.style.animationDelay =
            Math.random() * 20 + "s";

        container.appendChild(particle);
    }

}


// =====================================
// AI CAREER PORTAL
// ADVANCED PARTICLE NETWORK ANIMATION
// =====================================

const canvas = document.createElement("canvas");

canvas.id = "particleCanvas";

document.body.appendChild(canvas);


const ctx = canvas.getContext("2d");


let particles = [];

let mouse = {
    x: null,
    y: null,
    radius: 120
};


// Canvas size

function resizeCanvas(){

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;

}

resizeCanvas();


window.addEventListener(
    "resize",
    resizeCanvas
);


// Mouse movement

window.addEventListener(
    "mousemove",
    function(event){

        mouse.x = event.clientX;

        mouse.y = event.clientY;

    }
);


window.addEventListener(
    "mouseout",
    function(){

        mouse.x = null;

        mouse.y = null;

    }
);


// Particle class

class Particle{


    constructor(){

        this.x =
        Math.random() * canvas.width;


        this.y =
        Math.random() * canvas.height;


        this.size =
        Math.random() * 3 + 1;


        this.speedX =
        (Math.random() - 0.5) * 0.8;


        this.speedY =
        (Math.random() - 0.5) * 0.8;


        this.color =
        this.randomColor();

    }



    randomColor(){

        const colors = [

            "#3b82f6",
            "#8b5cf6",
            "#10b981",
            "#06b6d4"

        ];


        return colors[
            Math.floor(
                Math.random() * colors.length
            )
        ];

    }



    update(){


        this.x += this.speedX;

        this.y += this.speedY;



        // Boundary

        if(
            this.x < 0 ||
            this.x > canvas.width
        ){

            this.speedX *= -1;

        }



        if(
            this.y < 0 ||
            this.y > canvas.height
        ){

            this.speedY *= -1;

        }



        // Mouse interaction

        if(mouse.x && mouse.y){


            let dx =
            this.x - mouse.x;


            let dy =
            this.y - mouse.y;


            let distance =
            Math.sqrt(
                dx*dx + dy*dy
            );



            if(distance < mouse.radius){


                let force =
                (mouse.radius-distance)
                /mouse.radius;



                this.x +=
                (dx/distance)
                * force * 3;



                this.y +=
                (dy/distance)
                * force * 3;


            }

        }

    }



    draw(){


        ctx.beginPath();


        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI*2
        );


        ctx.fillStyle =
        this.color;


        ctx.shadowBlur = 15;

        ctx.shadowColor =
        this.color;


        ctx.fill();


        ctx.closePath();


    }


}


// Create particles

function createParticles(){


    particles = [];


    let count = 120;



    for(
        let i=0;
        i<count;
        i++
    ){

        particles.push(
            new Particle()
        );

    }


}


createParticles();


// Connect particles

function connectParticles(){


    for(
        let a=0;
        a<particles.length;
        a++
    ){


        for(
            let b=a;
            b<particles.length;
            b++
        ){


            let dx =
            particles[a].x -
            particles[b].x;


            let dy =
            particles[a].y -
            particles[b].y;



            let distance =
            Math.sqrt(
                dx*dx + dy*dy
            );



            if(distance < 130){


                ctx.beginPath();


                ctx.strokeStyle =
                "rgba(59,130,246,0.15)";


                ctx.lineWidth =
                1;



                ctx.moveTo(
                    particles[a].x,
                    particles[a].y
                );


                ctx.lineTo(
                    particles[b].x,
                    particles[b].y
                );


                ctx.stroke();


                ctx.closePath();


            }


        }


    }


}



// Animation loop

function animate(){


    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );



    particles.forEach(
        particle => {

            particle.update();

            particle.draw();

        }
    );



    connectParticles();



    requestAnimationFrame(
        animate
    );


}


animate();



// Canvas style

canvas.style.position="fixed";

canvas.style.top="0";

canvas.style.left="0";

canvas.style.width="100%";

canvas.style.height="100%";

canvas.style.pointerEvents="none";

canvas.style.zIndex="-1";