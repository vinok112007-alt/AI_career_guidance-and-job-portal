/* =====================================================
   GAME DEV & AR/VR - CAPSTONE PROJECTS LAB LOGIC
===================================================== */

const gameDevProjects = [
    {
        id: 1,
        slug: "cyberpunk-roguelike",
        category: "unity",
        title: "Cyberpunk 3D Roguelike Arena",
        subtitle: "Fast-paced neon combat with procedural level generation & custom shaders",
        image: "assets/proj_thumb_1.png",
        difficulty: "Intermediate",
        engine: "Unity 6 • C# • Universal Render Pipeline (URP)",
        stars: "284",
        forks: "72",
        author: "Vinothini K (Lead) & Game Dev Core Team",
        liveDemo: "https://itch.io",
        githubUrl: "https://github.com/vinothini-dev/cyberpunk-roguelike-arena",
        description: "A complete 3D third-person roguelike action arena game developed in Unity 6 using C#. Features deterministic procedural room layout algorithms, enemy state machines (Patrol, Alert, Chase, Melee Attack), custom HLSL dissolve and holographic shield shaders, and pooled particle systems capable of sustained 120 FPS on mid-range hardware.",
        features: [
            "Deterministic Procedural Dungeon Generator using Binary Space Partitioning (BSP)",
            "Modular Finite State Machine (FSM) enemy AI with Sight & Hearing senses",
            "Custom HLSL Holographic Hit-Effect & Dissolve Shaders in Shader Graph",
            "Zero Garbage Collection object pooling for projectiles, enemies, and decals",
            "Dynamic 3D Spatial Audio system with FMOD / Unity AudioMixer snapshots"
        ],
        techStack: ["Unity 6", "C# .NET", "URP", "Shader Graph", "Cinemachine", "NavMesh Plus", "FMOD"],
        architecture: `
┌─────────────────────────────────────────────────────────────┐
│                   GameManager (Singleton)                   │
├───────────────┬─────────────────────────────┬───────────────┤
│ DungeonGen    │ EnemyCoordinator (FSM)      │ UIManager     │
│ - BSP Rooms   │ - Patrol / Chase / Flank    │ - Health Bar  │
│ - Seed Spawner│ - Threat Level Manager      │ - Combo Score │
└───────┬───────┴──────────────┬──────────────┴───────┬───────┘
        ▼                      ▼                      ▼
  NavMesh Surface        Object Pooler          Audio Spatializer
        `
    },
    {
        id: 2,
        slug: "vr-escape-room",
        category: "arvr",
        title: "VR Physics Puzzle & Escape Room",
        subtitle: "Immersive standalone 6-DoF puzzle environment locked at 90 FPS on Meta Quest",
        image: "assets/proj_thumb_2.png",
        difficulty: "Advanced",
        engine: "Meta Quest 3 • OpenXR • Unity XR Interaction Toolkit",
        stars: "340",
        forks: "98",
        author: "Alumni XR Guild & VR Research Lab",
        liveDemo: "https://sidequestvr.com",
        githubUrl: "https://github.com/vinothini-dev/vr-physics-escape-room",
        description: "A production-grade Virtual Reality escape room with dual-hand 6-DoF continuous collision detection, telekinesis ray grabbing, socket snap-in puzzle interactions, and spatial 3D binaural audio. Designed with aggressive occlusion culling and Single Pass Instanced rendering to guarantee a strict 90Hz frame time on standalone headsets without dropped frames.",
        features: [
            "Full 6-DoF Dual Hand Grab Physics with haptic velocity feedback",
            "Telekinesis raycast pulling with curve trajectories and snap-to-hand rotation",
            "Binaural 3D Spatial Audio simulating realistic room reverb and occlusion",
            "Strict 90 FPS performance target with Single Pass Instanced stereo rendering",
            "Dynamic Vignetting & tunneling options to eliminate motion sickness"
        ],
        techStack: ["OpenXR", "XR Interaction Toolkit", "Unity", "Meta Quest SDK", "Binaural Spatializer", "URP"],
        architecture: `
┌─────────────────────────────────────────────────────────────┐
│                    XR Origin (Rig Setup)                    │
├──────────────────────────────┬──────────────────────────────┤
│ Left Hand Controller         │ Right Hand Controller        │
│ - Direct Grab Physics        │ - Ray Interactor / Teleport  │
│ - Velocity Haptics           │ - Socket Key Placer          │
└──────────────┬───────────────┴──────────────┬───────────────┘
               ▼                              ▼
        Physics Solvers               Spatial Audio Engine
        `
    },
    {
        id: 3,
        slug: "spatial-ar-interior",
        category: "arvr",
        title: "Spatial AR Interior Decorator",
        subtitle: "Real-world plane detection, lighting estimation & interactive 3D model placement",
        image: "assets/proj_thumb_3.png",
        difficulty: "Intermediate",
        engine: "AR Foundation • ARCore / ARKit • Unity",
        stars: "192",
        forks: "45",
        author: "Mobile AR Innovations Team",
        liveDemo: "https://github.com",
        githubUrl: "https://github.com/vinothini-dev/spatial-ar-interior-decorator",
        description: "An augmented reality mobile application enabling users to scan real-world floors and walls using camera SLAM feature point clouds. Allows runtime placing, dragging, pinch-scaling, and two-finger rotating of photorealistic furniture models with real-world contact shadows and ambient light estimation matching the physical room.",
        features: [
            "Instant horizontal and vertical plane tracking with boundary polygon visualization",
            "Real-world light estimation probes for matching ambient color and shadow intensity",
            "Two-finger pinch to scale, two-finger twist to rotate, and raycast drag",
            "Runtime glTF 2.0 3D model asset loader with Draco mesh decompression",
            "Screenshot capture and spatial anchor saving across app restarts"
        ],
        techStack: ["AR Foundation", "ARCore (Android)", "ARKit (iOS)", "Unity C#", "glTFast"],
        architecture: `
┌─────────────────────────────────────────────────────────────┐
│                    AR Session & Origin                      │
├──────────────────────────────┬──────────────────────────────┤
│ AR Plane Manager             │ AR Raycast Manager           │
│ - Floor / Wall Polygons      │ - Touchscreen Intersection   │
└──────────────┬───────────────┴──────────────┬───────────────┘
               ▼                              ▼
        glTF Asset Spawner             Light Estimation Rig
        `
    },
    {
        id: 4,
        slug: "multiplayer-arena-shooter",
        category: "unity",
        title: "Multiplayer Cyber Arena Shooter",
        subtitle: "Client-server networked competitive shooter with lag compensation & prediction",
        image: "assets/proj_thumb_4_multiplayer.png",
        difficulty: "Advanced",
        engine: "Photon Fusion • Unity C# • Dedicated Server",
        stars: "410",
        forks: "115",
        author: "Networked Game Engineering Club",
        liveDemo: "https://photonengine.com",
        githubUrl: "https://github.com/vinothini-dev/multiplayer-cyber-arena",
        description: "A fast-paced multiplayer arena shooter implementing tick-based network simulation, client-side movement prediction, server reconciliation, and lag compensation raycasts. Supports up to 16 players per match with authoritative matchmaking and low-bandwidth delta snapshot compression.",
        features: [
            "Tick-based deterministic network simulation with client prediction",
            "Server-side hit registration with rewind buffer lag compensation",
            "Lobby matchmaking, spectator mode, and score leaderboard replication",
            "Networked audio spatialization and particle synchronization",
            "Dockerized Linux dedicated server build pipeline"
        ],
        techStack: ["Photon Fusion", "Unity 6", "C#", "Docker", "Linux Headless Server"],
        architecture: `
┌─────────────────────────────────────────────────────────────┐
│                 Authoritative Game Server                   │
├──────────────────────────────┬──────────────────────────────┤
│ Tick Simulator (60Hz)        │ Lag Compensation Buffer      │
│ - Movement Verification      │ - Rewind Player Hits         │
└──────────────┬───────────────┴──────────────┬───────────────┘
               ▼                              ▼
        Delta Snapshots                Client Interpolator
        `
    },
    {
        id: 5,
        slug: "ue5-cyberpunk-metropolis",
        category: "unreal",
        title: "AAA Photorealistic Unreal 5 Metropolis",
        subtitle: "Cinematic real-time cyberpunk city with Nanite geometry & Lumen dynamic global illumination",
        image: "assets/proj_thumb_5_ue5.png",
        difficulty: "Advanced",
        engine: "Unreal Engine 5.4 • C++ / Blueprints • Nanite • Lumen",
        stars: "520",
        forks: "160",
        author: "AAA Graphics & VFX Lab",
        liveDemo: "https://unrealengine.com",
        githubUrl: "https://github.com/vinothini-dev/ue5-cyberpunk-metropolis",
        description: "A breathtaking high-fidelity playable cyberpunk metropolis built in Unreal Engine 5.4. Utilizes Nanite virtualized micro-polygon geometry for billions of polygons without LOD popping, Lumen dynamic bouncing indirect lighting, Niagara GPU particle rain & smoke, and Chaos vehicle physics.",
        features: [
            "Billion-polygon city geometry rendered seamlessly using Nanite",
            "Lumen fully dynamic real-time Global Illumination and multi-bounce reflections",
            "Custom Niagara GPU particle systems for volumetric neon fog, rain, and neon puddles",
            "Chaos physics drivable hovercars and pedestrian AI crowd controllers",
            "Substrate modular material layers for realistic wet asphalt and weathered chrome"
        ],
        techStack: ["Unreal Engine 5.4", "C++", "Blueprints", "Nanite", "Lumen", "Niagara VFX"],
        architecture: `
┌─────────────────────────────────────────────────────────────┐
│                 Unreal Engine 5.4 World                     │
├──────────────────────────────┬──────────────────────────────┤
│ Nanite Geometry Pipeline     │ Lumen Dynamic GI Solver      │
│ - Billions of Micro-Polys    │ - Indirect Bouncing Light    │
└──────────────┬───────────────┴──────────────┬───────────────┘
               ▼                              ▼
        Niagara GPU Particles          Chaos Vehicle Physics
        `
    },
    {
        id: 6,
        slug: "metaverse-webxr-museum",
        category: "webxr",
        title: "Metaverse WebXR Spatial Museum",
        subtitle: "Zero-install in-browser 3D virtual showroom running at 60 FPS on mobile and VR headsets",
        image: "assets/proj_thumb_6_webxr.png",
        difficulty: "Intermediate",
        engine: "Three.js • WebXR Device API • GLTF / Draco",
        stars: "230",
        forks: "64",
        author: "WebXR & Spatial Web Guild",
        liveDemo: "https://threejs.org",
        githubUrl: "https://github.com/vinothini-dev/metaverse-webxr-museum",
        description: "A full in-browser immersive virtual museum experience. Compatible with desktop browsers, mobile touch devices, and standalone VR headsets (Meta Quest Browser, Apple Vision Pro Safari) with zero software download. Includes interactive 3D exhibit inspection, spatial audio guides, and Draco-compressed assets for instant loading under 3 seconds.",
        features: [
            "Runs directly in any web browser via WebGL and WebXR Device API",
            "Draco compressed 3D assets enabling < 3 second page load times",
            "Teleportation and smooth locomotion for both VR controllers and mouse/keyboard",
            "Spatial Web Audio API positional sound guides for every 3D artwork piece",
            "Responsive fallback to touch orbit controls for mobile phone screens"
        ],
        techStack: ["Three.js", "WebXR", "JavaScript ES6", "HTML5 Canvas", "Draco Loader"],
        architecture: `
┌─────────────────────────────────────────────────────────────┐
│                  Three.js WebGL Scene                       │
├──────────────────────────────┬──────────────────────────────┤
│ WebXR Session Manager        │ Draco Asset Streamer         │
│ - Hand Controller Polling    │ - Progressive 3D Loading     │
└──────────────┬───────────────┴──────────────┬───────────────┘
               ▼                              ▼
        Spatial Web Audio              Orbit / Touch Fallback
        `
    }
];

