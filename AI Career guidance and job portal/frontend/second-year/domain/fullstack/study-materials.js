
/* =========================================================
   FULL STACK RESOURCE MODULE
   AI Career Guidance
   2nd Year Students
========================================================= */


/* ---------------------------------------------------------
   RESOURCE DATA
--------------------------------------------------------- */

const resources = [

    /* ================= HTML ================= */

    {
        id: 1,
        title: "HTML Full Course",
        description: "Learn HTML from basic tags to forms, semantic elements and modern webpage structure.",
        type: "video",
        technology: "HTML",
        level: "Beginner",
        icon: '<i class="fa-brands fa-html5"></i>',
        url: "https://www.youtube.com/results?search_query=HTML+full+course+beginner",
        topics: [
            "HTML document structure",
            "Headings, paragraphs and links",
            "Images and multimedia",
            "Tables and forms",
            "Semantic HTML",
            "Accessibility basics"
        ]
    },

    {
        id: 2,
        title: "MDN HTML Guide",
        description: "Official MDN documentation for learning HTML elements, attributes and web standards.",
        type: "reference",
        technology: "HTML",
        level: "Beginner",
        icon: '<i class="fa-solid fa-book"></i>',
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
        topics: [
            "HTML elements",
            "HTML attributes",
            "Forms",
            "Semantic elements",
            "Accessibility",
            "HTML reference"
        ]
    },

    {
        id: 3,
        title: "HTML Notes",
        description: "Quick revision notes covering the important HTML concepts needed for second-year projects.",
        type: "notes",
        technology: "HTML",
        level: "Beginner",
        icon: '<i class="fa-solid fa-note-sticky"></i>',
        url: "https://www.w3schools.com/html/",
        topics: [
            "HTML syntax",
            "Elements",
            "Attributes",
            "Forms",
            "Tables",
            "Semantic HTML"
        ]
    },


    /* ================= CSS ================= */

    {
        id: 4,
        title: "CSS Full Course",
        description: "Learn CSS including selectors, box model, Flexbox, Grid, responsive design and animations.",
        type: "video",
        technology: "CSS",
        level: "Beginner",
        icon: '<i class="fa-brands fa-css3-alt"></i>',
        url: "https://www.youtube.com/results?search_query=CSS+full+course+beginner",
        topics: [
            "Selectors",
            "Box model",
            "Flexbox",
            "CSS Grid",
            "Responsive design",
            "CSS animations"
        ]
    },

    {
        id: 5,
        title: "MDN CSS Reference",
        description: "Official CSS documentation with examples and detailed explanations.",
        type: "reference",
        technology: "CSS",
        level: "Beginner",
        icon: '<i class="fa-solid fa-book-open"></i>',
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
        topics: [
            "CSS properties",
            "Layouts",
            "Flexbox",
            "Grid",
            "Media queries",
            "Animations"
        ]
    },

    {
        id: 6,
        title: "CSS Notes & Tutorials",
        description: "Interactive CSS tutorials for quick learning and revision.",
        type: "notes",
        technology: "CSS",
        level: "Beginner",
        icon: '<i class="fa-solid fa-file-lines"></i>',
        url: "https://www.w3schools.com/css/",
        topics: [
            "CSS syntax",
            "Colors",
            "Layouts",
            "Responsive pages",
            "Transitions",
            "Animations"
        ]
    },


    /* ================= JAVASCRIPT ================= */

    {
        id: 7,
        title: "JavaScript Full Course",
        description: "Learn JavaScript fundamentals, functions, arrays, objects, DOM and asynchronous programming.",
        type: "video",
        technology: "JavaScript",
        level: "Intermediate",
        icon: '<i class="fa-brands fa-js"></i>',
        url: "https://www.youtube.com/results?search_query=JavaScript+full+course+beginner",
        topics: [
            "Variables and data types",
            "Functions",
            "Arrays and objects",
            "DOM manipulation",
            "Events",
            "Promises and async programming"
        ]
    },

    {
        id: 8,
        title: "JavaScript MDN Guide",
        description: "Official JavaScript documentation and reference for modern web development.",
        type: "reference",
        technology: "JavaScript",
        level: "Intermediate",
        icon: '<i class="fa-solid fa-book"></i>',
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
        topics: [
            "JavaScript syntax",
            "Functions",
            "Objects",
            "Arrays",
            "DOM",
            "Asynchronous JavaScript"
        ]
    },

    {
        id: 9,
        title: "JavaScript Interactive Course",
        description: "Practice JavaScript directly in the browser with interactive coding exercises.",
        type: "notes",
        technology: "JavaScript",
        level: "Intermediate",
        icon: '<i class="fa-solid fa-code"></i>',
        url: "https://javascript.info/",
        topics: [
            "JavaScript fundamentals",
            "Objects",
            "Functions",
            "DOM",
            "Events",
            "Network requests"
        ]
    },


    /* ================= REACT ================= */

    {
        id: 10,
        title: "React Beginner Course",
        description: "Understand components, props, state, hooks and modern React development.",
        type: "video",
        technology: "React",
        level: "Intermediate",
        icon: '<i class="fa-brands fa-react"></i>',
        url: "https://www.youtube.com/results?search_query=React+JS+full+course+beginner",
        topics: [
            "React components",
            "JSX",
            "Props",
            "State",
            "Hooks",
            "API integration"
        ]
    },

    {
        id: 11,
        title: "React Official Documentation",
        description: "Official React learning resources for building modern user interfaces.",
        type: "reference",
        technology: "React",
        level: "Intermediate",
        icon: '<i class="fa-brands fa-react"></i>',
        url: "https://react.dev/learn",
        topics: [
            "Components",
            "JSX",
            "Props",
            "State",
            "Hooks",
            "Event handling"
        ]
    },

    {
        id: 12,
        title: "React Practice",
        description: "Build React applications and strengthen component-based development skills.",
        type: "notes",
        technology: "React",
        level: "Intermediate",
        icon: '<i class="fa-solid fa-laptop-code"></i>',
        url: "https://www.freecodecamp.org/learn/front-end-development-libraries/",
        topics: [
            "React components",
            "State management",
            "Forms",
            "Hooks",
            "Projects",
            "Frontend practice"
        ]
    },


    /* ================= NODE ================= */

    {
        id: 13,
        title: "Node.js Full Course",
        description: "Learn server-side JavaScript, modules, HTTP, APIs and backend development.",
        type: "video",
        technology: "Node.js",
        level: "Intermediate",
        icon: '<i class="fa-brands fa-node-js"></i>',
        url: "https://www.youtube.com/results?search_query=Node.js+full+course+beginner",
        topics: [
            "Node.js basics",
            "Modules",
            "NPM",
            "HTTP server",
            "REST APIs",
            "Backend projects"
        ]
    },

    {
        id: 14,
        title: "Node.js Official Docs",
        description: "Official Node.js documentation for backend JavaScript development.",
        type: "reference",
        technology: "Node.js",
        level: "Intermediate",
        icon: '<i class="fa-solid fa-server"></i>',
        url: "https://nodejs.org/docs/latest/api/",
        topics: [
            "Node APIs",
            "Modules",
            "HTTP",
            "File system",
            "Streams",
            "Events"
        ]
    },

    {
        id: 15,
        title: "Express.js Guide",
        description: "Learn Express routing, middleware, REST APIs and backend application structure.",
        type: "notes",
        technology: "Node.js",
        level: "Intermediate",
        icon: '<i class="fa-solid fa-server"></i>',
        url: "https://expressjs.com/",
        topics: [
            "Express setup",
            "Routes",
            "Middleware",
            "REST APIs",
            "Error handling",
            "Project structure"
        ]
    },


    /* ================= MONGODB ================= */

    {
        id: 16,
        title: "MongoDB Beginner Course",
        description: "Understand NoSQL databases, collections, documents and CRUD operations.",
        type: "video",
        technology: "MongoDB",
        level: "Intermediate",
        icon: '<i class="fa-solid fa-database"></i>',
        url: "https://www.youtube.com/results?search_query=MongoDB+full+course+beginner",
        topics: [
            "MongoDB basics",
            "Databases",
            "Collections",
            "Documents",
            "CRUD",
            "MongoDB queries"
        ]
    },

    {
        id: 17,
        title: "MongoDB Documentation",
        description: "Official MongoDB documentation for database concepts and development.",
        type: "reference",
        technology: "MongoDB",
        level: "Intermediate",
        icon: '<i class="fa-solid fa-database"></i>',
        url: "https://www.mongodb.com/docs/",
        topics: [
            "MongoDB concepts",
            "CRUD operations",
            "Queries",
            "Indexes",
            "Data modelling",
            "Aggregation"
        ]
    },

    {
        id: 18,
        title: "MongoDB University",
        description: "Free MongoDB learning resources and courses for developers.",
        type: "notes",
        technology: "MongoDB",
        level: "Intermediate",
        icon: '<i class="fa-solid fa-graduation-cap"></i>',
        url: "https://learn.mongodb.com/",
        topics: [
            "MongoDB fundamentals",
            "CRUD",
            "Queries",
            "Data modelling",
            "Aggregation",
            "Database practice"
        ]
    },


    /* ================= GIT ================= */

    {
        id: 19,
        title: "Git & GitHub Course",
        description: "Learn Git commands, repositories, branching, commits and GitHub workflows.",
        type: "video",
        technology: "Git",
        level: "Beginner",
        icon: '<i class="fa-brands fa-github"></i>',
        url: "https://www.youtube.com/results?search_query=Git+and+GitHub+full+course+beginner",
        topics: [
            "Git installation",
            "Repositories",
            "Commit",
            "Push and pull",
            "Branches",
            "GitHub"
        ]
    },

    {
        id: 20,
        title: "Git Official Documentation",
        description: "Official Git documentation and reference for version control.",
        type: "reference",
        technology: "Git",
        level: "Beginner",
        icon: '<i class="fa-brands fa-git-alt"></i>',
        url: "https://git-scm.com/doc",
        topics: [
            "Git commands",
            "Branches",
            "Commits",
            "Merge",
            "Remote repositories",
            "Git workflow"
        ]
    },

    {
        id: 21,
        title: "GitHub Skills",
        description: "Interactive GitHub learning activities for students and developers.",
        type: "notes",
        technology: "Git",
        level: "Beginner",
        icon: '<i class="fa-brands fa-github"></i>',
        url: "https://skills.github.com/",
        topics: [
            "GitHub repositories",
            "Issues",
            "Pull requests",
            "Actions",
            "Projects",
            "Collaboration"
        ]
    },


    /* ================= FULL STACK ================= */

    {
        id: 22,
        title: "Full Stack Web Development",
        description: "Complete learning path connecting frontend, backend, database and deployment.",
        type: "video",
        technology: "JavaScript",
        level: "Advanced",
        icon: '<i class="fa-solid fa-layer-group"></i>',
        url: "https://www.youtube.com/results?search_query=Full+Stack+Web+Development+MERN+course",
        topics: [
            "Frontend development",
            "React",
            "Node.js",
            "Express",
            "MongoDB",
            "Deployment"
        ]
    },

    {
        id: 23,
        title: "Full Stack Developer Roadmap",
        description: "Structured roadmap to understand what technologies to learn for full stack development.",
        type: "reference",
        technology: "JavaScript",
        level: "Intermediate",
        icon: '<i class="fa-solid fa-road"></i>',
        url: "https://roadmap.sh/full-stack",
        topics: [
            "Frontend",
            "Backend",
            "Databases",
            "APIs",
            "DevOps",
            "Deployment"
        ]
    },

    {
        id: 24,
        title: "FreeCodeCamp Web Development",
        description: "Free interactive curriculum containing HTML, CSS, JavaScript and full stack topics.",
        type: "notes",
        technology: "JavaScript",
        level: "Intermediate",
        icon: '<i class="fa-solid fa-laptop-code"></i>',
        url: "https://www.freecodecamp.org/learn/",
        topics: [
            "Responsive Web Design",
            "JavaScript",
            "Frontend libraries",
            "Backend development",
            "APIs",
            "Projects"
        ]
    },


    /* ================= PDF RESOURCES ================= */

    {
        id: 25,
        title: "HTML5 Tutorial PDF",
        description: "Beginner-friendly HTML5 PDF covering document structure, elements, forms, multimedia and modern HTML concepts.",
        type: "pdf",
        technology: "HTML",
        level: "Beginner",
        icon: '<i class="fa-solid fa-file-pdf"></i>',
        url: "https://www.tutorialspoint.com/html5/pdf/index.pdf",
        topics: [
            "HTML5 Structure",
            "Elements",
            "Forms",
            "Multimedia",
            "Semantic HTML",
            "HTML5 Features"
        ]
    },

    {
        id: 26,
        title: "CSS Complete Tutorial PDF",
        description: "PDF tutorial covering CSS selectors, box model, layouts, Flexbox, Grid, responsive design and styling.",
        type: "pdf",
        technology: "CSS",
        level: "Beginner",
        icon: '<i class="fa-solid fa-file-pdf"></i>',
        url: "https://www.tutorialspoint.com/css/pdf/index.pdf",
        topics: [
            "CSS Syntax",
            "Selectors",
            "Box Model",
            "Flexbox",
            "CSS Grid",
            "Responsive Design",
            "Animations"
        ]
    },

    {
        id: 27,
        title: "JavaScript Tutorial PDF",
        description: "JavaScript PDF for beginners covering variables, operators, functions, objects, DOM, events and asynchronous programming.",
        type: "pdf",
        technology: "JavaScript",
        level: "Beginner",
        icon: '<i class="fa-solid fa-file-pdf"></i>',
        url: "https://www.tutorialspoint.com/javascript/pdf/index.pdf",
        topics: [
            "Variables",
            "Operators",
            "Functions",
            "Arrays",
            "Objects",
            "DOM",
            "Events",
            "Async JavaScript"
        ]
    },

    {
        id: 28,
        title: "React JS Tutorial PDF",
        description: "Step-by-step React PDF covering components, JSX, props, state, hooks, events and application development.",
        type: "pdf",
        technology: "React",
        level: "Intermediate",
        icon: '<i class="fa-solid fa-file-pdf"></i>',
        url: "https://www.softlogicsys.in/wp-content/uploads/2024/08/React-JS-Tutorial.pdf",
        topics: [
            "React Introduction",
            "JSX",
            "Components",
            "Props",
            "State",
            "Hooks",
            "Events"
        ]
    },

    {
        id: 29,
        title: "Learning Node.js PDF",
        description: "Node.js PDF learning material covering server-side JavaScript, modules, HTTP, asynchronous programming and web applications.",
        type: "pdf",
        technology: "Node.js",
        level: "Intermediate",
        icon: '<i class="fa-solid fa-file-pdf"></i>',
        url: "https://manuals.plus/m/7a1bcdcef31f9ac8fa4d41176bf25a16286f6d791a54415ba0da55060a3abfd9",
        topics: [
            "Node.js Basics",
            "Modules",
            "HTTP",
            "Asynchronous Programming",
            "Web Applications",
            "Debugging"
        ]
    },

    {
        id: 30,
        title: "Express.js Guide PDF",
        description: "Printable Express.js guide covering routing, middleware, requests, responses, error handling and REST APIs.",
        type: "pdf",
        technology: "Express",
        level: "Intermediate",
        icon: '<i class="fa-solid fa-file-pdf"></i>',
        url: "https://samples.leanpub.com/express-sample.pdf",
        topics: [
            "Express Setup",
            "Routing",
            "Middleware",
            "Requests",
            "Responses",
            "Error Handling",
            "REST API"
        ]
    },

    {
        id: 31,
        title: "MongoDB Tutorial PDF",
        description: "MongoDB PDF tutorial covering databases, collections, documents, CRUD operations, queries and indexes.",
        type: "pdf",
        technology: "MongoDB",
        level: "Intermediate",
        icon: '<i class="fa-solid fa-file-pdf"></i>',
        url: "https://www.tutorialspoint.com/mongodb/pdf/index.pdf",
        topics: [
            "MongoDB Basics",
            "Databases",
            "Collections",
            "Documents",
            "CRUD",
            "Queries",
            "Indexes"
        ]
    },

    {
        id: 32,
        title: "GitHub Git Cheat Sheet PDF",
        description: "Official GitHub cheat sheet for quick revision of Git commands, repositories, branches, commits and remote workflows.",
        type: "pdf",
        technology: "Git",
        level: "Beginner",
        icon: '<i class="fa-solid fa-file-pdf"></i>',
        url: "https://training.github.com/downloads/github-git-cheat-sheet.pdf",
        topics: [
            "Git Init",
            "Clone",
            "Commit",
            "Branch",
            "Merge",
            "Push",
            "Pull",
            "GitHub Workflow"
        ]
    },

    {
        id: 33,
        title: "REST API Basics PDF",
        description: "University lecture PDF introducing REST APIs, HTTP methods, resources, client-server communication and API design.",
        type: "pdf",
        technology: "REST API",
        level: "Intermediate",
        icon: '<i class="fa-solid fa-file-pdf"></i>',
        url: "https://peppel-g.github.io/course-material/lectures/rest-api-basics/rest-api-basics.pdf",
        topics: [
            "REST API",
            "HTTP",
            "GET",
            "POST",
            "PUT",
            "PATCH",
            "DELETE",
            "API Design"
        ]
    }

];


