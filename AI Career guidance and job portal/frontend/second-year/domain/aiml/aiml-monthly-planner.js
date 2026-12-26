/* =========================================================
   AIML MONTHLY PLANNER CONTROLLER (aiml-monthly-planner.js)
   Synchronized with shared MySQL database planner tasks
   ========================================================= */

const _VP_API_ORIGIN = window.location.port === "8000" ? window.location.origin : (["127.0.0.1", "localhost", ""].includes(window.location.hostname) ? "http://127.0.0.1:8000" : "https://ai-career-guidance-and-job-portal-1.onrender.com");
const API_BASE = `${_VP_API_ORIGIN}/api/aiml`;

let currentDate = new Date();
let currentYear = currentDate.getFullYear();
let currentMonth = currentDate.getMonth(); // 0-indexed
let monthTasks = [];

document.addEventListener("DOMContentLoaded", async () => {
    await loadMonthTasks();
});

async function loadMonthTasks() {
    const monthStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}`;

    try {
        const token = localStorage.getItem("access_token");
        const headers = { "Content-Type": "application/json" };
        if (token) headers["Authorization"] = `Bearer ${token}`;

        const res = await fetch(`${API_BASE}/planner/tasks?month=${monthStr}`, { headers });
        if (res.ok) {
            const data = await res.json();
            monthTasks = data.tasks || [];
            renderCalendar();
            return;
        }
    } catch (e) {
        console.warn("Backend monthly task fetch offline, using local store.", e);
    }

    // LocalStorage fallback
    const local = localStorage.getItem("aimlPlannerTasks");
    const all = local ? JSON.parse(local) : [];
    monthTasks = all.filter(t => t.target_date && t.target_date.startsWith(monthStr));
    renderCalendar();
}

function renderCalendar() {
    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    document.getElementById("currentMonthTitle").textContent = `${monthNames[currentMonth]} ${currentYear}`;

    // Stats
    const completed = monthTasks.filter(t => t.status === "completed").length;
    const total = monthTasks.length;
    const completedMinutes = monthTasks
        .filter(t => t.status === "completed")
        .reduce((sum, t) => sum + (t.actual_minutes || t.planned_minutes || 0), 0);

    document.getElementById("monthTasksCompleted").textContent = completed;
    document.getElementById("monthTotalTasks").textContent = total;
    document.getElementById("monthRecordedHours").textContent = `${(completedMinutes / 60).toFixed(1)} hrs`;

    // Calendar matrix
    const grid = document.getElementById("calendarDaysGrid");
    grid.innerHTML = "";

    const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    const today = new Date();
    const isCurrentMonth = (today.getFullYear() === currentYear && today.getMonth() === currentMonth);
    const todayDateNum = today.getDate();

    // Empty cells before first day
    for (let i = 0; i < firstDayIndex; i++) {
        const emptyCell = document.createElement("div");
        emptyCell.className = "calendar-cell empty";
        grid.appendChild(emptyCell);
    }

    // Days in current month
    for (let d = 1; d <= daysInMonth; d++) {
        const cell = document.createElement("div");
        const isToday = isCurrentMonth && (d === todayDateNum);
        cell.className = `calendar-cell ${isToday ? 'today' : ''}`;

        const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const dayTasks = monthTasks.filter(t => t.target_date === dateStr);

        cell.onclick = () => {
            window.location.href = `aiml-weekly-planner.html`;
        };

        cell.innerHTML = `
            <div class="cell-date">${d}</div>
            <div class="cell-tasks">
                ${dayTasks.slice(0, 3).map(t => `
                    <div class="cell-task-pill ${t.status === 'completed' ? 'completed' : ''}" title="${t.title}">
                        ${t.title}
                    </div>
                `).join("")}
                ${dayTasks.length > 3 ? `<div style="font-size:9px; color:var(--cyan);">+${dayTasks.length - 3} more</div>` : ''}
            </div>
        `;

        grid.appendChild(cell);
    }
}

function navigateMonth(delta) {
    currentMonth += delta;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    } else if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    loadMonthTasks();
}
