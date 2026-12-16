/* =====================================================
   FULL STACK DOMAIN JS
===================================================== */

document.addEventListener("DOMContentLoaded", () => {


    /* =================================================
       DATA
    ================================================= */

    const weeks = [

        {
            id: 1,
            category: "frontend",
            title: "Web Fundamentals",
            description:
                "Understand how websites work and how browsers communicate with servers.",
            topics: [
                "Internet Basics",
                "Client & Server",
                "HTTP / HTTPS",
                "Browser Basics"
            ]
        },

        {
            id: 2,
            category: "frontend",
            title: "HTML Fundamentals",
            description:
                "Build semantic and accessible webpage structures.",
            topics: [
                "HTML Structure",
                "Semantic Elements",
                "Forms",
                "Tables",
                "Accessibility"
            ]
        },

        {
            id: 3,
            category: "frontend",
            title: "CSS & Responsive Design",
            description:
                "Create responsive and modern user interfaces.",
            topics: [
                "Selectors",
                "Box Model",
                "Flexbox",
                "Grid",
                "Responsive Design"
            ]
        },

        {
            id: 4,
            category: "frontend",
            title: "JavaScript Fundamentals",
            description:
                "Learn programming fundamentals using JavaScript.",
            topics: [
                "Variables",
                "Data Types",
                "Operators",
                "Conditions",
                "Loops",
                "Functions"
            ]
        },

        {
            id: 5,
            category: "frontend",
            title: "JavaScript Advanced",
            description:
                "Work with modern JavaScript concepts and browser APIs.",
            topics: [
                "Arrays",
                "Objects",
                "Destructuring",
                "DOM",
                "Events",
                "Local Storage"
            ]
        },

        {
            id: 6,
            category: "frontend",
            title: "Async JavaScript & APIs",
            description:
                "Connect applications with external services and APIs.",
            topics: [
                "Callbacks",
                "Promises",
                "Async / Await",
                "Fetch API",
                "JSON",
                "REST APIs"
            ]
        },

        {
            id: 7,
            category: "frontend",
            title: "React Development",
            description:
                "Build component-based modern frontend applications.",
            topics: [
                "Components",
                "JSX",
                "Props",
                "State",
                "Hooks",
                "Routing"
            ]
        },

        {
            id: 8,
            category: "backend",
            title: "Node.js",
            description:
                "Understand server-side JavaScript and backend development.",
            topics: [
                "Node Runtime",
                "NPM",
                "Modules",
                "File System",
                "Environment Variables"
            ]
        },

        {
            id: 9,
            category: "backend",
            title: "Express.js",
            description:
                "Build backend APIs and server-side applications.",
            topics: [
                "Express Setup",
                "Routes",
                "Middleware",
                "Controllers",
                "Error Handling"
            ]
        },

        {
            id: 10,
            category: "database",
            title: "MongoDB & Database",
            description:
                "Store and manage application data using databases.",
            topics: [
                "Database Concepts",
                "MongoDB",
                "Collections",
                "CRUD",
                "Queries",
                "Indexes"
            ]
        },

        {
            id: 11,
            category: "backend",
            title: "Authentication & Security",
            description:
                "Protect applications using authentication and authorization.",
            topics: [
                "Authentication",
                "Authorization",
                "Password Hashing",
                "JWT",
                "Security Basics"
            ]
        },

        {
            id: 12,
            category: "backend",
            title: "Deployment & Portfolio",
            description:
                "Deploy applications and prepare a professional developer portfolio.",
            topics: [
                "Git",
                "GitHub",
                "Deployment",
                "Environment Variables",
                "Portfolio",
                "Project Documentation"
            ]
        }

    ];


    /* =================================================
       DOM ELEMENTS
    ================================================= */

    const weeksContainer =
        document.getElementById("weeksContainer");

    const completedTopics =
        document.getElementById("completedTopics");

    const totalTopics =
        document.getElementById("totalTopics");

    const overallPercent =
        document.getElementById("overallPercent");

    const progressRing =
        document.getElementById("progressRing");

    const xpValue =
        document.getElementById("xpValue");

    const topicModal =
        document.getElementById("topicModal");

    const modalTitle =
        document.getElementById("modalTitle");

    const modalWeek =
        document.getElementById("modalWeek");

    const modalDescription =
        document.getElementById("modalDescription");

    const modalTopics =
        document.getElementById("modalTopics");

    const companyModal =
        document.getElementById("companyModal");

    const companyName =
        document.getElementById("companyName");

    const companyLogo =
        document.getElementById("companyLogo");

    const companySkills =
        document.getElementById("companySkills");

    const toast =
        document.getElementById("toast");

    const toastText =
        document.getElementById("toastText");


    /* =================================================
       LOCAL STORAGE
    ================================================= */

    let progress =
        JSON.parse(
            localStorage.getItem(
                "fullstackProgress"
            )
        ) || {};

    let xp =
        Number(
            localStorage.getItem(
                "fullstackXP"
            )
        ) || 0;


    /* =================================================
       TOTAL TOPICS
    ================================================= */

    const totalTopicCount =
        weeks.reduce(
            (total, week) =>
                total + week.topics.length,
            0
        );

    totalTopics.textContent =
        totalTopicCount;


    /* =================================================
       SAVE
    ================================================= */

    function saveProgress() {

        localStorage.setItem(
            "fullstackProgress",
            JSON.stringify(progress)
        );

        localStorage.setItem(
            "fullstackXP",
            xp
        );

    }


    /* =================================================
       CALCULATE COMPLETION
    ================================================= */

    function getCompletedTopicCount() {

        let count = 0;

        Object.values(progress)
            .forEach(week => {

                if (Array.isArray(week)) {

                    count += week.length;

                }

            });

        return count;

    }


    /* =================================================
       UPDATE DASHBOARD
    ================================================= */

    function updateProgress() {

        const completed =
            getCompletedTopicCount();


        const percentage =
            Math.round(
                (completed / totalTopicCount) * 100
            );


        completedTopics.textContent =
            completed;


        overallPercent.textContent =
            percentage + "%";


        xpValue.textContent =
            xp;


        const circumference =
            314;


        const offset =
            circumference -
            (percentage / 100) *
            circumference;


        progressRing.style.strokeDashoffset =
            offset;


        document
            .getElementById("totalTopics")
            .textContent =
            totalTopicCount;


        updateWeekCards();

    }


    /* =================================================
       WEEK COMPLETION
    ================================================= */

    function getWeekCompletion(week) {

        const done =
            progress[week.id] || [];


        return Math.round(
            (done.length /
                week.topics.length) *
            100
        );

    }


    /* =================================================
       RENDER WEEKS
    ================================================= */

    function renderWeeks(filter = "all") {

        weeksContainer.innerHTML = "";


        weeks.forEach(week => {

            if (
                filter !== "all" &&
                week.category !== filter
            ) {

                return;

            }


            const percentage =
                getWeekCompletion(week);


            const isCompleted =
                percentage === 100;


            const card =
                document.createElement("article");


            card.className =
                "week-card" +
                (isCompleted
                    ? " completed"
                    : "");


            card.dataset.week =
                week.id;


            card.innerHTML = `

                <div class="week-number">

                    ${
                        isCompleted
                            ? '<i class="fa-solid fa-check"></i>'
                            : "W" +
                              String(week.id)
                              .padStart(2,"0")
                    }

                </div>


                <div class="week-info">

                    <h3>
                        ${week.title}
                    </h3>

                    <p>
                        ${week.description}
                    </p>

                    <div class="topic-tags">

                        ${week.topics
                            .map(
                                topic =>
                                    `<span>
                                        ${topic}
                                     </span>`
                            )
                            .join("")}

                    </div>

                </div>


                <div class="week-meta">

                    <div class="week-progress">

                        <div class="week-progress-text">

                            <span>
                                Progress
                            </span>

                            <strong>
                                ${percentage}%
                            </strong>

                        </div>

                        <div class="progress-line">

                            <span
                                style="
                                width:${percentage}%
                                ">
                            </span>

                        </div>

                    </div>

                    <i class="
                        fa-solid
                        fa-chevron-right
                        week-arrow
                    "></i>

                </div>

            `;


            card.addEventListener(
                "click",
                () => {

                    openTopicModal(week);

                }
            );


            weeksContainer.appendChild(card);

        });

    }


    /* =================================================
       UPDATE WEEK CARDS
    ================================================= */

    function updateWeekCards() {

        document
            .querySelectorAll(".week-card")
            .forEach(card => {

                const id =
                    Number(
                        card.dataset.week
                    );


                const week =
                    weeks.find(
                        item =>
                            item.id === id
                    );


                if (!week) return;


                const percentage =
                    getWeekCompletion(week);


                const progressText =
                    card.querySelector(
                        ".week-progress-text strong"
                    );


                const progressLine =
                    card.querySelector(
                        ".progress-line span"
                    );


                progressText.textContent =
                    percentage + "%";


                progressLine.style.width =
                    percentage + "%";


                if (percentage === 100) {

                    card.classList.add(
                        "completed"
                    );

                }

            });

    }


    /* =================================================
       OPEN TOPIC MODAL
    ================================================= */

    let currentWeek = null;


    function openTopicModal(week) {

        currentWeek = week;


        modalWeek.textContent =
            "WEEK " +
            String(week.id)
                .padStart(2,"0");


        modalTitle.textContent =
            week.title;


        modalDescription.textContent =
            week.description;


        const completed =
            progress[week.id] || [];


        modalTopics.innerHTML =
            week.topics
                .map(
                    (topic,index) => {

                        const done =
                            completed.includes(
                                index
                            );


                        return `

                            <div
                                class="topic-item"
                                data-topic-index="${index}"
                            >

                                <i class="
                                    fa-solid
                                    ${
                                        done
                                            ? "fa-circle-check"
                                            : "fa-circle"
                                    }
                                "></i>

                                <span>
                                    ${topic}
                                </span>

                            </div>

                        `;

                    }
                )
                .join("");


        modalTopics
            .querySelectorAll(".topic-item")
            .forEach(item => {

                item.addEventListener(
                    "click",
                    event => {

                        event.stopPropagation();

                        const index =
                            Number(
                                item.dataset
                                    .topicIndex
                            );


                        toggleTopic(
                            week.id,
                            index
                        );


                        openTopicModal(
                            week
                        );

                    }
                );

            });


        topicModal.classList.add("show");

    }


    /* =================================================
       TOGGLE TOPIC
    ================================================= */

    function toggleTopic(
        weekId,
        topicIndex
    ) {

        if (!progress[weekId]) {

            progress[weekId] = [];

        }


        const index =
            progress[weekId]
                .indexOf(topicIndex);


        if (index === -1) {

            progress[weekId]
                .push(topicIndex);


            xp += 25;


            showToast(
                "Topic completed! +25 XP"
            );

        } else {

            progress[weekId]
                .splice(index,1);

            xp =
                Math.max(
                    0,
                    xp - 25
                );

        }


        saveProgress();

        updateProgress();

    }


    /* =================================================
       MODAL CLOSE
    ================================================= */

    function closeTopicModal() {

        topicModal.classList.remove(
            "show"
        );

    }


    document
        .getElementById("closeTopicModal")
        .addEventListener(
            "click",
            closeTopicModal
        );


    document
        .getElementById("modalCloseBtn")
        .addEventListener(
            "click",
            closeTopicModal
        );


    topicModal.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                topicModal
            ) {

                closeTopicModal();

            }

        }
    );


    /* =================================================
       START LEARNING
    ================================================= */

    document
        .getElementById("startTopicBtn")
        .addEventListener(
            "click",
            () => {

                if (!currentWeek) return;


                localStorage.setItem(
                    "currentWeek",
                    currentWeek.id
                );


                localStorage.setItem(
                    "currentWeekTitle",
                    currentWeek.title
                );


                showToast(
                    "Opening learning module..."
                );


                /*
                 * Later replace this with:
                 *
                 * topic.html?week=1
                 *
                 * This will be the actual
                 * study page.
                 */

                setTimeout(
                    () => {

                        window.location.href =
                            `fullstack-weekly-details.html?week=${currentWeek.id}`;

                    },
                    500
                );

            }
        );


    /* =================================================
       SIDE NAVIGATION
    ================================================= */

    const sideLinks =
        document.querySelectorAll(
            ".side-link"
        );


    const sections =
        document.querySelectorAll(
            ".content-section"
        );


    sideLinks.forEach(link => {

        link.addEventListener(
            "click",
            () => {

                const target =
                    link.dataset.section;


                sideLinks.forEach(item =>
                    item.classList.remove(
                        "active"
                    )
                );


                link.classList.add(
                    "active"
                );


                sections.forEach(section => {

                    section.classList.remove(
                        "active"
                    );

                });


                const targetSection =
                    document.getElementById(
                        target
                    );


                if (targetSection) {

                    targetSection.classList.add(
                        "active"
                    );

                }


                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

            }
        );

    });


    /* =================================================
       WEEK FILTER
    ================================================= */

    document
        .querySelectorAll(".week-filter")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    document
                        .querySelectorAll(
                            ".week-filter"
                        )
                        .forEach(btn =>
                            btn.classList
                                .remove("active")
                        );


                    button.classList.add(
                        "active"
                    );


                    renderWeeks(
                        button.dataset.filter
                    );

                }
            );

        });


    /* =================================================
       CONTINUE LEARNING
    ================================================= */

    document
        .getElementById("continueBtn")
        .addEventListener(
            "click",
            () => {

                let firstIncomplete =
                    weeks.find(
                        week =>
                            getWeekCompletion(
                                week
                            ) < 100
                    );


                if (!firstIncomplete) {

                    firstIncomplete =
                        weeks[0];

                }


                openTopicModal(
                    firstIncomplete
                );

            }
        );


    /* =================================================
       ROADMAP
    ================================================= */

    document
        .getElementById("roadmapBtn")
        .addEventListener(
            "click",
            () => {

                document
                    .querySelector(
                        '[data-section="weekly"]'
                    )
                    .click();


                document
                    .getElementById("weeksContainer")
                    .scrollIntoView({
                        behavior: "smooth"
                    });

            }
        );


    /* =================================================
       ACADEMIC SUBJECTS
    ================================================= */

    document
        .querySelectorAll(".academic-card")
        .forEach(card => {

            card.addEventListener(
                "click",
                () => {

                    const subject =
                        card.dataset.subject;


                    localStorage.setItem(
                        "selectedAcademicSubject",
                        subject
                    );


                    showToast(
                        "Opening subject notes..."
                    );


                    /*
                     * Later:
                     *
                     * academic/
                     * subject.html?id=dsa
                     */

                    setTimeout(
                        () => {

                            window.location.href =
                                `study-materials.html?subject=${encodeURIComponent(subject)}`;

                        },
                        500
                    );

                }
            );

        });


    /* =================================================
       ROUTE BUTTONS
    ================================================= */

    document
        .querySelectorAll(
            "[data-route]"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                event => {

                    event.stopPropagation();


                    const route =
                        button.dataset.route;


                    window.location.href =
                        route;

                }
            );

        });


    /* =================================================
       FEATURE CARDS
    ================================================= */

    document
        .querySelectorAll(
            ".feature-card[data-route]"
        )
        .forEach(card => {

            card.addEventListener(
                "click",
                () => {

                    const route =
                        card.dataset.route;


                    window.location.href =
                        route;

                }
            );

        });


    /* =================================================
       COMPANY DATA
    ================================================= */

    const companies = {

        google: {

            name: "Google",

            logo: "G",

            skills: [

                "Data Structures",

                "Algorithms",

                "Problem Solving",

                "JavaScript",

                "React",

                "Backend Development",

                "System Design Basics",

                "Git & GitHub",

                "SQL",

                "Communication"

            ]

        },


        microsoft: {

            name: "Microsoft",

            logo: "M",

            skills: [

                "Data Structures",

                "Algorithms",

                "Object Oriented Programming",

                "JavaScript",

                "React",

                "REST APIs",

                "Cloud Fundamentals",

                "Git",

                "Problem Solving",

                "Communication"

            ]

        },


        amazon: {

            name: "Amazon",

            logo: "A",

            skills: [

                "DSA",

                "Problem Solving",

                "JavaScript",

                "Node.js",

                "Databases",

                "REST APIs",

                "AWS Fundamentals",

                "Git",

                "System Design Basics",

                "Behavioral Skills"

            ]

        },


        tcs: {

            name: "TCS",

            logo: "T",

            skills: [

                "Programming Fundamentals",

                "Java / Python / JavaScript",

                "SQL",

                "HTML & CSS",

                "JavaScript",

                "Problem Solving",

                "Communication",

                "Aptitude",

                "Projects",

                "Interview Preparation"

            ]

        }

    };


    /* =================================================
       COMPANY MODAL
    ================================================= */

    document
        .querySelectorAll(".company-view")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const key =
                        button.dataset.company;


                    const company =
                        companies[key];


                    if (!company) return;


                    companyName.textContent =
                        company.name;


                    companyLogo.textContent =
                        company.logo;


                    companySkills.innerHTML =
                        company.skills
                            .map(
                                skill =>
                                    `<span class="skill-chip">
                                        ${skill}
                                     </span>`
                            )
                            .join("");


                    companyModal.classList.add(
                        "show"
                    );

                }
            );

        });


    document
        .getElementById("closeCompanyModal")
        .addEventListener(
            "click",
            () => {

                companyModal.classList.remove(
                    "show"
                );

            }
        );


    companyModal.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                companyModal
            ) {

                companyModal.classList.remove(
                    "show"
                );

            }

        }
    );


    /* =================================================
       SCORE BUTTON
    ================================================= */

    document
        .getElementById("scoreViewBtn")
        .addEventListener(
            "click",
            () => {

                showToast(
                    "Opening performance dashboard..."
                );


                setTimeout(
                    () => {

                        window.location.href =
                            "../../../roadmaps/progress.html";

                    },
                    500
                );

            }
        );


    /* =================================================
       PROJECT BUTTONS
    ================================================= */

    document
        .querySelectorAll(".project-btn")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    showToast(
                        "Project details will open here."
                    );

                }
            );

        });


    /* =================================================
       AI MENTOR
    ================================================= */

    function openMentor() {

        showToast(
            "Opening AI Mentor..."
        );


        setTimeout(
            () => {

                window.location.href =
                    "../../../roadmaps/ai-mentor.html";

            },
            500
        );

    }


    document
        .getElementById("mentorButton")
        .addEventListener(
            "click",
            openMentor
        );


    document
        .querySelector(".ai-mini")
        .addEventListener(
            "click",
            openMentor
        );


    /* =================================================
       CERTIFICATE
    ================================================= */

    document
        .getElementById("certificateBtn")
        .addEventListener(
            "click",
            () => {

                const percentage =
                    Math.round(
                        (getCompletedTopicCount() /
                            totalTopicCount) *
                        100
                    );


                if (percentage >= 80) {

                    showToast(
                        "Certificate unlocked!"
                    );


                    setTimeout(
                        () => {

                            window.location.href =
                                "../../../roadmaps/certificates.html";

                        },
                        600
                    );

                } else {

                    showToast(
                        `Complete 80% of the track. Current progress: ${percentage}%`
                    );

                }

            }
        );


    /* =================================================
       BACK BUTTON
    ================================================= */

    document
        .getElementById("backToDomains")
        .addEventListener(
            "click",
            () => {

                window.location.href =
                    "../../domain-dashboard.html";

            }
        );


    /* =================================================
       ESCAPE KEY
    ================================================= */

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape"
            ) {

                topicModal.classList.remove(
                    "show"
                );

                companyModal.classList.remove(
                    "show"
                );

            }

        }
    );


    /* =================================================
       TOAST
    ================================================= */

    let toastTimer;


    function showToast(message) {

        clearTimeout(toastTimer);


        toastText.textContent =
            message;


        toast.classList.add(
            "show"
        );


        toastTimer =
            setTimeout(
                () => {

                    toast.classList.remove(
                        "show"
                    );

                },
                2500
            );

    }


    /* =================================================
       INITIAL LOAD
    ================================================= */

    renderWeeks();

    updateProgress();

});