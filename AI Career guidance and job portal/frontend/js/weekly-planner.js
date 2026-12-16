// ===========================
// WEEK CARD DATA
// ===========================

const weeksGrid = document.getElementById("weeksGrid");
const searchBox = document.getElementById("searchWeek");
const progressBar = document.getElementById("overallProgress");
const progressText = document.getElementById("progressText");

const weeks = [];

for (let i = 1; i <= 52; i++) {

    let title = "";

    if (i <= 13) {

        title = "Semester 1";

    } else if (i <= 26) {

        title = "Semester 1 Advanced";

    } else if (i <= 39) {

        title = "Semester 2";

    } else {

        title = "Placement Preparation";

    }

    weeks.push({

        week: i,

        title: title,

        description: `Week ${i} Learning Schedule`

    });

}

// ===========================
// CREATE WEEK CARDS
// ===========================

function loadWeeks(data){

    weeksGrid.innerHTML = "";

    data.forEach(item=>{

        const card = document.createElement("div");

        card.className="week-card";

        card.innerHTML=`

        <h3>Week ${item.week}</h3>

        <p>${item.title}</p>

        <span>${item.description}</span>

        <br><br>

        <button class="open-btn">

        Open Week

        </button>

        `;

        card.querySelector("button").onclick=()=>{

            localStorage.setItem("selectedWeek",item.week);

            window.location.href="weekly-details.html";

        };

        weeksGrid.appendChild(card);

    });

}

loadWeeks(weeks);

// ===========================
// SEARCH
// ===========================

searchBox.addEventListener("keyup",()=>{

    const value=searchBox.value.toLowerCase();

    const filtered=weeks.filter(w=>

        w.week.toString().includes(value)

        ||

        w.title.toLowerCase().includes(value)

    );

    loadWeeks(filtered);

});

// ===========================
// PROGRESS BAR
// ===========================

let completedWeeks=

parseInt(localStorage.getItem("completedWeeks"))||0;

let percentage=(completedWeeks/52)*100;

progressBar.style.width=percentage+"%";

progressText.innerHTML=Math.round(percentage)+"% Completed";