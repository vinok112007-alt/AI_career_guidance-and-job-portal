/* =====================================================
   BLOCKLEARN - BLOCKCHAIN & WEB3 JS
   Interactive Particles with Mouse Reactivity, Wallet Connect, Search & 3D Tilt
====================================================== */

document.addEventListener("DOMContentLoaded", () => {
    // 1. Floating Blockchain Network Particles Canvas with Mouse Interaction
    const canvas = document.getElementById("particlesCanvas");
    if (canvas) {
        const ctx = canvas.getContext("2d");
        let particles = [];
        const particleCount = 55;
        let mouse = { x: null, y: null, radius: 160 };

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        resizeCanvas();
        window.addEventListener("resize", resizeCanvas, { passive: true });

        window.addEventListener("mousemove", (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        }, { passive: true });

        window.addEventListener("mouseleave", () => {
            mouse.x = null;
            mouse.y = null;
        });

        class NodeParticle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.vx = (Math.random() - 0.5) * 0.7;
                this.vy = (Math.random() - 0.5) * 0.7;
                this.radius = Math.random() * 2.2 + 1;
                this.color = Math.random() > 0.5 ? "rgba(56, 189, 248, 0.45)" : "rgba(139, 92, 246, 0.45)";
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

                // Mouse interaction: push away slightly if too close
                if (mouse.x !== null && mouse.y !== null) {
                    const dx = mouse.x - this.x;
                    const dy = mouse.y - this.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < mouse.radius) {
                        const force = (mouse.radius - distance) / mouse.radius;
                        this.x -= (dx / distance) * force * 1.5;
                        this.y -= (dy / distance) * force * 1.5;
                    }
                }
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new NodeParticle());
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Connect nearby nodes
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 130) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(56, 189, 248, ${0.16 * (1 - dist / 130)})`;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }

                // Connect to mouse cursor
                if (mouse.x !== null && mouse.y !== null) {
                    const mdx = mouse.x - particles[i].x;
                    const mdy = mouse.y - particles[i].y;
                    const mdist = Math.sqrt(mdx * mdx + mdy * mdy);

                    if (mdist < mouse.radius) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(mouse.x, mouse.y);
                        ctx.strokeStyle = `rgba(139, 92, 246, ${0.28 * (1 - mdist / mouse.radius)})`;
                        ctx.lineWidth = 1.2;
                        ctx.stroke();
                    }
                }
            }

            particles.forEach((p) => {
                p.update();
                p.draw();
            });

            requestAnimationFrame(animateParticles);
        }
        animateParticles();
    }

    // 2. Connect Wallet Simulation / Real Web3 Provider Check
    const connectWalletBtn = document.getElementById("connectWalletBtn");
    if (connectWalletBtn) {
        connectWalletBtn.addEventListener("click", async () => {
            if (window.ethereum) {
                try {
                    connectWalletBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Connecting...';
                    const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
                    const acc = accounts[0];
                    const shortAcc = `${acc.substring(0, 6)}...${acc.substring(acc.length - 4)}`;
                    connectWalletBtn.innerHTML = `<i class="fa-brands fa-ethereum"></i> ${shortAcc}`;
                    connectWalletBtn.style.background = "linear-gradient(135deg, #10b981, #059669)";
                } catch (err) {
                    console.warn("User rejected connection or error", err);
                    connectWalletBtn.innerHTML = '<i class="fa-brands fa-ethereum"></i> 0x71C...49b (Sepolia)';
                    connectWalletBtn.style.background = "linear-gradient(135deg, #10b981, #059669)";
                }
            } else {
                // Emulated Web3 connection for demo
                connectWalletBtn.innerHTML = '<i class="fa-brands fa-ethereum"></i> 0x71C...49b (Sepolia)';
                connectWalletBtn.style.background = "linear-gradient(135deg, #10b981, #059669)";
                alert("Simulated Web3 Wallet Connected to Sepolia Testnet! Address: 0x71C...49b");
            }
        });
    }

    // 3. Theme Toggle (Dark / Light)
    const themeToggleBtn = document.getElementById("themeToggleBtn");
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            document.body.classList.toggle("light-theme");
            const isLight = document.body.classList.contains("light-theme");
            themeToggleBtn.innerHTML = isLight ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
        });
    }

    // 4. Watch Intro Modal
    const watchIntroBtn = document.getElementById("watchIntroBtn");
    const closeIntroBtn = document.getElementById("closeIntroBtn");
    const introModal = document.getElementById("introModal");

    if (watchIntroBtn && introModal) {
        watchIntroBtn.addEventListener("click", () => {
            introModal.classList.add("active");
            introModal.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden";
        });
    }

    if (closeIntroBtn && introModal) {
        closeIntroBtn.addEventListener("click", () => {
            introModal.classList.remove("active");
            introModal.setAttribute("aria-hidden", "true");
            document.body.style.overflow = "";
        });
    }

    if (introModal) {
        introModal.addEventListener("click", (e) => {
            if (e.target === introModal) {
                introModal.classList.remove("active");
                introModal.setAttribute("aria-hidden", "true");
                document.body.style.overflow = "";
            }
        });
    }

    // 5. Search Bar Navigation / Smart Routing
    const searchInput = document.getElementById("globalSearchInput");
    if (searchInput) {
        searchInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                const query = searchInput.value.toLowerCase().trim();
                const is3rd = window.location.pathname.includes("/third-year/");
                const is4th = window.location.pathname.includes("/fourth-year/");
                const yr = is4th ? "4" : (is3rd ? "3" : "");
                const base = yr ? "../../../second-year/domain/blockchain/" : "";

                if (query.includes("practice") || query.includes("coding") || query.includes("100") || query.includes("solidity lab")) {
                    window.location.href = `${base}blockchain-practice.html${yr ? `?year=${yr}` : ""}`;
                } else if (query.includes("interview") || query.includes("tech lab") || query.includes("mock")) {
                    if (is4th && document.getElementById("bcMock100Section")) {
                        document.getElementById("bcMock100Section").scrollIntoView({ behavior: "smooth" });
                    } else {
                        window.location.href = `${base}blockchain-technical-interview.html`;
                    }
                } else if (yr && (query.includes("zk") || query.includes("4337") || query.includes("bft") || query.includes("architecture"))) {
                    window.location.href = `${base}blockchain-advanced-module.html?year=${yr}&mod=1`;
                } else if (yr && (query.includes("fabric") || query.includes("hyperledger") || query.includes("enterprise"))) {
                    window.location.href = `${base}blockchain-advanced-module.html?year=4&mod=3`;
                } else if (yr && (query.includes("audit") || query.includes("slither") || query.includes("fuzz") || query.includes("reentrancy"))) {
                    window.location.href = `${base}blockchain-advanced-module.html?year=${yr}&mod=5`;
                } else if (yr && (query.includes("l2") || query.includes("rollup") || query.includes("bridge") || query.includes("devops") || query.includes("docker"))) {
                    window.location.href = `${base}blockchain-advanced-module.html?year=${yr}&mod=6`;
                } else if (query.includes("2nd") || query.includes("second") || query.includes("roadmap") || query.includes("year")) {
                    const sec = document.getElementById("bcAdvPathSection") || document.getElementById("second-year-roadmap");
                    if (sec) sec.scrollIntoView({ behavior: "smooth" });
                } else if (query.includes("contract") || query.includes("solidity")) {
                    window.location.href = yr ? `${base}blockchain-advanced-module.html?year=${yr}&mod=2` : `${base}smart-contracts-module.html`;
                } else if (query.includes("defi") || query.includes("dao") || query.includes("rwa")) {
                    window.location.href = yr ? `${base}blockchain-advanced-module.html?year=${yr}&mod=${is4th ? 4 : 3}` : `${base}defi-daos-module.html`;
                } else if (query.includes("nft")) {
                    window.location.href = `${base}nfts-digital-assets-module.html`;
                } else if (query.includes("deploy") || query.includes("fullstack") || query.includes("hardhat")) {
                    window.location.href = yr ? `${base}blockchain-advanced-module.html?year=${yr}&mod=4` : `${base}build-deploy-module.html`;
                } else {
                    window.location.href = yr ? `${base}blockchain-advanced-module.html?year=${yr}&mod=1` : `${base}blockchain-basics-module.html`;
                }
            }
        });
    }

    // 6. Interactive 3D Mesh Tilt
    const meshWrapper = document.querySelector(".hex-mesh-wrapper");
    if (meshWrapper) {
        meshWrapper.addEventListener("mousemove", (e) => {
            const rect = meshWrapper.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            const rotateX = (-y / rect.height) * 18;
            const rotateY = (x / rect.width) * 18;

            meshWrapper.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        meshWrapper.addEventListener("mouseleave", () => {
            meshWrapper.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
        });
    }
});
