/**
 * ============================================================================
 * CLOUD & DEVOPS SHARED YEAR-NAVIGATION & COLOR PAPER CONFETTI BURST
 * - Preserves seamless Back navigation to 2nd, 3rd, or 4th Year Cloud Hub
 * - Provides celebratory multi-cannon colorful paper & sparkle burst on code submit
 * ============================================================================
 */

(function () {
  function getYearMode() {
    try {
      const p = new URLSearchParams(window.location.search);
      const y = (p.get("year") || "").trim();
      if (y === "3" || y === "4") return y;
    } catch (_) {}
    return "2";
  }

  function getHubUrlForYear(year) {
    if (year === "3") return "../../../third-year/domain/cloud-devops/cloud-devops.html";
    if (year === "4") return "../../../fourth-year/domain/cloud-devops/cloud-devops.html";
    return "cloud-devops.html";
  }

  document.addEventListener("DOMContentLoaded", () => {
    const yr = getYearMode();
    if (yr !== "2") {
      const hubUrl = getHubUrlForYear(yr);
      const yrLabel = yr === "3" ? "3rd Year" : "4th Year";

      // Rewrite Back-to-Hub links & keep ?year= on sibling links
      document.querySelectorAll('a[href="cloud-devops.html"]').forEach((a) => {
        a.setAttribute("href", hubUrl);
        const span = a.querySelector("span");
        if (span && span.textContent.includes("Cloud & DevOps Hub")) {
          span.textContent = `Back to ${yrLabel} Cloud Hub`;
        }
      });

      document.querySelectorAll(".logo[onclick]").forEach((el) => {
        if ((el.getAttribute("onclick") || "").includes("cloud-devops.html")) {
          el.setAttribute("onclick", `window.location.href='${hubUrl}'`);
        }
      });

      [
        "cloud-devops-coding-practice.html",
        "cloud-devops-weekly-test.html",
        "cloud-devops-monthly-test.html",
        "cloud-devops-terminal.html",
        "cloud-devops-aptitude.html",
        "cloud-devops-technical-interview.html",
        "cloud-devops-hr-interview.html"
      ].forEach((pg) => {
        document.querySelectorAll(`a[href="${pg}"]`).forEach((a) => {
          a.setAttribute("href", `${pg}?year=${yr}`);
        });
      });

      // Update module track badge if present
      document.querySelectorAll(".module-tag span").forEach((sp) => {
        if (sp.textContent.includes("2ND YEAR")) {
          sp.textContent = sp.textContent.replace("2ND YEAR", yr === "3" ? "3RD YEAR" : "4TH YEAR");
        }
      });
    }
  });

  /**
   * Celebratory multi-stage color paper & star burst canvas animation
   */
  window.launchCloudPaperConfetti = function (originEl) {
    let canvas = document.getElementById("cloudConfettiCanvas");
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.id = "cloudConfettiCanvas";
      canvas.setAttribute("aria-hidden", "true");
      canvas.style.cssText =
        "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:99999;";
      document.body.appendChild(canvas);
    }

    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const colors = [
      "#00d9ff", "#00f5a0", "#8b5cf6", "#ec4899", "#f59e0b",
      "#38bdf8", "#facc15", "#ff4d6d", "#22d3ee", "#ffffff"
    ];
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
          vy: Math.sin(angle) * speed - (isSparkle ? 1.5 : 3.2),
          w: 6 + Math.random() * 6,
          h: 3.5 + Math.random() * 4.5,
          r: 2 + Math.random() * 3,
          color: colors[(Math.random() * colors.length) | 0],
          gravity: isSparkle ? 0.14 : 0.22,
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

    function spawnCannon(cx, cy, dirX, count) {
      for (let i = 0; i < count; i++) {
        const spread = (Math.random() - 0.5) * 0.9;
        const baseAngle = dirX > 0 ? -Math.PI * 0.34 : -Math.PI * 0.66;
        const angle = baseAngle + spread * 0.55;
        const speed = 10 + Math.random() * 11;
        pieces.push({
          kind: Math.random() < 0.78 ? "paper" : "sparkle",
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          w: 6 + Math.random() * 6,
          h: 3.5 + Math.random() * 4.5,
          r: 2.2 + Math.random() * 2.5,
          color: colors[(Math.random() * colors.length) | 0],
          gravity: 0.24,
          drag: 0.98,
          tilt: Math.random() * Math.PI * 2,
          tiltSpeed: (Math.random() - 0.5) * 0.32,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.25,
          life: 1.0,
          decay: 0.007 + Math.random() * 0.007
        });
      }
    }

    const rect = originEl && originEl.getBoundingClientRect ? originEl.getBoundingClientRect() : null;
    const bx = rect ? rect.left + rect.width / 2 : w * 0.5;
    const by = rect ? rect.top + rect.height / 2 : h * 0.62;

    spawnBurst(bx, by, 95, 13, false);
    spawnBurst(w * 0.5, h * 0.3, 60, 12, true);
    spawnCannon(40, h - 30, 1, 55);
    spawnCannon(w - 40, h - 30, -1, 55);

    setTimeout(() => {
      spawnBurst(w * 0.3, h * 0.28, 55, 11, false);
      spawnBurst(w * 0.7, h * 0.28, 55, 11, true);
    }, 220);

    if (window.__cloudConfettiRaf) cancelAnimationFrame(window.__cloudConfettiRaf);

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
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 8;
          drawStar(0, 0, 4, p.r * 1.9, p.r * 0.6);
        } else {
          const scaleY = Math.cos(p.tilt);
          ctx.scale(1, Math.abs(scaleY) < 0.2 ? 0.2 : scaleY);
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        }
        ctx.restore();
      }

      if (pieces.length > 0) {
        window.__cloudConfettiRaf = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, w, h);
        window.__cloudConfettiRaf = null;
      }
    }

    window.__cloudConfettiRaf = requestAnimationFrame(tick);
  };
})();
