(async function () {
  const { request, getToken, escapeHtml, showToast } = window.VLSI_API;
  const { refreshIcons } = window.VLSI_UI;
  const { renderDiagramHtml } = window.VLSI_DIAGRAMS;

  let allModules = [];
  let activeDiff = "All";
  let currentModuleData = null;
  let activeLessonIndex = 0;

  function renderModulesGrid() {
    const mount = document.getElementById("modulesGridMount");
    const filtered = allModules.filter((m) => activeDiff === "All" || m.difficulty === activeDiff);
    if (!filtered.length) {
      mount.innerHTML = `<div class="state-box">No modules match "${escapeHtml(activeDiff)}".</div>`;
      return;
    }

    mount.innerHTML = filtered
      .map(
        (m) => `
      <article class="glass-card interactive" style="display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <span class="badge badge-cyan">Module ${m.module_number}</span>
            <span class="badge ${m.difficulty === "Beginner" ? "badge-emerald" : m.difficulty === "Intermediate" ? "badge-amber" : "badge-purple"}">${escapeHtml(m.difficulty)}</span>
          </div>
          <h3 style="font-size:1.18rem;margin-bottom:6px;">${escapeHtml(m.title)}</h3>
          <p style="color:var(--text-muted);font-size:0.86rem;margin-bottom:12px;">${escapeHtml(m.subtitle)}</p>
          <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:14px;">
            ${(m.lessons_preview || [])
              .slice(0, 4)
              .map((l) => `<span class="badge badge-blue" style="font-size:0.7rem;">${escapeHtml(l.title)}</span>`)
              .join("")}
            ${m.total_lessons > 4 ? `<span class="badge badge-purple" style="font-size:0.7rem;">+${m.total_lessons - 4} more</span>` : ""}
          </div>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;font-size:0.8rem;color:var(--text-muted);margin-bottom:6px;">
            <span>${m.completed_lessons} / ${m.total_lessons} Topics</span>
            <span>${m.progress_percent}%</span>
          </div>
          <div class="progress-track" style="height:7px;margin-bottom:14px;">
            <div class="progress-fill" style="width:${m.progress_percent}%;"></div>
          </div>
          <button class="btn btn-neon btn-sm" style="width:100%;" data-open-module="${escapeHtml(m.slug)}">
            Open Module (${m.total_lessons} Topics) <i data-lucide="arrow-right" width="15" height="15"></i>
          </button>
        </div>
      </article>`
      )
      .join("");

    mount.querySelectorAll("[data-open-module]").forEach((btn) => {
      btn.addEventListener("click", () => openModule(btn.dataset.openModule));
    });
    refreshIcons();
  }

  function renderActiveLesson() {
    if (!currentModuleData) return;
    const { module: mod, lessons } = currentModuleData;
    const lesson = lessons[activeLessonIndex];
    if (!lesson) return;

    document.getElementById("moduleHeaderCard").innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
        <div>
          <span class="badge badge-cyan">Module ${mod.module_number} • ${escapeHtml(mod.semester_tag)}</span>
          <h2 style="margin:6px 0 4px;">${escapeHtml(mod.title)}</h2>
          <p style="color:var(--text-muted);font-size:0.9rem;">${escapeHtml(mod.overview)}</p>
        </div>
        <div style="min-width:210px;">
          <div style="display:flex;justify-content:space-between;font-size:0.82rem;margin-bottom:6px;">
            <span>Completion Progress</span>
            <strong style="color:var(--cyan);">${mod.completed_lessons}/${mod.total_lessons} (${mod.progress_percent}%)</strong>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${mod.progress_percent}%;"></div></div>
        </div>
      </div>
      <div class="alert-banner alert-info" style="margin-top:14px;margin-bottom:0;">
        <i data-lucide="cpu" width="17" height="17"></i>
        <span><strong>Industry Context:</strong> ${escapeHtml(mod.real_world_context)}</span>
      </div>
    `;

    const listMount = document.getElementById("lessonListMount");
    listMount.innerHTML = lessons
      .map(
        (l, idx) => `
      <button class="lesson-nav-item ${idx === activeLessonIndex ? "active" : ""}" data-lesson-idx="${idx}">
        <span style="font-size:0.86rem;font-weight:500;">${idx + 1}. ${escapeHtml(l.title)}</span>
        <span class="badge ${l.completed ? "badge-emerald" : "badge-blue"}" style="font-size:0.68rem;">
          ${l.completed ? "Done" : `${l.estimated_minutes}m`}
        </span>
      </button>`
      )
      .join("");

    listMount.querySelectorAll("[data-lesson-idx]").forEach((b) => {
      b.addEventListener("click", () => {
        activeLessonIndex = Number(b.dataset.lessonIdx);
        renderActiveLesson();
      });
    });

    const mcq = lesson.mcq_check || {};
    const contentMount = document.getElementById("lessonContentMount");
    contentMount.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;">
        <div>
          <span class="badge badge-purple">Topic ${lesson.lesson_order} of ${lessons.length}</span>
          <h2 style="margin-top:6px;">${escapeHtml(lesson.title)}</h2>
          <p style="color:var(--text-muted);font-size:0.9rem;">${escapeHtml(lesson.summary)}</p>
        </div>
        <button id="toggleCompleteBtn" class="btn ${lesson.completed ? "btn-emerald" : "btn-neon"} btn-sm">
          <i data-lucide="${lesson.completed ? "check-circle-2" : "circle"}" width="16" height="16"></i>
          ${lesson.completed ? "Completed (Click to Undo)" : "Mark Lesson Complete"}
        </button>
      </div>

      ${renderDiagramHtml(lesson.diagram_type)}

      <div class="notes-prose">${lesson.detailed_notes}</div>

      <div class="alert-banner alert-success" style="margin-top:16px;">
        <i data-lucide="sparkles" width="18" height="18"></i>
        <div><strong>Real-World VLSI Example:</strong> ${escapeHtml(lesson.real_world_example)}</div>
      </div>

      <div class="glass-card" style="background:rgba(8,14,38,0.85);margin-top:18px;padding:18px;">
        <h4 style="color:var(--cyan);margin-bottom:8px;">Practice Questions</h4>
        <ol style="padding-left:20px;color:#cbd5e1;font-size:0.9rem;">
          ${(lesson.practice_questions || []).map((q) => `<li style="margin-bottom:6px;">${q}</li>`).join("")}
        </ol>
      </div>

      ${
        mcq.question
          ? `
        <div class="glass-card" style="background:rgba(15,24,58,0.88);margin-top:18px;padding:18px;">
          <h4 style="color:#c4b5fd;margin-bottom:10px;">Quick Concept Check MCQ</h4>
          <p style="margin-bottom:12px;font-weight:600;">${escapeHtml(mcq.question)}</p>
          <div id="lessonMcqOptions">
            ${(mcq.options || [])
              .map(
                (opt, oi) => `
              <button class="lesson-nav-item mcq-btn" data-opt="${oi}" style="margin-bottom:8px;">
                <span>${String.fromCharCode(65 + oi)}. ${escapeHtml(opt)}</span>
              </button>`
              )
              .join("")}
          </div>
          <div id="lessonMcqFeedback" style="display:none;margin-top:10px;"></div>
        </div>`
          : ""
      }

      <div style="margin-top:18px;">
        <h4 style="color:var(--amber);margin-bottom:8px;">Verified Study &amp; Video References</h4>
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          ${(lesson.resources || [])
            .map(
              (r) => `<a href="${escapeHtml(r.url)}" target="_blank" rel="noopener" class="btn btn-outline btn-sm"><i data-lucide="external-link" width="14" height="14"></i> ${escapeHtml(r.title)}</a>`
            )
            .join("")}
        </div>
      </div>

      <div style="display:flex;justify-content:space-between;margin-top:24px;padding-top:16px;border-top:1px solid var(--border-subtle);">
        <button id="prevLessonBtn" class="btn btn-ghost btn-sm" ${activeLessonIndex === 0 ? "disabled" : ""}>← Previous Topic</button>
        <button id="nextLessonBtn" class="btn btn-outline btn-sm" ${activeLessonIndex >= lessons.length - 1 ? "disabled" : ""}>Next Topic →</button>
      </div>
    `;

    // Wire MCQ interaction
    contentMount.querySelectorAll(".mcq-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = Number(btn.dataset.opt);
        const fb = document.getElementById("lessonMcqFeedback");
        const isCorrect = chosen === mcq.correct;
        fb.style.display = "flex";
        fb.className = `alert-banner ${isCorrect ? "alert-success" : "alert-warn"}`;
        fb.innerHTML = `<div><strong>${isCorrect ? "Correct!" : "Not quite."}</strong> ${escapeHtml(mcq.explanation || "")}</div>`;
      });
    });

    // Prev / Next
    document.getElementById("prevLessonBtn")?.addEventListener("click", () => {
      if (activeLessonIndex > 0) {
        activeLessonIndex -= 1;
        renderActiveLesson();
      }
    });
    document.getElementById("nextLessonBtn")?.addEventListener("click", () => {
      if (activeLessonIndex < lessons.length - 1) {
        activeLessonIndex += 1;
        renderActiveLesson();
      }
    });

    // Completion Toggle -> MySQL
    document.getElementById("toggleCompleteBtn")?.addEventListener("click", async () => {
      if (!getToken()) {
        showToast("Please log in to save completed lessons to MySQL.", "error");
        window.location.href = "/login.html";
        return;
      }
      try {
        const nextState = !lesson.completed;
        const resp = await request(`/lessons/${lesson.id}/complete`, {
          method: "POST",
          body: JSON.stringify({
            completed: nextState,
            time_spent_minutes: lesson.estimated_minutes || 25,
          }),
        });
        lesson.completed = resp.completed;
        mod.completed_lessons = resp.module_completed_lessons;
        mod.progress_percent = resp.module_progress_percent;
        renderActiveLesson();
        showToast(nextState ? "Lesson marked completed in MySQL!" : "Lesson marked incomplete.", "success");
        if (resp.newly_unlocked_achievements?.length) {
          showToast(`Badge Unlocked: ${resp.newly_unlocked_achievements.join(", ")}!`, "success");
        }
      } catch (err) {
        showToast(err.message, "error");
      }
    });

    refreshIcons();
  }

  async function openModule(slug) {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("module", slug);
      window.history.replaceState({}, "", url.toString());

      const res = await request(`/modules/${encodeURIComponent(slug)}`);
      currentModuleData = res;
      activeLessonIndex = 0;

      document.getElementById("modulesOverviewSection").style.display = "none";
      document.getElementById("moduleReaderSection").style.display = "block";
      document.getElementById("backToModulesBtn").style.display = "inline-flex";
      document.getElementById("modulesPageTitle").textContent = `Module ${res.module.module_number}: ${res.module.title}`;
      document.getElementById("modulesPageSubtitle").textContent = res.module.subtitle;
      renderActiveLesson();
    } catch (err) {
      showToast(err.message, "error");
    }
  }

  async function init() {
    const params = new URLSearchParams(window.location.search);
    const modSlug = params.get("module");

    try {
      const res = await request("/modules");
      allModules = res.modules || [];
      renderModulesGrid();

      if (modSlug) {
        await openModule(modSlug);
      }
    } catch (err) {
      document.getElementById("modulesGridMount").innerHTML =
        `<div class="alert-banner alert-error">Unable to load modules: ${escapeHtml(err.message)}</div>`;
    }

    document.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        activeDiff = pill.dataset.diff;
        renderModulesGrid();
      });
    });

    document.getElementById("backToModulesBtn")?.addEventListener("click", async () => {
      const url = new URL(window.location.href);
      url.searchParams.delete("module");
      window.history.replaceState({}, "", url.toString());
      document.getElementById("moduleReaderSection").style.display = "none";
      document.getElementById("modulesOverviewSection").style.display = "block";
      document.getElementById("backToModulesBtn").style.display = "none";
      document.getElementById("modulesPageTitle").textContent = "Core VLSI Learning Modules";
      document.getElementById("modulesPageSubtitle").textContent =
        "Select any module to launch dedicated lessons with notes, circuit diagrams, examples, practice questions, and completion tracking.";
      const res = await request("/modules");
      allModules = res.modules || [];
      renderModulesGrid();
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();