/* ---------------------------------------------------------
   STATE
--------------------------------------------------------- */

let selectedTechnology = "all";
let selectedType = "all";
let searchTerm = "";
let selectedResource = null;

let bookmarks =
    JSON.parse(localStorage.getItem("resourceBookmarks")) || [];

let completed =
    JSON.parse(localStorage.getItem("resourceCompleted")) || [];


/* ---------------------------------------------------------
   DOM
--------------------------------------------------------- */

const resourceGrid = document.getElementById("resourceGrid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const clearSearch = document.getElementById("clearSearch");

const modal = document.getElementById("resourceModal");

const modalIcon = document.getElementById("modalIcon");
const modalType = document.getElementById("modalType");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalTechnology = document.getElementById("modalTechnology");
const modalLevel = document.getElementById("modalLevel");
const modalTopics = document.getElementById("modalTopics");

const openResource = document.getElementById("openResource");
const completeBtn = document.getElementById("completeBtn");
const bookmarkBtn = document.getElementById("bookmarkBtn");

const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");


/* ---------------------------------------------------------
   INITIALIZE
--------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {

    createParticles();

    renderResources();

    updateStats();

    updateProgress();

    loadTheme();

});


/* ---------------------------------------------------------
   PARTICLES
--------------------------------------------------------- */

function createParticles() {

    const container = document.getElementById("particles");

    for (let i = 0; i < 70; i++) {

        const particle = document.createElement("span");

        particle.className = "particle";

        particle.style.left =
            Math.random() * 100 + "%";

        particle.style.animationDuration =
            8 + Math.random() * 15 + "s";

        particle.style.animationDelay =
            Math.random() * 10 + "s";

        const size =
            2 + Math.random() * 4;

        particle.style.width = size + "px";
        particle.style.height = size + "px";

        container.appendChild(particle);
    }
}


/* ---------------------------------------------------------
   RENDER
--------------------------------------------------------- */

function renderResources() {

    const filtered = resources.filter(resource => {

        const technologyMatch =
            selectedTechnology === "all" ||
            resource.technology === selectedTechnology;

        const typeMatch =
            selectedType === "all" ||
            resource.type === selectedType;

        const searchMatch =
            resource.title.toLowerCase().includes(searchTerm) ||
            resource.description.toLowerCase().includes(searchTerm) ||
            resource.technology.toLowerCase().includes(searchTerm) ||
            resource.topics.some(topic =>
                topic.toLowerCase().includes(searchTerm)
            );

        return technologyMatch &&
               typeMatch &&
               searchMatch;
    });


    resourceGrid.innerHTML = "";

    document.getElementById("resultCount").textContent =
        `${filtered.length} resources`;


    if (filtered.length === 0) {

        emptyState.style.display = "block";

        return;
    }

    emptyState.style.display = "none";


    filtered.forEach(resource => {

        const card =
            document.createElement("article");

        card.className = "resource-card";

        if (completed.includes(resource.id)) {
            card.classList.add("completed");
        }


        const bookmarkActive =
            bookmarks.includes(resource.id);


        card.innerHTML = `

            <div class="resource-top">

                <div class="resource-icon">
                    ${resource.icon}
                </div>

                <button
                    class="bookmark ${bookmarkActive ? "active" : ""}"
                    onclick="toggleBookmark(${resource.id}, event)"
                    title="Bookmark"
                >
                    <i class="${bookmarkActive ? "fa-solid" : "fa-regular"} fa-bookmark"></i>
                </button>

            </div>


            <span class="resource-type">
                ${formatType(resource.type)}
            </span>


            <h3>
                ${resource.title}
            </h3>


            <p>
                ${resource.description}
            </p>


            <div class="resource-tags">

                <span>
                    ${resource.technology}
                </span>

                <span>
                    ${resource.level}
                </span>

                <span>
                    2nd Year
                </span>

            </div>


            <div class="resource-bottom">

                <button
                    class="details-btn"
                    onclick="openResourceModal(${resource.id})"
                >
                    <i class="fa-solid fa-circle-info"></i>
                    Details
                </button>

                <a
                    class="open-btn"
                    href="${resource.url}"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <i class="fa-solid fa-arrow-up-right-from-square"></i>
                    Open
                </a>

            </div>

        `;

        resourceGrid.appendChild(card);

    });

}


/* ---------------------------------------------------------
   TYPE FORMAT
--------------------------------------------------------- */

function formatType(type) {

    if (type === "video") {
        return "Video";
    }

    if (type === "pdf") {
        return "PDF";
    }

    if (type === "notes") {
        return "Notes";
    }

    if (type === "reference") {
        return "Reference";
    }

    return type;
}


/* ---------------------------------------------------------
   SEARCH
--------------------------------------------------------- */

searchInput.addEventListener("input", event => {

    searchTerm =
        event.target.value
            .trim()
            .toLowerCase();

    renderResources();

});


clearSearch.addEventListener("click", () => {

    searchInput.value = "";

    searchTerm = "";

    renderResources();

});


/* ---------------------------------------------------------
   TECHNOLOGY FILTER
--------------------------------------------------------- */

document
    .querySelectorAll(".filter-btn")
    .forEach(button => {

        button.addEventListener("click", () => {

            document
                .querySelectorAll(".filter-btn")
                .forEach(btn =>
                    btn.classList.remove("active")
                );

            button.classList.add("active");

            selectedTechnology =
                button.dataset.tech;

            renderResources();

        });

    });


/* ---------------------------------------------------------
   TYPE FILTER
--------------------------------------------------------- */

document
    .querySelectorAll(".type-tab")
    .forEach(button => {

        button.addEventListener("click", () => {

            document
                .querySelectorAll(".type-tab")
                .forEach(btn =>
                    btn.classList.remove("active")
                );

            button.classList.add("active");

            selectedType =
                button.dataset.type;

            renderResources();

        });

    });


/* ---------------------------------------------------------
   RESOURCE MODAL
--------------------------------------------------------- */

function openResourceModal(id) {

    selectedResource =
        resources.find(resource =>
            resource.id === id
        );

    if (!selectedResource) {
        return;
    }


    modalIcon.innerHTML =
        selectedResource.icon;

    modalType.textContent =
        formatType(selectedResource.type);

    modalTitle.textContent =
        selectedResource.title;

    modalDescription.textContent =
        selectedResource.description;

    modalTechnology.textContent =
        selectedResource.technology;

    modalLevel.textContent =
        selectedResource.level;


    modalTopics.innerHTML = "";

    selectedResource.topics.forEach(topic => {

        const li =
            document.createElement("li");

        li.textContent = topic;

        modalTopics.appendChild(li);

    });


    openResource.href =
        selectedResource.url;

    /* Open PDFs directly in the browser PDF viewer */
    openResource.target = "_blank";
    openResource.rel = "noopener noreferrer";


    updateModalButtons();

    modal.classList.add("show");

    document.body.style.overflow = "hidden";
}


/* ---------------------------------------------------------
   CLOSE MODAL
--------------------------------------------------------- */

function closeModal() {

    modal.classList.remove("show");

    document.body.style.overflow = "";
}


modal.addEventListener("click", event => {

    if (event.target === modal) {
        closeModal();
    }

});


document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeModal();
    }

});


