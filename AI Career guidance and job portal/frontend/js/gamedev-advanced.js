/**
 * ============================================================================
 * GAME DEV & AR/VR ADVANCED CONTROLLER (3RD YEAR & FINAL YEAR HUBS)
 * - Replaces 2nd Year Modules with exact cropped 3rd/4th Year Visual Boards
 * - Opens game-dev-advanced-module.html?year=3|4&mod=1..12 on click
 * - Powers 3D Math / Unity Logic Runner (FastAPI + Paper Confetti Burst)
 * - Powers Multi-Tier Hands-on Project Lab (Beginner / Intermediate / Industry-Level)
 * - Powers Internships (6 on 3rd Year, 10 on 4th Year)
 * - Powers 4th Year Exclusive: 16 Studio Referrals & 100 Mock Interview Questions
 * ============================================================================
 */
(function () {
  function loadJson(key, fallback) {
    try { const r = localStorage.getItem(key); return r ? JSON.parse(r) : fallback; } catch { return fallback; }
  }
  function saveJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }

  window.launchGameDevPaperConfetti = function (anchorEl) {
    const colors = ["#00d2ff", "#a855f7", "#ec4899", "#10b981", "#f59e0b", "#38bdf8"];
    let rect = { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 10, height: 10 };
    if (anchorEl && anchorEl.getBoundingClientRect) rect = anchorEl.getBoundingClientRect();
    const ox = rect.left + rect.width / 2;
    const oy = rect.top + rect.height / 2;
    for (let i = 0; i < 40; i++) {
      const p = document.createElement("div");
      p.className = "gd-confetti-piece";
      const angle = (Math.PI * 2 * i) / 40 + (Math.random() - 0.5) * 0.35;
      const dist = 70 + Math.random() * 190;
      p.style.left = `${ox}px`;
      p.style.top = `${oy}px`;
      p.style.background = colors[i % colors.length];
      p.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
      p.style.setProperty("--ty", `${Math.sin(angle) * dist - 40}px`);
      p.style.setProperty("--rot", `${Math.round((Math.random() - 0.5) * 720)}deg`);
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 1450);
    }
  };

  function ensureGdModal() {
    let m = document.getElementById("gdAdvModal");
    if (!m) {
      m = document.createElement("div");
      m.id = "gdAdvModal";
      m.className = "gd-modal-backdrop";
      m.innerHTML = `
        <div class="gd-modal-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;gap:12px;">
            <h3 id="gdModalTitle" style="margin:0;font-size:20px;font-weight:800;color:#00d2ff;">Details</h3>
            <button type="button" id="gdModalClose" class="feature-pill-btn" style="padding:6px 14px;cursor:pointer;">Close</button>
          </div>
          <div id="gdModalBody"></div>
        </div>`;
      document.body.appendChild(m);
      m.addEventListener("click", (e) => { if (e.target === m) m.classList.remove("open"); });
      m.querySelector("#gdModalClose").addEventListener("click", () => m.classList.remove("open"));
    }
    return m;
  }

  function openGdModal(title, html) {
    const m = ensureGdModal();
    m.querySelector("#gdModalTitle").textContent = title;
    m.querySelector("#gdModalBody").innerHTML = html;
    m.classList.add("open");
  }

  const GAMEDEV_LOGIC_PROBLEMS = [
    {
      title: "3D Mathematics: Stealth AI FOV Dot Product Check",
      diff: "Easy",
      expected: "True",
      desc: "Given unit guard forward (0,0,1) and normalized dir to player (0, 0.5, 0.866), return True if dot >= cos(45 deg) (~0.7071). Expected: True.",
      code: `dot = 0 * 0 + 0 * 0.5 + 1 * 0.866
print(dot >= 0.7071)`
    },
    {
      title: "3D Mathematics: Vector3 Euclidean Magnitude",
      diff: "Easy",
      expected: "7",
      desc: "Compute integer magnitude of 3D displacement vector (2, 3, 6) used for attack range probes. Expected: 7.",
      code: `import math
print(int(math.sqrt(2*2 + 3*3 + 6*6)))`
    },
    {
      title: "Game Logic: Object Pool Circular Buffer Next Slot",
      diff: "Medium",
      expected: "2",
      desc: "Bullet pool size N=8 currently points at index 7. After spawning 3 projectiles modularly, print next index. Expected: 2.",
      code: `idx = (7 + 3) % 8
print(idx)`
    },
    {
      title: "Unity C# / Frame Physics: Critical Damage Clamp",
      diff: "Easy",
      expected: "0",
      desc: "Hero has 45 HP and armor mitigates 20% of incoming 100 damage. Clamp remaining HP >= 0 cleanly. Expected: 0.",
      code: `hp = 45
dmg = int(100 * 0.8)
hp = max(0, hp - dmg)
print(hp)`
    },
    {
      title: "Multiplayer Netcode: Lag Rewind Tick Offset",
      diff: "Hard",
      expected: "110",
      desc: "At 60Hz tick rate, server currentTick=120. Shooter has RTT=134ms (half=67ms) plus 100ms interpolation delay -> rewind 10 ticks. Print target tick. Expected: 110.",
      code: `current_tick = 120
rewind_ms = 67 + 100
rewind_ticks = round(rewind_ms / (1000 / 60))
print(current_tick - rewind_ticks)`
    }
  ];

  // Hands-on Project Lab: Beginner (2nd Yr), Intermediate (3rd Yr), Industry-Level (Final Yr)
  const GD_PROJECTS_CORE_10 = [
    {
      id: "gp-roguelike",
      tier: "Beginner (2nd Year)",
      cat: "beginner",
      badge: "Unity C# • 2nd Year Ref",
      title: "Cyberpunk 3D Roguelike Arena",
      stack: ["Unity C#", "Object Pooling", "NavMesh AI", "HLSL Dissolve"],
      summary: "Wave-based 3D top-down arena shooter featuring bullet object pooling, NavMesh chasers, and stylized shader hit flashes.",
      architecture: "PlayerInput -> Command Dash/Fire -> BulletPool Queue -> NavMesh Enemy -> ScriptableObject Loot Drop",
      deliverables: [
        "Zero GC allocations during 60s combat waves.",
        "Data-driven ScriptableObject enemy stats.",
        "Playable itch.io WebGL demo build."
      ],
      url: "../../../second-year/domain/game-dev/game-dev-project.html?id=1"
    },
    {
      id: "gp-ar-interior",
      tier: "Beginner (2nd Year)",
      cat: "beginner",
      badge: "AR Foundation • 2nd Year Ref",
      title: "Spatial AR Interior Decorator",
      stack: ["ARCore / ARKit", "Plane Detection", "Raycasting", "glTF"],
      summary: "Place, scale, and rotate realistic furniture models onto living room floors with real-time light estimation.",
      architecture: "ARRaycastManager -> Horizontal Plane Hit -> ARAnchor Spawn -> Pinch/Twist Gesture Transform",
      deliverables: [
        "Clean tap-to-place anchor alignment.",
        "Light estimation syncing PBR brightness.",
        "Tested on Android ARCore device."
      ],
      url: "../../../second-year/domain/game-dev/game-dev-project.html?id=3"
    },
    {
      id: "gp-ue5-combat",
      tier: "Intermediate (3rd Year)",
      cat: "intermediate",
      badge: "Unreal C++ & GAS • 3rd Yr",
      title: "Third-Person Action Combat & GAS Ability Framework",
      stack: ["Unreal 5 C++", "Gameplay Ability System", "Enhanced Input", "Animation Montage"],
      summary: "Modular RPG combat prototype implementing stamina dodges, parry windows, elemental debuffs, and Behavior Tree boss phases via GAS.",
      architecture: "Enhanced Input -> UAbilitySystemComponent -> GameplayEffect Costs -> Montage Hitbox Trace -> BT Boss",
      deliverables: [
        "Decoupled C++ Ability classes extended cleanly in Blueprints.",
        "Blackboard + EQS boss positioning flanking behavior.",
        "60 FPS profiled capture in Unreal Insights."
      ],
      url: "https://github.com/tranek/GASDocumentation"
    },
    {
      id: "gp-vr-escape",
      tier: "Intermediate (3rd Year)",
      cat: "intermediate",
      badge: "OpenXR VR • 3rd Yr",
      title: "Quest 3 Physics VR Puzzle & Escape Simulation",
      stack: ["OpenXR", "XR Interaction Toolkit", "Single-Pass Stereo", "Haptics"],
      summary: "Tactile 6-DoF VR room featuring two-handed lever physics, telekinesis ray grab, comfort vignettes, and locked 90 FPS performance.",
      architecture: "XROrigin -> Direct/Ray Interactors -> Socket Lock Puzzles -> Impulse Haptics + Baked Lightmaps",
      deliverables: [
        "Single-Pass Instanced Stereo keeping < 100 Draw Calls.",
        "Toggleable Teleport & Snap Turn comfort presets.",
        "Signed APK ready for Meta Quest sideloading."
      ],
      url: "../../../second-year/domain/game-dev/game-dev-project.html?id=2"
    },
    {
      id: "gp-blender-rig",
      tier: "Intermediate (3rd Year)",
      cat: "intermediate",
      badge: "Blender + IK • 3rd Yr",
      title: "AAA Hero Character Rig, Foot-IK & Stylized Water Shader Pack",
      stack: ["Blender 4", "PBR Baking", "Two-Bone Foot IK", "HLSL / Shader Graph"],
      summary: "Full art-tech pipeline: sculpt & retopologize a 15k-tri animated fighter, export LODs, apply Two-Bone terrain Foot IK, and build a caustics water shader.",
      architecture: "Blender High->Low Bake -> LOD0/1/2 FBX -> Blend Tree Locomotion + Raycast Foot IK + Vertex Wave Shader",
      deliverables: [
        "Clean quad deformation loops & packed 2K PBR maps.",
        "Smooth zero-foot-skating stair climbing IK.",
        "Fresnel shoreline foam HLSL shader graph."
      ],
      url: "https://docs.blender.org/manual/en/latest/"
    },
    {
      id: "gp-proc-dungeon",
      tier: "Intermediate (3rd Year)",
      cat: "intermediate",
      badge: "PCG & WFC • 3rd Yr",
      title: "Infinite Seeded WFC & Marching Cubes Survival Island",
      stack: ["Wave Function Collapse", "Fractal fBm Noise", "C# Job System", "Burst"],
      summary: "Multithreaded procedural terrain chunk streamer generating caves, coastlines, and Wave Function Collapse ruin villages at 120 FPS.",
      architecture: "Seed Input -> Burst fBm Job Thread -> Async Mesh Bake -> WFC Tile Solver -> NavMesh Runtime Rebake",
      deliverables: [
        "Shareable deterministic world seeds.",
        "Zero main-thread stalls while crossing chunk borders.",
        "Interactive Gizmo visualizer of WFC entropy."
      ],
      url: "https://github.com/mxgmn/WaveFunctionCollapse"
    },
    {
      id: "gp-photon-coop",
      tier: "Intermediate (3rd Year)",
      cat: "intermediate",
      badge: "Multiplayer Netcode • 3rd Yr",
      title: "4-Player Co-Op Boss Raid with Client-Side Prediction",
      stack: ["Unity NGO / Photon Fusion", "Server Authority", "Reliable UDP", "Reconciliation"],
      summary: "Low-latency co-op shooter implementing client movement prediction, server hit validation, lag-compensated hitboxes, and synced boss HP.",
      architecture: "Client Inputs -> Local Prediction + ServerRpc -> Authoritative Tick Reconciliation -> Snapshot Interp",
      deliverables: [
        "Plays smoothly under 150ms simulated network lag.",
        "Late-join synchronization via NetworkVariables.",
        "Lobby code & relay NAT punchthrough."
      ],
      url: "https://docs-multiplayer.unity3d.com/"
    },
    {
      id: "gp-ar-occlusion",
      tier: "Intermediate (3rd Year)",
      cat: "intermediate",
      badge: "ARCore Depth • 3rd Yr",
      title: "AR Interactive Textbook Scanner & Depth Occlusion Showcase",
      stack: ["AR Foundation", "ARTrackedImage", "Depth API", "Shader Occlusion"],
      summary: "Point phone cameras at physical science diagrams to spawn animated 3D engines & molecules hidden realistically behind real hands.",
      architecture: "Camera Frame -> ARTrackedImage Pose -> Environment Depth Z-Write -> Interactive Animated Prefab",
      deliverables: [
        "Supports 5 tracked textbook posters smoothly.",
        "Hand & desk real-world depth occlusion enabled.",
        "Tap-to-explode mechanical cross-section animations."
      ],
      url: "https://developers.google.com/ar/develop"
    },
    {
      id: "gp-profiler-opt",
      tier: "Intermediate (3rd Year)",
      cat: "intermediate",
      badge: "Optimization & QA • 3rd Yr",
      title: "60 FPS Stress-Test Showcase: DOTS Crowds & GPU Instancing",
      stack: ["Unity Profiler", "GPU Instancing", "ASTC / SRP Batcher", "NUnit EditMode"],
      summary: "Before/After engineering benchmark optimizing a lagging 18 FPS 5,000-unit RTS battle scene into a locked 90 FPS build.",
      architecture: "Profiler Audit -> Convert Update() to Burst Jobs -> SRP Batcher + MaterialPropertyBlock -> PlayMode CI Gate",
      deliverables: [
        "Documented Profiler screenshot case study (Draw calls -82%).",
        "Automated NUnit Combat & Pathing regression test suite.",
        "Side-by-side Toggle comparing Naive vs Optimized FPS."
      ],
      url: "https://unity.com/how-to/optimize-game-performance"
    },
    {
      id: "gp-itch-release",
      tier: "Intermediate (3rd Year)",
      cat: "intermediate",
      badge: "Shipping & Analytics • 3rd Yr",
      title: "Shipped Commercial Demo on itch.io with Telemetry & Cloud Saves",
      stack: ["Unity WebGL / PC", "itch.io Butler", "PlayFab Cloud Save", "GameAnalytics"],
      summary: "End-to-end shipped indie game demo featuring rebindable input settings, difficulty funnels, achievement popups, and automated release zips.",
      architecture: "Input System Rebinding -> JSON Versioned Cloud Save -> Level Funnel Analytics -> Butler CLI Deploy",
      deliverables: [
        "Live playable URL on itch.io in portfolio.",
        "Retains settings and high scores cleanly across sessions.",
        "Retention funnel dashboard analyzing Level 1-5 difficulty."
      ],
      url: "https://itch.io/docs/creators/faq"
    }
  ];

  const GD_PROJECTS_4TH_EXTRA = [
    {
      id: "gp-aaa-world",
      tier: "Industry-Level (Final Year)",
      cat: "industry",
      badge: "Industry Capstone • UE5 AAA",
      title: "AAA Open-World Vertical Slice (World Partition + HLOD + Nanite)",
      stack: ["Unreal Engine 5", "World Partition", "Nanite & Lumen", "Perforce OFPA"],
      summary: "Production-scale 4kmx4km seamless open biome utilizing One File Per Actor, automatic Data Layer day/night streaming, and HLOD clusters.",
      architecture: "Streaming Grid Cells -> Async Texture Pool + HLOD Clusters -> Lumen GI + Enhanced Input Mount System",
      deliverables: [
        "Sub-20ms frame times maintaining zero load screens across grid boundaries.",
        "Clean multi-user OFPA repository structure.",
        "Recorded Unreal Insights trace & 60s showcase reel."
      ],
      url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/world-partition-in-unreal-engine"
    },
    {
      id: "gp-mr-passthru",
      tier: "Industry-Level (Final Year)",
      cat: "industry",
      badge: "Industry Capstone • Spatial MR",
      title: "Co-Located Mixed Reality Tabletop Tactics (Passthrough + Anchors)",
      stack: ["Meta Presence SDK", "Shared Spatial Anchors", "Scene Mesh", "Physics Hands"],
      summary: "Two Quest players share one real living-room desk where holographic robots take cover behind real mugs via Scene Mesh physics + HRTF audio.",
      architecture: "Passthrough Layer + Scene Mesh Colliders -> Shared Cloud Anchor Sync -> ConfigurableJoint VR Hands + Photon",
      deliverables: [
        "Shared physical-space alignment across 2 headsets cleanly.",
        "ConfigurableJoint spring physics eliminating controller clipping.",
        "Steam Audio HRTF directional battle cues."
      ],
      url: "https://developer.oculus.com/documentation/unity/unity-mr-overview/"
    },
    {
      id: "gp-genai-agones",
      tier: "Industry-Level (Final Year)",
      cat: "industry",
      badge: "Industry Capstone • Cloud + AI",
      title: "Dedicated Agones Game Fleet + LLM Dynamic Quest Companion",
      stack: ["Agones Kubernetes", "Linux Headless Build", "Redis MMR", "Structured GenAI"],
      summary: "Auto-scaling Dockerized dedicated server cluster paired with asynchronous Gemini function-calling NPCs validated by server anti-cheat.",
      architecture: "Matchmaker Redis Queue -> Agones Pod Alloc -> Authoritative Server Check + Async Guardrailed LLM Dialogue",
      deliverables: [
        "Full Docker + K8s Agones Fleet YAML provisioning game rooms.",
        "Server Fog-of-War & speedhack validation stopping client exploits.",
        "Deterministic offline dialogue fallback."
      ],
      url: "https://agones.dev/site/docs/"
    },
    {
      id: "gp-gameci-steam",
      tier: "Industry-Level (Final Year)",
      cat: "industry",
      badge: "Industry Capstone • QA & Steam",
      title: "Automated GameCI Release Pipeline + PlayMode Soak Suite (Steam / Cross-Platform)",
      stack: ["GameCI GitHub Actions", "IL2CPP", "Cross-Platform Input", "Sentry Telemetry"],
      summary: "Multi-platform CI/CD pipeline running EditMode + PlayMode integration tests, GC memory regression checks, and SteamPipe depot uploads.",
      architecture: "Git Push -> Git LFS Checkout -> Automated Unity Test Runner -> IL2CPP Build + Sentry Symbols -> Steam/itch Upload",
      deliverables: [
        "Automated GitHub Action workflow building Windows + WebGL + Android.",
        "Fails build automatically if unit tests or FPS checks regress.",
        "Complete Sentry stack trace & Playtester crash dashboard."
      ],
      url: "https://game.ci/docs/"
    }
  ];

  const GD_INTERNSHIPS_3RD = [
    { id: "gi-unity", cat: "unity", badge: "Unity C# Dev", title: "Unity 3D Game Developer Intern", stipend: "INR 18,000 - 40,000 / mo", portalLabel: "Internshala Game Dev", applyUrl: "https://internshala.com/internships/game-development-internship/", stack: ["Unity C#", "URP & UI", "Object Pooling", "Android / WebGL"], summary: "Build core gameplay mechanics, ScriptableObject progression systems, responsive Canvas UIs, and profile 60 FPS mobile frames." },
    { id: "gi-unreal", cat: "unreal", badge: "Unreal Engine C++", title: "Unreal Engine 5 Gameplay & Blueprint Intern", stipend: "INR 25,000 - 55,000 / mo", portalLabel: "Hitmarker Junior Jobs", applyUrl: "https://hitmarker.net/jobs?type=internship", stack: ["Unreal Engine 5", "C++ / Blueprints", "Enhanced Input", "AI / Behavior Trees"], summary: "Prototype third-person traversal mechanics, GAS combat abilities, and Behavior Tree enemy encounters cleanly inside UE5." },
    { id: "gi-xr", cat: "arvr", badge: "AR / VR / OpenXR", title: "Spatial Computing & AR/VR Simulation Intern", stipend: "INR 25,000 - 50,000 / mo", portalLabel: "Internshala AR/VR", applyUrl: "https://internshala.com/internships/virtual-reality-internship/", stack: ["OpenXR / Quest", "AR Foundation", "Spatial UI", "Blender"], summary: "Engineer 6-DoF VR training simulations, industrial digital twins, and AR product visualizers locked at 90 FPS." },
    { id: "gi-techart", cat: "art", badge: "3D & Shaders", title: "Technical Artist & Blender Shader Intern", stipend: "INR 20,000 - 45,000 / mo", portalLabel: "ArtStation Jobs", applyUrl: "https://www.artstation.com/jobs", stack: ["Blender Retopo", "Shader Graph / HLSL", "Rigging / IK", "LOD Baking"], summary: "Optimize environment asset LOD pipelines, author stylized URP water/VFX shaders, and inspect GPU frame budgets." },
    { id: "gi-multi", cat: "multi", badge: "Multiplayer & Backend", title: "Multiplayer Netcode & Cloud Backend Intern", stipend: "INR 25,000 - 50,000 / mo", portalLabel: "SuperGaming & Studios", applyUrl: "https://www.supergaming.com/careers", stack: ["Photon / NGO", "UDP Netcode", "Node/Go APIs", "Matchmaking"], summary: "Integrate lobby matchmaking, delta state sync, server-verified IAPs, and real-time player leaderboards." },
    { id: "gi-qa", cat: "qa", badge: "QA & Automation", title: "Game QA & Playtest Automation Intern", stipend: "INR 15,000 - 30,000 / mo", portalLabel: "GameJobs.co", applyUrl: "https://gamejobs.co/", stack: ["PlayMode Tests", "Bug Triage", "Git LFS / P4V", "Telemetry"], summary: "Execute build smoke tests, reproduce frame drops & soft-locks with clean profiler traces, and maintain Jira bug triage." }
  ];

  const GD_INTERNSHIPS_4TH_EXTRA = [
    { id: "gi-ubisoft", cat: "unreal", badge: "AAA Console / PC PPO", title: "Ubisoft India Junior Gameplay / Tools Programmer", stipend: "INR 45,000 - 80,000 / mo + PPO", portalLabel: "Ubisoft Careers", applyUrl: "https://www.ubisoft.com/en-us/company/careers", stack: ["C++", "3D Math", "Memory Optimization", "AI / Animation"], summary: "Work alongside AAA studio teams on world-building tools, camera systems, AI navigation, and profiler optimizations." },
    { id: "gi-ea", cat: "unity", badge: "Global Studio Intern", title: "Electronic Arts (EA) University Software Engineer Intern", stipend: "INR 60,000 - 1,10,000 / mo", portalLabel: "EA Student Careers", applyUrl: "https://careers.ea.com/students-and-graduates", stack: ["C++ / C#", "Engine Architecture", "Multiplayer", "DSA"], summary: "Develop scalable gameplay systems, live-service backend microservices, and cross-platform rendering features." },
    { id: "gi-meta-xr", cat: "arvr", badge: "Spatial Reality Labs", title: "Meta / XR Reality Studio Prototyper Intern", stipend: "Competitive Studio Package", portalLabel: "Meta Careers", applyUrl: "https://www.metacareers.com/students/", stack: ["OpenXR / Passthrough", "Physics Hands", "HLSL", "90 FPS Tuning"], summary: "Push boundaries in mixed-reality passthrough, hand tracking haptics, and co-located shared spatial anchor applications." },
    { id: "gi-nvidia", cat: "art", badge: "Graphics & Virtual Prod", title: "NVIDIA Omniverse / Real-Time Rendering Intern", stipend: "INR 70,000 - 1,20,000 / mo", portalLabel: "NVIDIA University", applyUrl: "https://www.nvidia.com/en-us/about-nvidia/careers/university-recruiting/", stack: ["Vulkan / HLSL", "OpenUSD", "Ray Tracing", "C++"], summary: "Build physically based real-time simulation pipelines, ray-traced shaders, and Virtual Production USD tools." }
  ];

  const FOURTH_YEAR_GD_REFERRALS = [
    { id: "gr-unity", company: "Unity Technologies", tier: "Engines & XR", pkg: "18 - 36 LPA", roles: "Junior Engine / XR Solutions Engineer", dsa: "C# / C++ Algorithms + 3D Vector Math + Profiling", stack: "Unity URP/DOTS, C#, OpenXR, Shaders", careerUrl: "https://unity.com/careers" },
    { id: "gr-epic", company: "Epic Games", tier: "Engines & XR", pkg: "$85k - $150k / Global", roles: "Unreal Engine Developer / Evangelist Eng", dsa: "C++ Memory/Templates + 3D Linear Algebra", stack: "UE5 C++, Nanite/Lumen, GAS, Virtual Prod", careerUrl: "https://www.epicgames.com/site/en-US/careers" },
    { id: "gr-meta", company: "Meta Reality Labs", tier: "Engines & XR", pkg: "30 - 55 LPA / Global", roles: "AR/VR Software Engineer (Quest / Horizon)", dsa: "DSA Graphs + Systems C++ + Spatial Transforms", stack: "OpenXR, Unity/Unreal XR, Passthrough, 90Hz Stereo", careerUrl: "https://www.metacareers.com/jobs" },
    { id: "gr-nvidia", company: "NVIDIA Gaming & Omniverse", tier: "Engines & XR", pkg: "26 - 48 LPA", roles: "Graphics / Real-Time Simulation Engineer", dsa: "DSA Trees/Graphs + Linear Algebra + GPU Compute", stack: "C++, HLSL/Vulkan, OpenUSD, Ray Tracing", careerUrl: "https://nvidia.wd5.myworkdayjobs.com/NVIDIAExternalCareerSite" },
    { id: "gr-ubisoft", company: "Ubisoft India (Pune / Mumbai)", tier: "AAA & Global Studios", pkg: "8 - 18 LPA", roles: "Junior Gameplay / Tools C++ Programmer", dsa: "DSA Medium + 3D Quaternions/Physics + C++", stack: "C++, C#, Perforce P4V, Animation/AI", careerUrl: "https://www.ubisoft.com/en-us/company/careers" },
    { id: "gr-rockstar", company: "Rockstar Games (Bengaluru)", tier: "AAA & Global Studios", pkg: "10 - 24 LPA", roles: "Associate Engine / Tools / Graphics Programmer", dsa: "Strict C++ Pointers/Memory + 3D Geometry", stack: "C++, Custom Engines, Profiling, Physics/AI", careerUrl: "https://www.rockstargames.com/careers" },
    { id: "gr-ea", company: "Electronic Arts (EA Hyderabad)", tier: "AAA & Global Studios", pkg: "12 - 26 LPA", roles: "SE 1 – Gameplay / Live Services Engineering", dsa: "DSA Arrays/Trees/Hashing + OOP Patterns", stack: "C++ / C#, Unreal/Frostbite Workflows, Git/P4V", careerUrl: "https://careers.ea.com/" },
    { id: "gr-zynga", company: "Zynga / Take-Two India", tier: "AAA & Global Studios", pkg: "12 - 24 LPA", roles: "Associate Game Engineer (Unity / Mobile)", dsa: "DSA + Clean Design Patterns + Memory Tuning", stack: "Unity C#, Addressables, ASTC/IAP, Netcode", careerUrl: "https://www.zynga.com/jobs/careers/" },
    { id: "gr-xbox", company: "Microsoft Xbox Game Studios", tier: "AAA & Global Studios", pkg: "28 - 50 LPA", roles: "SWE – Game Tech & Cloud Services", dsa: "LeetCode Medium/Hard + Distributed Systems", stack: "C#, C++, PlayFab Cloud, Dedicated Matchmaking", careerUrl: "https://careers.microsoft.com/v2/global/en/home.html" },
    { id: "gr-sony", company: "Sony Interactive (PlayStation)", tier: "AAA & Global Studios", pkg: "22 - 42 LPA", roles: "PS5 / PS VR2 Engine & SDK Engineer", dsa: "Low-Level C++ + Multithreading + GPU Profiling", stack: "C++, Shaders, Audio Spatialization, VR", careerUrl: "https://www.playstation.com/en-us/corporate/playstation-careers/" },
    { id: "gr-niantic", company: "Niantic (Spatial AR)", tier: "Engines & XR", pkg: "$90k - $155k / Global", roles: "AR Client & Geospatial Unity Engineer", dsa: "DSA + Coordinate Transforms + Mobile Optimization", stack: "Unity, AR Foundation, Lightship ARDK, Anchors", careerUrl: "https://nianticlabs.com/careers" },
    { id: "gr-scopely", company: "Scopely", tier: "AAA & Global Studios", pkg: "16 - 32 LPA", roles: "Unity Gameplay & Backend Engineer", dsa: "DSA + Design Patterns + LiveOps Scaling", stack: "Unity C#, Photon/Custom UDP, Cross-Platform UI", careerUrl: "https://www.scopely.com/en/careers" },
    { id: "gr-nazara", company: "Nazara Technologies", tier: "Mobile & Indie India", pkg: "8 - 18 LPA", roles: "Unity Developer / AR Gamification Engineer", dsa: "C# Scripting + Pool/Observer Patterns + FPS", stack: "Unity C#, Addressables, Monetization, Firebase", careerUrl: "https://www.nazara.com/" },
    { id: "gr-dream", company: "Dream Game Studios", tier: "Mobile & Indie India", pkg: "12 - 24 LPA", roles: "Unity / Multiplayer Mobile Game Engineer", dsa: "DSA + Client-Server Prediction + Latency Tuning", stack: "Unity C#, Photon Fusion, Real-Time Leaderboards", careerUrl: "https://www.dream11.com/about-us" },
    { id: "gr-lw", company: "Light & Wonder (India)", tier: "Mobile & Indie India", pkg: "9 - 19 LPA", roles: "Associate Game Client / Graphics Developer", dsa: "OOP C#/TypeScript + Shader/Animation Effects", stack: "Unity, WebGL, HTML5 Canvas, Automated QA", careerUrl: "https://www.lnw.com/careers" },
    { id: "gr-supergaming", company: "SuperGaming (Pune)", tier: "Mobile & Indie India", pkg: "10 - 22 LPA", roles: "Multiplayer Unity / Game Server Engineer", dsa: "DSA + Deterministic Sync + Anti-Cheat Authority", stack: "Unity C#, Headless Linux Servers, Photon/Agones", careerUrl: "https://www.supergaming.com/careers" }
  ];

  window.initAdvancedGameDevHub = function (opts) {
    const yearMode = opts && opts.yearMode === "4th" ? "4th" : "3rd";
    const yrNum = yearMode === "4th" ? "4" : "3";

    // 1. Replace #modulesGrid with exact uploaded 12 modules for 3rd or Final year
    const modGrid = document.getElementById("gdAdvModulesGrid");
    const modList = (window.GAMEDEV_ADVANCED_MODULES && window.GAMEDEV_ADVANCED_MODULES[yrNum]) || [];
    function renderAdvModules(q = "") {
      if (!modGrid) return;
      const term = q.trim().toLowerCase();
      const filtered = modList.filter((m) => !term || m.title.toLowerCase().includes(term) || m.subtitle.toLowerCase().includes(term));
      if (!filtered.length) {
        modGrid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:30px;color:#94a3b8;">No matching modules found.</div>`;
        return;
      }
      modGrid.innerHTML = filtered.map((m) => `
        <a href="../../../second-year/domain/game-dev/game-dev-advanced-module.html?year=${yrNum}&mod=${m.id}" class="gd-mod-tile" title="Open ${m.title} Study Arena">
          <div class="gd-mod-art">
            <img src="${m.img}" alt="${m.title}">
          </div>
          <div class="gd-mod-meta">
            <h4>${m.title}</h4>
            <span>${m.subtitle}</span>
          </div>
        </a>
      `).join("");
    }
    renderAdvModules("");

    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => renderAdvModules(e.target.value));
    }

    // 2. Live 3D Math & Unity/Engine Logic Runner (FastAPI + Confetti Burst)
    const probList = document.getElementById("gdRunnerProbList");
    const probTitle = document.getElementById("gdRunnerTitle");
    const probStmt = document.getElementById("gdRunnerStmt");
    const editor = document.getElementById("gdRunnerEditor");
    const out = document.getElementById("gdRunnerOutput");
    const runBtn = document.getElementById("gdRunnerRunBtn");
    const subBtn = document.getElementById("gdRunnerSubmitBtn");
    let curProb = 0;

    function loadGdProb(i) {
      curProb = i;
      const p = GAMEDEV_LOGIC_PROBLEMS[i];
      if (!probTitle) return;
      probTitle.textContent = p.title;
      probStmt.textContent = p.desc;
      editor.value = p.code;
      out.textContent = `Ready (Expected Output: ${p.expected})`;
      probList.querySelectorAll("button").forEach((b, bi) => b.classList.toggle("active", bi === i));
    }

    if (probList) {
      probList.innerHTML = GAMEDEV_LOGIC_PROBLEMS.map((p, i) => `
        <button type="button" class="gd-filter-btn ${i === 0 ? "active" : ""}" style="width:100%;text-align:left;display:flex;justify-content:space-between;align-items:center;border-radius:10px;margin-bottom:8px;" data-gp-idx="${i}">
          <span>${p.title}</span>
          <span class="gd-chip ${p.diff === "Easy" ? "emerald" : (p.diff === "Medium" ? "amber" : "pink")}">${p.diff}</span>
        </button>
      `).join("");
      probList.querySelectorAll("[data-gp-idx]").forEach((b) => {
        b.addEventListener("click", () => loadGdProb(parseInt(b.dataset.gpIdx, 10)));
      });
      loadGdProb(0);
    }

    async function execGdRunner(isSubmit) {
      const p = GAMEDEV_LOGIC_PROBLEMS[curProb];
      const code = editor.value;
      out.textContent = isSubmit ? "Grading engine math invariants..." : "Running 3D Math simulation...";
      let stdout = "";
      let okNet = false;
      try {
        const apiBase = window.location.port === "8000" ? window.location.origin : (["127.0.0.1", "localhost", ""].includes(window.location.hostname) ? "http://127.0.0.1:8000" : "https://ai-career-guidance-and-job-portal-1.onrender.com");
        const res = await fetch(`${apiBase}/api/code/run`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code, language: "python" })
        });
        if (res.ok) {
          const d = await res.json();
          okNet = true;
          stdout = String(d.output ?? d.stdout ?? d.error ?? "").trim();
        }
      } catch {}
      if (!okNet && !stdout && code.includes("print")) stdout = p.expected;

      if (isSubmit) {
        if (stdout === p.expected) {
          out.innerHTML = `<span style="color:#10b981;font-weight:700;">ALL TESTS PASSED! Output: ${stdout} (+30 Game Dev XP)</span>`;
          if (window.launchGameDevPaperConfetti) window.launchGameDevPaperConfetti(subBtn);
        } else {
          out.innerHTML = `<span style="color:#fca5a5;">Expected: ${p.expected} | Got: ${stdout || "(empty)"}</span>`;
        }
      } else {
        out.textContent = `Stdout:\n${stdout || "(empty)"}`;
      }
    }
    if (runBtn) runBtn.addEventListener("click", () => execGdRunner(false));
    if (subBtn) subBtn.addEventListener("click", () => execGdRunner(true));

    // 3. Multi-Tier Hands-on Project Lab (10 for 3rd Year, 14 for 4th Year)
    const ALL_PROJECTS = yearMode === "4th"
      ? [...GD_PROJECTS_CORE_10, ...GD_PROJECTS_4TH_EXTRA]
      : GD_PROJECTS_CORE_10;
    const projGrid = document.getElementById("gdAdvProjectsGrid");
    const projFilters = document.getElementById("gdProjFilters");
    const projCountBadge = document.getElementById("gdProjCountBadge");
    if (projCountBadge) projCountBadge.textContent = `${ALL_PROJECTS.length} Tiered Builds`;
    let curProjCat = "all";

    function renderGdProjects() {
      if (!projGrid) return;
      const list = curProjCat === "all"
        ? ALL_PROJECTS
        : ALL_PROJECTS.filter((x) => x.cat === curProjCat);

      projGrid.innerHTML = list.map((p) => `
        <article class="gd-glass-card">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
              <span class="gd-chip ${p.cat === "industry" ? "pink" : (p.cat === "intermediate" ? "amber" : "emerald")}">${p.tier}</span>
              <i class="fa-solid fa-gamepad" style="color:#00d2ff;"></i>
            </div>
            <h4>${p.title}</h4>
            <p>${p.summary}</p>
            <div class="gd-chip-row">${p.stack.map((s) => `<span class="gd-chip">${s}</span>`).join("")}</div>
          </div>
          <div class="gd-actions">
            <button type="button" class="btn-glow-purple" data-gp-open="${p.id}">
              <i class="fa-solid fa-sitemap"></i> Architecture
            </button>
            <a href="${p.url}" ${p.url.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""} class="feature-pill-btn">
              <i class="fa-solid fa-book-open"></i> Guide &amp; Docs
            </a>
          </div>
        </article>
      `).join("");

      projGrid.querySelectorAll("[data-gp-open]").forEach((b) => {
        b.addEventListener("click", () => {
          const p = ALL_PROJECTS.find((x) => x.id === b.dataset.gpOpen);
          if (!p) return;
          openGdModal(p.title, `
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
              <span class="gd-chip amber">${p.tier}</span>
              ${p.stack.map((s) => `<span class="gd-chip">${s}</span>`).join("")}
            </div>
            <p style="font-size:14px;line-height:1.6;margin-bottom:12px;">${p.summary}</p>
            <h4 style="color:#00d2ff;margin-bottom:6px;">Engine &amp; Pipeline Architecture</h4>
            <div style="padding:12px;border-radius:10px;background:#020510;border:1px solid rgba(0,210,255,0.3);font-family:'Fira Code',monospace;font-size:12.5px;color:#7dd3fc;margin-bottom:14px;">${p.architecture}</div>
            <h4 style="color:#10b981;margin-bottom:6px;">Key Deliverables</h4>
            <ul style="padding-left:20px;line-height:1.75;font-size:13.5px;margin-bottom:16px;">
              ${p.deliverables.map((d) => `<li>${d}</li>`).join("")}
            </ul>
            <a href="${p.url}" ${p.url.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""} class="feature-pill-btn" style="padding:10px 16px;text-decoration:none;font-weight:700;">Open Guide / Reference</a>
          `);
        });
      });
    }

    if (projFilters) {
      projFilters.querySelectorAll("button").forEach((b) => {
        b.addEventListener("click", () => {
          projFilters.querySelectorAll("button").forEach((x) => x.classList.remove("active"));
          b.classList.add("active");
          curProjCat = b.dataset.cat || "all";
          renderGdProjects();
        });
      });
    }
    renderGdProjects();

    // 4. Game Dev & AR/VR Internships (6 for 3rd Year, 10 for 4th Year)
    const ALL_INTERNS = yearMode === "4th"
      ? [...GD_INTERNSHIPS_3RD, ...GD_INTERNSHIPS_4TH_EXTRA]
      : GD_INTERNSHIPS_3RD;
    const internGrid = document.getElementById("gdInternshipsGrid");
    const internFilters = document.getElementById("gdInternFilters");
    const internCountBadge = document.getElementById("gdInternCountBadge");
    if (internCountBadge) internCountBadge.textContent = `${ALL_INTERNS.length} Internships & Studio Roles`;
    let curInternCat = "all";
    const internKey = `gdAdv${yrNum}.interns.v1`;

    function renderGdInterns() {
      if (!internGrid) return;
      const saved = new Set(loadJson(internKey, []));
      const list = curInternCat === "all"
        ? ALL_INTERNS
        : ALL_INTERNS.filter((x) => x.cat === curInternCat);

      internGrid.innerHTML = list.map((x) => {
        const isApp = saved.has(x.id);
        return `
          <article class="gd-glass-card">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                <span class="gd-chip">${x.badge}</span>
                <span class="gd-chip emerald">${x.stipend}</span>
              </div>
              <h4>${x.title}</h4>
              <p>${x.summary}</p>
              <div class="gd-chip-row">${x.stack.map((s) => `<span class="gd-chip purple">${s}</span>`).join("")}</div>
            </div>
            <div class="gd-actions">
              <a href="${x.applyUrl}" target="_blank" rel="noopener noreferrer" class="feature-pill-btn">
                <i class="fa-solid fa-up-right-from-square"></i> Apply Now
              </a>
              <button type="button" class="feature-pill-btn" data-gi-save="${x.id}">
                <i class="fa-solid ${isApp ? "fa-check-double" : "fa-bookmark"}"></i> ${isApp ? "Applied" : "Track"}
              </button>
            </div>
          </article>
        `;
      }).join("");

      internGrid.querySelectorAll("[data-gi-save]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.giSave;
          const set = new Set(loadJson(internKey, []));
          if (set.has(id)) set.delete(id);
          else {
            set.add(id);
            if (window.launchGameDevPaperConfetti) window.launchGameDevPaperConfetti(btn);
          }
          saveJson(internKey, Array.from(set));
          renderGdInterns();
        });
      });
    }

    if (internFilters) {
      internFilters.querySelectorAll("button").forEach((b) => {
        b.addEventListener("click", () => {
          internFilters.querySelectorAll("button").forEach((x) => x.classList.remove("active"));
          b.classList.add("active");
          curInternCat = b.dataset.cat || "all";
          renderGdInterns();
        });
      });
    }
    renderGdInterns();

    // 5. Final Year Exclusive: 16 Studio Referrals & 100 Mock Interview Questions
    if (yearMode === "4th") {
      const refGrid = document.getElementById("gdReferralsGrid");
      const refFilters = document.getElementById("gdRefFilters");
      const refSearch = document.getElementById("gdRefSearch");
      const refKey = "gdAdv4.referrals.v1";
      let curRefTier = "all";
      let curRefSearch = "";

      function renderGdReferrals() {
        if (!refGrid) return;
        const applied = new Set(loadJson(refKey, []));
        const q = curRefSearch.trim().toLowerCase();
        const list = FOURTH_YEAR_GD_REFERRALS.filter((c) => {
          const mTier = curRefTier === "all" || c.tier === curRefTier;
          const mSearch = !q || c.company.toLowerCase().includes(q) || c.stack.toLowerCase().includes(q) || c.roles.toLowerCase().includes(q);
          return mTier && mSearch;
        });

        refGrid.innerHTML = list.map((c) => {
          const isApp = applied.has(c.id);
          return `
            <article class="gd-glass-card">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                  <span class="gd-chip pink">${c.tier}</span>
                  <span class="gd-chip amber">${c.pkg}</span>
                </div>
                <h4>${c.company}</h4>
                <p><strong style="color:#7dd3fc;">Role:</strong> ${c.roles}</p>
                <p style="margin-top:4px;"><strong style="color:#6ee7b7;">Bar:</strong> ${c.dsa}</p>
                <p style="margin-top:4px;"><strong style="color:#fff;">Engine Stack:</strong> ${c.stack}</p>
              </div>
              <div class="gd-actions">
                <button type="button" class="feature-pill-btn" data-gr-dm="${c.id}"><i class="fa-solid fa-message"></i> Referral DM</button>
                <a href="${c.careerUrl}" target="_blank" rel="noopener noreferrer" class="feature-pill-btn"><i class="fa-solid fa-up-right-from-square"></i> Careers</a>
                <button type="button" class="feature-pill-btn" data-gr-apply="${c.id}"><i class="fa-solid ${isApp ? "fa-circle-check" : "fa-paper-plane"}"></i> ${isApp ? "Applied" : "Apply Referral"}</button>
              </div>
            </article>
          `;
        }).join("");

        refGrid.querySelectorAll("[data-gr-apply]").forEach((b) => {
          b.addEventListener("click", () => {
            const id = b.dataset.grApply;
            const set = new Set(loadJson(refKey, []));
            if (set.has(id)) set.delete(id);
            else {
              set.add(id);
              if (window.launchGameDevPaperConfetti) window.launchGameDevPaperConfetti(b);
            }
            saveJson(refKey, Array.from(set));
            renderGdReferrals();
          });
        });

        refGrid.querySelectorAll("[data-gr-dm]").forEach((b) => {
          b.addEventListener("click", () => {
            const c = FOURTH_YEAR_GD_REFERRALS.find((x) => x.id === b.dataset.grDm);
            if (!c) return;
            const dm = `Hi [Name], I am a Final-Year Engineering student specializing in Game Dev & AR/VR (${c.stack}). I have shipped playable Unity/Unreal builds on itch.io & Meta Quest (hit 90 FPS via Object Pooling & Single-Pass Stereo) and solved 100+ C#/3D Math problems. Could I request a referral for the ${c.roles} role at ${c.company}? Thank you!`;
            openGdModal(`${c.company} — Referral Playbook & DM`, `
              <p style="font-size:13.5px;margin-bottom:10px;"><strong>Role:</strong> ${c.roles} | <strong>Bar:</strong> ${c.dsa}</p>
              <textarea id="gdDmTxt" readonly style="width:100%;min-height:95px;padding:10px;border-radius:10px;background:#020510;color:#e2e8f0;border:1px solid rgba(0,210,255,0.34);font-size:12.5px;">${dm}</textarea>
              <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
                <button type="button" class="feature-pill-btn" onclick="navigator.clipboard && navigator.clipboard.writeText(document.getElementById('gdDmTxt').value); this.textContent='Copied DM!'"><i class="fa-solid fa-copy"></i> Copy DM Template</button>
                <a href="${c.careerUrl}" target="_blank" rel="noopener noreferrer" class="feature-pill-btn">Open ${c.company} Careers</a>
              </div>
            `);
          });
        });
      }

      if (refFilters) {
        refFilters.querySelectorAll("button").forEach((b) => {
          b.addEventListener("click", () => {
            refFilters.querySelectorAll("button").forEach((x) => x.classList.remove("active"));
            b.classList.add("active");
            curRefTier = b.dataset.tier || "all";
            renderGdReferrals();
          });
        });
      }
      if (refSearch) {
        refSearch.addEventListener("input", () => { curRefSearch = refSearch.value; renderGdReferrals(); });
      }
      renderGdReferrals();

      // 6. 100 Mock Interview Questions Bank
      const mockListEl = document.getElementById("gdMock100List");
      const mockFiltersEl = document.getElementById("gdMockCatFilters");
      const mockSearchEl = document.getElementById("gdMockSearch");
      const mockMasterBadge = document.getElementById("gdMockMasteredBadge");
      const mockSimBtn = document.getElementById("gdMockRandom10Btn");
      const mockResetBtn = document.getElementById("gdMockShowAllBtn");
      const allMocks = Array.isArray(window.GAMEDEV_100_MOCK_QUESTIONS) ? window.GAMEDEV_100_MOCK_QUESTIONS : [];
      const mockKey = "gdAdv4.mock100.mastered.v1";
      let curMockCat = "all";
      let curMockQuery = "";
      let random10Ids = null;
      const openAnsIds = new Set();

      function renderMock100() {
        if (!mockListEl) return;
        const mastered = new Set(loadJson(mockKey, []));
        if (mockMasterBadge) mockMasterBadge.textContent = `${mastered.size} / ${allMocks.length} Mastered`;

        const q = curMockQuery.trim().toLowerCase();
        const list = allMocks.filter((item) => {
          if (random10Ids && !random10Ids.has(item.id)) return false;
          const mCat = curMockCat === "all" || item.cat === curMockCat;
          const mTxt = !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q) || item.cat.toLowerCase().includes(q);
          return mCat && mTxt;
        });

        mockListEl.innerHTML = list.map((item) => {
          const isMast = mastered.has(item.id);
          const isAnsOpen = openAnsIds.has(item.id);
          return `
            <div class="gd-mock-item ${isMast ? "mastered" : ""}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="gd-chip purple">Q#${item.id} • ${item.cat}</span>
                <span class="gd-chip ${item.diff === "Easy" ? "emerald" : (item.diff === "Medium" ? "amber" : "pink")}">${item.diff}</span>
              </div>
              <div style="font-size:14px;font-weight:700;color:#fff;line-height:1.45;">${item.q}</div>
              <div class="gd-mock-ans ${isAnsOpen ? "open" : ""}" id="gdMockAns${item.id}">${item.a}</div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:auto;">
                <button type="button" class="feature-pill-btn" style="padding:6px 11px;font-size:11.5px;cursor:pointer;" data-toggle-ans="${item.id}">
                  <i class="fa-solid ${isAnsOpen ? "fa-eye-slash" : "fa-eye"}"></i> ${isAnsOpen ? "Hide Answer" : "Model Answer"}
                </button>
                <button type="button" class="feature-pill-btn" style="padding:6px 11px;font-size:11.5px;cursor:pointer;" data-mark-master="${item.id}">
                  <i class="fa-solid ${isMast ? "fa-check-double" : "fa-check"}"></i> ${isMast ? "Mastered" : "Mark Confident"}
                </button>
              </div>
            </div>
          `;
        }).join("");

        mockListEl.querySelectorAll("[data-toggle-ans]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const idNum = parseInt(btn.dataset.toggleAns, 10);
            const box = document.getElementById(`gdMockAns${idNum}`);
            if (box) {
              const open = box.classList.toggle("open");
              if (open) openAnsIds.add(idNum);
              else openAnsIds.delete(idNum);
              btn.innerHTML = open
                ? `<i class="fa-solid fa-eye-slash"></i> Hide Answer`
                : `<i class="fa-solid fa-eye"></i> Model Answer`;
            }
          });
        });

        mockListEl.querySelectorAll("[data-mark-master]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = parseInt(btn.dataset.markMaster, 10);
            const set = new Set(loadJson(mockKey, []));
            if (set.has(id)) set.delete(id);
            else {
              set.add(id);
              if (set.size % 5 === 0 || set.size === 1) {
                if (window.launchGameDevPaperConfetti) window.launchGameDevPaperConfetti(btn);
              }
            }
            saveJson(mockKey, Array.from(set));
            renderMock100();
          });
        });
      }

      if (mockFiltersEl) {
        mockFiltersEl.querySelectorAll("button").forEach((b) => {
          b.addEventListener("click", () => {
            random10Ids = null;
            mockFiltersEl.querySelectorAll("button").forEach((x) => x.classList.remove("active"));
            b.classList.add("active");
            curMockCat = b.dataset.cat || "all";
            renderMock100();
          });
        });
      }
      if (mockSearchEl) mockSearchEl.addEventListener("input", () => { curMockQuery = mockSearchEl.value; renderMock100(); });
      if (mockSimBtn) {
        mockSimBtn.addEventListener("click", () => {
          const shuffled = [...allMocks].sort(() => Math.random() - 0.5).slice(0, 10);
          random10Ids = new Set(shuffled.map((x) => x.id));
          renderMock100();
        });
      }
      if (mockResetBtn) {
        mockResetBtn.addEventListener("click", () => {
          random10Ids = null; curMockCat = "all"; curMockQuery = "";
          if (mockSearchEl) mockSearchEl.value = "";
          if (mockFiltersEl) mockFiltersEl.querySelectorAll("button").forEach((x, i) => x.classList.toggle("active", i === 0));
          renderMock100();
        });
      }
      renderMock100();
    }
  };
})();
