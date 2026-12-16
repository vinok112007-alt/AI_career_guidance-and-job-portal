/* =====================================================
   GAME DEV & AR/VR - FLOATING CYBER PARTICLES & CLICK BURST
   Smooth 60FPS Ambient Flow + Interactive Sparkle Bursts
===================================================== */

(function () {
    function setupParticlesEngine() {
        const canvas = document.getElementById("particlesCanvas");
        if (!canvas) return;
        if (canvas._particlesInitialized) return;
        canvas._particlesInitialized = true;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        window.addEventListener("resize", () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        const palette = [
            "rgba(0, 210, 255, ",    // Electric Cyan
            "rgba(139, 92, 246, ",   // Neon Purple
            "rgba(59, 130, 246, ",   // Royal Blue
            "rgba(168, 85, 247, ",   // Vivid Violet
            "rgba(124, 58, 237, ",   // Deep Purple
            "rgba(56, 189, 248, ",   // Sky Blue
            "rgba(192, 132, 252, "   // Soft Purple Glow
        ];

        // Ambient drifting cyber particles
        const particleCount = Math.min(48, Math.floor((width * height) / 26000));
        const particles = [];

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.45,
                vy: (Math.random() - 0.5) * 0.45,
                radius: Math.random() * 2.2 + 1.2,
                colorBase: palette[Math.floor(Math.random() * palette.length)],
                alpha: Math.random() * 0.55 + 0.25,
                pulseSpeed: Math.random() * 0.02 + 0.01
            });
        }

        // Active Click Burst Particles
        const burstParticles = [];

        function spawnBurst(x, y) {
            const count = 18;
            for (let i = 0; i < count; i++) {
                const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.6;
                const speed = Math.random() * 4.5 + 2.2;
                burstParticles.push({
                    x: x,
                    y: y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    radius: Math.random() * 3.2 + 2,
                    colorBase: palette[Math.floor(Math.random() * palette.length)],
                    alpha: 1,
                    decay: Math.random() * 0.03 + 0.024,
                    gravity: 0.09
                });
            }
        }

        // Click listener on whole document
        document.addEventListener("click", (e) => {
            spawnBurst(e.clientX, e.clientY);
        });

        // 60FPS render loop
        function renderLoop() {
            ctx.clearRect(0, 0, width, height);

            // 1. Draw floating ambient particles & connections
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0) p.x = width;
                if (p.x > width) p.x = 0;
                if (p.y < 0) p.y = height;
                if (p.y > height) p.y = 0;

                p.alpha += Math.sin(Date.now() * 0.002 + i) * 0.005;
                const safeAlpha = Math.max(0.12, Math.min(0.8, p.alpha));

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = p.colorBase + safeAlpha + ")";
                ctx.shadowBlur = 10;
                ctx.shadowColor = p.colorBase + "0.8)";
                ctx.fill();

                // Subtle mesh lines between close particles
                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p.x - p2.x;
                    const dy = p.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 105) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        const lineAlpha = (1 - dist / 105) * 0.2;
                        ctx.strokeStyle = p.colorBase + lineAlpha + ")";
                        ctx.lineWidth = 0.85;
                        ctx.stroke();
                    }
                }
            }

            // 2. Draw click burst particles
            for (let i = burstParticles.length - 1; i >= 0; i--) {
                const bp = burstParticles[i];
                bp.x += bp.vx;
                bp.y += bp.vy;
                bp.vy += bp.gravity;
                bp.vx *= 0.955;
                bp.vy *= 0.955;
                bp.alpha -= bp.decay;
                bp.radius *= 0.965;

                if (bp.alpha <= 0 || bp.radius <= 0.4) {
                    burstParticles.splice(i, 1);
                    continue;
                }

                ctx.beginPath();
                ctx.arc(bp.x, bp.y, bp.radius, 0, Math.PI * 2);
                ctx.fillStyle = bp.colorBase + bp.alpha + ")";
                ctx.shadowBlur = 14;
                ctx.shadowColor = bp.colorBase + "1)";
                ctx.fill();
            }

            ctx.shadowBlur = 0;
            requestAnimationFrame(renderLoop);
        }

        renderLoop();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", setupParticlesEngine);
    } else {
        setupParticlesEngine();
    }
})();