/* ---------------------------------------------------------
   COMPLETE
--------------------------------------------------------- */

completeBtn.addEventListener("click", () => {

    if (!selectedResource) {
        return;
    }


    const id = selectedResource.id;


    if (completed.includes(id)) {

        completed =
            completed.filter(item => item !== id);

        showToast("Resource marked as incomplete");

    } else {

        completed.push(id);

        showToast("Resource completed 🎉");

    }


    localStorage.setItem(
        "resourceCompleted",
        JSON.stringify(completed)
    );


    updateProgress();

    updateModalButtons();

    renderResources();

});


/* ---------------------------------------------------------
   BOOKMARK
--------------------------------------------------------- */

function toggleBookmark(id, event) {

    if (event) {
        event.stopPropagation();
    }


    if (bookmarks.includes(id)) {

        bookmarks =
            bookmarks.filter(item => item !== id);

        showToast("Removed from bookmarks");

    } else {

        bookmarks.push(id);

        showToast("Added to bookmarks ⭐");

    }


    localStorage.setItem(
        "resourceBookmarks",
        JSON.stringify(bookmarks)
    );


    renderResources();


    if (selectedResource) {
        updateModalButtons();
    }

}


/* ---------------------------------------------------------
   MODAL BUTTON STATES
--------------------------------------------------------- */

