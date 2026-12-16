// =========================================
// AI CAREER PYTHON CODING DASHBOARD JS
// =========================================


// ===============================
// ELEMENTS
// ===============================

/*const problemGrid =
document.getElementById("problemGrid");


const search =
document.getElementById("search");


const difficultyFilter =
document.getElementById("difficultyFilter");


const categoryFilter =
document.getElementById("categoryFilter");


const statusFilter =
document.getElementById("statusFilter");



// ===============================
// SOLVED DATA
// ===============================


let solvedProblems =
JSON.parse(localStorage.getItem("solvedProblems"))
|| [];




// ===============================
// DISPLAY PROBLEMS
// ===============================


function displayProblems(problems)
{


problemGrid.innerHTML="";


problems.forEach(problem=>{


const isSolved =
solvedProblems.includes(problem.id);



const card=document.createElement("div");


card.className="problem-card";



card.innerHTML=`

<div class="problem-top">

<h3>

${problem.id}. ${problem.title}

</h3>


<span class="difficulty ${problem.difficulty.toLowerCase()}">

${problem.difficulty}

</span>


</div>



<p class="category">

<i class="fa-solid fa-layer-group"></i>

${problem.category}

</p>



<p>

${problem.description}

</p>



<div class="problem-bottom">


<a href="problem.html?id=${problem.id}">

Solve →

</a>



<span class="${isSolved?'solved':'unsolved'}">

${isSolved ? 
"✔ Solved":
"Not Solved"}

</span>


</div>


`;



problemGrid.appendChild(card);


});


}



// First Load

displayProblems(pythonProblems);




// ===============================
// SEARCH
// ===============================


search.addEventListener(
"input",
()=>{

filterProblems();

});




// ===============================
// FILTER EVENTS
// ===============================


difficultyFilter.addEventListener(
"change",
filterProblems
);


categoryFilter.addEventListener(
"change",
filterProblems
);


statusFilter.addEventListener(
"change",
filterProblems
);





// ===============================
// FILTER FUNCTION
// ===============================


function filterProblems()
{


let text =
search.value.toLowerCase();



let difficulty =
difficultyFilter.value;



let category =
categoryFilter.value;



let status =
statusFilter.value;




let filtered =
pythonProblems.filter(problem=>{


let searchMatch =
problem.title
.toLowerCase()
.includes(text);



let difficultyMatch =
difficulty==="all"
||
problem.difficulty.toLowerCase()
===difficulty;



let categoryMatch =
category==="all"
||
problem.category===category;



let solved =
solvedProblems.includes(problem.id);



let statusMatch =
status==="all"
||
(status==="solved" && solved)
||
(status==="unsolved" && !solved);



return searchMatch
&& difficultyMatch
&& categoryMatch
&& statusMatch;


});



displayProblems(filtered);


}






// ===============================
// UPDATE DASHBOARD STATS
// ===============================


function updateDashboard()
{


let solved =
solvedProblems.length;



let xp =
solved * 50;



let percentage =
Math.floor(
(solved/100)*100
);




// XP

document.getElementById("userXP")
.innerHTML=xp;




// Progress

document.getElementById("progressFill")
.style.width=
percentage+"%";



document.getElementById("progressPercent")
.innerHTML=
percentage+"%";





// Leaderboard

document.getElementById("leaderXP")
.innerHTML=xp;


document.getElementById("leaderSolved")
.innerHTML=solved;



// Profile Progress

let profile =
document.getElementById("profileProgress");


if(profile)
{

profile.style.width=
percentage+"%";

}



let profileText =
document.getElementById("profileProgressText");


if(profileText)
{

profileText.innerHTML=
percentage+"% Completed";

}



}





updateDashboard();





// ===============================
// CONTINUE LEARNING
// ===============================


function continueLearning()
{


let next =
pythonProblems.find(
problem =>
!solvedProblems.includes(problem.id)
);



if(next)
{


document.getElementById(
"continueProblem"
)
.innerHTML=
"Problem "+next.id;



document.getElementById(
"continueTitle"
)
.innerHTML=
next.title;



document.getElementById(
"continueBtn"
)
.href=
"problem.html?id="+next.id;


}



}



continueLearning();





// ===============================
// RECEIVE SOLVED UPDATE
// FROM problem.js
// ===============================


window.addEventListener(
"storage",
()=>{


solvedProblems =
JSON.parse(
localStorage.getItem("solvedProblems")
)
||[];



displayProblems(pythonProblems);


updateDashboard();


continueLearning();


});







// ===============================
// SCROLL TOP BUTTON
// ===============================


const scrollBtn =
document.getElementById("scrollTop");



if(scrollBtn)
{

scrollBtn.onclick=()=>{


window.scrollTo({

top:0,

behavior:"smooth"

});


};


}






// ===============================
// DARK / LIGHT MODE
// ===============================


const themeBtn =
document.getElementById("themeBtn");



if(themeBtn)
{


themeBtn.onclick=()=>{


document.body.classList.toggle("light-mode");


};


}






// ===============================
// AI CAREER ANALYTICS
// ===============================


const analytics =
document.getElementById("careerAnalytics");



if(analytics)
{


let solved =
solvedProblems.length;



let message="";



if(solved===0)
{

message=
"Start solving Python problems to build your coding profile 🚀";

}

else if(solved<20)
{

message=
"Good start! Improve Arrays and Strings skills.";

}

else if(solved<50)
{

message=
"Great progress! Start Medium level problems.";

}

else
{

message=
"Excellent! You are ready for coding interviews 🔥";

}



analytics.innerHTML=`

<h3>
AI Analysis
</h3>

<p>
${message}
</p>

`;

}*/



