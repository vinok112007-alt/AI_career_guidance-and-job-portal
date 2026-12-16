/**
 * ============================================================================
 * 12-WEEK MOCK INTERVIEW PORTAL ENGINE (Image 1 Hub + Image 2 Arena)
 * Supports AIML (12 Weeks x 20 Unique Qs = 240 Qs) & Full Stack banks.
 * ============================================================================
 */
(function () {
  const params = new URLSearchParams(window.location.search);
  const rawDomain = (params.get("domain") || "aiml").toLowerCase();
  const DOMAIN_ALIASES = {
    cloud: "cloud-devops",
    mobile: "mobile-dev",
    gamedev: "game-dev",
    "embedded-systems": "embedded",
    "vlsi-design": "vlsi",
    "robotics-automation": "robotics",
    "ev-power": "ev",
    "electric-vehicles": "ev"
  };
  const domainKey = DOMAIN_ALIASES[rawDomain] || rawDomain;
  const yearParam = (params.get("year") || "").toLowerCase();
  const bank = (window.DOMAIN_12W_MOCK_BANKS && window.DOMAIN_12W_MOCK_BANKS[domainKey]) || null;

  if (!bank) {
    const heroTitle = document.getElementById("heroTitle");
    if (heroTitle) heroTitle.textContent = "Mock Interview Bank Not Found";
    return;
  }

  const STORE_KEY = `careerGuide.mock12w.${domainKey}.v1`;
  const esc = (s) => String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
  const fmt = (s) => esc(s)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, '<code class="q-code">$1</code>');

  const loadSaved = () => { try { return JSON.parse(localStorage.getItem(STORE_KEY) || "{}"); } catch { return {}; } };
  const saveProgress = (obj) => { try { localStorage.setItem(STORE_KEY, JSON.stringify(obj)); } catch {} };

  // Deterministic option permutation per question ID so correct answers distribute across A/B/C/D
  const PERMS_4 = [
    [0, 1, 2, 3], [1, 0, 2, 3], [2, 0, 1, 3], [3, 0, 1, 2],
    [1, 2, 0, 3], [2, 3, 0, 1], [3, 1, 0, 2], [1, 3, 2, 0],
    [2, 1, 3, 0], [3, 2, 0, 1], [0, 2, 3, 1], [0, 3, 1, 2]
  ];
  function getNormalizedQuestion(rawQ) {
    if (!rawQ._norm) {
      const seed = Math.abs(Number(rawQ.id) || 0);
      const perm = PERMS_4[(seed * 7 + (seed % 5)) % PERMS_4.length];
      const opts = perm.map((origIdx) => rawQ.opts[origIdx]);
      const ans = perm.indexOf(rawQ.ans);
      rawQ._norm = { id: rawQ.id, q: rawQ.q, opts, ans, exp: rawQ.exp };
    }
    return rawQ._norm;
  }

  function burstConfetti() {
    const colors = ["#22d3ee", "#a855f7", "#34d399", "#fbbf24", "#f472b6"];
    const cx = window.innerWidth / 2, cy = 180;
    for (let i = 0; i < 42; i++) {
      const p = document.createElement("span");
      const a = (Math.PI * 2 * i) / 42 + (Math.random() - 0.5) * 0.35;
      const d = 80 + Math.random() * 220;
      p.style.cssText = `position:fixed;left:${cx}px;top:${cy}px;width:7px;height:7px;background:${colors[i % colors.length]};border-radius:2px;pointer-events:none;z-index:99999;transition:transform 1s cubic-bezier(.16,1,.3,1),opacity 1s ease;`;
      document.body.appendChild(p);
      requestAnimationFrame(() => {
        p.style.transform = `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d + 80}px) rotate(${Math.random() * 540}deg)`;
        p.style.opacity = "0";
      });
      setTimeout(() => p.remove(), 1050);
    }
  }

  (function initParticles() {
    const c = document.getElementById("mockParticlesCanvas");
    if (!c) return;
    const ctx = c.getContext("2d");
    const resize = () => { c.width = window.innerWidth; c.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);
    const pts = Array.from({ length: 32 }, (_, i) => ({
      x: Math.random() * c.width, y: Math.random() * c.height,
      vx: (Math.random() - 0.5) * 0.45, vy: -0.2 - Math.random() * 0.3,
      r: 1.6 + Math.random() * 2, color: ["#38bdf8", "#a855f7", "#818cf8"][i % 3]
    }));
    (function loop() {
      ctx.clearRect(0, 0, c.width, c.height);
      pts.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.y < -10) { p.y = c.height + 10; p.x = Math.random() * c.width; }
        ctx.fillStyle = p.color; ctx.globalAlpha = 0.42;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      });
      requestAnimationFrame(loop);
    })();
  })();

  const isFullStack = domainKey === "fullstack";
  const isCyber = domainKey === "cybersecurity";
  const isDataScience = domainKey === "datascience";

  const CUSTOM_DOMAIN_META = {
    "cloud-devops": {
      pageTitle: "Cloud & DevOps Engineering | 12-Week Mock Interview",
      subPath: "cloud-devops/cloud-devops.html",
      aptDom: "cloud-devops",
      heroImg: "../assets/domains/cloud-devops-hero.jpg",
      heroAlt: "Cloud & DevOps Engineering",
      heroTitleHtml: "Cloud &amp; DevOps<br>Engineering",
      pillIcon: "fa-cloud",
      bullets: ["Cloud Platforms", "Docker & Kubernetes", "CI/CD Pipelines", "Infrastructure as Code", "Monitoring & Logging"],
      taglineHtml: "Build.<br>Deploy.<br>Scale!",
      overviewTitle: "Cloud & DevOps Overview",
      overviewDesc: "Cloud & DevOps Engineering powers resilient scalable systems! Get ready with domain-specific questions on:",
      proTip: "Practice regularly, automate workflows, and master cloud architecture for your interviews!"
    },
    "mobile-dev": {
      pageTitle: "Mobile App Development | 12-Week Mock Interview",
      subPath: "mobile-dev/mobile-dev.html",
      aptDom: "mobile-dev",
      heroImg: "../assets/domains/mobile-dev-hero.jpg",
      heroAlt: "Mobile App Development",
      heroTitleHtml: "Mobile App<br><span class=\"hero-cyan-accent\">Development</span>",
      pillIcon: "fa-mobile-screen-button",
      bullets: ["Android Development", "iOS Development", "React Native", "Flutter", "App Deployment"],
      taglineHtml: "Build<br>Amazing<br>Apps!",
      overviewTitle: "Mobile App Overview",
      overviewDesc: "Mobile App Development connects billions of users worldwide! Get ready with domain-specific questions on:",
      proTip: "Practice regularly, optimize app performance, and master mobile lifecycles for your interviews!"
    },
    "blockchain": {
      pageTitle: "Blockchain and Web3 | 12-Week Mock Interview",
      subPath: "blockchain/blockchain.html",
      aptDom: "blockchain",
      heroImg: "../assets/domains/blockchain-hero.jpg",
      heroAlt: "Blockchain and Web3",
      heroTitleHtml: "Blockchain<br>and Web3",
      pillIcon: "fa-cubes",
      bullets: ["Blockchain Basics", "Smart Contracts", "Web3 Technologies", "Cryptocurrency", "Decentralized Apps"],
      taglineHtml: "Decentralize.<br>Your Future!",
      overviewTitle: "Blockchain & Web3 Overview",
      overviewDesc: "Blockchain & Web3 enable trustless decentralized applications! Get ready with domain-specific questions on:",
      proTip: "Practice regularly, audit smart contract security carefully, and stay sharp on Web3 protocols!"
    },
    "game-dev": {
      pageTitle: "Game Dev and AR/VR | 12-Week Mock Interview",
      subPath: "game-dev/game-dev.html",
      aptDom: "game-dev",
      heroImg: "../assets/domains/game-dev-hero.jpg",
      heroAlt: "Game Dev and AR/VR",
      heroTitleHtml: "Game Dev<br>and AR/VR",
      pillIcon: "fa-gamepad",
      bullets: ["Game Development", "Unity & Unreal", "AR/VR Technologies", "3D Graphics", "Game Design"],
      taglineHtml: "Play. Create.<br>Explore!",
      overviewTitle: "Game Dev & AR/VR Overview",
      overviewDesc: "Game Dev and AR/VR blend real-time 3D graphics with interactive worlds! Get ready with domain-specific questions on:",
      proTip: "Practice regularly, optimize frame budgets, and master 3D math and engines for your interviews!"
    },
    "embedded": {
      pageTitle: "Embedded Systems | 12-Week Mock Interview",
      subPath: "embedded/embedded.html",
      aptDom: "embedded",
      heroImg: "../assets/domains/embedded-hero.jpg",
      heroAlt: "Embedded Systems Microcontroller",
      heroTitleHtml: "Embedded Systems<br><span class=\"hero-cyan-accent\">Mock Interview</span>",
      pillIcon: "fa-microchip",
      pillText: "Connect &bull; Innovate &bull; Automate",
      bullets: ["Embedded Systems", "Embedded C & RTOS", "Sensors & Actuators", "Edge Computing", "Real-Time Systems"],
      taglineHtml: "Build<br>Smart<br>Solutions!",
      overviewTitle: "Embedded Systems Overview",
      overviewDesc: "Embedded Systems power real-time hardware everywhere! Prepare with deep firmware & hardware questions on:",
      proTip: "Master bitwise C, interrupt latency, RTOS synchronization, and bus timing diagnostics for your interviews!"
    },
    "iot": {
      pageTitle: "Internet of Things (IoT) | 12-Week Mock Interview",
      subPath: "iot/iot.html",
      aptDom: "iot",
      heroImg: "../assets/domains/iot-hero.jpg",
      heroAlt: "Internet of Things Connected Ecosystem",
      heroTitleHtml: "Internet of Things <span class=\"hero-cyan-accent\">(IoT)</span>",
      subHeadingHtml: "Mock Interview &amp; Career Preparation",
      pillIcon: "fa-wifi",
      pillText: "Connect &bull; Innovate &bull; Build a Smart Future",
      bullets: ["Embedded Systems", "Sensors & Actuators", "Communication Protocols", "IoT Security", "Smart Applications", "Real-Time Systems"],
      taglineHtml: "Build<br>the Future!",
      overviewTitle: "IoT Ecosystem Overview",
      overviewDesc: "Internet of Things connects intelligent physical sensors to scalable clouds! Get ready with domain questions on:",
      proTip: "Understand IoT architecture, master MQTT/CoAP/LoRaWAN protocols, and prioritize mTLS & low-power budgets!",
      customFooterId: "iotHubFooter"
    },
    "vlsi": {
      pageTitle: "VLSI and Chip Design | 12-Week Mock Interview",
      subPath: "vlsi/vlsi.html",
      aptDom: "vlsi",
      heroImg: "../assets/domains/vlsi-hero.jpg",
      heroAlt: "VLSI and Chip Design Silicon",
      heroTitleHtml: "VLSI and<br><span class=\"hero-cyan-accent\">Chip Design</span>",
      subHeadingHtml: "Mock Interview Test",
      pillIcon: "fa-microchip",
      pillText: "Design &bull; Innovate &bull; Optimize",
      bullets: ["Digital Design", "Verilog & HDL", "Chip Architecture", "SoC Design", "Testing & Verification"],
      taglineHtml: "Design<br>the Future!",
      overviewTitle: "VLSI & Chip Design Overview",
      overviewDesc: "VLSI & Chip Design builds modern nanoscale processors & accelerators! Prepare with deep questions on:",
      proTip: "Sharpen RTL coding hygiene, setup/hold STA equations, CDC synchronizers, UVM coverage, and DFT fundamentals!"
    },
    "ev": {
      pageTitle: "EV and Power Electronics | 12-Week Mock Interview",
      subPath: "ev/ev.html",
      aptDom: "ev",
      heroClass: "theme-ev",
      heroImg: "../assets/domains/ev-hero.jpg",
      heroAlt: "EV and Power Electronics",
      heroTitleHtml: "EV and<br><span class=\"hero-eco-accent\">Power Electronics</span>",
      subHeadingHtml: "Mock Interview Test",
      pillIcon: "fa-charging-station",
      pillText: "Drive Green &bull; Power Smart",
      bullets: ["Electric Vehicles", "Power Electronics", "Renewable Energy", "Battery Management", "Smart Grids"],
      taglineHtml: "Go<br>Green!",
      overviewTitle: "EV & Power Electronics Overview",
      overviewDesc: "EV & Power Electronics drives clean electrified mobility and smart energy! Get ready with questions on:",
      proTip: "Master SiC/GaN switching, FOC motor drives, BMS SoC/safety interlocks, and HV creepage layout discipline!"
    },
    "robotics": {
      pageTitle: "Robotics and Automation | 12-Week Mock Interview",
      subPath: "robotics/robotics.html",
      aptDom: "robotics",
      heroImg: "../assets/domains/robotics-hero.jpg",
      heroAlt: "Robotics and Automation",
      heroTitleHtml: "Robotics and<br><span class=\"hero-cyan-accent\">Automation</span>",
      subHeadingHtml: "Mock Interview Test",
      pillIcon: "fa-robot",
      pillText: "Automate &bull; Innovate &bull; Transform",
      bullets: ["Robotics Basics", "Control Systems", "Sensors & Actuators", "Automation Systems", "AI in Robotics"],
      taglineHtml: "Build<br>the Future!",
      overviewTitle: "Robotics & Automation Overview",
      overviewDesc: "Robotics & Automation unites kinematics, estimation, controls, and physical AI! Prepare with questions on:",
      proTip: "Practice frames/kinematics, PID/MPC stability, ROS 2 real-time safety, and industrial automation standards!"
    }
  };

  const customMeta = CUSTOM_DOMAIN_META[domainKey] || null;
  const usesModernHub = Boolean(isFullStack || isCyber || isDataScience || customMeta);
  const effectiveYear = yearParam || ((isCyber || isDataScience || customMeta) ? "4th" : "2nd");
  const yearFolder = effectiveYear === "4th" || effectiveYear === "4"
    ? "fourth-year"
    : (effectiveYear === "3rd" || effectiveYear === "3" ? "third-year" : "second-year");
  const domainSubPath = customMeta
    ? customMeta.subPath
    : (isFullStack
      ? "fullstack/fullstack.html"
      : (isCyber ? "cybersecurity/cybersecurity.html" : (isDataScience ? "datascience/datascience.html" : "aiml/aiml.html")));
  const domainPageUrl = `../${yearFolder}/domain/${domainSubPath}`;
  const domainTag = domainKey === "aiml" ? "AIML" : bank.domainTitle;
  const aptDom = customMeta ? customMeta.aptDom : (domainKey === "aiml" ? "ai-ml" : (isDataScience ? "data-science" : domainKey));

  document.title = customMeta
    ? customMeta.pageTitle
    : (isFullStack
      ? "Full Stack Development | 12-Week Mock Interview"
      : (isCyber
        ? "Cyber Security Domain | 12-Week Mock Interview"
        : (isDataScience ? "Data Science & Data Analyst | 12-Week Mock Interview" : "AIML Domain Mock Interview | 12 Weeks • 20 Questions Each")));

  document.getElementById("heroTitle").innerHTML = `<span class="hero-grad-accent">${esc(domainTag)}</span> Domain<br>Mock Interview`;
  document.getElementById("arenaHeroTitle").innerHTML = `<span class="hero-grad-accent">${esc(domainTag)}</span> Domain<br>Mock Interview`;
  document.getElementById("brandHomeLink").href = domainPageUrl;
  document.getElementById("backToDomainLink").href = domainPageUrl;
  document.getElementById("sideAptitudeLink").href = `../second-year/domain/fullstack/aptitude-practice.html?from=${encodeURIComponent(aptDom)}&year=${encodeURIComponent(effectiveYear)}`;
  document.getElementById("sideProfileLink").href = `../second-year/profile.html?from=${encodeURIComponent(aptDom)}`;
  document.getElementById("topProfileAvatar").href = `../second-year/profile.html?from=${encodeURIComponent(aptDom)}`;

  if (usesModernHub) {
    document.getElementById("hubAimlHero")?.classList.add("hidden");
    document.getElementById("arenaAimlHero")?.classList.add("hidden");
    document.getElementById("aimlHubFooter")?.classList.add("hidden");
    document.getElementById("fsHubStatusBar")?.classList.remove("hidden");
    document.getElementById("fsHubFooter")?.classList.remove("hidden");
  }

  if (customMeta) {
    const subHeadingHtml = customMeta.subHeadingHtml
      ? `<div class="hero-sub-heading">${customMeta.subHeadingHtml}</div>`
      : "";
    const pillLabel = customMeta.pillText || "Mock Interview";
    const heroHtml = `
      <div class="custom-hero-art-wrap">
        <img src="${esc(customMeta.heroImg)}" alt="${esc(customMeta.heroAlt)}" class="custom-hero-art-img" />
      </div>
      <div class="fs-hero-center">
        <h1>${customMeta.heroTitleHtml}</h1>
        ${subHeadingHtml}
        <div class="fs-hero-pill"><i class="fa-solid ${esc(customMeta.pillIcon)}"></i> ${pillLabel}</div>
        ${!customMeta.pillText ? `<p class="fs-hero-sub">Sharpen your skills with 12 weeks of interview questions and get ready for your dream job!</p>` : ""}
      </div>
      <div class="custom-hero-right">
        <ul class="fs-stack-list">
          ${customMeta.bullets.map((b) => `<li><span class="fs-check-dot"><i class="fa-solid fa-check"></i></span> ${esc(b)}</li>`).join("")}
        </ul>
        <div class="fs-handwritten">${customMeta.taglineHtml}</div>
      </div>
    `;
    const hubCustomHero = document.getElementById("hubCustomHero");
    const arenaCustomHero = document.getElementById("arenaCustomHero");
    if (hubCustomHero) {
      hubCustomHero.innerHTML = heroHtml;
      if (customMeta.heroClass) hubCustomHero.classList.add(customMeta.heroClass);
      hubCustomHero.classList.remove("hidden");
    }
    if (arenaCustomHero) {
      arenaCustomHero.innerHTML = heroHtml;
      if (customMeta.heroClass) arenaCustomHero.classList.add(customMeta.heroClass);
      arenaCustomHero.classList.remove("hidden");
    }

    if (customMeta.customFooterId === "iotHubFooter") {
      document.getElementById("fsHubFooter")?.classList.add("hidden");
      document.getElementById("iotHubFooter")?.classList.remove("hidden");
    } else {
      const fsFooterText = document.querySelector("#fsHubFooter p");
      if (fsFooterText) {
        fsFooterText.innerHTML = `<strong style="color:#fde047;">Pro Tip:</strong> ${esc(customMeta.proTip)}`;
      }
    }
    document.getElementById("overviewCardTitle").textContent = customMeta.overviewTitle;
    document.getElementById("overviewCardDesc").textContent = customMeta.overviewDesc;
    document.getElementById("overviewBullets").innerHTML = customMeta.bullets
      .map((t) => `<li><span class="check-circle"><i class="fa-solid fa-check"></i></span> ${esc(t)}</li>`)
      .join("");
  } else if (isFullStack) {
    document.getElementById("hubFsHero")?.classList.remove("hidden");
    document.getElementById("arenaFsHero")?.classList.remove("hidden");

    document.getElementById("overviewCardTitle").textContent = "Full Stack Overview";
    document.getElementById("overviewCardDesc").textContent = "Full Stack Development powers modern web products! Get ready with domain-specific questions on:";
    document.getElementById("overviewBullets").innerHTML = [
      "HTML5, CSS3 & JavaScript", "React.js & Hooks", "Node.js & Express.js", "MongoDB & SQL", "Auth, Cloud & Deployment"
    ].map((t) => `<li><span class="check-circle"><i class="fa-solid fa-check"></i></span> ${esc(t)}</li>`).join("");
  } else if (isCyber) {
    document.getElementById("hubCyberHero")?.classList.remove("hidden");
    document.getElementById("arenaCyberHero")?.classList.remove("hidden");

    const fsFooterText = document.querySelector("#fsHubFooter p");
    if (fsFooterText) {
      fsFooterText.innerHTML = `<strong style="color:#fde047;">Pro Tip:</strong> Stay updated with the latest cybersecurity trends and practice regularly!`;
    }

    document.getElementById("overviewCardTitle").textContent = "Cyber Security Overview";
    document.getElementById("overviewCardDesc").textContent = "Cyber Security defends critical digital infrastructure! Get ready with domain-specific questions on:";
    document.getElementById("overviewBullets").innerHTML = [
      "Network Security", "Ethical Hacking", "Cryptography", "Threat Analysis", "Data Security"
    ].map((t) => `<li><span class="check-circle"><i class="fa-solid fa-check"></i></span> ${esc(t)}</li>`).join("");
  } else if (isDataScience) {
    document.getElementById("hubDsHero")?.classList.remove("hidden");
    document.getElementById("arenaDsHero")?.classList.remove("hidden");

    const fsFooterText = document.querySelector("#fsHubFooter p");
    if (fsFooterText) {
      fsFooterText.innerHTML = `<strong style="color:#fde047;">Pro Tip:</strong> Practice regularly, focus on key concepts, and build confidence for your interview!`;
    }

    document.getElementById("overviewCardTitle").textContent = "Data Science Overview";
    document.getElementById("overviewCardDesc").textContent = "Data Science & Analytics drive modern business decisions! Get ready with domain-specific questions on:";
    document.getElementById("overviewBullets").innerHTML = [
      "Python & SQL", "Data Analysis & EDA", "Machine Learning", "Statistics & A/B Testing", "Data Visualization & BI"
    ].map((t) => `<li><span class="check-circle"><i class="fa-solid fa-check"></i></span> ${esc(t)}</li>`).join("");
  }

  const weekSwitchSelect = document.getElementById("weekSwitchSelect");
  weekSwitchSelect.innerHTML = bank.weeks.map((w) =>
    `<option value="${w.week}">Week ${w.week}: ${esc(w.concepts)}</option>`
  ).join("");

  const hubView = document.getElementById("hubView");
  const arenaView = document.getElementById("arenaView");
  const resultView = document.getElementById("resultView");
  const searchInput = document.getElementById("weekSearchInput");
  const sideQuoteCard = document.getElementById("sideQuoteCard");

  let activeWeek = null;
  let activeMode = "mock";
  let curQIdx = 0;
  let userAnswers = {};
  let revealedSet = new Set();
  let secsLeft = 1200;
  let totalDuration = 1200;
  let timerHandle = null;
  let wrongOnly = false;
  let lastResult = null;

  function switchView(which) {
    hubView.classList.toggle("hidden", which !== "hub");
    arenaView.classList.toggle("hidden", which !== "arena");
    resultView.classList.toggle("hidden", which !== "result");
    if (searchInput) {
      searchInput.placeholder = (which === "hub" && usesModernHub)
        ? "Search for domains, topics..."
        : (which === "hub" ? "Search domains, topics..." : "Search for domains...");
    }
    if (sideQuoteCard) {
      sideQuoteCard.innerHTML = which === "hub"
        ? `<i class="fa-solid fa-bullseye q-icon-target"></i><span>Plan Smart...<br>Achieve More...</span>`
        : `<span>Dream Big...<br>Plan Smart...<br>Achieve More...</span><i class="fa-solid fa-star q-icon-star"></i>`;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateProgressIndicators() {
    const saved = loadSaved();
    const completedCount = Object.keys(saved).length;
    const ringPct = Math.round((completedCount / bank.weeks.length) * 100);
    const circ = 194.78;
    const ringBar = document.getElementById("arenaRingBar");
    const ringPctEl = document.getElementById("arenaRingPct");
    const weeksCompText = document.getElementById("arenaWeeksCompletedText");
    if (ringBar) ringBar.style.strokeDashoffset = String(circ - (ringPct / 100) * circ);
    if (ringPctEl) ringPctEl.textContent = `${ringPct}%`;
    if (weeksCompText) weeksCompText.textContent = `${completedCount} / ${bank.weeks.length} Weeks`;

    // Sync Full Stack Hub status strip mini-ring
    const fsRingBar = document.getElementById("fsHubRingBar");
    const fsRingPct = document.getElementById("fsHubRingPct");
    const fsWeeksText = document.getElementById("fsHubWeeksText");
    const fsCirc = 113.1;
    if (fsRingBar) fsRingBar.style.strokeDashoffset = String(fsCirc - (ringPct / 100) * fsCirc);
    if (fsRingPct) fsRingPct.textContent = `${ringPct}%`;
    if (fsWeeksText) fsWeeksText.textContent = `${completedCount} / ${bank.weeks.length} Weeks`;
  }

  function getFsWeekIconSvg(weekNum) {
    const icons = {
      1: `<svg viewBox="0 0 56 48" width="48" height="42" aria-hidden="true"><rect x="8" y="6" width="40" height="26" rx="4" fill="#1e293b" stroke="#60a5fa" stroke-width="2.2"/><text x="28" y="23" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-weight="700" font-size="11">&lt;/&gt;</text><polygon points="2,34 54,34 50,41 6,41" fill="#475569"/></svg>`,
      2: `<svg viewBox="0 0 52 52" width="46" height="46" aria-hidden="true"><g transform="translate(26,26)" fill="none" stroke="#38bdf8" stroke-width="2.2"><circle r="3.6" fill="#38bdf8"/><ellipse rx="20" ry="7.8"/><ellipse rx="20" ry="7.8" transform="rotate(60)"/><ellipse rx="20" ry="7.8" transform="rotate(-60)"/></g></svg>`,
      3: `<svg viewBox="0 0 52 52" width="44" height="44" aria-hidden="true"><polygon points="26,4 46,15 46,37 26,48 6,37 6,15" fill="rgba(34,197,94,0.22)" stroke="#4ade80" stroke-width="2.2"/><text x="26" y="32" text-anchor="middle" fill="#4ade80" font-family="Outfit,sans-serif" font-weight="900" font-size="17">JS</text></svg>`,
      4: `<svg viewBox="0 0 52 52" width="44" height="44" aria-hidden="true"><path d="M26,6 C37,18 39,32 26,44 C13,32 15,18 26,6 Z" fill="#22c55e" stroke="#86efac" stroke-width="1.6"/><line x1="26" y1="12" x2="26" y2="48" stroke="#bbf7d0" stroke-width="2"/></svg>`,
      5: `<svg viewBox="0 0 52 52" width="44" height="44" aria-hidden="true"><circle cx="26" cy="26" r="19" fill="rgba(148,163,184,0.12)" stroke="#cbd5e1" stroke-width="2"/><text x="26" y="32" text-anchor="middle" fill="#f8fafc" font-family="Outfit,sans-serif" font-weight="700" font-size="17">ex</text></svg>`,
      6: `<svg viewBox="0 0 52 52" width="44" height="44" aria-hidden="true"><ellipse cx="26" cy="14" rx="16" ry="5.5" fill="#1d4ed8" stroke="#60a5fa" stroke-width="1.8"/><path d="M10,14 V24 C10,27 42,27 42,24 V14" fill="rgba(37,99,235,0.5)" stroke="#60a5fa" stroke-width="1.8"/><path d="M10,24 V34 C10,37 42,37 42,34 V24" fill="rgba(37,99,235,0.65)" stroke="#60a5fa" stroke-width="1.8"/><path d="M10,34 V42 C10,45 42,45 42,42 V34" fill="rgba(37,99,235,0.8)" stroke="#60a5fa" stroke-width="1.8"/></svg>`,
      7: `<svg viewBox="0 0 52 52" width="46" height="46" aria-hidden="true"><path d="M15,38 H38 C43,38 46,34 46,30 C46,25.5 42.5,22.5 38,22 C37,15 31,11 24,12 C18,13 14,18 14,24 C10,24.5 7,28 7,32 C7,35.5 10.5,38 15,38 Z" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="2"/><path d="M26,33 V21 M21,26 L26,20 L31,26" fill="none" stroke="#e0f2fe" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      8: `<svg viewBox="0 0 52 52" width="44" height="44" aria-hidden="true"><circle cx="26" cy="26" r="8" fill="none" stroke="#60a5fa" stroke-width="3"/><path d="M26,8 V13 M26,39 V44 M8,26 H13 M39,26 H44 M13.3,13.3 L17,17 M35,35 L38.7,38.7 M38.7,13.3 L35,17 M17,35 L13.3,38.7" stroke="#60a5fa" stroke-width="3.6" stroke-linecap="round"/></svg>`,
      9: `<svg viewBox="0 0 52 52" width="44" height="44" aria-hidden="true"><path d="M26,7 L42,13 V25 C42,35 35,42 26,46 C17,42 10,35 10,25 V13 Z" fill="rgba(59,130,246,0.28)" stroke="#60a5fa" stroke-width="2.2"/><path d="M19,26 L24,31 L34,20" fill="none" stroke="#93c5fd" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      10: `<svg viewBox="0 0 52 52" width="46" height="46" aria-hidden="true"><path d="M14,37 H38 C43,37 46,33.5 46,29.5 C46,25 42,22 37.5,22 C36.5,15.5 31,11.5 24.5,12 C18.5,12.5 14.5,17 14,23 C9.5,24 7,27.5 7,31.5 C7,35 10,37 14,37 Z" fill="rgba(96,165,250,0.24)" stroke="#93c5fd" stroke-width="2"/><path d="M26,31 V20 M21.5,24.5 L26,19.5 L30.5,24.5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>`,
      11: `<svg viewBox="0 0 52 52" width="44" height="44" aria-hidden="true"><path fill="#f8fafc" d="M26 7C15.5 7 7 15.5 7 26c0 8.4 5.4 15.5 13 18 .9.2 1.3-.4 1.3-.9v-3.2c-5.3 1.1-6.4-2.5-6.4-2.5-.9-2.2-2.1-2.8-2.1-2.8-1.7-1.2.1-1.2.1-1.2 1.9.1 2.9 2 2.9 2 1.7 2.9 4.5 2.1 5.6 1.6.2-1.2.7-2.1 1.2-2.6-4.2-.5-8.7-2.1-8.7-9.4 0-2.1.7-3.8 2-5.1-.2-.5-.9-2.5.2-5.1 0 0 1.6-.5 5.2 2a18 18 0 0 1 9.5 0c3.6-2.5 5.2-2 5.2-2 1.1 2.6.4 4.6.2 5.1 1.2 1.3 2 3 2 5.1 0 7.3-4.5 8.9-8.7 9.4.7.6 1.3 1.7 1.3 3.5v5.2c0 .5.4 1.1 1.3.9 7.6-2.5 13-9.6 13-18C45 15.5 36.5 7 26 7z"/></svg>`,
      12: `<svg viewBox="0 0 52 52" width="44" height="44" aria-hidden="true"><path d="M16,10 H36 V22 C36,29 31.5,33 26,33 C20.5,33 16,29 16,22 Z" fill="#f59e0b" stroke="#fde047" stroke-width="1.6"/><path d="M16,14 H10 C10,21 13,24 16,24 M36,14 H42 C42,21 39,24 36,24" fill="none" stroke="#fbbf24" stroke-width="2.2"/><rect x="23.5" y="33" width="5" height="7" fill="#fbbf24"/><rect x="17" y="40" width="18" height="4.5" rx="2" fill="#fde047"/></svg>`
    };
    return icons[weekNum] || icons[1];
  }

  function getCyberWeekIconSvg(weekNum) {
    const icons = {
      1: `<svg viewBox="0 0 56 56" width="54" height="54" aria-hidden="true"><path d="M28 6 L48 14 V28 C48 40 39 48 28 52 C17 48 8 40 8 28 V14 Z" fill="rgba(168,85,247,0.28)" stroke="#c084fc" stroke-width="2.4"/><rect x="20" y="25" width="16" height="13" rx="3" fill="#e9d5ff"/><path d="M23 25 V20 A5 5 0 0 1 33 20 V25" fill="none" stroke="#e9d5ff" stroke-width="2.6"/><circle cx="28" cy="31.5" r="2" fill="#4c1d95"/></svg>`,
      2: `<svg viewBox="0 0 56 56" width="54" height="54" aria-hidden="true"><rect x="6" y="13" width="34" height="22" rx="3" fill="rgba(59,130,246,0.22)" stroke="#60a5fa" stroke-width="2.2"/><polygon points="2,38 42,38 39,43 5,43" fill="#60a5fa"/><path d="M40 20 L51 24 V33 C51 40 46 45 40 47 C34 45 29 40 29 33 V24 Z" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2"/><rect x="36" y="31" width="8" height="7" rx="1.5" fill="#e0f2fe"/><path d="M37.5 31 V28.5 A2.5 2.5 0 0 1 42.5 28.5 V31" fill="none" stroke="#e0f2fe" stroke-width="1.6"/></svg>`,
      3: `<svg viewBox="0 0 56 56" width="54" height="54" aria-hidden="true"><g fill="rgba(168,85,247,0.34)" stroke="#c084fc" stroke-width="1.8"><rect x="7" y="18" width="18" height="8" rx="1.5"/><rect x="27" y="18" width="14" height="8" rx="1.5"/><rect x="7" y="28" width="11" height="8" rx="1.5"/><rect x="20" y="28" width="18" height="8" rx="1.5"/><rect x="7" y="38" width="18" height="8" rx="1.5"/><rect x="27" y="38" width="12" height="8" rx="1.5"/></g><path d="M41 44 C49 44 51 35 45 28 C44 33 41 33 41 28 C41 22 45 16 40 12 C37 18 33 21 33 29 C33 38 35 44 41 44 Z" fill="#f472b6" stroke="#fbcfe8" stroke-width="1.6"/></svg>`,
      4: `<svg viewBox="0 0 56 56" width="54" height="54" aria-hidden="true"><g stroke="#38bdf8" stroke-width="1.8"><line x1="28" y1="8" x2="28" y2="16"/><line x1="28" y1="40" x2="28" y2="48"/><line x1="8" y1="28" x2="16" y2="28"/><line x1="40" y1="28" x2="48" y2="28"/><line x1="14" y1="14" x2="20" y2="20"/><line x1="36" y1="36" x2="42" y2="42"/><line x1="42" y1="14" x2="36" y2="20"/><line x1="20" y1="36" x2="14" y2="42"/></g><circle cx="28" cy="8" r="2.5" fill="#60a5fa"/><circle cx="28" cy="48" r="2.5" fill="#60a5fa"/><circle cx="8" cy="28" r="2.5" fill="#60a5fa"/><circle cx="48" cy="28" r="2.5" fill="#60a5fa"/><path d="M28 15 L40 20 V29 C40 37 35 42 28 45 C21 42 16 37 16 29 V20 Z" fill="rgba(59,130,246,0.34)" stroke="#60a5fa" stroke-width="2"/><rect x="23" y="27" width="10" height="8" rx="2" fill="#e0f2fe"/><path d="M25 27 V24 A3 3 0 0 1 31 24 V27" fill="none" stroke="#e0f2fe" stroke-width="1.8"/></svg>`,
      5: `<svg viewBox="0 0 56 56" width="54" height="54" aria-hidden="true"><path d="M28 7 C20 7 15 16 15 24 L11 32 H45 L41 24 C41 16 36 7 28 7 Z" fill="rgba(99,102,241,0.35)" stroke="#818cf8" stroke-width="2"/><ellipse cx="28" cy="21" rx="6.5" ry="7.5" fill="#070c26"/><rect x="12" y="31" width="32" height="17" rx="3" fill="#1e293b" stroke="#60a5fa" stroke-width="2"/><rect x="25" y="37" width="6" height="5" rx="1" fill="#38bdf8"/><path d="M26.5 37 V35.2 A1.5 1.5 0 0 1 29.5 35.2 V37" fill="none" stroke="#38bdf8" stroke-width="1.3"/></svg>`,
      6: `<svg viewBox="0 0 56 56" width="54" height="54" aria-hidden="true"><circle cx="23" cy="26" r="15" fill="rgba(56,189,248,0.14)" stroke="#60a5fa" stroke-width="2"/><ellipse cx="23" cy="26" rx="7" ry="15" fill="none" stroke="#60a5fa" stroke-width="1.6"/><line x1="8" y1="26" x2="38" y2="26" stroke="#60a5fa" stroke-width="1.6"/><path d="M11 19 H35 M11 33 H35" stroke="#60a5fa" stroke-width="1.4"/><path d="M39 24 L49 28 V36 C49 43 44 47 39 49 C34 47 29 43 29 36 V28 Z" fill="rgba(139,92,246,0.45)" stroke="#c084fc" stroke-width="2"/><rect x="35" y="34" width="8" height="6.5" rx="1.5" fill="#f3e8ff"/></svg>`,
      7: `<svg viewBox="0 0 56 56" width="54" height="54" aria-hidden="true"><ellipse cx="23" cy="14" rx="14" ry="5" fill="#1d4ed8" stroke="#60a5fa" stroke-width="1.8"/><path d="M9 14 V24 C9 27 37 27 37 24 V14 M9 24 V34 C9 37 37 37 37 34 V24 M9 34 V43 C9 46 37 46 37 43 V34" fill="rgba(37,99,235,0.42)" stroke="#60a5fa" stroke-width="1.8"/><rect x="33" y="31" width="15" height="13" rx="3" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.5"/><path d="M36 31 V26 A4.5 4.5 0 0 1 45 26 V31" fill="none" stroke="#e0f2fe" stroke-width="2.2"/><circle cx="40.5" cy="37.5" r="2" fill="#0f172a"/></svg>`,
      8: `<svg viewBox="0 0 56 56" width="54" height="54" aria-hidden="true"><ellipse cx="28" cy="31" rx="11" ry="13" fill="rgba(168,85,247,0.42)" stroke="#c084fc" stroke-width="2.2"/><circle cx="28" cy="17" r="5" fill="#c084fc"/><path d="M24 12 L20 7 M32 12 L36 7 M17 24 L9 20 M16 31 H8 M18 39 L10 44 M39 24 L47 20 M40 31 H48 M38 39 L46 44" stroke="#e9d5ff" stroke-width="2.2" stroke-linecap="round"/><line x1="28" y1="22" x2="28" y2="44" stroke="#e9d5ff" stroke-width="1.6"/></svg>`,
      9: `<svg viewBox="0 0 56 56" width="54" height="54" aria-hidden="true"><rect x="7" y="15" width="36" height="26" rx="4" fill="rgba(59,130,246,0.22)" stroke="#60a5fa" stroke-width="2.2"/><path d="M8 17 L25 30 L42 17" fill="none" stroke="#60a5fa" stroke-width="2"/><rect x="34" y="29" width="14" height="12" rx="3" fill="#a855f7" stroke="#f3e8ff" stroke-width="1.5"/><path d="M37 29 V25 A4 4 0 0 1 45 25 V29" fill="none" stroke="#f3e8ff" stroke-width="2"/></svg>`,
      10: `<svg viewBox="0 0 56 56" width="54" height="54" aria-hidden="true"><path d="M15 39 H41 C46 39 49 35 49 31 C49 26.5 45.5 23 41 22.5 C39.5 15 33 11 26 11.5 C19.5 12 15 17 14.5 23.5 C10 24.5 7 28 7 32 C7 36 10.5 39 15 39 Z" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="2.2"/><rect x="22" y="26" width="12" height="10" rx="2.5" fill="#e0f2fe"/><path d="M24.5 26 V23 A3.5 3.5 0 0 1 31.5 23 V26" fill="none" stroke="#e0f2fe" stroke-width="2"/></svg>`,
      11: `<svg viewBox="0 0 56 56" width="54" height="54" aria-hidden="true"><path d="M28 7 L47 14.5 V28 C47 39.5 38.5 47.5 28 51 C17.5 47.5 9 39.5 9 28 V14.5 Z" fill="rgba(59,130,246,0.3)" stroke="#60a5fa" stroke-width="2.2"/><path d="M20 28 L26 34 L37 22" fill="none" stroke="#e0f2fe" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      12: `<svg viewBox="0 0 56 56" width="54" height="54" aria-hidden="true"><rect x="11" y="9" width="28" height="36" rx="4" fill="rgba(59,130,246,0.24)" stroke="#60a5fa" stroke-width="2"/><line x1="17" y1="18" x2="33" y2="18" stroke="#93c5fd" stroke-width="2.2" stroke-linecap="round"/><line x1="17" y1="24" x2="33" y2="24" stroke="#93c5fd" stroke-width="2.2" stroke-linecap="round"/><line x1="17" y1="30" x2="26" y2="30" stroke="#93c5fd" stroke-width="2.2" stroke-linecap="round"/><circle cx="38" cy="37" r="7.5" fill="#8b5cf6" stroke="#e9d5ff" stroke-width="1.8"/><path d="M35 44 V51 L38 49 L41 51 V44" fill="#c084fc"/></svg>`
    };
    return icons[weekNum] || icons[1];
  }

  function getDsWeekIconSvg(weekNum) {
    const icons = {
      1: `<svg viewBox="0 0 52 52" width="46" height="46" aria-hidden="true"><ellipse cx="26" cy="13" rx="16" ry="5.5" fill="#1d4ed8" stroke="#60a5fa" stroke-width="1.8"/><path d="M10 13 V23 C10 26 42 26 42 23 V13 M10 23 V33 C10 36 42 36 42 33 V23 M10 33 V42 C10 45 42 45 42 42 V33" fill="rgba(56,189,248,0.34)" stroke="#60a5fa" stroke-width="1.8"/></svg>`,
      2: `<svg viewBox="0 0 52 52" width="46" height="46" aria-hidden="true"><rect x="8" y="32" width="7" height="12" rx="1.5" fill="#60a5fa"/><rect x="19" y="25" width="7" height="19" rx="1.5" fill="#38bdf8"/><rect x="30" y="18" width="7" height="26" rx="1.5" fill="#818cf8"/><path d="M8 22 L20 14 L29 18 L43 8" fill="none" stroke="#67e8f9" stroke-width="2.6" stroke-linecap="round"/><polygon points="44,6 37,8 42,13" fill="#67e8f9"/></svg>`,
      3: `<svg viewBox="0 0 52 52" width="46" height="46" aria-hidden="true"><path d="M25.5 7 C17 7 18 11 18 11 V16 H26 V18 H14 C10 18 8 22 8 27 C8 32 10 35 14 35 H17 V29 C17 25 20 23 24 23 H32 C35 23 37 21 37 18 V12 C37 9 33 7 25.5 7 Z" fill="#3b82f6"/><circle cx="21" cy="12" r="1.6" fill="#fff"/><path d="M26.5 45 C35 45 34 41 34 41 V36 H26 V34 H38 C42 34 44 30 44 25 C44 20 42 17 38 17 H35 V23 C35 27 32 29 28 29 H20 C17 29 15 31 15 34 V40 C15 43 19 45 26.5 45 Z" fill="#facc15"/><circle cx="31" cy="40" r="1.6" fill="#0f172a"/></svg>`,
      4: `<svg viewBox="0 0 52 52" width="46" height="46" aria-hidden="true"><line x1="6" y1="42" x2="46" y2="42" stroke="#93c5fd" stroke-width="2"/><line x1="26" y1="10" x2="26" y2="42" stroke="#60a5fa" stroke-width="1.5" stroke-dasharray="3,2"/><path d="M7 40 C14 40 18 12 26 12 C34 12 38 40 45 40 Z" fill="rgba(59,130,246,0.34)" stroke="#38bdf8" stroke-width="2.2"/></svg>`,
      5: `<svg viewBox="0 0 52 52" width="46" height="46" aria-hidden="true"><rect x="7" y="10" width="38" height="26" rx="4" fill="rgba(59,130,246,0.22)" stroke="#60a5fa" stroke-width="2"/><polyline points="12,30 19,22 26,26 36,15 41,19" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/><line x1="26" y1="36" x2="26" y2="43" stroke="#93c5fd" stroke-width="2.4"/><line x1="17" y1="43" x2="35" y2="43" stroke="#93c5fd" stroke-width="2.4" stroke-linecap="round"/></svg>`,
      6: `<svg viewBox="0 0 52 52" width="46" height="46" aria-hidden="true"><path d="M25 10 C18 9 13 14 14 20 C9 22 9 30 14 33 C13 39 19 43 25 40 V10 Z M27 10 C34 9 39 14 38 20 C43 22 43 30 38 33 C39 39 33 43 27 40 V10 Z" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="2.2"/><path d="M17 20 C20 18 22 22 25 20 M16 30 C19 28 22 32 25 30 M35 20 C32 18 30 22 27 20 M36 30 C33 28 30 32 27 30" fill="none" stroke="#c084fc" stroke-width="1.8" stroke-linecap="round"/></svg>`,
      7: `<svg viewBox="0 0 52 52" width="46" height="46" aria-hidden="true"><ellipse cx="32" cy="21" rx="12" ry="4.2" fill="#1d4ed8" stroke="#60a5fa" stroke-width="1.6"/><path d="M20 21 V38 C20 41 44 41 44 38 V21" fill="rgba(56,189,248,0.28)" stroke="#60a5fa" stroke-width="1.6"/><path d="M8 14 C16 9 25 11 30 18" fill="none" stroke="#93c5fd" stroke-width="3.2" stroke-linecap="round"/><line x1="21" y1="14" x2="10" y2="39" stroke="#cbd5e1" stroke-width="2.8" stroke-linecap="round"/></svg>`,
      8: `<svg viewBox="0 0 52 52" width="46" height="46" aria-hidden="true"><rect x="9" y="10" width="15" height="32" rx="3" fill="rgba(59,130,246,0.28)" stroke="#60a5fa" stroke-width="1.8"/><rect x="28" y="10" width="15" height="32" rx="3" fill="rgba(139,92,246,0.28)" stroke="#a78bfa" stroke-width="1.8"/><circle cx="14" cy="18" r="1.5" fill="#38bdf8"/><circle cx="14" cy="26" r="1.5" fill="#38bdf8"/><circle cx="33" cy="18" r="1.5" fill="#c084fc"/><circle cx="33" cy="26" r="1.5" fill="#c084fc"/></svg>`,
      9: `<svg viewBox="0 0 52 52" width="46" height="46" aria-hidden="true"><rect x="10" y="28" width="7" height="16" rx="2" fill="#f59e0b"/><rect x="21" y="20" width="7" height="24" rx="2" fill="#fbbf24"/><rect x="32" y="11" width="7" height="33" rx="2" fill="#fde047"/></svg>`,
      10: `<svg viewBox="0 0 52 52" width="46" height="46" aria-hidden="true"><rect x="9" y="31" width="6" height="12" rx="1.5" fill="#3b82f6"/><rect x="18" y="26" width="6" height="17" rx="1.5" fill="#60a5fa"/><rect x="27" y="21" width="6" height="22" rx="1.5" fill="#38bdf8"/><rect x="36" y="15" width="6" height="28" rx="1.5" fill="#818cf8"/><path d="M8 22 C18 20 27 15 41 9" fill="none" stroke="#67e8f9" stroke-width="2.4" stroke-linecap="round"/><polygon points="43,7 36,9 40,14" fill="#67e8f9"/></svg>`,
      11: `<svg viewBox="0 0 52 52" width="46" height="46" aria-hidden="true"><circle cx="26" cy="17" r="8" fill="#fde047" opacity="0.92"/><rect x="22.5" y="25" width="7" height="4" rx="1" fill="#cbd5e1"/><rect x="12" y="34" width="6" height="10" rx="1.5" fill="#38bdf8"/><rect x="22" y="31" width="6" height="13" rx="1.5" fill="#60a5fa"/><rect x="32" y="27" width="6" height="17" rx="1.5" fill="#a78bfa"/></svg>`,
      12: `<svg viewBox="0 0 56 48" width="48" height="42" aria-hidden="true"><rect x="8" y="6" width="40" height="26" rx="4" fill="#1e293b" stroke="#60a5fa" stroke-width="2.2"/><text x="28" y="23" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-weight="700" font-size="11">&lt;/&gt;</text><polygon points="2,34 54,34 50,41 6,41" fill="#475569"/></svg>`
    };
    return icons[weekNum] || icons[1];
  }

  function getIotWeekIconSvg(weekNum) {
    const icons = {
      1: `<svg viewBox="0 0 56 56" width="52" height="52" aria-hidden="true"><rect x="15" y="15" width="26" height="26" rx="4" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="2.2"/><rect x="22" y="22" width="12" height="12" rx="2" fill="#60a5fa"/><path d="M21 7 V15 M28 7 V15 M35 7 V15 M21 41 V49 M28 41 V49 M35 41 V49 M7 21 H15 M7 28 H15 M7 35 H15 M41 21 H49 M41 28 H49 M41 35 H49" stroke="#93c5fd" stroke-width="2.2" stroke-linecap="round"/></svg>`,
      2: `<svg viewBox="0 0 56 56" width="52" height="52" aria-hidden="true"><polygon points="28,18 18,48 38,48" fill="none" stroke="#60a5fa" stroke-width="2.2"/><line x1="22" y1="36" x2="34" y2="36" stroke="#60a5fa" stroke-width="2"/><circle cx="28" cy="15" r="3" fill="#38bdf8"/><path d="M19 10 A14 14 0 0 1 37 10 M13 6 A22 22 0 0 1 43 6" fill="none" stroke="#a78bfa" stroke-width="2" stroke-linecap="round"/></svg>`,
      3: `<svg viewBox="0 0 56 56" width="52" height="52" aria-hidden="true"><path d="M16 32 H40 C44 32 47 29 47 25 C47 21 44 18 40 17.5 C38.5 11 33 8 27 8.5 C21 9 17 13 16.5 18.5 C12.5 19 10 22 10 25.5 C10 29.5 12.5 32 16 32 Z" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="2"/><circle cx="16" cy="45" r="3.5" fill="#c084fc"/><circle cx="28" cy="45" r="3.5" fill="#60a5fa"/><circle cx="40" cy="45" r="3.5" fill="#38bdf8"/><path d="M28 32 V41 M22 32 L16 41 M34 32 L40 41" stroke="#93c5fd" stroke-width="1.8"/></svg>`,
      4: `<svg viewBox="0 0 56 56" width="52" height="52" aria-hidden="true"><path d="M24 11 A4 4 0 0 1 32 11 V31 A8 8 0 1 1 24 31 Z" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2.2"/><circle cx="28" cy="38" r="4" fill="#a855f7"/><line x1="28" y1="18" x2="28" y2="35" stroke="#c084fc" stroke-width="2.4"/><line x1="36" y1="18" x2="42" y2="18" stroke="#93c5fd" stroke-width="2" stroke-linecap="round"/><line x1="36" y1="24" x2="44" y2="24" stroke="#93c5fd" stroke-width="2" stroke-linecap="round"/></svg>`,
      5: `<svg viewBox="0 0 56 56" width="52" height="52" aria-hidden="true"><polyline points="9,26 28,10 47,26" fill="none" stroke="#60a5fa" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 23 V46 H42 V23" fill="rgba(59,130,246,0.18)" stroke="#38bdf8" stroke-width="2"/><path d="M22 33 A9 9 0 0 1 34 33 M25 36 A5 5 0 0 1 31 36" fill="none" stroke="#67e8f9" stroke-width="2" stroke-linecap="round"/><circle cx="28" cy="40" r="1.8" fill="#67e8f9"/></svg>`,
      6: `<svg viewBox="0 0 56 56" width="52" height="52" aria-hidden="true"><rect x="20" y="7" width="16" height="7" rx="2" fill="#4f46e5"/><rect x="20" y="42" width="16" height="7" rx="2" fill="#4f46e5"/><rect x="15" y="14" width="26" height="28" rx="6" fill="rgba(139,92,246,0.25)" stroke="#c084fc" stroke-width="2.2"/><path d="M28 33 C28 33 21 28.5 21 24.5 A3.5 3.5 0 0 1 28 23.5 A3.5 3.5 0 0 1 35 24.5 C35 28.5 28 33 28 33 Z" fill="#f472b6"/></svg>`,
      7: `<svg viewBox="0 0 56 56" width="52" height="52" aria-hidden="true"><path d="M8 46 V26 L18 32 V26 L28 32 V26 L38 32 V16 H48 V46 Z" fill="rgba(56,189,248,0.24)" stroke="#60a5fa" stroke-width="2"/><rect x="13" y="37" width="6" height="5" fill="#93c5fd"/><rect x="23" y="37" width="6" height="5" fill="#93c5fd"/><rect x="33" y="37" width="6" height="5" fill="#93c5fd"/><path d="M40 11 C42 8 46 8 48 11" fill="none" stroke="#a78bfa" stroke-width="2" stroke-linecap="round"/></svg>`,
      8: `<svg viewBox="0 0 56 56" width="52" height="52" aria-hidden="true"><path d="M28 7 L46 14 V28 C46 39.5 38 47 28 50.5 C18 47 10 39.5 10 28 V14 Z" fill="rgba(59,130,246,0.24)" stroke="#38bdf8" stroke-width="2.2"/><rect x="21" y="25" width="14" height="11" rx="2.5" fill="#e0f2fe"/><path d="M24 25 V21 A4 4 0 0 1 32 21 V25" fill="none" stroke="#e0f2fe" stroke-width="2.2"/></svg>`,
      9: `<svg viewBox="0 0 56 56" width="52" height="52" aria-hidden="true"><path d="M10 34 L15 22 H40 L46 34 V42 H41 V45 H36 V42 H20 V45 H15 V42 H10 Z" fill="rgba(56,189,248,0.24)" stroke="#38bdf8" stroke-width="2"/><circle cx="17" cy="36" r="2.5" fill="#e0f2fe"/><circle cx="39" cy="36" r="2.5" fill="#e0f2fe"/><path d="M22 14 A9 9 0 0 1 34 14 M18 10 A14 14 0 0 1 38 10" fill="none" stroke="#a78bfa" stroke-width="2" stroke-linecap="round"/></svg>`,
      10: `<svg viewBox="0 0 56 56" width="52" height="52" aria-hidden="true"><path d="M16 33 H40 C44 33 47 29.5 47 25.5 C47 21 43.5 18 39 17.5 C37.5 11.5 32 8 26 8.5 C20 9 16 13.5 15.5 19 C11.5 20 9 23 9 26.5 C9 30.5 12 33 16 33 Z" fill="rgba(139,92,246,0.24)" stroke="#a78bfa" stroke-width="2"/><path d="M28 26 V17 M24 21 L28 16.5 L32 21" fill="none" stroke="#67e8f9" stroke-width="2.2" stroke-linecap="round"/><circle cx="19" cy="44" r="3" fill="#38bdf8"/><circle cx="28" cy="44" r="3" fill="#60a5fa"/><circle cx="37" cy="44" r="3" fill="#c084fc"/><path d="M28 33 V41 M23 33 L19 41 M33 33 L37 41" stroke="#93c5fd" stroke-width="1.6"/></svg>`,
      11: `<svg viewBox="0 0 56 56" width="52" height="52" aria-hidden="true"><circle cx="28" cy="28" r="17" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="2"/><ellipse cx="28" cy="28" rx="8" ry="17" fill="none" stroke="#60a5fa" stroke-width="1.6"/><line x1="11" y1="28" x2="45" y2="28" stroke="#60a5fa" stroke-width="1.6"/><circle cx="28" cy="11" r="2.5" fill="#c084fc"/><circle cx="28" cy="45" r="2.5" fill="#c084fc"/><circle cx="11" cy="28" r="2.5" fill="#67e8f9"/><circle cx="45" cy="28" r="2.5" fill="#67e8f9"/></svg>`,
      12: `<svg viewBox="0 0 52 52" width="48" height="48" aria-hidden="true"><path d="M16,10 H36 V22 C36,29 31.5,33 26,33 C20.5,33 16,29 16,22 Z" fill="#f59e0b" stroke="#fde047" stroke-width="1.8"/><path d="M16,14 H10 C10,21 13,24 16,24 M36,14 H42 C42,21 39,24 36,24" fill="none" stroke="#fbbf24" stroke-width="2.2"/><rect x="23.5" y="33" width="5" height="7" fill="#fbbf24"/><rect x="17" y="40" width="18" height="4.5" rx="2" fill="#fde047"/></svg>`
    };
    return icons[weekNum] || icons[1];
  }

  function renderWeeksGrid(search = "") {
    updateProgressIndicators();
    const saved = loadSaved();
    const q = search.trim().toLowerCase();
    const list = bank.weeks.filter((w) => !q || `${w.week} week ${w.week} ${w.title} ${w.concepts}`.toLowerCase().includes(q));
    const grid = document.getElementById("weeksGrid");
    grid.innerHTML = list.map((w) => {
      const rec = saved[`w${w.week}`];
      const passed = rec && rec.pct >= 70;
      const rowIdx = Math.floor((w.week - 1) / 4);
      const colIdx = (w.week - 1) % 4;
      const isViolet = ((rowIdx + colIdx) % 2) === 0;
      const subtitleText = isDataScience ? w.concepts : `${w.questions.length} Questions`;
      return `
        <article class="week-card ${isViolet ? "theme-v" : ""} ${passed ? "passed" : ""}" data-card-week="${w.week}" title="${esc(w.concepts)}">
          ${isCyber
            ? `<div class="wk-cyber-icon">${getCyberWeekIconSvg(w.week)}</div>`
            : (domainKey === "iot"
              ? `<div class="wk-cyber-icon">${getIotWeekIconSvg(w.week)}</div>`
              : `<div class="cal-badge" aria-hidden="true"><div class="cal-cap"><span class="cal-ring"></span><span class="cal-ring"></span></div><div class="cal-num">${w.week}</div></div>`)
          }
          <div class="wk-body">
            <div class="wk-title-row">
              <h3>Week ${w.week}</h3>
              ${rec ? `<span class="wk-score-dot">${rec.pct}%</span>` : ""}
            </div>
            <div class="wk-qcount">${esc(subtitleText)}</div>
            ${!usesModernHub ? `<div class="wk-topics">${esc(w.concepts)}</div>` : ""}
            <button type="button" class="btn-start-now" data-start-week="${w.week}">
              Start Now <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>
          ${isFullStack ? `<div class="wk-tech-icon">${getFsWeekIconSvg(w.week)}</div>` : ""}
          ${isDataScience ? `<div class="wk-tech-icon">${getDsWeekIconSvg(w.week)}</div>` : ""}
        </article>
      `;
    }).join("") || `<p style="color:var(--muted);">No weeks matched "${esc(search)}".</p>`;

    grid.querySelectorAll("[data-start-week]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        startWeekTest(parseInt(btn.dataset.startWeek, 10));
      });
    });
    grid.querySelectorAll("[data-card-week]").forEach((card) => {
      card.addEventListener("click", () => startWeekTest(parseInt(card.dataset.cardWeek, 10)));
    });
  }

  function startWeekTest(weekNum, modeOverride = null) {
    const wk = bank.weeks.find((w) => w.week === weekNum);
    if (!wk) return;
    activeWeek = wk;
    activeMode = modeOverride || "mock";
    curQIdx = 0;
    userAnswers = {};
    revealedSet = new Set();
    totalDuration = (wk.durationMinutes || 20) * 60;
    secsLeft = totalDuration;
    clearInterval(timerHandle);

    weekSwitchSelect.value = String(wk.week);
    updateModeUI();
    updateProgressIndicators();
    switchView("arena");
    renderArena();
  }

  function startQuizTimer() {
    clearInterval(timerHandle);
    totalDuration = (activeWeek.durationMinutes || 20) * 60;
    secsLeft = totalDuration;
    updateTimerUI();
    timerHandle = setInterval(() => {
      secsLeft = Math.max(0, secsLeft - 1);
      updateTimerUI();
      if (secsLeft <= 0) {
        clearInterval(timerHandle);
        finishTest(true);
      }
    }, 1000);
  }

  function updateTimerUI() {
    const m = String(Math.floor(secsLeft / 60)).padStart(2, "0");
    const s = String(secsLeft % 60).padStart(2, "0");
    document.getElementById("timerText").textContent = `${m}:${s}`;
    const box = document.getElementById("timerDisplay");
    box.classList.toggle("warn", secsLeft <= 300 && secsLeft > 120);
    box.classList.toggle("danger", secsLeft <= 120);
  }

  function updateModeUI() {
    document.querySelectorAll(".mode-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.mode === activeMode);
    });
    const timerEl = document.getElementById("timerDisplay");
    const peekBtn = document.getElementById("peekNoteBtn");
    const questionPane = document.getElementById("questionPane");
    const studyPane = document.getElementById("studyPane");

    if (activeMode === "quiz") {
      timerEl.classList.remove("hidden");
      peekBtn.classList.add("hidden");
      questionPane.classList.remove("hidden");
      studyPane.classList.add("hidden");
      startQuizTimer();
    } else if (activeMode === "study") {
      clearInterval(timerHandle);
      timerEl.classList.add("hidden");
      questionPane.classList.add("hidden");
      studyPane.classList.remove("hidden");
    } else {
      clearInterval(timerHandle);
      timerEl.classList.add("hidden");
      peekBtn.classList.remove("hidden");
      questionPane.classList.remove("hidden");
      studyPane.classList.add("hidden");
    }
  }

  function renderArena() {
    if (!activeWeek) return;
    const modeLabel = activeMode === "quiz"
      ? `<i class="fa-regular fa-file-lines"></i> Quiz Mode - Week ${activeWeek.week}`
      : activeMode === "study"
        ? `<i class="fa-solid fa-book-open"></i> Study Materials - Week ${activeWeek.week}`
        : `<i class="fa-solid fa-microphone"></i> Mock Interview - Week ${activeWeek.week}`;

    document.getElementById("arenaWeekBadge").innerHTML = modeLabel;
    document.getElementById("arenaWeekTitle").textContent = activeWeek.concepts;
    document.getElementById("arenaTotalQCount").textContent = `${activeWeek.questions.length} Questions`;

    if (activeMode === "study") {
      renderStudyMaterials();
      return;
    }
    renderQuestion();
  }

  function renderQuestion() {
    const qs = activeWeek.questions;
    const qObj = getNormalizedQuestion(qs[curQIdx]);
    const isRevealed = activeMode === "mock" && revealedSet.has(qObj.id);
    const picked = userAnswers[qObj.id];

    document.getElementById("arenaQBadge").textContent = `Q${curQIdx + 1}`;
    document.getElementById("arenaQText").innerHTML = fmt(qObj.q);

    const optsEl = document.getElementById("arenaOptsList");
    optsEl.innerHTML = qObj.opts.map((opt, idx) => {
      const letter = String.fromCharCode(65 + idx);
      let cls = picked === idx ? "selected" : "";
      if (isRevealed) {
        if (idx === qObj.ans) cls += " correct-reveal";
        else if (picked === idx) cls += " wrong-reveal";
      }
      return `
        <div role="button" tabindex="0" class="opt-btn ${cls}" data-opt-pick="${idx}">
          <span class="opt-radio" aria-hidden="true"></span>
          <span><strong class="opt-prefix">${letter}.</strong> ${fmt(opt)}</span>
        </div>
      `;
    }).join("");

    optsEl.querySelectorAll("[data-opt-pick]").forEach((btn) => {
      const pick = () => {
        userAnswers[qObj.id] = parseInt(btn.dataset.optPick, 10);
        renderQuestion();
      };
      btn.addEventListener("click", pick);
      btn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); }
      });
    });

    const noteBox = document.getElementById("instantNoteBox");
    if (isRevealed) {
      noteBox.classList.remove("hidden");
      noteBox.innerHTML = `<strong style="color:#34d399;">Answer (${String.fromCharCode(65 + qObj.ans)}):</strong> ${fmt(qObj.opts[qObj.ans])}<br><span style="color:#67e8f9;font-weight:700;">Interview Note:</span> ${fmt(qObj.exp)}`;
    } else {
      noteBox.classList.add("hidden");
      noteBox.innerHTML = "";
    }

    const peekBtn = document.getElementById("peekNoteBtn");
    peekBtn.innerHTML = isRevealed
      ? `<i class="fa-regular fa-eye-slash"></i> Hide Answer`
      : `<i class="fa-regular fa-lightbulb"></i> Check Answer`;

    document.getElementById("prevQBtn").disabled = curQIdx === 0;
    document.getElementById("nextQBtn").style.display = curQIdx < qs.length - 1 ? "inline-flex" : "none";

    const dotsEl = document.getElementById("qDotsGrid");
    dotsEl.innerHTML = qs.map((raw, i) => {
      const nq = getNormalizedQuestion(raw);
      const cls = [
        userAnswers[nq.id] !== undefined ? "answered" : "",
        i === curQIdx ? "current" : ""
      ].filter(Boolean).join(" ");
      return `<div role="button" tabindex="0" class="q-strip-dot ${cls}" data-jump-q="${i}" title="Question ${i + 1}">${i + 1}</div>`;
    }).join("");
    dotsEl.querySelectorAll("[data-jump-q]").forEach((b) => {
      b.addEventListener("click", () => { curQIdx = parseInt(b.dataset.jumpQ, 10); renderQuestion(); });
    });
  }

  function renderStudyMaterials() {
    const listEl = document.getElementById("studyMaterialsList");
    listEl.innerHTML = activeWeek.questions.map((raw, i) => {
      const nq = getNormalizedQuestion(raw);
      const letter = String.fromCharCode(65 + nq.ans);
      return `
        <article class="study-item">
          <div class="study-item-q"><span style="color:#a78bfa;">Q${i + 1}.</span> ${fmt(nq.q)}</div>
          <div class="study-item-ans">✓ Key Answer (${letter}): ${fmt(nq.opts[nq.ans])}</div>
          <div class="study-item-exp"><strong>Interview Tip:</strong> ${fmt(nq.exp)}</div>
        </article>
      `;
    }).join("");
  }

  function finishTest(autoTimedOut = false) {
    clearInterval(timerHandle);
    const qs = activeWeek.questions.map(getNormalizedQuestion);
    let correct = 0;
    qs.forEach((item) => { if (userAnswers[item.id] === item.ans) correct++; });
    const pct = Math.round((correct / qs.length) * 100);
    const takenSecs = activeMode === "quiz" ? (totalDuration - secsLeft) : 0;
    const mm = String(Math.floor(takenSecs / 60)).padStart(2, "0");
    const ss = String(takenSecs % 60).padStart(2, "0");

    const saved = loadSaved();
    const key = `w${activeWeek.week}`;
    const bestScore = Math.max(saved[key]?.bestScore || 0, correct);
    saved[key] = { bestScore, pct: Math.round((bestScore / qs.length) * 100), lastScore: correct, lastTime: `${mm}:${ss}` };
    saveProgress(saved);
    updateProgressIndicators();

    if (pct >= 70) burstConfetti();
    lastResult = { wk: activeWeek, correct, total: qs.length, pct, timeStr: `${mm}:${ss}`, autoTimedOut, picks: { ...userAnswers } };
    wrongOnly = false;
    document.getElementById("toggleWrongOnlyBtn").textContent = "Show Wrong Answers Only";
    renderResultView();
    switchView("result");
  }

  function renderResultView() {
    const r = lastResult;
    const passed = r.pct >= 70;
    document.getElementById("resStatusBadge").textContent = `${r.wk.title} ${r.autoTimedOut ? "(Auto-Submitted)" : ""}`;
    document.getElementById("resHeadline").innerHTML = `Score: <span style="color:${passed ? "#34d399" : "#fbbf24"};">${r.correct} / ${r.total} (${r.pct}%)</span>`;
    document.getElementById("resMeta").textContent = `${passed ? "Passed Benchmark (>=70%) — Interview Ready!" : "Keep practicing — review explanations below!"}`
      + (activeMode === "quiz" ? ` · Time Taken: ${r.timeStr}` : "");

    const items = r.wk.questions.map((raw, idx) => ({ item: getNormalizedQuestion(raw), idx }))
      .filter(({ item }) => !wrongOnly || r.picks[item.id] !== item.ans);

    document.getElementById("reviewList").innerHTML = items.map(({ item, idx }) => {
      const picked = r.picks[item.id];
      const ok = picked === item.ans;
      return `
        <article class="rev-card ${ok ? "" : "wrong"}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
            <strong style="color:${ok ? "#34d399" : "#fca5a5"};">${ok ? "✓ Correct" : "✕ Incorrect"} &bull; Q${idx + 1}</strong>
            ${picked === undefined ? `<span style="font-size:0.78rem;color:#fbbf24;">Skipped</span>` : ""}
          </div>
          <div style="font-weight:700;font-size:0.98rem;margin-bottom:8px;">${fmt(item.q)}</div>
          <div style="font-size:0.86rem;color:${ok ? "#6ee7b7" : "#fda4af"};margin-bottom:4px;">
            <strong>Your Answer:</strong> ${picked !== undefined ? `${String.fromCharCode(65 + picked)}. ${fmt(item.opts[picked])}` : "Not Answered"}
          </div>
          ${!ok ? `<div style="font-size:0.86rem;color:#6ee7b7;"><strong>Correct Answer:</strong> ${String.fromCharCode(65 + item.ans)}. ${fmt(item.opts[item.ans])}</div>` : ""}
          <div class="rev-exp"><strong>Interview Note:</strong> ${fmt(item.exp)}</div>
        </article>
      `;
    }).join("") || `<div class="rev-card"><strong style="color:#34d399;">Zero wrong answers! Perfect score for Week ${r.wk.week}.</strong></div>`;
  }

  const modalBackdrop = document.getElementById("infoModalBackdrop");
  function openTopicsModal() {
    document.getElementById("infoModalTitle").textContent = `${domainTag} — 12-Week Interview Syllabus`;
    document.getElementById("infoModalBody").innerHTML = `
      <div class="topic-modal-grid">
        ${bank.weeks.map((w) => `
          <div class="topic-modal-item ${activeWeek && activeWeek.week === w.week ? "active-wk" : ""}" data-modal-week="${w.week}">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
              <strong style="color:#a78bfa;font-size:0.86rem;">Week ${w.week}</strong>
              <span style="font-size:0.74rem;color:#67e8f9;">${w.questions.length} Qs</span>
            </div>
            <div style="font-size:0.84rem;color:#f1f5f9;font-weight:600;line-height:1.4;">${esc(w.concepts)}</div>
          </div>
        `).join("")}
      </div>
    `;
    modalBackdrop.querySelectorAll("[data-modal-week]").forEach((el) => {
      el.addEventListener("click", () => {
        modalBackdrop.classList.add("hidden");
        startWeekTest(parseInt(el.dataset.modalWeek, 10), activeMode);
      });
    });
    modalBackdrop.classList.remove("hidden");
  }

  function openProgressModal() {
    const saved = loadSaved();
    document.getElementById("infoModalTitle").textContent = `${domainTag} — Your 12-Week Mock Progress`;
    document.getElementById("infoModalBody").innerHTML = `
      <div class="topic-modal-grid">
        ${bank.weeks.map((w) => {
          const rec = saved[`w${w.week}`];
          const passed = rec && rec.pct >= 70;
          return `
            <div class="topic-modal-item" data-modal-week="${w.week}">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                <strong style="color:#f8fafc;font-size:0.88rem;">Week ${w.week}</strong>
                <span style="font-size:0.75rem;font-weight:700;color:${passed ? "#34d399" : rec ? "#fbbf24" : "#94a3b8"};">
                  ${rec ? `${rec.bestScore}/${w.questions.length} (${rec.pct}%)` : "Not Attempted"}
                </span>
              </div>
              <div style="font-size:0.78rem;color:#cbd5e1;">${esc(w.concepts)}</div>
            </div>
          `;
        }).join("")}
      </div>
    `;
    modalBackdrop.querySelectorAll("[data-modal-week]").forEach((el) => {
      el.addEventListener("click", () => {
        modalBackdrop.classList.add("hidden");
        startWeekTest(parseInt(el.dataset.modalWeek, 10), activeMode);
      });
    });
    modalBackdrop.classList.remove("hidden");
  }

  searchInput.addEventListener("input", (e) => {
    if (!hubView.classList.contains("hidden")) {
      renderWeeksGrid(e.target.value);
    }
  });
  document.querySelectorAll(".mode-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      activeMode = pill.dataset.mode;
      updateModeUI();
      renderArena();
    });
  });
  weekSwitchSelect.addEventListener("change", (e) => startWeekTest(parseInt(e.target.value, 10), activeMode));
  document.getElementById("prevQBtn").addEventListener("click", () => {
    if (curQIdx > 0) { curQIdx--; renderQuestion(); }
  });
  document.getElementById("nextQBtn").addEventListener("click", () => {
    if (curQIdx < activeWeek.questions.length - 1) { curQIdx++; renderQuestion(); }
  });
  document.getElementById("peekNoteBtn").addEventListener("click", () => {
    const qObj = getNormalizedQuestion(activeWeek.questions[curQIdx]);
    if (revealedSet.has(qObj.id)) revealedSet.delete(qObj.id);
    else revealedSet.add(qObj.id);
    renderQuestion();
  });
  document.getElementById("submitTestBtn").addEventListener("click", () => finishTest(false));
  document.getElementById("exitToHubBtn").addEventListener("click", () => {
    clearInterval(timerHandle); renderWeeksGrid(); switchView("hub");
  });
  document.getElementById("retryWeekBtn").addEventListener("click", () => startWeekTest(lastResult.wk.week, activeMode));
  document.getElementById("backHubFromResBtn").addEventListener("click", () => {
    renderWeeksGrid(); switchView("hub");
  });
  document.getElementById("sideMockNav").addEventListener("click", (e) => {
    e.preventDefault(); clearInterval(timerHandle); renderWeeksGrid(); switchView("hub");
  });
  document.getElementById("sideProgressBtn").addEventListener("click", (e) => {
    e.preventDefault(); openProgressModal();
  });
  document.getElementById("mockBellBtn").addEventListener("click", openProgressModal);
  document.getElementById("viewTopicsBtn").addEventListener("click", openTopicsModal);
  document.getElementById("viewProgressBtn").addEventListener("click", openProgressModal);
  document.getElementById("infoModalClose").addEventListener("click", () => modalBackdrop.classList.add("hidden"));
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) modalBackdrop.classList.add("hidden");
  });
  document.getElementById("toggleWrongOnlyBtn").addEventListener("click", (ev) => {
    wrongOnly = !wrongOnly;
    ev.currentTarget.textContent = wrongOnly ? "Show All 20 Questions" : "Show Wrong Answers Only";
    renderResultView();
  });

  document.getElementById("fsHubStudyBtn")?.addEventListener("click", () => startWeekTest(1, "study"));
  document.getElementById("fsHubStartBtn")?.addEventListener("click", () => startWeekTest(1, "mock"));
  document.getElementById("iotQuickStudy")?.addEventListener("click", () => startWeekTest(1, "study"));
  document.getElementById("iotQuickSample")?.addEventListener("click", () => startWeekTest(1, "mock"));
  document.getElementById("iotQuickTips")?.addEventListener("click", openTopicsModal);
  renderWeeksGrid();
  const initialWeek = parseInt(params.get("week") || "0", 10);
  if (initialWeek >= 1 && initialWeek <= bank.weeks.length) {
    startWeekTest(initialWeek);
  }
})();
