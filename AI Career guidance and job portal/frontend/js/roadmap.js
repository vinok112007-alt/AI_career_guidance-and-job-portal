/* ==========================================
   CAREER ROADMAP NAVIGATION
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const yearCards = document.querySelectorAll(".year-card");

    yearCards.forEach(card => {

        card.addEventListener("click", function () {

            const year = this.getAttribute("data-year");

            switch (year) {

                case "first-year":
                    window.location.href = "roadmaps/first-year.html";
                    break;

                case "second-year":
                    window.location.href = "roadmaps/second-year.html";
                    break;

                case "third-year":
                    window.location.href = "third-year/domain-dashboard.html";
                    break;

                case "final-year":
                    window.location.href = "fourth-year/domain-dashboard.html";
                    break;

            }

        });

    });

});