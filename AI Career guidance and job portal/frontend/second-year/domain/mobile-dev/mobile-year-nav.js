/**
 * ============================================================================
 * MOBILE APP DEVELOPMENT YEAR-AWARE NAVIGATION & PAPER CONFETTI BURST
 * - Routes Back buttons smoothly to 2nd, 3rd, or 4th Year Mobile Dev Hub
 * - Provides celebratory multicolor paper burst for Quizzes & Code Submits
 * ============================================================================
 */
(function () {
  function getYearMode() {
    try {
      const y = new URLSearchParams(window.location.search).get("year");
      if (y === "3" || y === "4") return y;
    } catch (_) {}
    return "2";
  }

  function getHubUrl(yr, fromSubfolder) {
    const prefix = fromSubfolder ? "../" : "";
    if (yr === "3") return `${fromSubfolder ? "../../../../" : "../../../"}third-year/domain/mobile-dev/mobile-dev.html`;
    if (yr === "4") return `${fromSubfolder ? "../../../../" : "../../../"}fourth-year/domain/mobile-dev/mobile-dev.html`;
    return `${prefix}mobile-dev.html`;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const yr = getYearMode();
    const inModules = window.location.pathname.includes("/modules/");
    if (yr !== "2") {
      const hubUrl = getHubUrl(yr, inModules);
      const yrLabel = yr === "3" ? "3rd Year" : "4th Year";

      document.querySelectorAll('a[href="mobile-dev.html"], a[href="../mobile-dev.html"]').forEach((a) => {
        a.setAttribute("href", hubUrl);
        const sp = a.querySelector("span");
        if (sp) sp.textContent = `${yrLabel} Mobile Hub`;
      });

      document.querySelectorAll('a[href$=".html"]').forEach((a) => {
        const href = a.getAttribute("href") || "";
        if (!href || href.startsWith("http") || href.includes("year=") || href.includes("mobile-dev.html")) return;
        const sep = href.includes("?") ? "&" : "?";
        a.setAttribute("href", `${href}${sep}year=${yr}`);
      });

      document.querySelectorAll(".module-eyebrow").forEach((el) => {
        el.textContent = el.textContent.replace("CORE CONCEPTS", `${yrLabel.toUpperCase()} MOBILE TRACK`);
      });
    }
  });

  window.launchMobilePaperConfetti = function (originEl) {
    let canvas = document.getElementById("mobileConfettiCanvas");
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.id = "mobileConfettiCanvas";
      canvas.setAttribute("aria-hidden", "true");
      canvas.style.cssText =
        "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:99999;";
      document.body.appendChild(canvas);
    }

    const ctx = canvas.getContext("2d");
    const w = (canvas.width = window.innerWidth);
    const h = (canvas.height = window.innerHeight);
    const colors = ["#38bdf8", "#8b5cf6", "#ec4899", "#10b981", "#f59e0b", "#00f5a0", "#ffffff"];
    const pieces = [];

    function spawnBurst(cx, cy, count, power, isSparkle) {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (0.35 + Math.random() * 0.95) * power;
        pieces.push({
          kind: isSparkle ? "sparkle" : (Math.random() < 0.74 ? "paper" : "sparkle"),
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.6,
          w: 6 + Math.random() * 6,
          h: 3.5 + Math.random() * 4.5,
          r: 2 + Math.random() * 3,
          color: colors[(Math.random() * colors.length) | 0],
          gravity: 0.21,
          drag: 0.978,
          tilt: Math.random() * Math.PI * 2,
          tiltSpeed: (Math.random() - 0.5) * 0.28,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.22,
          life: 1.0,
          decay: 0.008 + Math.random() * 0.007
        });
      }
    }

    const rect = originEl && originEl.getBoundingClientRect ? originEl.getBoundingClientRect() : null;
    const bx = rect ? rect.left + rect.width / 2 : w * 0.5;
    const by = rect ? rect.top + rect.height / 2 : h * 0.6;
    spawnBurst(bx, by, 90, 13, false);
    spawnBurst(w * 0.35, h * 0.3, 55, 11, true);
    spawnBurst(w * 0.65, h * 0.3, 55, 11, false);

    if (window.__mobileConfettiRaf) cancelAnimationFrame(window.__mobileConfettiRaf);

    function drawStar(cx, cy, spikes, outerR, innerR) {
      let rot = (Math.PI / 2) * 3;
      const step = Math.PI / spikes;
      ctx.beginPath();
      ctx.moveTo(cx, cy - outerR);
      for (let i = 0; i < spikes; i++) {
        ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
        rot += step;
        ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
        rot += step;
      }
      ctx.closePath();
      ctx.fill();
    }

    function tick() {
      ctx.clearRect(0, 0, w, h);
      for (let i = pieces.length - 1; i >= 0; i--) {
        const p = pieces[i];
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.tilt += p.tiltSpeed;
        p.rot += p.rotSpeed;
        p.life -= p.decay;
        if (p.life <= 0 || p.y > h + 40) {
          pieces.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
        ctx.fillStyle = p.color;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        if (p.kind === "sparkle") {
          drawStar(0, 0, 4, p.r * 1.9, p.r * 0.6);
        } else {
          ctx.scale(1, Math.max(0.2, Math.abs(Math.cos(p.tilt))));
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        }
        ctx.restore();
      }
      if (pieces.length > 0) window.__mobileConfettiRaf = requestAnimationFrame(tick);
      else {
        ctx.clearRect(0, 0, w, h);
        window.__mobileConfettiRaf = null;
      }
    }
    window.__mobileConfettiRaf = requestAnimationFrame(tick);
  };
})();
