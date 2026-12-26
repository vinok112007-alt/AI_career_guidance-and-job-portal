
/* =========================================================
   VP CAREER GUIDANCE
   PYTHON CODING PROBLEM PAGE
   COMPLETE FINAL VERSION
   ========================================================= */


/* =========================================================
   GET PROBLEM ID
   ========================================================= */

const urlParams =
    new URLSearchParams(window.location.search);

const problemId =
    parseInt(urlParams.get("id"), 10) || 1;

const supportedLanguages = ["python", "java", "sql", "c"];
const language = supportedLanguages.includes(urlParams.get("language"))
    ? urlParams.get("language")
    : "python";
const languageBank = window.practiceBanks?.[language]
    || (language === "python" ? codingProblems : []);
const languageNames = { python: "Python 3", java: "Java", sql: "SQL (SQLite)", c: "C (GCC)" };
const solvedStorageKey = `solvedProblemIds_${language}`;
const xpStorageKey = `xp_${language}`;
const codeStorageKey = `${language}_`;


/* =========================================================
   CHECK PROBLEM DATA
   ========================================================= */

if (!Array.isArray(languageBank)) {

    console.error(
        "Problem data is not available. Check the language problem files."
    );

    alert(
        "Problem data could not be loaded. Please check the problem files."
    );

    throw new Error(
        "Problem bank is undefined"
    );
}


const problem =
    languageBank.find(
        function (item) {

            return Number(item.id) === problemId;

        }
    );


/* =========================================================
   PROBLEM NOT FOUND
   ========================================================= */

if (!problem) {

    alert(
        "Problem Not Found"
    );

    window.location.href =
        `coding-dashboard.html?language=${language}`;

    throw new Error(
        "Problem not found"
    );
}


/* =========================================================
   HTML ELEMENTS
   ========================================================= */

const problemTitle =
    document.getElementById("problemTitle");

const difficultyBadge =
    document.getElementById("difficultyBadge");

const problemXP =
    document.getElementById("problemXP");

const problemTime =
    document.getElementById("problemTime");

const problemMemory =
    document.getElementById("problemMemory");

const problemDescription =
    document.getElementById("problemDescription");

const problemNumber = document.getElementById("problemNumber");

const problemInputFormat = document.getElementById("problemInputFormat");

const problemOutputFormat = document.getElementById("problemOutputFormat");

const problemHint = document.getElementById("problemHint");

const exampleInput =
    document.getElementById("exampleInput");

const exampleOutput =
    document.getElementById("exampleOutput");

const exampleExplanation =
    document.getElementById("exampleExplanation");

const constraintList =
    document.getElementById("constraintList");

const examplesContainer =
    document.getElementById("examplesContainer");

const consoleOutput =
    document.getElementById("consoleOutput");

const streakValue =
    document.getElementById("streakValue");

const xpValue =
    document.getElementById("xpValue");

const statusBadge =
    document.getElementById("statusBadge");

const testCases =
    document.getElementById("testCases");

const submissionHistory =
    document.getElementById("submissionHistory");

const timerElement =
    document.getElementById("timer");

const careerScore =
    document.getElementById("careerScore");

const rankElement =
    document.getElementById("rank");


/* =========================================================
   BUTTONS
   ========================================================= */

const runBtn =
    document.getElementById("runCode");

const resetBtn =
    document.getElementById("resetCode");

const submitBtn =
    document.getElementById("submitCode");

const themeBtn =
    document.getElementById("themeBtn");

const fullscreenBtn =
    document.getElementById("fullscreenBtn");

const successModal =
    document.getElementById("successModal");

const successNextProblem =
    document.getElementById(
        "successNextProblem"
    );

const successClose =
    document.getElementById(
        "successClose"
    );

const certificateModal =
    document.getElementById(
        "certificateModal"
    );

const closeCertificate =
    document.getElementById(
        "closeCertificate"
    );


/* =========================================================
   USER DATA
   ========================================================= */

let totalXP =
    parseInt(
        localStorage.getItem(xpStorageKey) || (language === "python" ? localStorage.getItem("xp") : "0") || "0",
        10
    );


/* =========================================================
   GET SOLVED PROBLEM IDS
   ========================================================= */

function getSolvedProblemIds() {

    const legacyIds = language === "python"
        ? localStorage.getItem("solvedProblemIds")
        : null;
    const storedIds = JSON.parse(localStorage.getItem(solvedStorageKey) || legacyIds || "[]");
    const solvedIds = Array.isArray(storedIds)
        ? [...new Set(storedIds.map(Number).filter(Number.isFinite))]
        : [];
    localStorage.setItem(solvedStorageKey, JSON.stringify(solvedIds));
    return solvedIds;

}


/* =========================================================
   UPDATE TOTAL SOLVED COUNT
   ========================================================= */

function updateSolvedCount() {

    const solvedIds =
        getSolvedProblemIds();


    const count =
        solvedIds.length;


    /*
       solvedProblems stores ONLY the count
    */

    localStorage.setItem(`solvedProblems_${language}`, String(count));
    if (language === "python") localStorage.setItem("solvedProblems", String(count));


    return count;

}


/* =========================================================
   STREAK
   ========================================================= */

function updateStreak() {

    const today =
        new Date().toDateString();


    const lastVisit =
        localStorage.getItem(
            "lastVisit"
        );


    let streak =
        parseInt(
            localStorage.getItem(
                "streak"
            ) || "0",
            10
        );


    /*
       First visit
    */

    if (!lastVisit) {

        streak = 1;

        localStorage.setItem(
            "streak",
            "1"
        );

        localStorage.setItem(
            "lastVisit",
            today
        );

    }


    /*
       New day
    */

    else if (
        lastVisit !== today
    ) {

        streak++;

        localStorage.setItem(
            "streak",
            String(streak)
        );

        localStorage.setItem(
            "lastVisit",
            today
        );

    }


    /*
       Update UI
    */

    if (streakValue) {

        streakValue.textContent =
            streak;

    }


    return streak;

}


