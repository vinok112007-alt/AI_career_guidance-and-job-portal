/* =========================================================
   SECOND YEAR ROADMAP
   ========================================================= */


/* =========================================================
   DOMAIN CONFIGURATION
   ========================================================= */

const domainConfig = {

    "full-stack": {
        name: "Full Stack Development",
        type: "Software",
        icon: "fa-layer-group",
        color: "software"
    },

    "ai-ml": {
        name: "AI & Machine Learning",
        type: "Software",
        icon: "fa-brain",
        color: "software"
    },

    "data-science": {
        name: "Data Science & Analytics",
        type: "Software",
        icon: "fa-chart-line",
        color: "software"
    },

    "cloud-devops": {
        name: "Cloud & DevOps",
        type: "Software",
        icon: "fa-cloud",
        color: "software"
    },

    "cybersecurity": {
        name: "Cybersecurity",
        type: "Software",
        icon: "fa-shield-halved",
        color: "software"
    },

    "mobile": {
        name: "Mobile App Development",
        type: "Software",
        icon: "fa-mobile-screen-button",
        color: "software"
    },

    "uiux": {
        name: "UI / UX Design",
        type: "Software",
        icon: "fa-pen-ruler",
        color: "software"
    },

    "embedded": {
        name: "Embedded Systems",
        type: "Hardware",
        icon: "fa-microchip",
        color: "hardware"
    },

    "iot": {
        name: "IoT Engineering",
        type: "Hardware",
        icon: "fa-wifi",
        color: "hardware"
    },

    "vlsi": {
        name: "VLSI Design",
        type: "Hardware",
        icon: "fa-memory",
        color: "hardware"
    },

    "robotics": {
        name: "Robotics & Automation",
        type: "Hardware",
        icon: "fa-robot",
        color: "hardware"
    },

    "pcb": {
        name: "PCB Design",
        type: "Hardware",
        icon: "fa-diagram-project",
        color: "hardware"
    },

    "networking": {
        name: "Networking & Infrastructure",
        type: "Hardware",
        icon: "fa-network-wired",
        color: "hardware"
    }

};


/* =========================================================
   INITIALIZE
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    initializeProgress();

    animateDomainCards();

    restoreSelectedDomain();

    setupScrollEffects();

});


/* =========================================================
   SELECT DOMAIN
   ========================================================= */

function selectDomain(domainId) {

    const domain = domainConfig[domainId];

    if (!domain) {

        console.error(
            "Domain not found:",
            domainId
        );

        return;
    }


    /*
       Save selected domain
    */

    localStorage.setItem(
        "selectedDomain",
        domainId
    );


    localStorage.setItem(
        "selectedDomainName",
        domain.name
    );


    localStorage.setItem(
        "selectedDomainType",
        domain.type
    );


    /*
       Save selection time
    */

    localStorage.setItem(
        "domainSelectedAt",
        new Date().toISOString()
    );


    /*
       Add small visual feedback
    */

    const cards =
        document.querySelectorAll(
            ".domain-card"
        );


    cards.forEach(card => {

        card.classList.remove(
            "selected-domain"
        );

    });


    const selectedCard =
        document.querySelector(
            `[data-domain="${domainId}"]`
        );


    if (selectedCard) {

        selectedCard.classList.add(
            "selected-domain"
        );

    }


    /*
       Update progress
    */

    localStorage.setItem(
        "secondYearProgress",
        "15"
    );


    /*
       Navigate after animation
    */

    setTimeout(() => {

        window.location.href =
            `domain-dashboard.html?domain=${encodeURIComponent(domainId)}`;

    }, 350);

}


/* =========================================================
   CONTINUE LEARNING
   ========================================================= */

function continueDomain() {

    const selectedDomain =
        localStorage.getItem(
            "selectedDomain"
        );


    if (selectedDomain) {

        window.location.href =
            `domain-dashboard.html?domain=${encodeURIComponent(selectedDomain)}`;

        return;
    }


    /*
       No domain selected
    */

    const softwareSection =
        document.getElementById(
            "software"
        );


    if (softwareSection) {

        softwareSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

}


/* =========================================================
   OPEN ACADEMIC
   ========================================================= */

function openAcademic() {

    window.location.href =
        "academic.html";

}


/* =========================================================
   AI MENTOR
   ========================================================= */

function openMentor() {

    /*
       Change this later to your actual
       AI mentor page.
    */

    window.location.href =
        "../ai-mentor.html";

}


/* =========================================================
   PROGRESS
   ========================================================= */

function initializeProgress() {

    const progress =
        Number(
            localStorage.getItem(
                "secondYearProgress"
            ) || 8
        );


    const progressBar =
        document.getElementById(
            "progressFill"
        );


    const progressText =
        document.getElementById(
            "overallProgress"
        );


    if (progressBar) {

        setTimeout(() => {

            progressBar.style.width =
                `${progress}%`;

        }, 300);

    }


    if (progressText) {

        animateNumber(
            progressText,
            0,
            progress,
            900
        );

    }

}


/* =========================================================
   NUMBER ANIMATION
   ========================================================= */

function animateNumber(
    element,
    start,
    end,
    duration
) {

    const startTime =
        performance.now();


    function update(currentTime) {

        const elapsed =
            currentTime - startTime;


        const progress =
            Math.min(
                elapsed / duration,
                1
            );


        const eased =
            1 -
            Math.pow(
                1 - progress,
                3
            );


        const value =
            Math.round(
                start +
                (end - start) * eased
            );


        element.textContent =
            `${value}%`;


        if (progress < 1) {

            requestAnimationFrame(
                update
            );

        }

    }


    requestAnimationFrame(
        update
    );

}


/* =========================================================
   CARD ANIMATION
   ========================================================= */

function animateDomainCards() {

    const cards =
        document.querySelectorAll(
            ".domain-card"
        );


    cards.forEach(
        (card, index) => {

            card.style.animationDelay =
                `${index * 0.07}s`;

        }
    );

}


/* =========================================================
   RESTORE SELECTED DOMAIN
   ========================================================= */

function restoreSelectedDomain() {

    const selectedDomain =
        localStorage.getItem(
            "selectedDomain"
        );


    if (!selectedDomain) {
        return;
    }


    const card =
        document.querySelector(
            `[data-domain="${selectedDomain}"]`
        );


    if (card) {

        card.classList.add(
            "selected-domain"
        );

    }

}


/* =========================================================
   SCROLL EFFECTS
   ========================================================= */

function setupScrollEffects() {

    const sections =
        document.querySelectorAll(
            ".domain-section"
        );


    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(
                    entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "visible"
                            );

                        }

                    }
                );

            },
            {
                threshold: 0.12
            }
        );


    sections.forEach(
        section => {

            observer.observe(
                section
            );

        }
    );

}


/* =========================================================
   KEYBOARD SUPPORT
   ========================================================= */

document.addEventListener(
    "keydown",
    event => {

        /*
           Press "/" to focus/search
           later if search is added.
        */

        if (
            event.key === "Escape"
        ) {

            document.activeElement?.blur();

        }

    }
);


/* =========================================================
   DEBUG HELPER
   ========================================================= */

function getSelectedDomain() {

    const id =
        localStorage.getItem(
            "selectedDomain"
        );


    if (!id) {

        return null;

    }


    return domainConfig[id] || null;

}


/*
   Expose helper for debugging
*/

window.getSelectedDomain =
    getSelectedDomain;