// On Page Load
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    renderProjects(gameDevProjects);
    
    // Check URL parameters for direct modal open (e.g. ?id=1)
    const params = new URLSearchParams(window.location.search);
    const pid = params.get("id");
    if (pid) {
        openProjectDetail(parseInt(pid, 10));
    }
});

function renderProjects(projects) {
    const grid = document.getElementById("projectsGrid");
    if (!grid) return;
    grid.innerHTML = "";

    projects.forEach(p => {
        const card = document.createElement("div");
        card.className = "project-card";
        card.innerHTML = `
            <div class="project-card-banner">
                <img src="${p.image}" alt="${p.title}" class="project-card-img">
                <span class="project-badge badge-${p.category}">${p.difficulty}</span>
            </div>
            <div class="project-card-body">
                <div class="project-engine-tag"><i class="fa-solid fa-gamepad"></i> ${p.engine}</div>
                <h3>${p.title}</h3>
                <p>${p.subtitle}</p>
                <div class="project-meta-row">
                    <span title="GitHub Stars"><i class="fa-regular fa-star" style="color: #f59e0b;"></i> ${p.stars}</span>
                    <span title="GitHub Forks"><i class="fa-solid fa-code-fork" style="color: #38bdf8;"></i> ${p.forks}</span>
                    <span class="author-tag"><i class="fa-regular fa-user"></i> ${p.author.split('&')[0]}</span>
                </div>
            </div>
            <div class="project-card-footer">
                <button class="btn-card-demo" onclick="openProjectDetail(${p.id})">
                    <i class="fa-solid fa-circle-info"></i> Project Details
                </button>
                <a href="${p.githubUrl}" target="_blank" class="btn-card-github" title="View Source Code on GitHub">
                    <i class="fa-brands fa-github"></i>
                </a>
            </div>
        `;
        grid.appendChild(card);
    });
}