/* =========================================================
   INITIAL STREAK
   ========================================================= */

updateStreak();


/* =========================================================
   INITIAL XP
   ========================================================= */

if (xpValue) {

    xpValue.textContent =
        totalXP;

}


/* =========================================================
   LOAD PROBLEM
   ========================================================= */

function loadProblem() {

    document.title = `${languageNames[language]} Practice | AI Career Guidance`;
    const loadingTitle = document.querySelector("#loadingScreen h2");
    if (loadingTitle) loadingTitle.textContent = `Loading ${languageNames[language]} Problem...`;

    /* -----------------------------------------
       TITLE
    ----------------------------------------- */

    if (problemTitle) {

        problemTitle.textContent =
            problem.title ||
            "Untitled Problem";

    }

    if (problemNumber) problemNumber.textContent = `Problem ${problem.id}`;
    if (problemInputFormat) problemInputFormat.textContent = problem.inputFormat || "Use the sample input format.";
    if (problemOutputFormat) problemOutputFormat.textContent = problem.outputFormat || "Print the requested result.";
    if (problemHint) problemHint.textContent = problem.hint || "Break the problem into smaller steps and test the sample.";

    const languageLabel = document.getElementById("languageLabel");
    if (languageLabel) languageLabel.textContent = languageNames[language];

    const dashboardLink = document.getElementById("dashboardLink");
    if (dashboardLink) dashboardLink.href = `coding-dashboard.html?language=${language}`;


    /* -----------------------------------------
       DIFFICULTY
    ----------------------------------------- */

    if (difficultyBadge) {

        const difficulty =
            problem.difficulty ||
            "Easy";


        difficultyBadge.textContent =
            difficulty;


        difficultyBadge.className =
            "difficulty-badge " +
            difficulty.toLowerCase();

    }


    /* -----------------------------------------
       XP
    ----------------------------------------- */

    if (problemXP) {

        problemXP.textContent =
            problem.xp || 0;

    }


    /* -----------------------------------------
       TIME
    ----------------------------------------- */

    if (problemTime) {

        problemTime.textContent =
            problem.time ||
            problem.timeLimit ||
            "1 sec";

    }


    /* -----------------------------------------
       MEMORY
    ----------------------------------------- */

    if (problemMemory) {

        problemMemory.textContent =
            problem.memory ||
            problem.memoryLimit ||
            "256 MB";

    }


    /* -----------------------------------------
       DESCRIPTION
    ----------------------------------------- */

    if (problemDescription) {

        problemDescription.textContent =
            problem.description ||
            "No description available.";

    }


    /* -----------------------------------------
       EXAMPLE INPUT
    ----------------------------------------- */

    if (exampleInput) {

        exampleInput.textContent =
            problem.sampleInput ||
            problem.input ||
            "No sample input";

    }


    /* -----------------------------------------
       EXAMPLE OUTPUT
    ----------------------------------------- */

    if (exampleOutput) {

        exampleOutput.textContent =
            problem.sampleOutput ||
            problem.output ||
            "No sample output";

    }


    /* -----------------------------------------
       EXPLANATION
    ----------------------------------------- */

    if (exampleExplanation) {

        exampleExplanation.textContent =
            problem.explanation ||
            "No explanation available.";

    }


    /* -----------------------------------------
       CONSTRAINTS
    ----------------------------------------- */

    loadConstraints();


    /* -----------------------------------------
       TEST CASES
    ----------------------------------------- */

    renderTestCases();


    /* -----------------------------------------
       SUBMISSIONS
    ----------------------------------------- */

    loadSubmissionHistory();


    /* -----------------------------------------
       SOLVED STATUS
    ----------------------------------------- */

    markSolved();


    /* -----------------------------------------
       CAREER SCORE
    ----------------------------------------- */

    updateCareerScore();


    /* -----------------------------------------
       RANK
    ----------------------------------------- */

    updateRank();

}


/* =========================================================
   LOAD CONSTRAINTS
   ========================================================= */

function loadConstraints() {

    if (!constraintList) return;


    constraintList.innerHTML =
        "";


    const constraints =
        problem.constraints;


    if (
        Array.isArray(constraints)
    ) {

        constraints.forEach(
            function (constraint) {

                const li =
                    document.createElement(
                        "li"
                    );


                li.textContent =
                    constraint;


                constraintList.appendChild(
                    li
                );

            }
        );

    }


    else if (
        typeof constraints === "string"
    ) {

        const lines =
            constraints
                .split(/\r?\n/)
                .map(
                    function (line) {

                        return line.trim();

                    }
                )
                .filter(
                    function (line) {

                        return line.length > 0;

                    }
                );


        lines.forEach(
            function (line) {

                const li =
                    document.createElement(
                        "li"
                    );


                li.textContent =
                    line;


                constraintList.appendChild(
                    li
                );

            }
        );

    }


    if (
        constraintList.children.length === 0
    ) {

        const li =
            document.createElement(
                "li"
            );


        li.textContent =
            "No constraints available.";


        constraintList.appendChild(
            li
        );

    }

}


/* =========================================================
   GET PROBLEM TEST CASES
   ========================================================= */

function getProblemTestCases() {

    if (
        Array.isArray(problem.testCases) &&
        problem.testCases.length > 0
    ) {

        return problem.testCases;

    }


    if (
        Array.isArray(problem.samples) &&
        problem.samples.length > 0
    ) {

        return problem.samples;

    }


    if (
        Array.isArray(problem.sampleTestCases) &&
        problem.sampleTestCases.length > 0
    ) {

        return problem.sampleTestCases;

    }


    /*
       Fallback
    */

    return [

        {

            input:
                problem.sampleInput || "",

            expected:
                problem.sampleOutput || ""

        }

    ];

}


/* =========================================================
   PREPARE FUNCTION-STYLE SUBMISSIONS
   Invoke function problems with their sample arguments when
   the learner has not added an input runner.
   ========================================================= */

