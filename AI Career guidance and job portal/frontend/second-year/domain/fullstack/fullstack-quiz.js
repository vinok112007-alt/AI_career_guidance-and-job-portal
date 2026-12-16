(() => {
    const data = window.FullstackTestData;
    const mode = document.body.dataset.quizMode;
    const isMonthly = mode === "monthly";
    const selection = document.getElementById(isMonthly ? "monthSelection" : "weekSelection");
    const selectionGrid = document.getElementById(isMonthly ? "monthsGrid" : "weeksGrid");
    const testSection = document.getElementById("testSection");
    const testHeader = document.getElementById("testHeader");
    const questionCard = document.getElementById("questionCard");
    const progressContainer = document.getElementById("progressContainer");
    const resultCard = document.getElementById("resultCard");
    const timer = document.getElementById("timeLeft");

    let selectedTest = 1;
    let currentIndex = 0;
    let questions = [];
    let answers = [];
    let timerId = null;
    let remainingSeconds = 0;

    function shuffle(items) {
        const shuffled = [...items];
        for (let index = shuffled.length - 1; index > 0; index--) {
            const swapIndex = Math.floor(Math.random() * (index + 1));
            [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
        }
        return shuffled;
    }

    function makeQuestion(q, options, answerText) {
        const distractors = shuffle(options.filter((option) => option !== answerText)).slice(0, 3);
        const shuffledOptions = shuffle([answerText, ...distractors]);
        return { q, options: shuffledOptions, answer: shuffledOptions.indexOf(answerText) };
    }

    function makeModuleQuestions(moduleName) {
        const facts = data.modules[moduleName];
        const terms = facts.map(([term]) => term);
        const definitions = facts.map(([, definition]) => definition);
        const useCases = facts.map(([, , useCase]) => useCase);
        const generated = [];

        facts.forEach(([term, definition, useCase]) => {
            generated.push(makeQuestion(`Which Full Stack concept matches this description: ${definition}?`, terms, term));
            generated.push(makeQuestion(`Which concept is best suited to this task: ${useCase}?`, terms, term));
            generated.push(makeQuestion(`What is the main purpose of ${term}?`, definitions, definition));
            generated.push(makeQuestion(`Which task is a good fit for ${term}?`, useCases, useCase));
        });

        return generated;
    }

    function getWeekQuestions(week) {
        return shuffle(makeModuleQuestions(data.weekModules[week - 1])).slice(0, 20);
    }

    function getMonthQuestions(month) {
        const pool = data.monthPlan[month - 1].modules.flatMap(makeModuleQuestions);
        return shuffle(pool).slice(0, 50);
    }

    function createSelectionCards() {
        const count = isMonthly ? data.monthPlan.length : data.weekTopics.length;
        selectionGrid.innerHTML = "";

        for (let number = 1; number <= count; number++) {
            const title = isMonthly ? data.monthPlan[number - 1].title : data.weekTopics[number - 1];
            const questionCount = isMonthly ? 50 : 20;
            const card = document.createElement("article");
            card.className = "week-card";
            card.innerHTML = `
                <div class="week-number">${isMonthly ? "MONTH" : "WEEK"} ${number}</div>
                <h3></h3>
                <p>${questionCount} questions${isMonthly ? " · 35 min" : " · Topic practice"}</p>
                <button class="start-test-btn" type="button" aria-label="Start ${isMonthly ? "month" : "week"} ${number} test">
                    <i class="fa-solid fa-play" aria-hidden="true"></i> Start Test
                </button>
                <span class="saved-score" aria-live="polite"></span>
            `;
            card.querySelector("h3").textContent = title;
            const savedScore = localStorage.getItem(`${isMonthly ? "fullstackTestMonth" : "fullstackTestWeek"}${number}`);
            if (savedScore !== null) {
                card.querySelector(".saved-score").textContent = `Best attempt: ${savedScore}/${questionCount}`;
            }
            card.querySelector("button").addEventListener("click", () => startTest(number));
            selectionGrid.appendChild(card);
        }
    }

    function startTest(number) {
        selectedTest = number;
        currentIndex = 0;
        questions = isMonthly ? getMonthQuestions(number) : getWeekQuestions(number);
        answers = new Array(questions.length).fill(null);
        selection.classList.add("hidden");
        testSection.classList.remove("hidden");
        resultCard.classList.add("hidden");
        testHeader.classList.remove("hidden");
        progressContainer.classList.remove("hidden");
        questionCard.classList.remove("hidden");
        document.getElementById("testWeek").textContent = `${isMonthly ? "Month" : "Week"} ${number}`;
        document.getElementById("testTitle").textContent = isMonthly
            ? `${data.monthPlan[number - 1].title} Assessment`
            : `${data.weekTopics[number - 1]} Test`;
        document.getElementById("totalQuestions").textContent = questions.length;
        if (timer) startTimer();
        renderQuestion();
        testSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function renderQuestion() {
        const question = questions[currentIndex];
        const number = currentIndex + 1;
        document.getElementById("currentQuestion").textContent = number;
        document.getElementById("questionNumber").textContent = number;
        document.getElementById("questionText").textContent = question.q;
        document.getElementById("progressBar").style.width = `${(number / questions.length) * 100}%`;
        document.getElementById("answerStatus").textContent = answers[currentIndex] === null
            ? "Choose an answer to continue."
            : "Answer saved. You can change it before submitting.";

        const optionsContainer = document.getElementById("optionsContainer");
        optionsContainer.replaceChildren();
        question.options.forEach((option, optionIndex) => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "option";
            button.classList.toggle("selected", answers[currentIndex] === optionIndex);
            button.setAttribute("aria-pressed", String(answers[currentIndex] === optionIndex));
            const letter = document.createElement("span");
            letter.className = "option-letter";
            letter.textContent = String.fromCharCode(65 + optionIndex);
            const text = document.createElement("span");
            text.className = "option-text";
            text.textContent = option;
            button.append(letter, text);
            button.addEventListener("click", () => {
                answers[currentIndex] = optionIndex;
                renderQuestion();
            });
            optionsContainer.appendChild(button);
        });
        updateButtons();
    }

    function updateButtons() {
        document.getElementById("previousBtn").disabled = currentIndex === 0;
        document.getElementById("previousBtn").style.opacity = currentIndex === 0 ? "0.45" : "1";
        document.getElementById("nextBtn").classList.toggle("hidden", currentIndex === questions.length - 1);
        document.getElementById("submitTest").classList.toggle("hidden", currentIndex !== questions.length - 1);
    }

    function moveQuestion(direction) {
        if (direction > 0 && answers[currentIndex] === null) {
            document.getElementById("answerStatus").textContent = "Select one answer before moving to the next question.";
            return;
        }
        currentIndex = Math.max(0, Math.min(questions.length - 1, currentIndex + direction));
        renderQuestion();
    }

    function finishTest(force = false) {
        if (!force && answers.some((answer) => answer === null)) {
            const unanswered = answers.filter((answer) => answer === null).length;
            document.getElementById("answerStatus").textContent = `Answer all questions before submitting. ${unanswered} remaining.`;
            return;
        }
        clearInterval(timerId);
        timerId = null;
        const finalScore = questions.reduce((total, question, index) => total + (answers[index] === question.answer ? 1 : 0), 0);
        const total = questions.length;
        const percentage = Math.round((finalScore / total) * 100);
        const label = isMonthly ? `Month ${selectedTest}` : `Week ${selectedTest}`;
        document.getElementById("score").textContent = finalScore;
        document.getElementById("scoreTotal").textContent = total;
        document.getElementById("resultText").textContent = `${label}: ${finalScore} of ${total} correct (${percentage}%). ${percentage >= 80 ? "Excellent work!" : percentage >= 50 ? "Good progress. Review the topics you missed and try again." : "Keep practicing these Full Stack concepts and retake the test."}`;
        const scoreKey = `${isMonthly ? "fullstackTestMonth" : "fullstackTestWeek"}${selectedTest}`;
        const bestScore = Math.max(Number(localStorage.getItem(scoreKey)) || 0, finalScore);
        localStorage.setItem(scoreKey, String(bestScore));
        testHeader.classList.add("hidden");
        progressContainer.classList.add("hidden");
        questionCard.classList.add("hidden");
        resultCard.classList.remove("hidden");
        createSelectionCards();
    }

    function startTimer() {
        clearInterval(timerId);
        remainingSeconds = 35 * 60;
        updateTimer();
        timerId = setInterval(() => {
            remainingSeconds -= 1;
            updateTimer();
            if (remainingSeconds <= 0) finishTest(true);
        }, 1000);
    }

    function updateTimer() {
        const minutes = Math.floor(remainingSeconds / 60).toString().padStart(2, "0");
        const seconds = (remainingSeconds % 60).toString().padStart(2, "0");
        timer.textContent = `${minutes}:${seconds}`;
        timer.classList.toggle("timer-warning", remainingSeconds <= 5 * 60);
    }

    function backToSelection() {
        clearInterval(timerId);
        timerId = null;
        testSection.classList.add("hidden");
        selection.classList.remove("hidden");
        resultCard.classList.add("hidden");
        testHeader.classList.remove("hidden");
        progressContainer.classList.remove("hidden");
        questionCard.classList.remove("hidden");
    }

    document.getElementById("previousBtn").addEventListener("click", () => moveQuestion(-1));
    document.getElementById("nextBtn").addEventListener("click", () => moveQuestion(1));
    document.getElementById("submitTest").addEventListener("click", () => finishTest());
    document.getElementById("backButton").addEventListener("click", backToSelection);
    document.getElementById("retakeBtn").addEventListener("click", () => startTest(selectedTest));
    document.getElementById("backResultBtn").addEventListener("click", backToSelection);
    document.addEventListener("keydown", (event) => {
        if (testSection.classList.contains("hidden") || !resultCard.classList.contains("hidden")) return;
        if (event.key === "ArrowRight") moveQuestion(1);
        if (event.key === "ArrowLeft") moveQuestion(-1);
        if (/^[1-4]$/.test(event.key)) {
            const option = document.querySelectorAll("#optionsContainer .option")[Number(event.key) - 1];
            option?.click();
        }
    });

    createSelectionCards();
})();
