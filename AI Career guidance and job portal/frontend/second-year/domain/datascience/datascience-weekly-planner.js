/**
 * =========================================================
 * 52-WEEK DATA SCIENCE LEARNING PLANNER JS
 * =========================================================
 */

let activePhase = 'all';

document.addEventListener("DOMContentLoaded", () => {
    renderPlannerWeeks();
    updatePlannerStats();
});

function renderPlannerWeeks() {
    const container = document.getElementById("plannerWeeksContainer");
    if (!container || !window.DATA_SCIENCE_MASTER || !window.DATA_SCIENCE_MASTER.curriculum) return;

    const weeks = window.DATA_SCIENCE_MASTER.curriculum;
    const completedWeeks = JSON.parse(localStorage.getItem("datascience_completed_weeks") || "[]");

    container.innerHTML = weeks.map(w => {
        const isDone = completedWeeks.includes(w.week);

        return `
            <div class="planner-week-card ${isDone ? 'completed' : ''}" data-phase="${w.phase}" data-text="${(w.title + ' ' + w.description + ' ' + w.category).toLowerCase()}" id="weekCard_${w.week}">
                <div class="planner-card-top">
                    <div class="planner-badges-wrap">
                        <span class="week-number-pill">Week ${w.week}</span>
                        <span class="planner-phase-pill phase-${w.phase}">Phase ${w.phase}: ${w.phaseName}</span>
                    </div>
                    <button onclick="toggleWeekDone(${w.week}, this)" style="background: ${isDone ? 'rgba(0, 245, 160, 0.2)' : 'rgba(255, 255, 255, 0.06)'}; border: 1px solid ${isDone ? 'var(--emerald)' : 'rgba(56, 189, 248, 0.25)'}; color: ${isDone ? 'var(--emerald)' : 'var(--text-sub)'}; padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: 700; cursor: pointer; white-space: nowrap;">
                        <i class="${isDone ? 'fa-solid fa-circle-check' : 'fa-regular fa-circle'}"></i> ${isDone ? 'Completed' : 'Mark as Done'}
                    </button>
                </div>

                <div>
                    <h3 style="font-size: 18px; color: #fff; font-weight: 700; margin-bottom: 6px; font-family: 'Outfit', sans-serif;">
                        ${w.title}
                    </h3>
                    <p style="font-size: 14px; color: var(--text-sub); line-height: 1.5;">
                        ${w.description}
                    </p>
                </div>

                <ul class="week-checklist">
                    ${w.topics.map(t => `
                        <li class="checklist-item">
                            <i class="fa-solid fa-check-double"></i>
                            <span>${t}</span>
                        </li>
                    `).join('')}
                </ul>

                <div style="background: rgba(5, 10, 22, 0.72); border-radius: 10px; padding: 12px; border-left: 3px solid var(--cyan); font-size: 13px; color: var(--text-light);">
                    <strong style="color: var(--cyan);">Interview Takeaway:</strong> ${w.interviewTakeaway}
                </div>

                <div class="planner-actions-row">
                    <a href="${w.officialDocUrl}" target="_blank" rel="noopener noreferrer" style="background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(56, 189, 248, 0.24); color: var(--text-sub); padding: 7px 14px; border-radius: 20px; font-size: 12.5px; text-decoration: none; display: inline-flex; align-items: center; gap: 6px;">
                        <i class="fa-solid fa-book"></i> Read Documentation
                    </a>
                    <button onclick="window.location.href='datascience-weekly-test.html?week=${w.week}'" style="background: var(--gradient-emerald); border: none; color: #060b18; padding: 7px 18px; border-radius: 20px; font-size: 12.5px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;">
                        <i class="fa-solid fa-clipboard-check"></i> Take Assessment (30 Qs)
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function toggleWeekDone(wk, btn) {
    let completedWeeks = JSON.parse(localStorage.getItem("datascience_completed_weeks") || "[]");
    const card = document.getElementById(`weekCard_${wk}`);

    if (completedWeeks.includes(wk)) {
        completedWeeks = completedWeeks.filter(w => w !== wk);
        btn.innerHTML = `<i class="fa-regular fa-circle"></i> Mark as Done`;
        btn.style.background = 'rgba(255, 255, 255, 0.05)';
        btn.style.borderColor = 'rgba(255, 255, 255, 0.15)';
        btn.style.color = 'var(--text-dim)';
        if (card) card.classList.remove('completed');
        showToast(`Week ${wk} unmarked.`);
    } else {
        completedWeeks.push(wk);
        btn.innerHTML = `<i class="fa-solid fa-circle-check"></i> Completed`;
        btn.style.background = 'rgba(0, 245, 160, 0.2)';
        btn.style.borderColor = 'var(--emerald)';
        btn.style.color = 'var(--emerald)';
        if (card) card.classList.add('completed');
        showToast(`Week ${wk} marked as completed! (+30 XP)`);

        let currentXP = parseInt(localStorage.getItem("datascience_xp") || "1450", 10);
        currentXP += 30;
        localStorage.setItem("datascience_xp", currentXP.toString());
    }

    localStorage.setItem("datascience_completed_weeks", JSON.stringify(completedWeeks));
    updatePlannerStats();
}

function updatePlannerStats() {
    const completedWeeks = JSON.parse(localStorage.getItem("datascience_completed_weeks") || "[]");
    const el = document.getElementById("plannerCompletedCount");
    if (el) el.textContent = completedWeeks.length.toString();
}

function filterPlanner(btn, phase) {
    document.querySelectorAll(".resource-tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activePhase = phase;
    searchPlanner();
}

function searchPlanner() {
    const search = document.getElementById("plannerSearchInput").value.toLowerCase();
    const cards = document.querySelectorAll(".planner-week-card");

    cards.forEach(card => {
        const phase = card.dataset.phase;
        const text = card.dataset.text;

        const matchPhase = activePhase === 'all' || phase == activePhase;
        const matchSearch = text.includes(search);

        if (matchPhase && matchSearch) {
            card.style.display = "flex";
        } else {
            card.style.display = "none";
        }
    });
}

function showToast(msg) {
    const toast = document.getElementById("toastNotice");
    const m = document.getElementById("toastNoticeMsg");
    if (!toast || !m) return;
    m.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2800);
}
