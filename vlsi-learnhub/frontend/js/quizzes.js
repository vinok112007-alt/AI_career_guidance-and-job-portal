(async function () {
  const { request, getToken, escapeHtml, showToast } = window.VLSI_API;
  const { refreshIcons } = window.VLSI_UI;

  let quizzes = [];
  let activeDiff = "All";
  let activeQuiz = null;
  let activeQuestions = [];
  let currentQIdx = 0;
  let userAnswers = {};
  let timerInterval = null;
  let secondsRemaining = 0;
  let totalTimeSeconds = 0;

  function renderQuizCards() {
    const mount = document.getElementById("quizzesGridMount");
    const filtered = quizzes.filter((q) => activeDiff === "All" || q.difficulty === activeDiff);
    if (!filtered.length) {
      mount.innerHTML = `<div class="state-box">No quizzes match "${escapeHtml(activeDiff)}".</div>`;
      return;
    }

    mount.innerHTML = filtered
      .map(
        (q) => `
      <article class="glass-card interactive" style="display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <span class="badge ${q.difficulty === "Easy" ? "badge-emerald" : q.difficulty === "Medium" ? "badge-amber" : "badge-rose"}">${escapeHtml(q.difficulty)}</span>
            <span class="badge badge-blue">${q.question_count} Questions • ${q.time_limit_minutes}m</span>
          </div>
          <h3 style="font-size:1.12rem;margin-bottom:8px;">${escapeHtml(q.title)}</h3>
          <p style="color:var(--text-muted);font-size:0.86rem;margin-bottom:14px;">${escapeHtml(q.description)}</p>
        </div>
        <div>
          ${
            q.best_percentage !== null && q.best_percentage !== undefined
              ? `<div style="font-size:0.82rem;color:#6ee7b7;margin-bottom:10px;">Best Score: <strong>${q.best_percentage}%</strong></div>`
              : ""
          }
          <button class="btn btn-neon btn-sm" style="width:100%;" data-start-quiz="${escapeHtml(q.slug)}">
            Start Timed Quiz →
          </button>
        </div>
      </article>`
      )
      .join("");

    mount.querySelectorAll("[data-start-quiz]").forEach((btn) => {
      btn.addEventListener("click", () => startQuiz(btn.dataset.startQuiz));
    });
  }

  async function loadHistory() {
    const mount = document.getElementById("quizHistoryMount");
    if (!getToken()) {
      mount.innerHTML = `<p style="color:var(--text-muted);">Log in to view your historical quiz attempts and accuracy trends. <a href="/login.html" style="color:var(--cyan);">Login →</a></p>`;
      return;
    }
    try {
      const res = await request("/quizzes/attempts/history");
      if (!res.attempts.length) {
        mount.innerHTML = `<div class="state-box" style="padding:16px;">No quiz attempts yet. Choose any assessment above to test your VLSI mastery!</div>`;
        return;
      }
      mount.innerHTML = res.attempts
        .map(
          (a) => `
        <div style="padding:10px 0;border-bottom:1px solid rgba(148,163,184,0.12);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
          <div>
            <strong>${escapeHtml(a.quiz_title)}</strong>
            <div style="font-size:0.8rem;color:var(--text-muted);">${escapeHtml(a.topic)} • Time: ${Math.floor(a.time_taken_seconds / 60)}m ${a.time_taken_seconds % 60}s</div>
          </div>
          <span class="badge ${a.percentage >= 75 ? "badge-emerald" : a.percentage >= 50 ? "badge-amber" : "badge-rose"}">${a.score}/${a.total_questions} (${a.percentage}%)</span>
        </div>`
        )
        .join("");
    } catch (err) {
      mount.innerHTML = `<div class="alert-banner alert-error">${escapeHtml(err.message)}</div>`;
    }
  }

  function updateTimerDisplay() {
    const mins = Math.floor(secondsRemaining / 60);
    const secs = secondsRemaining % 60;
    document.getElementById("quizTimerDisplay").textContent =
      `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function renderQuestion() {
    const q = activeQuestions[currentQIdx];
    const card = document.getElementById("activeQuestionCard");
    const chosen = userAnswers[String(q.id)];

    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;margin-bottom:12px;">
        <span class="badge badge-cyan">Question ${currentQIdx + 1} of ${activeQuestions.length}</span>
      </div>
      <h3 style="font-size:1.15rem;margin-bottom:18px;">${escapeHtml(q.question_text)}</h3>
      <div>
        ${(q.options || [])
          .map(
            (opt, oi) => `
          <button class="quiz-option-btn ${chosen === oi ? "selected" : ""}" data-opt-idx="${oi}">
            <span class="badge badge-blue">${String.fromCharCode(65 + oi)}</span>
            <span>${escapeHtml(opt)}</span>
          </button>`
          )
          .join("")}
      </div>
      <div style="display:flex;justify-content:space-between;margin-top:20px;">
        <button id="qPrevBtn" class="btn btn-ghost btn-sm" ${currentQIdx === 0 ? "disabled" : ""}>← Previous</button>
        <button id="qNextBtn" class="btn btn-outline btn-sm" ${currentQIdx >= activeQuestions.length - 1 ? "disabled" : ""}>Next Question →</button>
      </div>
    `;

    card.querySelectorAll("[data-opt-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        userAnswers[String(q.id)] = Number(btn.dataset.optIdx);
        renderQuestion();
        renderPalette();
      });
    });

    document.getElementById("qPrevBtn")?.addEventListener("click", () => {
      if (currentQIdx > 0) {
        currentQIdx -= 1;
        renderQuestion();
        renderPalette();
      }
    });
    document.getElementById("qNextBtn")?.addEventListener("click", () => {
      if (currentQIdx < activeQuestions.length - 1) {
        currentQIdx += 1;
        renderQuestion();
        renderPalette();
      }
    });
  }

  function renderPalette() {
    const pal = document.getElementById("quizPaletteGrid");
    pal.innerHTML = activeQuestions
      .map((q, idx) => {
        const isAns = userAnswers[String(q.id)] !== undefined;
        return `<button class="palette-btn ${isAns ? "answered" : ""} ${idx === currentQIdx ? "current" : ""}" data-pidx="${idx}">${idx + 1}</button>`;
      })
      .join("");
    pal.querySelectorAll("[data-pidx]").forEach((b) => {
      b.addEventListener("click", () => {
        currentQIdx = Number(b.dataset.pidx);
        renderQuestion();
        renderPalette();
      });
    });
  }

  async function startQuiz(slug) {
    if (!getToken()) {
      showToast("Please log in to take quizzes and save your score in MySQL.", "error");
      window.location.href = "/login.html";
      return;
    }

    try {
      const res = await request(`/quizzes/${encodeURIComponent(slug)}`);
      activeQuiz = res.quiz;
      activeQuestions = res.questions || [];
      currentQIdx = 0;
      userAnswers = {};
      totalTimeSeconds = (activeQuiz.time_limit_minutes || 15) * 60;
      secondsRemaining = totalTimeSeconds;

      document.getElementById("activeQuizTopicBadge").textContent = activeQuiz.topic;
      document.getElementById("activeQuizTitle").textContent = activeQuiz.title;
      document.getElementById("quizPickerSection").style.display = "none";
      document.getElementById("quizResultsSection").style.display = "none";
      document.getElementById("quizRunnerSection").style.display = "block";

      renderQuestion();
      renderPalette();
      updateTimerDisplay();

      clearInterval(timerInterval);
      timerInterval = setInterval(() => {
        secondsRemaining -= 1;
        updateTimerDisplay();
        if (secondsRemaining <= 0) {
          clearInterval(timerInterval);
          submitQuiz();
        }
      }, 1000);
      refreshIcons();
    } catch (err) {
      showToast(err.message, "error");
    }
  }

  async function submitQuiz() {
    clearInterval(timerInterval);
    const taken = Math.max(1, totalTimeSeconds - secondsRemaining);
    try {
      const res = await request(`/quizzes/${activeQuiz.id}/submit`, {
        method: "POST",
        body: JSON.stringify({
          answers: userAnswers,
          time_taken_seconds: taken,
        }),
      });

      document.getElementById("quizRunnerSection").style.display = "none";
      const out = document.getElementById("quizResultsSection");
      out.style.display = "block";
      out.innerHTML = `
        <div class="glass-card" style="margin-bottom:22px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;">
            <div>
              <span class="badge ${res.percentage >= 70 ? "badge-emerald" : "badge-amber"}">Saved to MySQL History</span>
              <h2 style="margin-top:8px;">${escapeHtml(res.quiz_title)} — Score: ${res.score} / ${res.total_questions} (${res.percentage}%)</h2>
            </div>
            <button id="returnQuizListBtn" class="btn btn-neon btn-sm">Back to All Quizzes</button>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:14px;">
          ${(res.feedback || [])
            .map(
              (f) => `
            <article class="glass-card" style="border-color:${f.is_correct ? "var(--emerald)" : "var(--rose)"};">
              <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
                <strong>Q${f.order}. ${escapeHtml(f.question_text)}</strong>
                <span class="badge ${f.is_correct ? "badge-emerald" : "badge-rose"}">${f.is_correct ? "Correct" : "Incorrect"}</span>
              </div>
              <div style="font-size:0.86rem;color:var(--text-muted);margin-bottom:8px;">
                Your answer: <strong>${f.chosen_index >= 0 ? escapeHtml(f.options[f.chosen_index]) : "Unanswered"}</strong> •
                Correct answer: <strong style="color:#6ee7b7;">${escapeHtml(f.options[f.correct_index])}</strong>
              </div>
              <div class="alert-banner alert-info" style="margin-bottom:0;font-size:0.84rem;">
                <div><strong>Explanation:</strong> ${escapeHtml(f.explanation)}</div>
              </div>
            </article>`
            )
            .join("")}
        </div>
      `;

      document.getElementById("returnQuizListBtn").addEventListener("click", async () => {
        out.style.display = "none";
        document.getElementById("quizPickerSection").style.display = "block";
        const qRes = await request("/quizzes");
        quizzes = qRes.quizzes || [];
        renderQuizCards();
        loadHistory();
      });

      if (res.newly_unlocked_achievements?.length) {
        showToast(`Badge Unlocked: ${res.newly_unlocked_achievements.join(", ")}!`, "success");
      }
    } catch (err) {
      showToast(err.message, "error");
    }
  }

  document.addEventListener("DOMContentLoaded", async () => {
    document.getElementById("exitQuizBtn")?.addEventListener("click", () => {
      clearInterval(timerInterval);
      document.getElementById("quizRunnerSection").style.display = "none";
      document.getElementById("quizPickerSection").style.display = "block";
    });
    document.getElementById("submitQuizBtn")?.addEventListener("click", submitQuiz);

    document.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        activeDiff = pill.dataset.diff;
        renderQuizCards();
      });
    });

    try {
      const res = await request("/quizzes");
      quizzes = res.quizzes || [];
      renderQuizCards();
      loadHistory();
    } catch (err) {
      document.getElementById("quizzesGridMount").innerHTML =
        `<div class="alert-banner alert-error">Failed to load quizzes: ${escapeHtml(err.message)}</div>`;
    }
  });
})();