function updateModalButtons() {

    if (!selectedResource) {
        return;
    }


    const completedAlready =
        completed.includes(selectedResource.id);

    const bookmarked =
        bookmarks.includes(selectedResource.id);


    if (completedAlready) {

        completeBtn.innerHTML =
            '<i class="fa-solid fa-rotate-left"></i> Mark Incomplete';

    } else {

        completeBtn.innerHTML =
            '<i class="fa-solid fa-check"></i> Mark Completed';

    }


    if (bookmarked) {

        bookmarkBtn.innerHTML =
            '<i class="fa-solid fa-bookmark"></i> Bookmarked';

    } else {

        bookmarkBtn.innerHTML =
            '<i class="fa-regular fa-bookmark"></i> Bookmark';

    }

}


/* ---------------------------------------------------------
   MODAL BOOKMARK BUTTON
--------------------------------------------------------- */

bookmarkBtn.addEventListener("click", () => {

    if (!selectedResource) {
        return;
    }

    toggleBookmark(selectedResource.id);

});


/* ---------------------------------------------------------
   PROGRESS
--------------------------------------------------------- */

function updateProgress() {

    const total =
        resources.length;

    const completedCount =
        completed.length;

    const percentage =
        total === 0
            ? 0
            : Math.round(
                (completedCount / total) * 100
            );


    document.getElementById("progressBar")
        .style.width = percentage + "%";


    document.getElementById("progressText")
        .textContent =
        `${percentage}% Complete`;

}