// =========================================
// CODING DASHBOARD
// =========================================

// Get problem container
/*const problemGrid = document.getElementById("problemGrid");


// =========================================
// DISPLAY PROBLEMS
// =========================================

function displayProblems() {

    // Clear old content
    problemGrid.innerHTML = "";

    // codingProblems comes from problems.js
    codingProblems.forEach(function(problem) {

        // Create problem row
        const problemItem = document.createElement("div");

        problemItem.className = "problem-item";


        // Problem HTML
        problemItem.innerHTML = `

            <a href="problem.html?id=${problem.id}"
               class="problem-title">

                ${problem.id}. ${problem.title}

            </a>

            <span class="problem-difficulty ${problem.difficulty.toLowerCase()}">

                ${problem.difficulty}

            </span>

        `;


        // Add to dashboard
        problemGrid.appendChild(problemItem);

    });

}


// =========================================
// LOAD PROBLEMS
// =========================================

displayProblems();*/

// =========================================
// AI CAREER - CODING DASHBOARD
// SEARCH + FILTER + SORT + SOLVED
// =========================================


// =========================================
// ELEMENTS
// =========================================

const problemGrid =
    document.getElementById("problemGrid");

const searchBox =
    document.getElementById("search");

const difficultyFilter =
    document.getElementById("difficultyFilter");

const categoryFilter =
    document.getElementById("categoryFilter");

const statusFilter =
    document.getElementById("statusFilter");


// =========================================
// SOLVED PROBLEMS
// =========================================

let solvedProblems =
    JSON.parse(
        localStorage.getItem("solvedProblems")
    ) || [];


// =========================================
// CATEGORY OPTIONS
// =========================================

function populateCategoryFilter() {

    if (!categoryFilter || typeof codingProblems === "undefined") {
        return;
    }

    const selectedCategory = categoryFilter.value || "all";

    const categories = Array.from(
        new Set(
            codingProblems.map(function(problem) {
                return problem.category;
            })
        )
    ).sort();

    categoryFilter.innerHTML = `
        <option value="all">All Categories</option>
        ${categories.map(function(category) {
            return `<option value="${category}">${category}</option>`;
        }).join("")}
    `;

    categoryFilter.value = categories.includes(selectedCategory)
        ? selectedCategory
        : "all";

}


// =========================================
// DISPLAY PROBLEMS
// =========================================

