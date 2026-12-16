/**
 * =========================================================
 * DATA SCIENCE PLACEMENT APTITUDE ARENA JS
 * Handles Quantitative, Logical, and Data Interpretation practice
 * =========================================================
 */

let activeCategory = 'all';

document.addEventListener("DOMContentLoaded", () => {
    renderAptitudeQuestions();
});

function renderAptitudeQuestions() {
    const container = document.getElementById("aptitudeQuestionsList");
    if (!container || !window.DATA_SCIENCE_MASTER || !window.DATA_SCIENCE_MASTER.aptitudeQuestions) return;

    const questions = window.DATA_SCIENCE_MASTER.aptitudeQuestions;
    const letters = ['A', 'B', 'C', 'D'];

    container.innerHTML = questions.map((q, idx) => {
        return `
            <div class="aptitude-card" data-cat="${q.category}" data-text="${(q.question + ' ' + q.category).toLowerCase()}" id="aptCard_${idx}">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                    <span class="level-badge badge-beginner">${q.category}</span>
                    <span style="font-size: 12px; color: var(--text-dim);">Question ${idx + 1} of ${questions.length}</span>
                </div>

                <h3 style="font-size: 16px; color: #fff; font-weight: 600; line-height: 1.6; margin-bottom: 18px;">
                    ${q.question}
                </h3>

                <div class="options-group" id="optGroup_${idx}">
                    ${q.options.map((opt, oIdx) => `
                        <div class="question-option-card" onclick="checkAptitudeAnswer(${idx}, ${oIdx})">
                            <div class="opt-letter">${letters[oIdx]}</div>
                            <span>${opt}</span>
                        </div>
                    `).join('')}
                </div>

                <div style="margin-top: 14px; display: flex; justify-content: space-between; align-items: center;">
                    <button onclick="toggleAptSolution(${idx})" style="background: rgba(0, 217, 255, 0.12); border: 1px solid rgba(0, 217, 255, 0.25); color: var(--cyan); padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: 600; cursor: pointer;">
                        <i class="fa-solid fa-lightbulb"></i> View Step-by-Step Solution
                    </button>
                    <span id="aptFeedback_${idx}" style="font-size: 13px; font-weight: 700;"></span>
                </div>

                <div class="apt-solution-box" id="aptSolBox_${idx}">
                    <strong style="color: var(--emerald); font-size: 14px; display: block; margin-bottom: 4px;">
                        <i class="fa-solid fa-check"></i> Step-by-Step Method:
                    </strong>
                    <p style="font-size: 13.5px; color: var(--text-light); line-height: 1.6;">
                        ${q.solution}
                    </p>
                    <div class="formula-badge">
                        <i class="fa-solid fa-square-root-variable"></i> ${q.formula}
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function checkAptitudeAnswer(qIdx, selectedOptIdx) {
    const q = window.DATA_SCIENCE_MASTER.aptitudeQuestions[qIdx];
    const optCards = document.querySelectorAll(`#optGroup_${qIdx} .question-option-card`);
    const feedback = document.getElementById(`aptFeedback_${qIdx}`);
    const solBox = document.getElementById(`aptSolBox_${qIdx}`);

    optCards.forEach((c, idx) => {
        c.style.pointerEvents = 'none'; // Lock options
        if (idx === q.answer) {
            c.style.background = "rgba(0, 245, 160, 0.2)";
            c.style.borderColor = "var(--emerald)";
        }
        if (idx === selectedOptIdx && idx !== q.answer) {
            c.style.background = "rgba(239, 68, 68, 0.2)";
            c.style.borderColor = "#ef4444";
        }
    });

    if (selectedOptIdx === q.answer) {
        feedback.innerHTML = `<span style="color: var(--emerald);"><i class="fa-solid fa-circle-check"></i> Correct (+15 XP)</span>`;
        // Award XP
        let currentXP = parseInt(localStorage.getItem("datascience_xp") || "1450", 10);
        currentXP += 15;
        localStorage.setItem("datascience_xp", currentXP.toString());
    } else {
        feedback.innerHTML = `<span style="color: #f87171;"><i class="fa-solid fa-circle-xmark"></i> Incorrect</span>`;
    }

    solBox.style.display = "block";
}

function toggleAptSolution(idx) {
    const box = document.getElementById(`aptSolBox_${idx}`);
    if (box.style.display === "block") {
        box.style.display = "none";
    } else {
        box.style.display = "block";
    }
}

function filterAptitude(btn, cat) {
    document.querySelectorAll(".resource-tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = cat;
    searchAptitude();
}

function searchAptitude() {
    const search = document.getElementById("aptitudeSearchInput").value.toLowerCase();
    const cards = document.querySelectorAll(".aptitude-card");

    cards.forEach(card => {
        const cat = card.dataset.cat;
        const text = card.dataset.text;

        const matchCat = activeCategory === 'all' || cat === activeCategory;
        const matchSearch = text.includes(search);

        if (matchCat && matchSearch) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

function openFormulaModal() {
    const modal = document.getElementById("formulaModalOverlay");
    if (modal) modal.classList.add("open");
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.remove("open");
}

function closeModalOnBackdrop(event, id) {
    if (event.target.id === id) closeModal(id);
}