/* ---------------------------------------------------------
   STATS
--------------------------------------------------------- */

function updateStats() {

    const videos =
        resources.filter(r =>
            r.type === "video"
        ).length;

    const pdfs =
        resources.filter(r =>
            r.type === "pdf"
        ).length;

    const notes =
        resources.filter(r =>
            r.type === "notes"
        ).length;

    const references =
        resources.filter(r =>
            r.type === "reference"
        ).length;


    document.getElementById("videoCount")
        .textContent = videos;

    document.getElementById("pdfCount")
        .textContent = pdfs;

    document.getElementById("notesCount")
        .textContent = notes;

    document.getElementById("referenceCount")
        .textContent = references;

}


/* ---------------------------------------------------------
   BOOKMARK VIEW
--------------------------------------------------------- */

function showBookmarked() {

    const bookmarkedResources =
        resources.filter(resource =>
            bookmarks.includes(resource.id)
        );


    resourceGrid.innerHTML = "";

    document.getElementById("resultCount")
        .textContent =
        `${bookmarkedResources.length} bookmarked resources`;


    if (bookmarkedResources.length === 0) {

        emptyState.style.display = "block";

        showToast("No bookmarks yet ⭐");

        return;
    }


    emptyState.style.display = "none";


    bookmarkedResources.forEach(resource => {

        const card =
            document.createElement("article");

        card.className = "resource-card";

        card.innerHTML = `

            <div class="resource-top">

                <div class="resource-icon">
                    ${resource.icon}
                </div>

                <button
                    class="bookmark active"
                    onclick="toggleBookmark(${resource.id}, event)"
                >
                    <i class="fa-solid fa-bookmark"></i>
                </button>

            </div>

            <span class="resource-type">
                ${formatType(resource.type)}
            </span>

            <h3>
                ${resource.title}
            </h3>

            <p>
                ${resource.description}
            </p>

            <div class="resource-tags">
                <span>${resource.technology}</span>
                <span>${resource.level}</span>
            </div>

            <div class="resource-bottom">

                <button
                    class="details-btn"
                    onclick="openResourceModal(${resource.id})"
                >
                    Details
                </button>

                <a
                    class="open-btn"
                    href="${resource.url}"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Open
                </a>

            </div>

        `;

        resourceGrid.appendChild(card);

    });


    document
        .getElementById("resourcesSection")
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* ---------------------------------------------------------
   RESET
--------------------------------------------------------- */

function resetFilters() {

    selectedTechnology = "all";
    selectedType = "all";
    searchTerm = "";

    searchInput.value = "";


    document
        .querySelectorAll(".filter-btn")
        .forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.tech === "all"
            );

        });


    document
        .querySelectorAll(".type-tab")
        .forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.type === "all"
            );

        });


    renderResources();

}


