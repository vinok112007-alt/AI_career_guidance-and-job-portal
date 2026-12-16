// ===========================
// MONTH DATA
// ===========================

const monthsGrid = document.getElementById("monthsGrid");
const searchBox = document.getElementById("searchMonth");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const xpText = document.getElementById("xp");
const levelText = document.getElementById("level");

const months = [];

for (let i = 1; i <= 12; i++) {

    let title = "";

    if (i <= 6) {

        title = "Semester 1";

    } else {

        title = "Semester 2";

    }

    months.push({

        month: i,

        title: title,

        description: `Month ${i} Learning Schedule`

    });

}

// ===========================
// LOAD MONTH CARDS
// ===========================

function loadMonths(data) {

    monthsGrid.innerHTML = "";

    data.forEach(item => {

        const card = document.createElement("div");

        card.className = "month-card";

        card.innerHTML = `

            <h3>Month ${item.month}</h3>

            <p>${item.title}</p>

            <div class="month-desc">
                ${item.description}
            </div>

            <br><br>

            <button class="open-btn">

                Open Month

            </button>

        `;

        /*card.querySelector("button").onclick = () => {

            localStorage.setItem("selectedMonth", item.month);

            window.location.href = "month-details.html";

        };*/
        card.querySelector("button").onclick = () => {

        window.location.href = "month-details.html?month=" + item.month;

};

        monthsGrid.appendChild(card);

    });

}

loadMonths(months);

// ===========================
// SEARCH
// ===========================

searchBox.addEventListener("keyup", () => {

    const value = searchBox.value.toLowerCase();

    const filtered = months.filter(m =>

        m.month.toString().includes(value)

        ||

        m.title.toLowerCase().includes(value)

    );

    loadMonths(filtered);

});

// ===========================
// PROGRESS
// ===========================

let completedMonths =

parseInt(localStorage.getItem("completedMonths")) || 0;

let progress = (completedMonths / 12) * 100;

progressBar.style.width = progress + "%";

progressText.innerHTML =

Math.round(progress) + "% Completed";

// ===========================
// XP SYSTEM
// ===========================

let xp =

parseInt(localStorage.getItem("xp")) || 0;

xpText.innerHTML = xp + " XP";

// ===========================
// LEVEL SYSTEM
// ===========================

let level = "Beginner";

if (xp >= 100) level = "Explorer";
if (xp >= 250) level = "Learner";
if (xp >= 500) level = "Intermediate";
if (xp >= 800) level = "Advanced";
if (xp >= 1200) level = "Professional";
if (xp >= 1700) level = "Expert";
if (xp >= 2300) level = "Master";
if (xp >= 3000) level = "AI Engineer";
if (xp >= 4000) level = "Legend";

levelText.innerHTML = level;

// ===========================
// BUTTON ANIMATION
// ===========================

document.querySelectorAll(".btn1,.btn2").forEach(btn => {

    btn.addEventListener("mouseenter", () => {

        btn.style.transform = "translateY(-5px) scale(1.05)";

    });

    btn.addEventListener("mouseleave", () => {

        btn.style.transform = "translateY(0) scale(1)";

    });

});