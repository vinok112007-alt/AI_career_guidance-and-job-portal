/* =====================================================
   DOMAIN DASHBOARD JS
===================================================== */

document.addEventListener("DOMContentLoaded", () => {


    /* =================================================
       ELEMENTS
    ================================================= */

    const searchInput =
        document.getElementById("domainSearch");

    const filterButtons =
        document.querySelectorAll(".filter-btn");

    const domainCards =
        document.querySelectorAll(".domain-card");

    const learnButtons =
        document.querySelectorAll(".learn-btn");

    const toast =
        document.getElementById("toast");

    const toastMessage =
        document.getElementById("toastMessage");

    const aiRecommendBtn =
        document.getElementById("aiRecommendBtn");


    /* =================================================
       DOMAIN ROUTES
    ================================================= */

    const domainRoutes = {

        "fullstack":
            "domain/fullstack/fullstack.html",

        "ai-ml":
            "domain/aiml/aiml.html",

        "cybersecurity":
            "domain/cybersecurity/cybersecurity.html",

        "data-science":
            "domain/datascience/datascience.html",

        "cloud-devops":
            "domain/cloud-devops/cloud-devops.html",

        "mobile-dev":
            "domain/mobile-dev/mobile-dev.html",

        "blockchain":
            "domain/blockchain/blockchain.html",

        "game-dev":
            "domain/game-dev/game-dev.html",

        "embedded":
            "domain/embedded/embedded.html",

        "iot":
            "domain/iot/iot.html",

        "vlsi":
            "domain/vlsi/vlsi.html",

        "robotics":
            "domain/robotics/robotics.html",

        "ev":
            "domain/ev/ev.html"

    };


    /* =================================================
       TOAST FUNCTION
    ================================================= */

    function showToast(message) {

        toastMessage.textContent = message;

        toast.classList.add("show");

        setTimeout(() => {

            toast.classList.remove("show");

        }, 2500);

    }


    /* =================================================
       FILTER
    ================================================= */

    let currentFilter = "all";


    function filterDomains() {

        const searchTerm =
            searchInput.value
                .toLowerCase()
                .trim();

        const sections =
            document.querySelectorAll(".domain-section");


        domainCards.forEach(card => {

            const category =
                card.dataset.category;

            const searchableText =
                card.dataset.search.toLowerCase();


            const matchesFilter =
                currentFilter === "all" ||
                category === currentFilter ||
                (currentFilter === "software" && category === "nextgen" && searchTerm.length > 0);


            const matchesSearch =
                searchableText.includes(searchTerm);


            if (
                matchesFilter &&
                matchesSearch
            ) {

                card.classList.remove("hidden");

            } else {

                card.classList.add("hidden");

            }

        });

        sections.forEach(sec => {
            const visibleCount = sec.querySelectorAll(".domain-card:not(.hidden)").length;
            sec.classList.toggle("hidden", visibleCount === 0);
        });

    }


    /* =================================================
       FILTER BUTTON EVENTS
    ================================================= */

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn => {

                btn.classList.remove("active");

            });


            button.classList.add("active");


            currentFilter =
                button.dataset.filter;


            filterDomains();

        });

    });


    /* =================================================
       SEARCH
    ================================================= */

    searchInput.addEventListener(
        "input",
        filterDomains
    );


    /* =================================================
       DOMAIN CARD BUTTONS
    ================================================= */

    learnButtons.forEach(button => {

        button.addEventListener("click", () => {

            const domain =
                button.dataset.domain;


            const routePrefix =
                document.body.dataset.routePrefix || "";

            const overrideAttr =
                "route" + domain.replace(/(^|-)([a-z])/g, (_, __, ch) => ch.toUpperCase());

            const customRoute =
                document.body.dataset[overrideAttr];

            const baseRoute =
                domainRoutes[domain];

            const route =
                customRoute || (baseRoute ? (routePrefix + baseRoute) : null);


            if (!route) {

                showToast(
                    "Learning path is being prepared."
                );

                return;

            }


            /* Save selected domain */

            localStorage.setItem(
                "selectedDomain",
                domain
            );


            /* Save selection time */

            localStorage.setItem(
                "domainStartedAt",
                new Date().toISOString()
            );


            showToast(
                "Opening your learning path..."
            );


            setTimeout(() => {

                window.location.href = route;

            }, 600);

        });

    });


    /* =================================================
       AI RECOMMENDATION
    ================================================= */

    aiRecommendBtn.addEventListener(
        "click",
        () => {

            showToast(
                "Opening AI Career Assessment..."
            );


            setTimeout(() => {

                /*
                 * Change this route later
                 * to your AI mentor page.
                 */

                window.location.href =
                    "../ai-mentor.html";

            }, 700);

        }
    );


    /* =================================================
       CARD HOVER TILT
    ================================================= */

    domainCards.forEach(card => {

        card.addEventListener(
            "mousemove",
            event => {

                const rect =
                    card.getBoundingClientRect();


                const x =
                    event.clientX - rect.left;


                const y =
                    event.clientY - rect.top;


                const centerX =
                    rect.width / 2;


                const centerY =
                    rect.height / 2;


                const rotateX =
                    ((y - centerY) / centerY) * -2;


                const rotateY =
                    ((x - centerX) / centerX) * 2;


                card.style.transform =
                    `perspective(900px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     translateY(-8px)`;

            }
        );


        card.addEventListener(
            "mouseleave",
            () => {

                card.style.transform =
                    "";

            }
        );

    });


    /* =================================================
       RESTORE SELECTED DOMAIN
    ================================================= */

    const savedDomain =
        localStorage.getItem(
            "selectedDomain"
        );


    if (savedDomain) {

        const savedCard =
            document.querySelector(
                `[data-domain="${savedDomain}"]`
            );


        if (savedCard) {

            savedCard.style
                .boxShadow =
                "0 0 30px rgba(139,92,246,0.18)";

        }

    }


    /* =================================================
       CARDS VISIBLE IMMEDIATELY (NO INTERSECTION HIDING)
    ================================================= */

    domainCards.forEach(card => {
        card.style.opacity = "1";
        card.style.transform = "";
    });


    /* =================================================
       KEYBOARD SEARCH
    ================================================= */

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.ctrlKey &&
                event.key.toLowerCase() === "k"
            ) {

                event.preventDefault();

                searchInput.focus();

            }

        }
    );


    /* =================================================
       ESCAPE SEARCH
    ================================================= */

    searchInput.addEventListener(
        "keydown",
        event => {

            if (event.key === "Escape") {

                searchInput.value = "";

                filterDomains();

                searchInput.blur();

            }

        }
    );


    /* =================================================
       INITIAL FILTER & URL PARAM HIGHLIGHT
    ================================================= */

    filterDomains();

    /* Ambient floating tech particles for dashboard background */
    const dashParticleColors = ["#38bdf8", "#a855f7", "#22d3ee", "#4ade80", "#facc15"];
    (function initDashParticles() {
        const canvas = document.getElementById("dashParticlesCanvas");
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        let w = 0, h = 0;
        const pts = Array.from({ length: 46 }, (_, idx) => ({
            x: Math.random(),
            y: Math.random(),
            r: 1.3 + Math.random() * 2.1,
            vx: (Math.random() - 0.5) * 0.00032,
            vy: -0.00018 - Math.random() * 0.00032,
            c: dashParticleColors[idx % dashParticleColors.length]
        }));
        function resize() {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
        }
        resize();
        window.addEventListener("resize", resize);
        function tick() {
            ctx.clearRect(0, 0, w, h);
            for (const p of pts) {
                p.x += p.vx;
                p.y += p.vy;
                if (p.y < -0.05) p.y = 1.05;
                if (p.x < -0.05) p.x = 1.05;
                if (p.x > 1.05) p.x = -0.05;
                ctx.beginPath();
                ctx.fillStyle = p.c;
                ctx.globalAlpha = 0.46;
                ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.globalAlpha = 1;
            requestAnimationFrame(tick);
        }
        tick();
    })();

    const urlParams = new URLSearchParams(window.location.search);
    const targetDomain = urlParams.get("domain");
    if (targetDomain) {
        const targetBtn = document.querySelector(`.learn-btn[data-domain="${targetDomain}"]`);
        if (targetBtn) {
            const card = targetBtn.closest(".domain-card");
            if (card) {
                card.scrollIntoView({ behavior: "smooth", block: "center" });
                card.style.outline = "2px solid #00e5ff";
                card.style.boxShadow = "0 0 25px rgba(0, 229, 255, 0.45)";
            }
        }
    }

});