function buildSubmissionCode(code) {

    if (language !== "python") return code;
    const functionMatch = code.match(
        /^\s*def\s+([A-Za-z_]\w*)\s*\(([^)]*)\)\s*:/m
    );

    if (
        !functionMatch ||
        /\binput\s*\(/.test(code) ||
        /if\s+__name__\s*==\s*["']__main__["']/.test(code)
    ) {

        return code;

    }

    const functionName = functionMatch[1];
    const classMatch = code.match(/^\s*class\s+([A-Za-z_]\w*)/m);
    const parameters = functionMatch[2]
        .split(",")
        .map(parameter => parameter.trim().split("=")[0].trim())
        .filter(parameter => parameter && parameter !== "self");

    if (
        !parameters.length ||
        new RegExp(`print\\s*\\(\\s*${functionName}\\s*\\(`).test(code)
    ) {

        return code;

    }

    const inputLines = String(problem.sampleInput || "")
        .trim()
        .split(/\r?\n/)
        .map(line => line.trim())
        .filter(Boolean);
    const assignments = {};
    const assignmentLines = [];

    inputLines.forEach(line => {

        const assignment = line.match(
            /^([A-Za-z_]\w*)\s*=\s*(.+)$/
        );

        if (assignment) {

            assignments[assignment[1]] = assignment[2];
            assignmentLines.push(line);

        }

    });

    const positionalValues = inputLines.filter(
        line => !/^([A-Za-z_]\w*)\s*=\s*(.+)$/.test(line)
    );
    let positionalIndex = 0;
    const argumentsList = [];

    for (const parameter of parameters) {

        if (assignments[parameter]) {

            argumentsList.push(parameter);
            continue;

        }

        const value = positionalValues[positionalIndex++];

        if (!value) {
            return code;
        }

        argumentsList.push(
            /^[\[\{"'\d-]/.test(value)
                ? value
                : JSON.stringify(value)
        );

    }

    const setup = assignmentLines.length
        ? `${assignmentLines.join("\n")}\n`
        : "";
    const target = classMatch
        ? `${classMatch[1]}().${functionName}`
        : functionName;

    return `${code}\n\n${setup}print(${target}(${argumentsList.join(", ")}))\n`;

}


/* =========================================================
   RENDER TEST CASES
   ========================================================= */

function renderTestCases() {

    if (!testCases) return;


    const cases =
        getProblemTestCases();


    testCases.innerHTML =
        "";


    if (
        cases.length === 0
    ) {

        testCases.innerHTML = `

            <div class="test-case">

                <p>
                    No test cases available.
                </p>

            </div>

        `;

        return;

    }


    cases.forEach(
        function (testCase, index) {

            const input =
                testCase.displayInput ??
                (language === "sql" ? "Practice dataset" : testCase.input ?? testCase.sampleInput ?? "");


            const expected =
                testCase.expected ||
                testCase.output ||
                testCase.sampleOutput ||
                (testCase.referenceQuery ? "Checked against the SQL reference result" : "");


            const div =
                document.createElement(
                    "div"
                );


            div.className =
                "test-case";


            div.dataset.index =
                index;


            div.innerHTML = `

                <h4>
                    Test Case ${index + 1}
                </h4>

                <p>
                    <strong>Input:</strong>
                    <code></code>
                </p>

                <p>
                    <strong>Expected:</strong>
                    <code></code>
                </p>

                <span class="waiting">
                    Not Executed
                </span>

            `;


            const codes =
                div.querySelectorAll(
                    "code"
                );


            if (codes[0]) {

                codes[0].textContent =
                    input;

            }


            if (codes[1]) {

                codes[1].textContent =
                    expected;

            }


            testCases.appendChild(
                div
            );

        }
    );

}


/* =========================================================
   UPDATE TEST CASE RESULTS
   ========================================================= */

function getCodeApiBases() {
    if (window.getVpApiBases) return window.getVpApiBases();
    const host = window.location.hostname || "";
    const isLocal = host === "127.0.0.1" || host === "localhost" || host === "" || window.location.protocol === "file:";
    if (!isLocal) return ["https://ai-career-guidance-and-job-portal-1.onrender.com"];
    const bases = [];
    if (window.location.port === "8000") bases.push(window.location.origin);
    if (!bases.includes("http://127.0.0.1:8000")) bases.push("http://127.0.0.1:8000");
    if (!bases.includes("http://localhost:8000")) bases.push("http://localhost:8000");
    return bases;
}

async function postCodeApi(endpointPath, payload) {
    let lastError = null;
    const token = localStorage.getItem("access_token");
    const headers = { "Content-Type": "application/json" };
    if (token) headers.Authorization = `Bearer ${token}`;
    for (const base of getCodeApiBases()) {
        try {
            const response = await fetch(`${base}${endpointPath}`, {
                method: "POST",
                headers,
                body: JSON.stringify(payload)
            });
            if (!response.ok) {
                throw new Error("HTTP " + response.status);
            }
            return await response.json();
        } catch (error) {
            lastError = error;
            if (error && /^HTTP \d+/.test(error.message)) {
                throw error;
            }
        }
    }
    throw lastError || new Error("Backend connection failed.");
}

function updateTestCaseResults(
    passed,
    total
) {

    if (!testCases) return;


    const items =
        testCases.querySelectorAll(
            ".test-case"
        );


    items.forEach(
        function (item, index) {

            const result =
                item.querySelector(
                    "span"
                );


            if (!result) return;

            let detailNode = item.querySelector(".test-case-actual");
            if (!detailNode) {
                detailNode = document.createElement("p");
                detailNode.className = "test-case-actual";
                detailNode.hidden = true;
                item.insertBefore(detailNode, result);
            }
            detailNode.hidden = true;

            if (Array.isArray(passed)) {
                const testResult = passed[index];
                if (!testResult) return;
                result.textContent = testResult.passed ? "✓ Passed" : "✗ Failed";
                result.className = testResult.passed ? "passed" : "failed";
                if (testResult.error) {
                    detailNode.hidden = false;
                    detailNode.innerHTML = `<strong>Error:</strong> <code></code>`;
                    detailNode.querySelector("code").textContent = testResult.error;
                } else if (testResult.actual !== undefined) {
                    detailNode.hidden = false;
                    detailNode.innerHTML = `<strong>Actual:</strong> <code></code>`;
                    detailNode.querySelector("code").textContent = testResult.actual;
                }
                return;
            }


            if (
                index < passed
            ) {

                result.textContent =
                    "✓ Passed";


                result.className =
                    "passed";

            }


            else if (
                passed < total &&
                index === passed
            ) {

                result.textContent =
                    "✗ Failed";


                result.className =
                    "failed";

            }


            else {

                result.textContent =
                    "Not Executed";


                result.className =
                    "waiting";

            }

        }
    );

}


/* =========================================================
   LOAD PROBLEM
   ========================================================= */

loadProblem();


/* =========================================================
   MONACO EDITOR
   ========================================================= */

let editor = null;

function createFallbackEditor() {
    if (editor) return;
    const monacoContainer = document.getElementById("editor");
    const textarea = document.getElementById("fallbackEditor");
    if (!monacoContainer || !textarea) return;

    monacoContainer.hidden = true;
    textarea.hidden = false;
    textarea.value = localStorage.getItem(codeStorageKey + problem.id)
        || problem.starterCode
        || problem.code
        || "";
    editor = {
        getValue: () => textarea.value,
        setValue: value => { textarea.value = value; textarea.dispatchEvent(new Event("input")); },
        onDidChangeModelContent: callback => textarea.addEventListener("input", callback),
        updateOptions: () => {}
    };
    textarea.addEventListener("input", () => {
        localStorage.setItem(codeStorageKey + problem.id, textarea.value);
        updateCounters();
    });
    updateCounters();
}


if (
    typeof require !== "undefined"
) {

    require.config({

        paths: {

            vs:
                "https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.52.2/min/vs"

        }

    });


    require(
        ["vs/editor/editor.main"],
        function () {

            const editorContainer =
                document.getElementById(
                    "editor"
                );


            if (!editorContainer) {

                console.error(
                    "Editor container not found."
                );

                return;

            }


            editor =
                monaco.editor.create(
                    editorContainer,
                    {

                        value:
                            problem.starterCode ||
                            problem.code ||
                            "",

                        language:
                            language === "sql" ? "sql" : language,

                        theme:
                            "vs-dark",

                        automaticLayout:
                            true,

                        fontSize:
                            16,

                        minimap: {

                            enabled:
                                false

                        },

                        wordWrap:
                            "on",

                        scrollBeyondLastLine:
                            false,

                        padding: {

                            top:
                                15,

                            bottom:
                                15

                        }

                    }
                );


            /*
               Load saved code
            */

            const savedCode =
                localStorage.getItem(
                    codeStorageKey +
                    problem.id
                );


            if (savedCode) {

                editor.setValue(
                    savedCode
                );

            }


            /*
               Auto save code
            */

            editor.onDidChangeModelContent(
                function () {

                    localStorage.setItem(

                        codeStorageKey +
                        problem.id,

                        editor.getValue()

                    );


                    updateCounters();

                }
            );


            updateCounters();


            console.log(
                "Monaco Editor Loaded Successfully"
            );

        }
    );

}

window.setTimeout(() => {
    if (!editor) createFallbackEditor();
}, 2500);


/* =========================================================
   CONSOLE
   ========================================================= */

function setConsole(message) {

    if (!consoleOutput) return;


    consoleOutput.textContent =
        message;

}


setConsole(
    `Ready to Run ${languageNames[language]} Code`
);


/* =========================================================
   STATUS
   ========================================================= */

function setStatus(status) {

    if (!statusBadge) return;


    statusBadge.textContent =
        status;


    statusBadge.className =
        "pending";


    if (
        status === "Running" ||
        status === "Checking"
    ) {

        statusBadge.className =
            "running";

    }


    else if (
        status === "Passed"
    ) {

        statusBadge.className =
            "passed";

    }


    else if (
        status === "Failed"
    ) {

        statusBadge.className =
            "failed";

    }

}


/* =========================================================
   RUN CODE
   ========================================================= */

if (runBtn) {

    runBtn.addEventListener(
        "click",
        async function () {

            if (!editor) {

                setConsole(
                    "Editor is still loading..."
                );

                return;

            }


            const code =
                editor.getValue();

            const submissionCode =
                buildSubmissionCode(code);
            const runInput = getProblemTestCases()[0]?.input ?? problem.sampleInput ?? "";


            if (!code.trim()) {

                setConsole(
                    `Please write ${languageNames[language]} code first.`
                );

                return;

            }


            runBtn.disabled =
                true;


            runBtn.innerHTML =
                '<i class="fas fa-spinner fa-spin"></i> Running...';


            setStatus(
                "Running"
            );


            setConsole(
                language === "c"
                    ? `Compiling & running ${languageNames[language]} code...\n\nPlease wait (the first run of a new build can take a few seconds)...`
                    : `Running ${languageNames[language]} code...\n\nPlease wait...`
            );


            try {

                const data = await postCodeApi("/api/code/run", {
                    code: submissionCode,
                    language,
                    input: runInput
                });


                if (data.error || data.success === false) {

                    setStatus(
                        "Failed"
                    );


                    setConsole(

                        `❌ ${languageNames[language]} Error\n\n` +

                        (data.error || "Execution failed.")

                    );

                }


                else {

                    const sampleExpected = String(getProblemTestCases()[0]?.expected ?? problem.sampleOutput ?? "").replace(/\r/g, "").trim();
                    const actualOut = String(data.output ?? "").replace(/\r/g, "").trim();
                    const matchesSample = sampleExpected !== "" && actualOut === sampleExpected;

                    setStatus(
                        "Passed"
                    );


                    setConsole(

                        "✅ Program Output\n\n" +

                        (
                            data.output ||
                            "Program executed successfully."
                        ) +

                        (matchesSample ? "\n\n✓ Matches Sample Test Case 1" : "")

                    );

                }

            }


            catch (error) {

                console.error(
                    error
                );


                setStatus(
                    "Failed"
                );


                setConsole(

                    "❌ Cannot run code.\n\n" +

                    "Backend connection failed.\n\n" +

                    "Make sure your backend is running on:\n" +

                    "http://localhost:8000\n\n" +

                    "Required endpoint:\n" +

                    "POST /api/code/run"

                );

            }


            finally {

                runBtn.disabled =
                    false;


                runBtn.innerHTML =
                    '<i class="fas fa-play"></i> Run Code';

            }

        }
    );

}


/* =========================================================
   RESET CODE
   ========================================================= */

if (resetBtn) {

    resetBtn.addEventListener(
        "click",
        function () {

            if (!editor) return;


            const confirmed =
                confirm(
                    "Reset code to starter code?"
                );


            if (!confirmed) return;


            editor.setValue(

                problem.starterCode ||
                problem.code ||
                ""

            );


            localStorage.removeItem(
                        codeStorageKey +
                problem.id
            );


            setConsole(
                "Editor Reset Successfully."
            );


            setStatus(
                "Waiting"
            );

        }
    );

}


/* =========================================================
   SUBMIT CODE
   ========================================================= */

if (submitBtn) {

    submitBtn.addEventListener(
        "click",
        async function () {

            if (!editor) {

                alert(
                    "Editor is still loading."
                );

                return;

            }


            const code =
                editor.getValue();

            const submissionCode =
                buildSubmissionCode(code);


            if (!code.trim()) {

                alert(
                    `Please write ${languageNames[language]} code first.`
                );

                return;

            }


            submitBtn.disabled =
                true;


            submitBtn.innerHTML =
                '<i class="fas fa-spinner fa-spin"></i> Submitting...';


            setStatus(
                "Checking"
            );


            setConsole(
                language === "c"
                    ? "Compiling & checking your C solution against all test cases...\n\nPlease wait (a new build may take a few seconds on the first run)..."
                    : "Checking your solution...\n\nPlease wait..."
            );


            try {

                const result = await postCodeApi("/api/code/submit", {
                    code: submissionCode,
                    problemId: problem.id,
                    language,
                    testCases: getProblemTestCases().map(function (testCase) {
                        return {
                            input: testCase.input ?? testCase.sampleInput ?? "",
                            expected: testCase.expected ?? testCase.output ?? testCase.sampleOutput ?? "",
                            referenceQuery: testCase.referenceQuery || ""
                        };
                    })
                });


                console.log(
                    "Submit result:",
                    result
                );


                if (result.success) {

                    /* =================================
                       PASSED
                    ================================= */

                    setStatus(
                        "Passed"
                    );


                    const total =
                        result.total ||
                        getProblemTestCases().length;


                    const passed =
                        result.passed ??
                        total;


                    updateTestCaseResults(result.testResults || passed, total);


                    setConsole(

                        "🎉 Accepted!\n\n" +

                        "All test cases passed successfully."

                    );


                    saveSubmission(
                        "Accepted"
                    );


                    /*
                       IMPORTANT:
                       This is the ONLY place where
                       the problem becomes solved.
                    */

                    handleSolved();

                }


                else {

                    /* =================================
                       WRONG ANSWER / COMPILE ERROR
                    ================================= */

                    setStatus(
                        "Failed"
                    );


                    const passed =
                        result.passed || 0;


                    const total =
                        result.total ||
                        getProblemTestCases().length;


                    updateTestCaseResults(result.testResults || passed, total);


                    const firstFailure = Array.isArray(result.testResults)
                        ? result.testResults.find(item => !item.passed)
                        : null;
                    const statusLabel = firstFailure && firstFailure.error ? "Error" : "Wrong Answer";

                    saveSubmission(statusLabel);

                    if (firstFailure && firstFailure.error) {
                        setConsole(
                            `❌ ${languageNames[language]} Error\n\n` +
                            firstFailure.error
                        );
                    } else if (firstFailure) {
                        setConsole(
                            "❌ Wrong Answer\n\n" +
                            `Passed ${passed}/${total} test cases.\n\n` +
                            `Test Case ${firstFailure.testCase}:\n` +
                            `Expected: ${firstFailure.expected}\n` +
                            `Actual:   ${firstFailure.actual}`
                        );
                    } else {
                        setConsole(
                            "❌ Wrong Answer\n\n" +
                            "Passed " + passed + "/" + total + " test cases."
                        );
                    }

                }

            }


            catch (error) {

                console.error(
                    error
                );


                setStatus(
                    "Failed"
                );


                setConsole(

                    "❌ Backend Server Not Running\n\n" +

                    "Please start your backend on:\n" +

                    "http://localhost:8000\n\n" +

                    "Required endpoint:\n" +

                    "POST /api/code/submit"

                );

            }


            finally {

                submitBtn.disabled =
                    false;


                submitBtn.innerHTML =
                    '<i class="fas fa-paper-plane"></i> Submit';

            }

        }
    );

}


/* =========================================================
   HANDLE SOLVED
   ========================================================= */

function handleSolved() {

    /*
       Get solved IDs
    */

    let solvedProblemIds =
        getSolvedProblemIds();


    const currentProblemId =
        Number(problem.id);


    /*
       Check whether already solved
    */

    const alreadySolved =
        solvedProblemIds.includes(
            currentProblemId
        );


    /* =====================================================
       ALREADY SOLVED
       ===================================================== */

    if (alreadySolved) {

        setConsole(

            "✅ Already Solved\n\n" +

            "You have already solved this problem.\n\n" +

            "XP and solved count were not increased again."

        );


        showSuccessModal();


        return;

    }


    /* =====================================================
       ADD SOLVED PROBLEM
       ===================================================== */

    solvedProblemIds.push(
        currentProblemId
    );


    /*
       Remove duplicates
    */

    solvedProblemIds =
        [...new Set(
            solvedProblemIds
        )];


    /*
       Save IDs
    */

    localStorage.setItem(solvedStorageKey, JSON.stringify(solvedProblemIds));
    if (language === "python") {
        localStorage.setItem("solvedProblemIds", JSON.stringify(solvedProblemIds));
    }


    /* =====================================================
       TOTAL SOLVED
       ===================================================== */

    const totalSolved =
        solvedProblemIds.length;


    localStorage.setItem(`solvedProblems_${language}`, String(totalSolved));
    if (language === "python") localStorage.setItem("solvedProblems", String(totalSolved));


    /* =====================================================
       ADD XP
       ===================================================== */

    const earnedXP =
        Number(problem.xp) || 100;


    totalXP +=
        earnedXP;


    localStorage.setItem(xpStorageKey, String(totalXP));
    if (language === "python") localStorage.setItem("xp", String(totalXP));


    /*
       Update XP UI
    */

    if (xpValue) {

        xpValue.textContent =
            totalXP;

    }


    /*
       Earned XP element
    */

    const earnedXPElement =
        document.getElementById(
            "earnedXP"
        );


    if (earnedXPElement) {

        earnedXPElement.textContent =
            earnedXP;

    }


    /* =====================================================
       UPDATE STREAK
       ===================================================== */

    updateStreak();

    updateCareerScore();

    updateRank();

    markSolved();


    /* =====================================================
       SUCCESS MESSAGE
       ===================================================== */

    setConsole(

        "🎉 Accepted!\n\n" +

        "Problem solved successfully.\n\n" +

        "✓ Solved Count: " +
        totalSolved +
        "\n" +

        "✓ XP Earned: +" +
        earnedXP +
        "\n" +

        "✓ Total XP: " +
        totalXP

    );


    /* =====================================================
       SHOW SUCCESS MODAL
       ===================================================== */

    showSuccessModal();


    /* =====================================================
       CERTIFICATE
       ===================================================== */

    /*
       Certificate unlocks only after
       100 UNIQUE problems.
    */

    if (
        totalSolved >= 100
    ) {

        setTimeout(
            function () {

                showCertificate();

            },
            1200
        );

    }

}


/* =========================================================
   SUCCESS MODAL
   ========================================================= */

function triggerPracticeSparkleConfetti() {
    let canvas = document.getElementById("confettiCanvas");
    if (!canvas) {
        canvas = document.createElement("canvas");
        canvas.id = "confettiCanvas";
        document.body.appendChild(canvas);
    }
    canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:99999;";
    const ctx = canvas.getContext("2d");
    const w = (canvas.width = window.innerWidth);
    const h = (canvas.height = window.innerHeight);
    const colors = ["#ff4d6d", "#ffd166", "#06d6a0", "#38bdf8", "#a855f7", "#f472b6", "#facc15", "#22d3ee", "#ffffff"];
    const pieces = [];

    function burst(cx, cy, count, power, isSparkle) {
        for (let i = 0; i < count; i++) {
            const a = Math.random() * Math.PI * 2;
            const spd = (0.35 + Math.random() * 0.95) * power;
            pieces.push({
                kind: isSparkle ? "sparkle" : (Math.random() < 0.72 ? "paper" : "sparkle"),
                x: cx, y: cy,
                vx: Math.cos(a) * spd,
                vy: Math.sin(a) * spd - 2.6,
                w: 5 + Math.random() * 6, h: 3 + Math.random() * 4.5, r: 2 + Math.random() * 3,
                color: colors[(Math.random() * colors.length) | 0],
                gravity: isSparkle ? 0.14 : 0.22, drag: 0.978,
                tilt: Math.random() * Math.PI * 2, tiltSpeed: (Math.random() - 0.5) * 0.28,
                rot: Math.random() * Math.PI * 2, rotSpeed: (Math.random() - 0.5) * 0.22,
                life: 1.0, decay: 0.008 + Math.random() * 0.008
            });
        }
    }

    burst(w * 0.5, h * 0.45, 110, 14, false);
    burst(w * 0.25, h * 0.35, 55, 11, true);
    burst(w * 0.75, h * 0.35, 55, 11, true);
    setTimeout(() => burst(w * 0.5, h * 0.25, 80, 13, false), 260);

    if (window.__practiceConfettiRaf) cancelAnimationFrame(window.__practiceConfettiRaf);
    function tick() {
        ctx.clearRect(0, 0, w, h);
        for (let i = pieces.length - 1; i >= 0; i--) {
            const p = pieces[i];
            p.vx *= p.drag; p.vy = p.vy * p.drag + p.gravity;
            p.x += p.vx; p.y += p.vy;
            p.tilt += p.tiltSpeed; p.rot += p.rotSpeed; p.life -= p.decay;
            if (p.life <= 0 || p.y > h + 40) { pieces.splice(i, 1); continue; }
            ctx.save();
            ctx.globalAlpha = Math.min(1, p.life * 1.4);
            ctx.translate(p.x, p.y);
            ctx.fillStyle = p.color;
            if (p.kind === "sparkle") {
                ctx.shadowColor = p.color; ctx.shadowBlur = 12; ctx.rotate(p.rot);
                ctx.beginPath();
                ctx.arc(0, 0, p.r * 1.2, 0, Math.PI * 2);
                ctx.fill();
            } else {
                ctx.rotate(p.rot); ctx.scale(1, Math.cos(p.tilt));
                ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            }
            ctx.restore();
        }
        if (pieces.length > 0) window.__practiceConfettiRaf = requestAnimationFrame(tick);
        else { ctx.clearRect(0, 0, w, h); window.__practiceConfettiRaf = null; }
    }
    window.__practiceConfettiRaf = requestAnimationFrame(tick);
}

function showSuccessModal() {

    triggerPracticeSparkleConfetti();

    if (!successModal) return;


    successModal.classList.add(
        "show"
    );

}


function hideSuccessModal() {

    if (!successModal) return;


    successModal.classList.remove(
        "show"
    );

}


if (successClose) {

    successClose.addEventListener(
        "click",
        hideSuccessModal
    );

}


/* =========================================================
   NEXT PROBLEM
   ========================================================= */

function goToNextProblem() {

    const currentIndex =
        languageBank.findIndex(
            function (item) {

                return Number(item.id) ===
                    Number(problem.id);

            }
        );


    if (
        currentIndex >= 0 &&
        currentIndex <
        languageBank.length - 1
    ) {

        const nextProblem =
            languageBank[
                currentIndex + 1
            ];


        window.location.href =
            `problem.html?language=${language}&id=` +
            nextProblem.id;

    }


    else {

        hideSuccessModal();


        alert(
            `You completed all available ${languageNames[language]} problems!`
        );

    }

}


if (successNextProblem) {

    successNextProblem.addEventListener(
        "click",
        goToNextProblem
    );

}


/* =========================================================
   SUBMISSION HISTORY
   ========================================================= */

function saveSubmission(status) {

    const key =
        `history_${language}_` +
        problem.id;


    let history =
        JSON.parse(
            localStorage.getItem(
                key
            )
        ) || [];


    history.unshift({

        date:
            new Date().toLocaleString(),

        status:
            status

    });


    /*
       Keep latest 20
    */

    history =
        history.slice(
            0,
            20
        );


    localStorage.setItem(
        key,
        JSON.stringify(
            history
        )
    );


    loadSubmissionHistory();

}


/* =========================================================
   LOAD SUBMISSION HISTORY
   ========================================================= */

function loadSubmissionHistory() {

    if (!submissionHistory) return;


    const history =
        JSON.parse(
            localStorage.getItem(
                `history_${language}_` +
                problem.id
            )
        ) || [];


    if (
        history.length === 0
    ) {

        submissionHistory.innerHTML =
            "No submissions yet.";

        return;

    }


    submissionHistory.innerHTML =
        "";


    history.forEach(
        function (item) {

            const div =
                document.createElement(
                    "div"
                );


            div.className =
                "submission-item";


            const strong =
                document.createElement(
                    "strong"
                );


            strong.textContent =
                item.status;


            const small =
                document.createElement(
                    "small"
                );


            small.textContent =
                item.date;


            div.appendChild(
                strong
            );


            div.appendChild(
                small
            );


            submissionHistory.appendChild(
                div
            );

        }
    );

}


/* =========================================================
   TABS
   ========================================================= */

const tabs =
    document.querySelectorAll(
        ".tab"
    );


const tabContents =
    document.querySelectorAll(
        ".tab-content"
    );


tabs.forEach(
    function (tab) {

        tab.addEventListener(
            "click",
            function () {

                const target =
                    tab.dataset.tab;


                tabs.forEach(
                    function (item) {

                        item.classList.remove(
                            "active"
                        );

                    }
                );


                tabContents.forEach(
                    function (content) {

                        content.classList.remove(
                            "active"
                        );

                    }
                );


                tab.classList.add(
                    "active"
                );


                const targetContent =
                    document.getElementById(
                        target
                    );


                if (targetContent) {

                    targetContent.classList.add(
                        "active"
                    );

                }

            }
        );

    }
);


/* =========================================================
   AUTO COUNTERS
   ========================================================= */

function updateCounters() {

    if (!editor) return;


    const lineCount =
        document.getElementById(
            "lineCount"
        );


    const charCount =
        document.getElementById(
            "charCount"
        );


    const code =
        editor.getValue();


    if (lineCount) {

        lineCount.textContent =
            code.split("\n").length;

    }


    if (charCount) {

        charCount.textContent =
            code.length;

    }

}


/* =========================================================
   TIMER
   ========================================================= */

let seconds =
    0;


const timerInterval =
    setInterval(
        function () {

            seconds++;


            if (!timerElement) return;


            const minutes =
                Math.floor(
                    seconds / 60
                );


            const secs =
                seconds % 60;


            timerElement.textContent =

                `${minutes}m ` +

                `${String(secs).padStart(2, "0")}s`;

        },
        1000
    );


/* =========================================================
   COPY CODE
   ========================================================= */

function copyCode() {

    if (!editor) {

        alert(
            "Editor is not ready."
        );

        return;

    }


    const code =
        editor.getValue();


    navigator.clipboard
        .writeText(code)
        .then(
            function () {

                alert(
                    "✅ Code Copied"
                );

            }
        )
        .catch(
            function () {

                alert(
                    "Unable to copy code."
                );

            }
        );

}


/* =========================================================
   AI HINT
   ========================================================= */

function showHint() {

    alert(

        "💡 AI Hint\n\n" +

        (
            problem.hint ||
            "No hint available for this problem."
        )

    );

}


/* =========================================================
   SHOW SOLUTION
   ========================================================= */

function showSolution() {

    if (!editor) return;


    const confirmed =
        confirm(
            "Show Official Solution?"
        );


    if (!confirmed) return;


    editor.setValue(
        problem.solution ||
        "Official solution is not available."
    );

}


/* =========================================================
   FAVORITE
   ========================================================= */

function addFavorite() {

    let favorites =
        JSON.parse(
            localStorage.getItem(
                "favorites"
            )
        ) || [];


    const currentProblemId =
        Number(problem.id);


    if (
        !favorites.includes(
            currentProblemId
        )
    ) {

        favorites.push(
            currentProblemId
        );


        localStorage.setItem(
            "favorites",
            JSON.stringify(
                favorites
            )
        );


        alert(
            "⭐ Added to Favorites"
        );

    }


    else {

        alert(
            "⭐ Already in Favorites"
        );

    }

}


/* =========================================================
   FULLSCREEN
   ========================================================= */

if (fullscreenBtn) {

    fullscreenBtn.addEventListener(
        "click",
        async function () {

            const editorBox =
                document.getElementById(
                    "editor"
                );


            if (!editorBox) return;


            try {

                if (
                    !document.fullscreenElement
                ) {

                    await editorBox.requestFullscreen();

                }


                else {

                    await document.exitFullscreen();

                }

            }


            catch (error) {

                console.error(
                    "Fullscreen error:",
                    error
                );

            }

        }
    );

}


/* =========================================================
   THEME
   ========================================================= */

if (themeBtn) {

    themeBtn.addEventListener(
        "click",
        function () {

            document.body.classList.toggle(
                "light-theme"
            );


            if (
                editor &&
                typeof monaco !== "undefined"
            ) {

                const light =
                    document.body.classList.contains(
                        "light-theme"
                    );


                monaco.editor.setTheme(
                    light
                        ? "vs"
                        : "vs-dark"
                );

            }

        }
    );

}


/* =========================================================
   SOLVED STATUS
   ========================================================= */

function markSolved() {

    const solvedProblemIds =
        getSolvedProblemIds();


    const currentProblemId =
        Number(problem.id);


    const isSolved =
        solvedProblemIds.includes(
            currentProblemId
        );


    if (isSolved) {

        if (difficultyBadge) {

            difficultyBadge.textContent =
                (
                    problem.difficulty ||
                    "Easy"
                ) +
                " ✓ Solved";


            difficultyBadge.classList.add(
                "solved"
            );

        }

    }

}


/* =========================================================
   CAREER SCORE
   ========================================================= */

function updateCareerScore() {

    const solvedProblemIds =
        getSolvedProblemIds();


    const solved =
        solvedProblemIds.length;


    const xp =
        parseInt(
            localStorage.getItem(
                xpStorageKey
            ) || "0",
            10
        );


    /*
       Career score
    */

    let score =
        Math.round(

            (solved * 0.6) +

            (xp / 50)

        );


    if (
        score > 100
    ) {

        score = 100;

    }


    if (score < 0) {

        score = 0;

    }


    if (careerScore) {

        careerScore.textContent =
            score + "%";

    }


    /*
       Keep count synchronized
    */

    localStorage.setItem(
        language === "python" ? "solvedProblems" : `solvedProblems_${language}`,
        String(solved)
    );

}


/* =========================================================
   RANK
   ========================================================= */

function getRank() {

    const solvedProblemIds =
        getSolvedProblemIds();


    const solved =
        solvedProblemIds.length;


    if (
        solved >= 100
    ) {

        return "👑 Legend";

    }


    if (
        solved >= 75
    ) {

        return "🏆 Master";

    }


    if (
        solved >= 50
    ) {

        return "🥇 Gold";

    }


    if (
        solved >= 25
    ) {

        return "🥈 Silver";

    }


    return "🥉 Bronze";

}


function updateRank() {

    if (rankElement) {

        rankElement.textContent =
            getRank();

    }

}


/* =========================================================
   CERTIFICATE
   ========================================================= */

function showCertificate() {

    if (!certificateModal) return;

    const badgeText = certificateModal.querySelector("p");
    if (badgeText) badgeText.textContent = `${languageNames[language]} Master Badge Earned`;

    certificateModal.classList.add(
        "show"
    );

}


function hideCertificate() {

    if (!certificateModal) return;


    certificateModal.classList.remove(
        "show"
    );

}


if (closeCertificate) {

    closeCertificate.addEventListener(
        "click",
        hideCertificate
    );

}


/* =========================================================
   KEYBOARD SHORTCUTS
   ========================================================= */

document.addEventListener(
    "keydown",
    function (e) {

        /*
           Ctrl + Enter
           Run Code
        */

        if (
            e.ctrlKey &&
            e.key === "Enter"
        ) {

            e.preventDefault();


            if (runBtn) {

                runBtn.click();

            }

        }


        /*
           Ctrl + S
           Submit
        */

        if (
            e.ctrlKey &&
            e.key.toLowerCase() === "s"
        ) {

            e.preventDefault();


            if (submitBtn) {

                submitBtn.click();

            }

        }


        /*
           Ctrl + Shift + C
           Copy
        */

        if (
            e.ctrlKey &&
            e.shiftKey &&
            e.key.toLowerCase() === "c"
        ) {

            e.preventDefault();


            copyCode();

        }

    }
);


/* =========================================================
   LOADING SCREEN
   ========================================================= */

window.addEventListener(
    "load",
    function () {

        const loader =
            document.getElementById(
                "loadingScreen"
            );


        if (loader) {

            setTimeout(
                function () {

                    loader.style.display =
                        "none";

                },
                500
            );

        }

    }
);


/* =========================================================
   CLOSE MODALS WHEN CLICKING OUTSIDE
   ========================================================= */

window.addEventListener(
    "click",
    function (event) {

        if (
            event.target ===
            successModal
        ) {

            hideSuccessModal();

        }


        if (
            event.target ===
            certificateModal
        ) {

            hideCertificate();

        }

    }
);


/* =========================================================
   INITIALIZE LOCAL STORAGE
   ========================================================= */

/*
   Always keep solvedProblems synchronized
   with solvedProblemIds.
*/

updateSolvedCount();


/*
   Refresh XP
*/

totalXP =
    parseInt(
        localStorage.getItem(xpStorageKey) || (language === "python" ? localStorage.getItem("xp") : "0") || "0",
        10
    );


if (xpValue) {

    xpValue.textContent =
        totalXP;

}


/*
   Refresh streak
*/

updateStreak();


/*
   Refresh career score
*/

updateCareerScore();


/*
   Refresh rank
*/

updateRank();


/* =========================================================
   DEBUG
   ========================================================= */

console.log(
    "===================================="
);

console.log(
    `${languageNames[language]} Problem Page Loaded`
);

console.log(
    "Problem ID:",
                 codeStorageKey +
    problem.id
);

console.log(
    "Problem:",
    problem.title
);

console.log(
    "Difficulty:",
    problem.difficulty
);

console.log(
    "Problem XP:",
    problem.xp
);

console.log(
    "Solved Problem IDs:",
    getSolvedProblemIds()
);

console.log(
    "Total Solved:",
    getSolvedProblemIds().length
);

console.log(
    "Total XP:",
    localStorage.getItem("xp") || "0"
);

console.log(
    "Streak:",
    localStorage.getItem("streak") || "0"
);

console.log(
    "===================================="
);