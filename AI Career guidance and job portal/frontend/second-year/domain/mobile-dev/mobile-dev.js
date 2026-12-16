/* =====================================================
   MOBILE APP DEVELOPMENT LEARNING HUB JS
   Interactive Behaviors, Progress Sync & Modal
====================================================== */

document.addEventListener("DOMContentLoaded", () => {
    // 1. Sync Practice Mastery Stats from localStorage
    function updateMasteryStats() {
        try {
            const solvedKey = "mobile_practice_solved";
            const solvedList = JSON.parse(localStorage.getItem(solvedKey) || "[]");
            const totalQuestions = 100;
            const solvedCount = Array.isArray(solvedList) ? solvedList.length : 0;
            const percentage = Math.min(100, Math.round((solvedCount / totalQuestions) * 100));

            const solvedBadge = document.getElementById("solvedBadge");
            if (solvedBadge) {
                solvedBadge.textContent = `${percentage}%`;
                if (percentage > 0) {
                    solvedBadge.style.color = "#34d399";
                }
            }
        } catch (e) {
            console.warn("Could not read progress from localStorage", e);
        }
    }
    updateMasteryStats();

    // 2. Watch Intro Modal Logic
    const watchIntroBtn = document.getElementById("watchIntroBtn");
    const closeIntroBtn = document.getElementById("closeIntroBtn");
    const introModal = document.getElementById("introModal");

    if (watchIntroBtn && introModal) {
        watchIntroBtn.addEventListener("click", () => {
            introModal.classList.add("active");
            introModal.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden";
        });
    }

    if (closeIntroBtn && introModal) {
        closeIntroBtn.addEventListener("click", () => {
            introModal.classList.remove("active");
            introModal.setAttribute("aria-hidden", "true");
            document.body.style.overflow = "";
        });
    }

    if (introModal) {
        introModal.addEventListener("click", (e) => {
            if (e.target === introModal) {
                introModal.classList.remove("active");
                introModal.setAttribute("aria-hidden", "true");
                document.body.style.overflow = "";
            }
        });
    }

    // 3. Active Nav Link on Scroll
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    function highlightNavOnScroll() {
        const scrollY = window.pageYOffset;

        sections.forEach((section) => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 120;
            const sectionId = section.getAttribute("id");

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach((link) => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${sectionId}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    }

    window.addEventListener("scroll", highlightNavOnScroll, { passive: true });

    // 4. Subtle 3D Tilt on Phone Mockup when hovering
    const phoneMockup = document.querySelector(".phone-mockup");
    const phoneWrapper = document.querySelector(".phone-wrapper");

    if (phoneWrapper && phoneMockup) {
        phoneWrapper.addEventListener("mousemove", (e) => {
            const rect = phoneWrapper.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            const rotateX = (-y / rect.height) * 16;
            const rotateY = (x / rect.width) * 16;

            phoneMockup.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        phoneWrapper.addEventListener("mouseleave", () => {
            phoneMockup.style.transform = "perspective(1000px) rotateY(-4deg) rotateX(2deg)";
        });
    }
});
