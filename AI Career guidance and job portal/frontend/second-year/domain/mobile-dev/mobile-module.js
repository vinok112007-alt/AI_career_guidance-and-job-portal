/* =====================================================
   MOBILE CORE MODULES SHARED JS
   Interactive Checklist, Quiz Evaluator, FAQ Accordion
====================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const moduleId = document.body.dataset.moduleId || "mobile_module_default";
    const storageKey = `progress_${moduleId}`;

    // Elements
    const progressBar = document.getElementById("moduleProgressBar");
    const progressPct = document.getElementById("moduleProgressPct");
    const checkItems = document.querySelectorAll(".check-item");
    const quizWraps = document.querySelectorAll(".quiz-question-wrap");
    const faqItems = document.querySelectorAll(".faq-item");

    // 1. Load Saved Progress
    let savedData = { checks: [], quiz: [] };
    try {
        const raw = localStorage.getItem(storageKey);
        if (raw) savedData = JSON.parse(raw);
    } catch (e) {
        savedData = { checks: [], quiz: [] };
    }

    // Apply saved checklist items
    checkItems.forEach((item, index) => {
        if (savedData.checks && savedData.checks.includes(index)) {
            item.classList.add("checked");
        }

        item.addEventListener("click", () => {
            item.classList.toggle("checked");
            saveAndCalculateProgress();
        });
    });

    // 2. Calculate and Update Progress
    function saveAndCalculateProgress() {
        const checkedIndices = [];
        checkItems.forEach((item, index) => {
            if (item.classList.contains("checked")) {
                checkedIndices.push(index);
            }
        });

        const totalSteps = checkItems.length + quizWraps.length;
        const completedSteps = checkedIndices.length + (savedData.quiz ? savedData.quiz.length : 0);
        const pct = totalSteps > 0 ? Math.min(100, Math.round((completedSteps / totalSteps) * 100)) : 0;

        if (progressBar) progressBar.style.width = `${pct}%`;
        if (progressPct) progressPct.textContent = `${pct}%`;

        savedData.checks = checkedIndices;
        localStorage.setItem(storageKey, JSON.stringify(savedData));
    }

    saveAndCalculateProgress();

    // 3. Interactive Quiz Options
    quizWraps.forEach((wrap, qIdx) => {
        const options = wrap.querySelectorAll(".quiz-opt");
        const feedback = wrap.querySelector(".quiz-feedback");

        options.forEach((opt) => {
            opt.addEventListener("click", () => {
                // If already answered correctly, return
                if (wrap.dataset.answered === "true") return;

                const isCorrect = opt.dataset.correct === "true";
                options.forEach((o) => {
                    o.classList.remove("selected-correct", "selected-wrong");
                });

                if (isCorrect) {
                    opt.classList.add("selected-correct");
                    wrap.dataset.answered = "true";
                    if (feedback) {
                        feedback.style.display = "block";
                        feedback.style.background = "rgba(16, 185, 129, 0.15)";
                        feedback.style.color = "#34d399";
                        feedback.innerHTML = '<i class="fa-solid fa-circle-check"></i> Correct! ' + (opt.dataset.reason || "Great job!");
                    }

                    if (!savedData.quiz) savedData.quiz = [];
                    if (!savedData.quiz.includes(qIdx)) {
                        savedData.quiz.push(qIdx);
                        saveAndCalculateProgress();
                    }

                    // Check if all quiz questions answered
                    if (savedData.quiz.length === quizWraps.length && typeof confetti === "function") {
                        confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
                    }
                } else {
                    opt.classList.add("selected-wrong");
                    if (feedback) {
                        feedback.style.display = "block";
                        feedback.style.background = "rgba(244, 63, 94, 0.15)";
                        feedback.style.color = "#f43f5e";
                        feedback.innerHTML = '<i class="fa-solid fa-circle-xmark"></i> Not quite. Try analyzing the question again!';
                    }
                }
            });
        });
    });

    // 4. FAQ Accordion Toggle
    faqItems.forEach((faq) => {
        const question = faq.querySelector(".faq-question");
        if (question) {
            question.addEventListener("click", () => {
                faq.classList.toggle("open");
            });
        }
    });

    // 5. Code Copy Button Helpers
    document.querySelectorAll(".code-box").forEach((box) => {
        const header = box.querySelector(".code-box-header");
        const pre = box.querySelector("pre");
        if (header && pre) {
            const copyBtn = document.createElement("button");
            copyBtn.style.background = "transparent";
            copyBtn.style.border = "none";
            copyBtn.style.color = "var(--text-muted)";
            copyBtn.style.cursor = "pointer";
            copyBtn.style.fontSize = "0.75rem";
            copyBtn.innerHTML = '<i class="fa-solid fa-copy"></i> Copy';

            copyBtn.addEventListener("click", () => {
                navigator.clipboard.writeText(pre.innerText).then(() => {
                    copyBtn.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
                    setTimeout(() => {
                        copyBtn.innerHTML = '<i class="fa-solid fa-copy"></i> Copy';
                    }, 2000);
                });
            });

            header.appendChild(copyBtn);
        }
    });
});
