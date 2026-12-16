/**
 * ====================================================================
 * CLOUD & DEVOPS ENGINEERING - MONTHLY ASSESSMENT CONTROLLER
 * Handles 12 Benchmark Exams, 35-min Timer, 50-Q Matrix & Analytics
 * ====================================================================
 */

(function () {
    'use strict';

    let currentMonth = 1;
    let currentQuestions = [];
    let currentQuestionIndex = 0;
    let userAnswers = {}; // { qIndex: selectedOptionIndex }
    let timerInterval = null;
    let secondsLeft = 35 * 60; // 35 minutes

    document.addEventListener('DOMContentLoaded', () => {
        renderMonthsGrid();
        checkUrlParams();
    });

    function checkUrlParams() {
        const urlParams = new URLSearchParams(window.location.search);
        const m = parseInt(urlParams.get('month'));
        if (m && m >= 1 && m <= 12) {
            startMonthExam(m);
        }
    }

    // Render Month Selection Cards
    window.renderMonthsGrid = function () {
        const container = document.getElementById('monthsGridContainer');
        if (!container || !window.CLOUD_MONTHLY_TEST_DATA) return;

        const months = window.CLOUD_MONTHLY_TEST_DATA.months;
        const savedScores = JSON.parse(localStorage.getItem('devops_monthly_scores') || '{}');

        container.innerHTML = months.map(m => {
            const scoreData = savedScores[m.month];
            const isCompleted = !!scoreData;
            const scoreDisplay = isCompleted ? `${scoreData.score}/50 (${scoreData.accuracy}%)` : 'Not Attempted';
            const badgeClass = isCompleted ? 'style="background: rgba(16,185,129,0.2); color: #10b981; border-color: rgba(16,185,129,0.4);"' : '';

            return `
                <div class="month-select-card" onclick="startMonthExam(${m.month})">
                    <div>
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                            <span class="month-badge" ${badgeClass}>Month ${m.month}</span>
                            <span style="font-size: 11.5px; color: ${isCompleted ? '#10b981' : 'var(--text-dim)'}; font-weight: 600;">
                                <i class="${isCompleted ? 'fa-solid fa-circle-check' : 'fa-regular fa-clock'}"></i> ${scoreDisplay}
                            </span>
                        </div>
                        <h3 style="font-size: 17px; font-weight: 700; color: #fff; margin-bottom: 8px;">
                            ${m.title}
                        </h3>
                        <p style="font-size: 12.5px; color: var(--text-dim); margin-bottom: 16px; line-height: 1.5;">
                            ${m.subtitle}
                        </p>
                        <ul class="month-topic-list">
                            ${m.topics.map(t => `<li><i class="fa-solid fa-chevron-right"></i> ${t}</li>`).join('')}
                        </ul>
                    </div>

                    <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid rgba(255,255,255,0.08); padding-top: 14px; margin-top: 8px;">
                        <span style="font-size: 12px; color: var(--text-dim);">
                            <i class="fa-solid fa-clipboard-question" style="color: var(--cyan);"></i> 50 Questions · 35 Mins
                        </span>
                        <div style="padding: 6px 14px; border-radius: 20px; background: rgba(0,217,255,0.12); color: var(--cyan); border: 1px solid rgba(0,217,255,0.3); font-size: 12px; font-weight: 700; display: flex; align-items: center; gap: 6px;">
                            <span>${isCompleted ? 'Retake' : 'Start Exam'}</span>
                            <i class="fa-solid fa-arrow-right"></i>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    };

    // Start Exam for Selected Month
    window.startMonthExam = function (monthNum) {
        currentMonth = monthNum;
        currentQuestions = window.CLOUD_MONTHLY_TEST_DATA.getMonthQuestions(monthNum);
        currentQuestionIndex = 0;
        userAnswers = {};
        secondsLeft = 35 * 60;

        const monthData = window.CLOUD_MONTHLY_TEST_DATA.months.find(m => m.month === monthNum);

        document.getElementById('examMonthBadge').textContent = `Month ${monthNum}`;
        document.getElementById('examTitle').textContent = monthData ? monthData.title : `Month ${monthNum} Assessment`;
        document.getElementById('totalQuestionsNum').textContent = currentQuestions.length;

        // Toggle Views
        document.getElementById('monthSelection').style.display = 'none';
        document.getElementById('heroBanner').style.display = 'none';
        document.getElementById('resultCard').style.display = 'none';
        document.getElementById('testSection').style.display = 'block';

        startTimer();
        renderQuestionNavGrid();
        renderCurrentQuestion();
    };

    // Countdown Timer (35:00)
    function startTimer() {
        clearInterval(timerInterval);
        updateTimerDisplay();

        timerInterval = setInterval(() => {
            secondsLeft--;
            updateTimerDisplay();

            if (secondsLeft <= 0) {
                clearInterval(timerInterval);
                alert("Time is up! Your monthly assessment will be submitted automatically.");
                submitMonthlyAssessment();
            }
        }, 1000);
    }

    function updateTimerDisplay() {
        const timerElem = document.getElementById('examTimer');
        if (!timerElem) return;

        const mins = Math.floor(secondsLeft / 60);
        const secs = secondsLeft % 60;
        timerElem.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    // Render Question Navigator (50 chips)
    function renderQuestionNavGrid() {
        const grid = document.getElementById('questionNavGrid');
        if (!grid) return;

        grid.innerHTML = currentQuestions.map((q, idx) => {
            const isAnswered = userAnswers[idx] !== undefined;
            const isCurrent = idx === currentQuestionIndex;
            let cls = 'q-nav-cell';
            if (isCurrent) cls += ' current';
            else if (isAnswered) cls += ' answered';

            return `
                <div class="${cls}" onclick="jumpToQuestion(${idx})" title="Question ${idx + 1}">
                    ${idx + 1}
                </div>
            `;
        }).join('');

        const answeredCount = Object.keys(userAnswers).length;
        document.getElementById('answeredCountLabel').textContent = `${answeredCount} / ${currentQuestions.length} Answered`;
    }

    // Render Current Question Card
    function renderCurrentQuestion() {
        const q = currentQuestions[currentQuestionIndex];
        if (!q) return;

        document.getElementById('currentQuestionNum').textContent = currentQuestionIndex + 1;
        document.getElementById('qDisplayIndex').textContent = currentQuestionIndex + 1;
        document.getElementById('questionText').textContent = q.question;

        // Progress bar percentage
        const progressPct = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;
        document.getElementById('examProgressBar').style.width = `${progressPct}%`;

        // Render Options
        const container = document.getElementById('optionsContainer');
        const selectedOpt = userAnswers[currentQuestionIndex];
        const optionKeys = ['A', 'B', 'C', 'D'];

        container.innerHTML = q.options.map((optText, optIdx) => {
            const isSelected = selectedOpt === optIdx;
            return `
                <div class="question-option-item ${isSelected ? 'selected' : ''}" onclick="selectMonthlyOption(${optIdx})">
                    <span class="option-key-badge">${optionKeys[optIdx]}</span>
                    <span>${optText}</span>
                </div>
            `;
        }).join('');

        // Navigation button visibility
        document.getElementById('prevBtn').style.visibility = currentQuestionIndex === 0 ? 'hidden' : 'visible';
        const isLast = currentQuestionIndex === currentQuestions.length - 1;
        document.getElementById('nextBtn').style.display = isLast ? 'none' : 'inline-flex';
        document.getElementById('submitExamBtn').style.display = isLast ? 'inline-flex' : 'none';

        renderQuestionNavGrid();
    }

    window.selectMonthlyOption = function (optIdx) {
        userAnswers[currentQuestionIndex] = optIdx;
        renderCurrentQuestion();
    };

    window.navigateQuestion = function (step) {
        const newIndex = currentQuestionIndex + step;
        if (newIndex >= 0 && newIndex < currentQuestions.length) {
            currentQuestionIndex = newIndex;
            renderCurrentQuestion();
        }
    };

    window.jumpToQuestion = function (idx) {
        currentQuestionIndex = idx;
        renderCurrentQuestion();
    };

    // Submit Assessment
    window.submitMonthlyAssessment = function () {
        const answeredCount = Object.keys(userAnswers).length;
        const total = currentQuestions.length;

        if (answeredCount < total) {
            const proceed = confirm(`You have answered ${answeredCount} of ${total} questions. Are you sure you want to submit?`);
            if (!proceed) return;
        }

        clearInterval(timerInterval);

        // Calculate Score
        let correctCount = 0;
        const reviewList = [];

        currentQuestions.forEach((q, idx) => {
            const userPick = userAnswers[idx];
            const isCorrect = userPick === q.correct;
            if (isCorrect) correctCount++;

            reviewList.push({
                index: idx + 1,
                question: q.question,
                userPick: userPick !== undefined ? q.options[userPick] : "Not Answered",
                correctAnswer: q.options[q.correct],
                explanation: q.explanation,
                isCorrect: isCorrect
            });
        });

        const accuracy = Math.round((correctCount / total) * 100);
        const baseXP = correctCount * 10;
        const bonusXP = accuracy >= 80 ? 500 : (accuracy >= 60 ? 250 : 50);
        const totalXP = baseXP + bonusXP;

        // Save progress to LocalStorage
        const savedScores = JSON.parse(localStorage.getItem('devops_monthly_scores') || '{}');
        savedScores[currentMonth] = {
            score: correctCount,
            total: total,
            accuracy: accuracy,
            xp: totalXP,
            timestamp: new Date().toISOString()
        };
        localStorage.setItem('devops_monthly_scores', JSON.stringify(savedScores));

        // Display Results
        document.getElementById('testSection').style.display = 'none';
        document.getElementById('resultCard').style.display = 'block';

        document.getElementById('scoreDisplay').textContent = `${correctCount} / ${total}`;
        document.getElementById('accuracyDisplay').textContent = `${accuracy}%`;
        document.getElementById('xpEarnedDisplay').textContent = `+${totalXP} XP`;

        const heading = document.getElementById('resultStatusHeading');
        const feedback = document.getElementById('resultFeedbackText');

        if (accuracy >= 80) {
            heading.textContent = "🏆 Outstanding Mastery!";
            feedback.textContent = `Exceptional performance in Month ${currentMonth}! You demonstrated senior-level Cloud & DevOps troubleshooting skills.`;
        } else if (accuracy >= 60) {
            heading.textContent = "🎯 Assessment Passed!";
            feedback.textContent = `Solid understanding of Month ${currentMonth} topics. Review the explanations below to strengthen edge-case concepts.`;
        } else {
            heading.textContent = "📚 Review & Strengthen";
            feedback.textContent = `You scored ${accuracy}%. Cloud & DevOps concepts require hands-on practice. Review each question below and retake the assessment.`;
        }

        // Render Review Accordion
        renderReviewList(reviewList);
    };

    function renderReviewList(reviews) {
        const container = document.getElementById('reviewContainer');
        if (!container) return;

        container.innerHTML = `
            <div style="background: rgba(14, 25, 54, 0.85); border: 1px solid var(--border-cloud); border-radius: 14px; padding: 20px;">
                <h3 style="font-size: 16px; font-weight: 700; color: #fff; margin-bottom: 14px;">
                    <i class="fa-solid fa-list-check" style="color: var(--cyan);"></i> Question-by-Question Review &amp; Explanations
                </h3>
                <div style="display: flex; flex-direction: column; gap: 14px;">
                    ${reviews.map(r => `
                        <div style="padding: 14px; border-radius: 10px; background: rgba(255,255,255,0.02); border-left: 4px solid ${r.isCorrect ? '#10b981' : '#ef4444'};">
                            <div style="display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 4px;">
                                <strong style="color: #fff;">Q${r.index}: ${r.question}</strong>
                                <span style="color: ${r.isCorrect ? '#10b981' : '#ef4444'}; font-weight: 700;">
                                    ${r.isCorrect ? '<i class="fa-solid fa-check"></i> Correct' : '<i class="fa-solid fa-xmark"></i> Incorrect'}
                                </span>
                            </div>
                            <div style="font-size: 12px; color: var(--text-dim); margin-top: 6px;">
                                <div>Your answer: <span style="color: ${r.isCorrect ? '#10b981' : '#f87171'}; font-weight: 600;">${r.userPick}</span></div>
                                ${!r.isCorrect ? `<div>Correct answer: <span style="color: #34d399; font-weight: 600;">${r.correctAnswer}</span></div>` : ''}
                            </div>
                            <div style="margin-top: 8px; font-size: 12px; color: #cbd5e1; background: rgba(0,0,0,0.25); padding: 8px 12px; border-radius: 6px;">
                                <i class="fa-solid fa-lightbulb" style="color: #fbbf24; margin-right: 4px;"></i> <strong>Engineering Rationale:</strong> ${r.explanation}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    window.retakeCurrentMonth = function () {
        startMonthExam(currentMonth);
    };

    window.exitToMonthSelection = function () {
        clearInterval(timerInterval);
        document.getElementById('testSection').style.display = 'none';
        document.getElementById('resultCard').style.display = 'none';
        document.getElementById('heroBanner').style.display = 'block';
        document.getElementById('monthSelection').style.display = 'block';
        renderMonthsGrid();
    };

})();
