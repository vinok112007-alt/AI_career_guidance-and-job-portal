(function () {
  const { getToken, getStoredUser, clearSession, escapeHtml } = window.VLSI_API;

  function renderIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  function renderNavbar() {
    const mount = document.getElementById("navbarMount");
    if (!mount) return;

    const currentPage = document.body.dataset.page || "";
    const token = getToken();
    const user = getStoredUser();

    const navItems = [
      { id: "home", label: "Home", href: "/index.html" },
      { id: "roadmap", label: "Learning Roadmap", href: "/roadmap.html" },
      { id: "modules", label: "Core Modules", href: "/modules.html" },
      { id: "coding", label: "Coding Practice", href: "/coding-practice.html" },
      { id: "projects", label: "Projects", href: "/projects.html" },
      { id: "quizzes", label: "Quizzes", href: "/quizzes.html" },
      { id: "resources", label: "Resources", href: "/resources.html" },
      { id: "career", label: "Career", href: "/career.html" },
      { id: "about", label: "About", href: "/index.html#about" },
    ];

    const authHtml = token
      ? `
        <a href="/dashboard.html" class="btn btn-outline btn-sm ${currentPage === "dashboard" ? "active" : ""}">
          <i data-lucide="layout-dashboard" width="15" height="15"></i>
          <span>${escapeHtml(user?.full_name?.split(" ")[0] || "Dashboard")}</span>
        </a>
        <button id="globalLogoutBtn" class="btn btn-ghost btn-sm" title="Logout">
          <i data-lucide="log-out" width="15" height="15"></i>
        </button>
      `
      : `
        <a href="/login.html" class="btn btn-ghost btn-sm">Login</a>
        <a href="/register.html" class="btn btn-neon btn-sm">Register</a>
      `;

    mount.innerHTML = `
      <nav class="site-navbar">
        <div class="nav-inner">
          <a href="/index.html" class="brand-link">
            <div class="brand-icon"><i data-lucide="cpu" width="21" height="21"></i></div>
            <div class="brand-text-wrap">
              <strong>VLSI LearnHub</strong>
              <small>Learn • Design • Practice • Innovate</small>
            </div>
          </a>

          <ul class="nav-links" id="navLinksMenu">
            ${navItems
              .map(
                (n) =>
                  `<li><a href="${n.href}" class="${currentPage === n.id ? "active" : ""}">${n.label}</a></li>`
              )
              .join("")}
          </ul>

          <div class="nav-auth-zone">
            ${authHtml}
            <button id="navToggleBtn" class="nav-toggle" aria-label="Toggle Menu">
              <i data-lucide="menu" width="20" height="20"></i>
            </button>
          </div>
        </div>
      </nav>
    `;

    const toggleBtn = document.getElementById("navToggleBtn");
    const menu = document.getElementById("navLinksMenu");
    if (toggleBtn && menu) {
      toggleBtn.addEventListener("click", () => menu.classList.toggle("open"));
    }

    const logoutBtn = document.getElementById("globalLogoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        clearSession();
        window.location.href = "/index.html";
      });
    }
  }

  function renderFooter() {
    const mount = document.getElementById("footerMount");
    if (!mount) return;
    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="brand-link" style="margin-bottom:10px;">
                <div class="brand-icon"><i data-lucide="cpu" width="20" height="20"></i></div>
                <div class="brand-text-wrap">
                  <strong>VLSI LearnHub</strong>
                  <small>Learn • Design • Practice • Innovate</small>
                </div>
              </div>
              <p style="color:var(--text-muted);font-size:0.86rem;max-width:340px;">
                Dedicated semiconductor, RTL Verilog, SystemVerilog, EDA, Physical Design, and DFT portal built for second-year engineering students.
              </p>
              <div class="social-row">
                <a class="social-btn" href="https://github.com/topics/verilog" target="_blank" rel="noopener" aria-label="GitHub"><i data-lucide="github" width="17" height="17"></i></a>
                <a class="social-btn" href="https://www.linkedin.com/jobs/vlsi-jobs" target="_blank" rel="noopener" aria-label="LinkedIn"><i data-lucide="linkedin" width="17" height="17"></i></a>
                <a class="social-btn" href="https://www.youtube.com/@nandland" target="_blank" rel="noopener" aria-label="YouTube"><i data-lucide="youtube" width="17" height="17"></i></a>
                <a class="social-btn" href="https://riscv.org/" target="_blank" rel="noopener" aria-label="RISC-V"><i data-lucide="globe" width="17" height="17"></i></a>
              </div>
            </div>

            <div>
              <h4 style="margin-bottom:12px;">Curriculum</h4>
              <ul class="footer-links">
                <li><a href="/roadmap.html">Sem 3–8 Roadmap</a></li>
                <li><a href="/modules.html">9 Core Modules</a></li>
                <li><a href="/coding-practice.html">Verilog IDE Lab</a></li>
                <li><a href="/quizzes.html">Timed Quizzes</a></li>
              </ul>
            </div>

            <div>
              <h4 style="margin-bottom:12px;">Hands-On &amp; Career</h4>
              <ul class="footer-links">
                <li><a href="/projects.html">14 Mini Projects</a></li>
                <li><a href="/career.html">VLSI Career Tracks</a></li>
                <li><a href="/resources.html">NPTEL &amp; EDA Docs</a></li>
                <li><a href="/dashboard.html">Student Dashboard</a></li>
              </ul>
            </div>

            <div>
              <h4 style="margin-bottom:12px;">Architecture</h4>
              <ul class="footer-links">
                <li>HTML5 • CSS3 • Vanilla JS</li>
                <li>Python FastAPI REST API</li>
                <li>MySQL 8 Relational DB</li>
                <li>Icarus Verilog HDL Ready</li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>VLSI LearnHub Portal — Built for Second-Year ECE/EEE Silicon Aspirants</span>
            <span>Stack: FastAPI + MySQL + Pure Web Standards</span>
          </div>
        </div>
      </footer>
    `;
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderNavbar();
    renderFooter();
    renderIcons();
  });

  window.VLSI_UI = {
    refreshIcons: renderIcons,
    renderNavbar,
  };
})();

