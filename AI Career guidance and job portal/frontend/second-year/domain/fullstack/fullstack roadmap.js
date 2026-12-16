/* =====================================================
   FULL STACK ROADMAP JS
===================================================== */


/* -----------------------------------------------------
   ROADMAP CARDS
----------------------------------------------------- */

const roadmapCards =
    document.querySelectorAll(".roadmap-card");


roadmapCards.forEach((card) => {

    const header =
        card.querySelector(".roadmap-card-header");

    header.addEventListener("click", () => {

        card.classList.toggle("open");

    });

});



/* -----------------------------------------------------
   STAGE COMPLETION
----------------------------------------------------- */

const stageItems =
    document.querySelectorAll(".roadmap-item");


let completedStages =
    JSON.parse(
        localStorage.getItem("fullStackCompletedStages")
    ) || [];



function updateProgress() {

    const total =
        stageItems.length;

    const completed =
        completedStages.length;

    const percentage =
        Math.round(
            (completed / total) * 100
        );


    const progress =
        document.getElementById(
            "roadmapProgress"
        );


    const percentText =
        document.getElementById(
            "progressPercent"
        );


    const progressTitle =
        document.getElementById(
            "progressTitle"
        );


    if (progress) {

        progress.style.width =
            percentage + "%";

    }


    if (percentText) {

        percentText.textContent =
            percentage + "%";

    }


    if (progressTitle) {

        progressTitle.textContent =
            `${completed} / ${total} Stages Completed`;

    }

}



stageItems.forEach((item, index) => {

    const card =
        item.querySelector(".roadmap-card");


    const footer =
        item.querySelector(".stage-footer");


    if (!footer) return;


    const completeButton =
        document.createElement("button");


    completeButton.className =
        "complete-stage";


    completeButton.innerHTML =
        `<i class="fas fa-check"></i>
         Mark as Completed`;


    footer.appendChild(
        completeButton
    );


    if (completedStages.includes(index)) {

        item.classList.add("completed");

        completeButton.classList.add(
            "completed-btn"
        );

        completeButton.innerHTML =
            `<i class="fas fa-check-double"></i>
             Completed`;

    }


    completeButton.addEventListener(
        "click",
        (event) => {

            event.stopPropagation();


            if (
                completedStages.includes(index)
            ) {

                completedStages =
                    completedStages.filter(
                        id => id !== index
                    );

                item.classList.remove(
                    "completed"
                );

                completeButton.classList.remove(
                    "completed-btn"
                );

                completeButton.innerHTML =
                    `<i class="fas fa-check"></i>
                     Mark as Completed`;

            }

            else {

                completedStages.push(index);

                item.classList.add(
                    "completed"
                );

                completeButton.classList.add(
                    "completed-btn"
                );

                completeButton.innerHTML =
                    `<i class="fas fa-check-double"></i>
                     Completed`;

            }


            localStorage.setItem(
                "fullStackCompletedStages",
                JSON.stringify(
                    completedStages
                )
            );


            updateProgress();

        }
    );

});


updateProgress();



/* -----------------------------------------------------
   CONTINUE LEARNING
----------------------------------------------------- */

function scrollToNext() {

    const firstIncomplete =
        [...stageItems].find(
            (item, index) =>
                !completedStages.includes(index)
        );


    if (firstIncomplete) {

        firstIncomplete.scrollIntoView({

            behavior: "smooth",

            block: "center"

        });


        const card =
            firstIncomplete.querySelector(
                ".roadmap-card"
            );


        if (card) {

            card.classList.add("open");

        }

    }

    else {

        document.querySelector(
            ".project-section"
        ).scrollIntoView({

            behavior: "smooth"

        });

    }

}



/* -----------------------------------------------------
   CARD HOVER GLOW
----------------------------------------------------- */

document
    .querySelectorAll(
        ".roadmap-card, .project-card, .stat-card"
    )
    .forEach(card => {

        card.addEventListener(
            "mousemove",
            (event) => {

                const rect =
                    card.getBoundingClientRect();

                const x =
                    event.clientX -
                    rect.left;

                const y =
                    event.clientY -
                    rect.top;


                card.style.background =
                    `radial-gradient(
                        circle at ${x}px ${y}px,
                        rgba(56,189,248,.12),
                        rgba(22,35,78,.95) 45%
                    )`;

            }
        );


        card.addEventListener(
            "mouseleave",
            () => {

                card.style.background = "";

            }
        );

    });



/* -----------------------------------------------------
   OPEN FIRST STAGE
----------------------------------------------------- */

if (roadmapCards.length > 0) {

    roadmapCards[0].classList.add(
        "open"
    );

}