function displayProblems(problems) {

    problemGrid.innerHTML = "";


    // No problems found

    if (problems.length === 0) {

        problemGrid.innerHTML = `

            <div class="no-problems">

                <i class="fa-solid fa-magnifying-glass"></i>

                <h3>No Problems Found</h3>

                <p>
                    Try changing your search or filters.
                </p>

            </div>

        `;

        updateProblemCount(0);

        return;
    }


    // Create each problem

    problems.forEach(function(problem) {


        const isSolved =
            solvedProblems.includes(problem.id);


        const problemItem =
            document.createElement("div");


        problemItem.className =
            "problem-item";


        problemItem.innerHTML = `

            <a
                href="problem.html?id=${problem.id}"
                class="problem-title"
            >
                ${problem.id}. ${problem.title}
            </a>

            <span class="problem-category">
                ${problem.category}
            </span>

            <span class="problem-difficulty ${problem.difficulty.toLowerCase()}">
                ${problem.difficulty}
            </span>

            <span class="${isSolved ? "problem-status solved" : "problem-status unsolved"}">
                ${isSolved ? "✔ Solved" : "○ Unsolved"}
            </span>

        `;


        problemGrid.appendChild(problemItem);

    });


    updateProblemCount(problems.length);

}


// =========================================
// PROBLEM COUNT
// =========================================

function updateProblemCount(count) {

    const problemCount =
        document.getElementById("problemCount");


    if (!problemCount) return;


    problemCount.textContent =

        `${count} Problem${count !== 1 ? "s" : ""}`;

}


// =========================================
// SEARCH + FILTER + SORT
// =========================================

function filterProblems() {


    const searchText =

        searchBox
        ? searchBox.value
            .toLowerCase()
            .trim()
        : "";


    const difficulty =

        difficultyFilter
        ? difficultyFilter.value
        : "all";


    const category =

        categoryFilter
        ? categoryFilter.value
        : "all";


    const status =

        statusFilter
        ? statusFilter.value
        : "all";


    // =====================================
    // FILTER
    // =====================================

    let filteredProblems =

        codingProblems.filter(function(problem) {


            // SEARCH

            const searchMatch =

                problem.title
                    .toLowerCase()
                    .includes(searchText);


            // DIFFICULTY

            const difficultyMatch =

                difficulty === "all"

                ||

                problem.difficulty
                    .toLowerCase()
                    === difficulty.toLowerCase();


            // CATEGORY

            const categoryMatch =

                category === "all"

                ||

                problem.category === category;


            // SOLVED STATUS

            const isSolved =

                solvedProblems.includes(problem.id);


            const statusMatch =

                status === "all"

                ||

                (
                    status === "solved"
                    &&
                    isSolved
                )

                ||

                (
                    status === "unsolved"
                    &&
                    !isSolved
                );


            return (

                searchMatch

                &&

                difficultyMatch

                &&

                categoryMatch

                &&

                statusMatch

            );

        });


    // =====================================
    // SORT
    // =====================================

    const sortValue =

        document.getElementById("sortFilter")
        ? document.getElementById("sortFilter").value
        : "default";


    if (sortValue === "title-asc") {

        filteredProblems.sort(function(a, b) {

            return a.title.localeCompare(b.title);

        });

    }


    else if (sortValue === "title-desc") {

        filteredProblems.sort(function(a, b) {

            return b.title.localeCompare(a.title);

        });

    }


    else if (sortValue === "easy-hard") {

        const order = {

            "Easy": 1,

            "Medium": 2,

            "Hard": 3

        };


        filteredProblems.sort(function(a, b) {

            return (
                order[a.difficulty]
                -
                order[b.difficulty]
            );

        });

    }


    else if (sortValue === "hard-easy") {

        const order = {

            "Easy": 1,

            "Medium": 2,

            "Hard": 3

        };


        filteredProblems.sort(function(a, b) {

            return (
                order[b.difficulty]
                -
                order[a.difficulty]
            );

        });

    }


    else if (sortValue === "newest") {

        filteredProblems.sort(function(a, b) {

            return b.id - a.id;

        });

    }


    else if (sortValue === "oldest") {

        filteredProblems.sort(function(a, b) {

            return a.id - b.id;

        });

    }


    // DISPLAY

    displayProblems(filteredProblems);

}


// =========================================
// SEARCH EVENT
// =========================================

