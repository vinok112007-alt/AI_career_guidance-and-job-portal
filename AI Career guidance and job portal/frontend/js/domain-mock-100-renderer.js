/**
 * ============================================================================
 * SHARED 105+ MOCK INTERVIEW QUESTIONS RENDERER (FINAL YEAR PLACEMENT HUBS)
 * Zero-duplication engine supporting Search, Categories, 10-Q Round Simulator,
 * Model Answer Reveal, Confetti Mastery Celebration & LocalStorage Persistence.
 * ============================================================================
 */
(function () {
  function ensureMockStyles() {
    if (document.getElementById("domMock105Style")) return;
    const style = document.createElement("style");
    style.id = "domMock105Style";
    style.textContent = `
      .dm105-section {
        margin: 28px auto;
        padding: 26px;
        border-radius: 22px;
        background: rgba(11, 18, 44, 0.92);
        border: 1px solid rgba(56, 189, 248, 0.28);
        box-shadow: 0 16px 40px rgba(2, 6, 23, 0.52);
        position: relative;
        z-index: 2;
        backdrop-filter: blur(12px);
      }
      .dm105-section::before {
        content: "";
        position: absolute;
        top: 0; left: 0; right: 0;
        height: 2px;
        background: linear-gradient(90deg, #00d2ff, #8b5cf6, #ec4899, #10b981, #f59e0b);
        border-radius: 22px 22px 0 0;
      }
      body.light-theme .dm105-section, body.light-mode .dm105-section {
        background: rgba(255, 255, 255, 0.96);
        border-color: rgba(37, 99, 235, 0.22);
        color: #0f172a;
      }
      .dm105-head {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        flex-wrap: wrap;
        gap: 14px;
        margin-bottom: 18px;
      }
      .dm105-head-left {
        display: flex;
        align-items: center;
        gap: 14px;
      }
      .dm105-icon {
        width: 48px; height: 48px;
        border-radius: 14px;
        background: rgba(56, 189, 248, 0.14);
        border: 1px solid rgba(56, 189, 248, 0.36);
        display: flex; align-items: center; justify-content: center;
        font-size: 20px; color: #38bdf8; flex-shrink: 0;
      }
      .dm105-head h2 { margin: 0 0 4px; font-size: 22px; font-weight: 800; color: #f8fafc; }
      body.light-theme .dm105-head h2, body.light-mode .dm105-head h2 { color: #0f172a; }
      .dm105-sub { margin: 0; font-size: 13.5px; color: #94a3b8; line-height: 1.5; }
      .dm105-master-pill {
        padding: 7px 14px; border-radius: 999px;
        font-size: 12px; font-weight: 700;
        color: #6ee7b7; background: rgba(16, 185, 129, 0.14);
        border: 1px solid rgba(16, 185, 129, 0.38); white-space: nowrap;
      }
      .dm105-toolbar {
        display: flex; flex-wrap: wrap; justify-content: space-between;
        gap: 12px; align-items: center; margin-bottom: 18px;
      }
      .dm105-cat-bar { display: flex; flex-wrap: wrap; gap: 7px; }
      .dm105-cat-btn {
        padding: 7px 13px; border-radius: 999px;
        font-size: 12px; font-weight: 700; cursor: pointer;
        border: 1px solid rgba(56, 189, 248, 0.3);
        background: rgba(15, 23, 42, 0.85); color: #cbd5e1;
      }
      .dm105-cat-btn.active {
        background: linear-gradient(135deg, #38bdf8, #8b5cf6);
        color: #fff; border-color: transparent;
      }
      .dm105-controls { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
      .dm105-search {
        padding: 8px 14px; border-radius: 999px;
        border: 1px solid rgba(56, 189, 248, 0.36);
        background: rgba(7, 13, 34, 0.92); color: #fff;
        font-size: 13px; min-width: 230px; outline: none;
      }
      body.light-theme .dm105-search, body.light-mode .dm105-search {
        background: #f8fafc; color: #0f172a;
      }
      .dm105-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
        gap: 16px;
      }
      @media (max-width: 640px) { .dm105-grid { grid-template-columns: 1fr; } }
      .dm105-card {
        background: rgba(7, 12, 32, 0.9);
        border: 1px solid rgba(139, 92, 246, 0.28);
        border-radius: 14px; padding: 16px;
        display: flex; flex-direction: column; gap: 10px;
      }
      body.light-theme .dm105-card, body.light-mode .dm105-card {
        background: #f8fafc; border-color: rgba(15, 23, 42, 0.14);
      }
      .dm105-card.mastered {
        border-color: rgba(16, 185, 129, 0.72);
        background: rgba(16, 185, 129, 0.08);
      }
      .dm105-badges { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }
      .dm105-chip {
        padding: 4px 10px; border-radius: 999px; font-size: 11px; font-weight: 700;
        background: rgba(139, 92, 246, 0.16); border: 1px solid rgba(139, 92, 246, 0.38); color: #d8b4fe;
      }
      .dm105-chip.easy { background: rgba(16,185,129,0.16); border-color: rgba(16,185,129,0.38); color: #6ee7b7; }
      .dm105-chip.medium { background: rgba(245,158,11,0.16); border-color: rgba(245,158,11,0.38); color: #fcd34d; }
      .dm105-chip.hard { background: rgba(236,72,153,0.16); border-color: rgba(236,72,153,0.38); color: #f9a8d4; }
      .dm105-q { font-size: 14px; font-weight: 700; color: #f8fafc; line-height: 1.45; }
      body.light-theme .dm105-q, body.light-mode .dm105-q { color: #0f172a; }
      .dm105-ans {
        display: none; padding: 10px 12px; border-radius: 10px;
        background: rgba(2, 6, 23, 0.85); border-left: 3px solid #38bdf8;
        font-size: 12.8px; line-height: 1.55; color: #cbd5e1;
      }
      .dm105-ans.open { display: block; }
      body.light-theme .dm105-ans, body.light-mode .dm105-ans {
        background: #e2e8f0; color: #1e293b;
      }
      .dm105-actions { display: flex; gap: 8px; flex-wrap: wrap; margin-top: auto; }
      .dm105-btn {
        padding: 7px 12px; border-radius: 9px; font-size: 12px; font-weight: 700;
        cursor: pointer; border: 1px solid rgba(56, 189, 248, 0.35);
        background: rgba(56, 189, 248, 0.14); color: #7dd3fc;
      }
      .dm105-btn.primary {
        background: linear-gradient(135deg, #38bdf8, #8b5cf6); color: #fff; border-color: transparent;
      }
      .dm105-confetti {
        position: fixed; width: 9px; height: 14px; z-index: 99999;
        pointer-events: none; border-radius: 2px;
        animation: dm105Fall 1.3s cubic-bezier(0.2, 0.8, 0.4, 1) forwards;
      }
      @keyframes dm105Fall {
        0% { transform: translate(0, 0) rotate(0deg) scale(1); opacity: 1; }
        100% { transform: translate(var(--tx), var(--ty)) rotate(var(--rot)) scale(0.75); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  function burstConfetti(el) {
    const colors = ["#38bdf8", "#8b5cf6", "#ec4899", "#10b981", "#f59e0b"];
    let r = { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 10, height: 10 };
    if (el && el.getBoundingClientRect) r = el.getBoundingClientRect();
    const ox = r.left + r.width / 2;
    const oy = r.top + r.height / 2;
    for (let i = 0; i < 36; i++) {
      const p = document.createElement("div");
      p.className = "dm105-confetti";
      const ang = (Math.PI * 2 * i) / 36 + (Math.random() - 0.5) * 0.3;
      const dist = 65 + Math.random() * 170;
      p.style.left = `${ox}px`;
      p.style.top = `${oy}px`;
      p.style.background = colors[i % colors.length];
      p.style.setProperty("--tx", `${Math.cos(ang) * dist}px`);
      p.style.setProperty("--ty", `${Math.sin(ang) * dist - 35}px`);
      p.style.setProperty("--rot", `${Math.round((Math.random() - 0.5) * 720)}deg`);
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 1350);
    }
  }

  function esc(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  window.renderDomainMock100Section = function (cfg) {
    ensureMockStyles();
    let host = cfg.hostId ? document.getElementById(cfg.hostId) : null;
    if (!host && cfg.insertAfterSelector) {
      const anchor = document.querySelector(cfg.insertAfterSelector);
      if (anchor && anchor.parentNode) {
        host = document.createElement("section");
        if (cfg.hostId) host.id = cfg.hostId;
        host.style.marginTop = "28px";
        anchor.parentNode.insertBefore(host, anchor.nextSibling);
      }
    }
    if (!host) return;
    const questions = Array.isArray(cfg.questions) ? cfg.questions : [];
    const storageKey = cfg.storageKey || `domMock105.${cfg.domainId}.v1`;

    function loadSaved() {
      try { return JSON.parse(localStorage.getItem(storageKey) || "[]"); } catch { return []; }
    }
    function saveList(arr) {
      try { localStorage.setItem(storageKey, JSON.stringify(arr)); } catch {}
    }

    const cats = ["all", ...Array.from(new Set(questions.map((q) => q.cat)))];
    let curCat = "all";
    let curQuery = "";
    let random10Ids = null;
    const openAnsIds = new Set();

    host.className = "dm105-section";
    host.innerHTML = `
      <div class="dm105-head">
        <div class="dm105-head-left">
          <div class="dm105-icon"><i class="fa-solid fa-comments"></i></div>
          <div>
            <h2>${esc(cfg.title)} (${questions.length}+ Mock Interview Questions)</h2>
            <p class="dm105-sub">${esc(cfg.subtitle)}</p>
          </div>
        </div>
        <span class="dm105-master-pill" id="${cfg.hostId}_badge">0 / ${questions.length} Mastered</span>
      </div>
      <div class="dm105-toolbar">
        <div class="dm105-cat-bar" id="${cfg.hostId}_cats"></div>
        <div class="dm105-controls">
          <input type="text" class="dm105-search" id="${cfg.hostId}_search" placeholder="Search ${questions.length} mock questions...">
          <button type="button" class="dm105-btn primary" id="${cfg.hostId}_sim10"><i class="fa-solid fa-shuffle"></i> Simulate 10-Q Round</button>
          <button type="button" class="dm105-btn" id="${cfg.hostId}_all">Show All ${questions.length}</button>
        </div>
      </div>
      <div class="dm105-grid" id="${cfg.hostId}_grid"></div>
    `;

    const catsEl = document.getElementById(`${cfg.hostId}_cats`);
    const searchEl = document.getElementById(`${cfg.hostId}_search`);
    const sim10El = document.getElementById(`${cfg.hostId}_sim10`);
    const showAllEl = document.getElementById(`${cfg.hostId}_all`);
    const gridEl = document.getElementById(`${cfg.hostId}_grid`);
    const badgeEl = document.getElementById(`${cfg.hostId}_badge`);

    function renderCats() {
      catsEl.innerHTML = cats.map((c) => {
        const cnt = c === "all" ? questions.length : questions.filter((q) => q.cat === c).length;
        return `<button type="button" class="dm105-cat-btn ${curCat === c ? "active" : ""}" data-cat="${esc(c)}">${c === "all" ? `All (${cnt})` : esc(c)}</button>`;
      }).join("");
      catsEl.querySelectorAll(".dm105-cat-btn").forEach((b) => {
        b.addEventListener("click", () => {
          random10Ids = null;
          curCat = b.dataset.cat;
          renderCats();
          renderGrid();
        });
      });
    }

    function renderGrid() {
      const mastered = new Set(loadSaved());
      badgeEl.textContent = `${mastered.size} / ${questions.length} Mastered`;
      const q = curQuery.trim().toLowerCase();
      const filtered = questions.filter((item) => {
        if (random10Ids && !random10Ids.has(item.id)) return false;
        if (curCat !== "all" && item.cat !== curCat) return false;
        if (q && !item.q.toLowerCase().includes(q) && !item.a.toLowerCase().includes(q) && !item.cat.toLowerCase().includes(q)) return false;
        return true;
      });

      gridEl.innerHTML = filtered.map((item) => {
        const isMast = mastered.has(item.id);
        const isOpen = openAnsIds.has(item.id);
        const diffCls = String(item.diff || "Medium").toLowerCase();
        return `
          <div class="dm105-card ${isMast ? "mastered" : ""}">
            <div class="dm105-badges">
              <span class="dm105-chip">Q#${item.id} &bull; ${esc(item.cat)}</span>
              <span class="dm105-chip ${diffCls}">${esc(item.diff)}</span>
            </div>
            <div class="dm105-q">${esc(item.q)}</div>
            <div class="dm105-ans ${isOpen ? "open" : ""}" id="${cfg.hostId}_ans_${item.id}">${esc(item.a)}</div>
            <div class="dm105-actions">
              <button type="button" class="dm105-btn" data-ans="${item.id}">
                <i class="fa-solid ${isOpen ? "fa-eye-slash" : "fa-eye"}"></i> ${isOpen ? "Hide Answer" : "Model Answer"}
              </button>
              <button type="button" class="dm105-btn primary" data-mast="${item.id}">
                <i class="fa-solid ${isMast ? "fa-check-double" : "fa-check"}"></i> ${isMast ? "Mastered" : "Mark Confident"}
              </button>
            </div>
          </div>
        `;
      }).join("");

      gridEl.querySelectorAll("[data-ans]").forEach((b) => {
        b.addEventListener("click", () => {
          const id = parseInt(b.dataset.ans, 10);
          const ansBox = document.getElementById(`${cfg.hostId}_ans_${id}`);
          if (ansBox) {
            const open = ansBox.classList.toggle("open");
            if (open) openAnsIds.add(id); else openAnsIds.delete(id);
            b.innerHTML = `<i class="fa-solid ${open ? "fa-eye-slash" : "fa-eye"}"></i> ${open ? "Hide Answer" : "Model Answer"}`;
          }
        });
      });

      gridEl.querySelectorAll("[data-mast]").forEach((b) => {
        b.addEventListener("click", () => {
          const id = parseInt(b.dataset.mast, 10);
          const set = new Set(loadSaved());
          if (set.has(id)) set.delete(id);
          else {
            set.add(id);
            if (set.size === 1 || set.size % 5 === 0) burstConfetti(b);
          }
          saveList(Array.from(set));
          renderGrid();
        });
      });
    }

    searchEl.addEventListener("input", () => { curQuery = searchEl.value; renderGrid(); });
    sim10El.addEventListener("click", () => {
      random10Ids = new Set([...questions].sort(() => Math.random() - 0.5).slice(0, 10).map((x) => x.id));
      renderGrid();
    });
    showAllEl.addEventListener("click", () => {
      random10Ids = null; curCat = "all"; curQuery = "";
      searchEl.value = "";
      renderCats(); renderGrid();
    });

    renderCats();
    renderGrid();
  };
})();