/* ---------------------------------------------------------
   SCROLL
--------------------------------------------------------- */

function scrollToResources() {

    document
        .getElementById("resourcesSection")
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* ---------------------------------------------------------
   TOAST
--------------------------------------------------------- */

function showToast(message) {

    toastMessage.textContent = message;

    toast.classList.add("show");


    setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


/* ---------------------------------------------------------
   THEME
--------------------------------------------------------- */

const themeBtn =
    document.getElementById("themeBtn");


themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    const light =
        document.body.classList.contains("light");


    localStorage.setItem(
        "resourceTheme",
        light ? "light" : "dark"
    );


    themeBtn.innerHTML =
        light
            ? '<i class="fa-solid fa-sun"></i>'
            : '<i class="fa-solid fa-moon"></i>';

});


function loadTheme() {

    const saved =
        localStorage.getItem("resourceTheme");


    if (saved === "light") {

        document.body.classList.add("light");

        themeBtn.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    }

}


/* ---------------------------------------------------------
   GLOBAL FUNCTIONS
--------------------------------------------------------- */

window.openResourceModal = openResourceModal;
window.closeModal = closeModal;
window.toggleBookmark = toggleBookmark;
window.showBookmarked = showBookmarked;
window.resetFilters = resetFilters;
window.scrollToResources = scrollToResources;