if (searchBox) {

    searchBox.addEventListener(
        "input",
        filterProblems
    );

}


// =========================================
// DIFFICULTY FILTER
// =========================================

if (difficultyFilter) {

    difficultyFilter.addEventListener(
        "change",
        filterProblems
    );

}


// =========================================
// CATEGORY FILTER
// =========================================

if (categoryFilter) {

    categoryFilter.addEventListener(
        "change",
        filterProblems
    );

}


// =========================================
// STATUS FILTER
// =========================================

if (statusFilter) {

    statusFilter.addEventListener(
        "change",
        filterProblems
    );

}


// =========================================
// SORT FILTER
// =========================================

const sortFilter =
    document.getElementById("sortFilter");


if (sortFilter) {

    sortFilter.addEventListener(
        "change",
        filterProblems
    );

}


// =========================================
// STORAGE UPDATE
// =========================================

window.addEventListener(
    "storage",
    function() {


        solvedProblems =

            JSON.parse(
                localStorage.getItem(
                    "solvedProblems"
                )
            ) || [];


        filterProblems();


    }
);


// =========================================
// INITIAL DISPLAY
// =========================================

if (
    typeof codingProblems !== "undefined"
) {

    populateCategoryFilter();

    displayProblems(codingProblems);

}

else {

    console.error(
        "codingProblems not found. Check problems.js"
    );

}


// =========================================
// DASHBOARD STATS
// =========================================

function updateDashboard() {


    const solved =
        solvedProblems.length;


    const xp =
        solved * 50;


    const total =
        codingProblems.length;


    const percentage =

        total > 0

        ?

        Math.floor(
            (solved / total) * 100
        )

        :

        0;


    // XP

    const userXP =
        document.getElementById("userXP");


    if (userXP) {

        userXP.textContent =
            xp;

    }


    const solvedCount =
        document.getElementById("solvedCount");


    if (solvedCount) {

        solvedCount.textContent =
            solved;

    }


    const accuracyPercent =
        document.getElementById("accuracyPercent");


    if (accuracyPercent) {

        accuracyPercent.textContent =
            percentage + "%";

    }


    // PROGRESS

    const progressFill =
        document.getElementById(
            "progressFill"
        );


    if (progressFill) {

        progressFill.style.width =
            percentage + "%";

    }


    const progressPercent =
        document.getElementById(
            "progressPercent"
        );


    if (progressPercent) {

        progressPercent.textContent =
            percentage + "%";

    }


    // LEADERBOARD

    const leaderXP =
        document.getElementById(
            "leaderXP"
        );


    if (leaderXP) {

        leaderXP.textContent =
            xp;

    }


    const leaderSolved =
        document.getElementById(
            "leaderSolved"
        );


    if (leaderSolved) {

        leaderSolved.textContent =
            solved;

    }

}


// =========================================
// CONTINUE LEARNING
// =========================================

function continueLearning() {


    const next =

        codingProblems.find(
            function(problem) {

                return !solvedProblems.includes(
                    problem.id
                );

            }
        );


    if (!next) return;


    const continueProblem =
        document.getElementById(
            "continueProblem"
        );


    if (continueProblem) {

        continueProblem.textContent =
            "Problem " + next.id;

    }


    const continueTitle =
        document.getElementById(
            "continueTitle"
        );


    if (continueTitle) {

        continueTitle.textContent =
            next.title;

    }


    const continueBtn =
        document.getElementById(
            "continueBtn"
        );


    if (continueBtn) {

        continueBtn.href =
            "problem.html?id=" +
            next.id;

    }

}


// =========================================
// SCROLL TOP
// =========================================

const scrollBtn =
    document.getElementById(
        "scrollTop"
    );


if (scrollBtn) {

    scrollBtn.onclick = function() {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    };

}


// =========================================
// THEME BUTTON
// =========================================

const themeBtn =
    document.getElementById(
        "themeBtn"
    );


if (themeBtn) {

    themeBtn.onclick = function() {

        document.body.classList.toggle(
            "light-mode"
        );

    };

}


// =========================================
// START
// =========================================

updateDashboard();

continueLearning();

console.log(
    "Coding Dashboard Loaded Successfully 🚀"
);