function filterProjects(cat) {
    // Update active pill button
    const buttons = document.querySelectorAll(".filter-pill");
    buttons.forEach(b => b.classList.remove("active"));
    event.target.classList.add("active");

    if (cat === "all") {
        renderProjects(gameDevProjects);
    } else {
        const filtered = gameDevProjects.filter(p => p.category === cat);
        renderProjects(filtered);
    }
}

function openProjectDetail(id) {
    const p = gameDevProjects.find(item => item.id === id);
    if (!p) return;

    const modal = document.getElementById("projectDetailModal");
    const content = document.getElementById("projectModalContent");

    content.innerHTML = `
        <div class="modal-header">
            <div class="modal-title-wrap">
                <div class="modal-icon-badge" style="background: linear-gradient(135deg, #00d2ff, #6366f1);">
                    <i class="fa-solid fa-rocket"></i>
                </div>
                <div>
                    <div style="display:flex; align-items:center; gap:8px;">
                        <h3 style="font-size:18px; color:#fff; font-weight:800;">${p.title}</h3>
                        <span class="project-badge badge-${p.category}">${p.difficulty}</span>
                    </div>
                    <p style="font-size:12px; color:#94a3b8; margin-top:2px;"><i class="fa-solid fa-microchip"></i> ${p.engine} • Built by ${p.author}</p>
                </div>
            </div>
            <button class="modal-close-btn" onclick="closeProjectModal()"><i class="fa-solid fa-xmark"></i></button>
        </div>

        <div class="modal-body" style="padding: 22px 24px;">
            <div style="display: flex; gap: 20px; flex-wrap: wrap; margin-bottom: 20px;">
                <div style="flex: 1; min-width: 260px;">
                    <img src="${p.image}" alt="${p.title}" style="width: 100%; height: 160px; object-fit: cover; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); box-shadow: 0 8px 24px rgba(0,0,0,0.5);">
                </div>
                <div style="flex: 1.4; min-width: 280px; display: flex; flex-direction: column; justify-content: space-between;">
                    <div>
                        <h4 style="color:#00d2ff; font-size:15px; margin-bottom:6px;">Project Overview & Specifications</h4>
                        <p style="font-size:13px; color:#cbd5e1; line-height:1.55;">${p.description}</p>
                    </div>
                    <div style="display:flex; gap:10px; margin-top:14px; flex-wrap:wrap;">
                        <a href="${p.githubUrl}" target="_blank" style="padding:8px 16px; border-radius:20px; background:#24292e; border:1px solid #444d56; color:#fff; font-size:12px; font-weight:700; text-decoration:none; display:flex; align-items:center; gap:8px;">
                            <i class="fa-brands fa-github"></i> Full GitHub Repository
                        </a>
                        <a href="${p.liveDemo}" target="_blank" style="padding:8px 16px; border-radius:20px; background:linear-gradient(90deg, #6366f1, #8b5cf6); border:none; color:#fff; font-size:12px; font-weight:700; text-decoration:none; display:flex; align-items:center; gap:8px;">
                            <i class="fa-solid fa-gamepad"></i> Launch Playable Demo
                        </a>
                    </div>
                </div>
            </div>

            <!-- KEY FEATURES -->
            <div style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; padding: 16px; margin-bottom: 18px;">
                <h4 style="color:#ffffff; font-size:14px; margin-bottom:10px;"><i class="fa-solid fa-star" style="color:#f59e0b;"></i> Key Engineering Milestones & Features:</h4>
                <ul style="list-style:none; display:flex; flex-direction:column; gap:8px;">
                    ${p.features.map(f => `<li style="font-size:12.5px; color:#e2e8f0; display:flex; align-items:center; gap:8px;"><i class="fa-solid fa-circle-check" style="color:#10b981;"></i> ${f}</li>`).join('')}
                </ul>
            </div>

            <!-- TECH STACK BADGES -->
            <div style="margin-bottom: 18px;">
                <h4 style="color:#ffffff; font-size:14px; margin-bottom:8px;">Technology Stack & Libraries:</h4>
                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                    ${p.techStack.map(t => `<span style="padding:4px 10px; background:rgba(0,210,255,0.12); border:1px solid rgba(0,210,255,0.25); border-radius:14px; font-size:11px; color:#38bdf8; font-weight:600;">${t}</span>`).join('')}
                </div>
            </div>

            <!-- ARCHITECTURE BLUEPRINT -->
            <div style="background: #020617; border: 1px solid rgba(99,102,241,0.3); border-radius: 12px; padding: 14px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                    <span style="font-size:12px; color:#8b5cf6; font-weight:700;"><i class="fa-solid fa-diagram-project"></i> System Architecture Diagram</span>
                    <span style="font-size:10px; color:#64748b; font-family:var(--font-code);">ASCII Schematics</span>
                </div>
                <pre style="font-family:var(--font-code); font-size:11px; color:#38bdf8; overflow-x:auto; line-height:1.4;">${p.architecture}</pre>
            </div>
        </div>
    `;

    modal.classList.add("active");
}

function closeProjectModal() {
    document.getElementById("projectDetailModal").classList.remove("active");
}

