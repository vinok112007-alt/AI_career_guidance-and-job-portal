const gameDevModules = [
    {
        "id": 1,
        "slug": "game-engine",
        "title": "Game Engine (Unity / Unreal)",
        "subtitle": "Master the leading game engines.",
        "icon": "fa-brands fa-unity",
        "secondaryIcon": "fa-solid fa-gamepad",
        "badge": "Core Engine",
        "level": "Beginner to Intermediate",
        "duration": "4 Weeks",
        "progress": 0,
        "description": "Understand game engine architecture, scene graphs, actor-component lifecycles, and the differences between Unity's C# GameObject paradigm and Unreal Engine's C++ / Blueprints Actor architecture.",
        "conceptDetails": "\n### 1. Game Engine Architecture\nA game engine provides the core software framework to create video games. The primary loop consists of:\n1. **Input Handling**: Polls keyboard, gamepad, touch, and VR motion controllers.\n2. **Game Logic & State Updates**: Runs scripts (Unity `Update()` / Unreal `Tick()`).\n3. **Physics Step**: Fixed-time simulation step (Unity `FixedUpdate()`, PhysX / Chaos solver).\n4. **Scene Graph & Transform Hierarchy**: Parent-child relationship of transforms (World vs. Local space matrix).\n5. **Rendering & Frame Pipelining**: Occlusion culling, geometry rasterization, forward/deferred shading, and post-processing.\n6. **Audio & Spatialization**: 3D audio listener calculation.\n\n### 2. Unity vs. Unreal Comparison\n- **Unity**: Uses C# scripting, component-based GameObject architecture, Garbage Collected memory, Universal Render Pipeline (URP) & High Definition Render Pipeline (HDRP). Best suited for Mobile, Indie, and WebXR.\n- **Unreal Engine**: Uses C++ and Blueprints visual scripting, Object hierarchy (UObject -> AActor -> APawn -> ACharacter), Nanite virtualized geometry, Lumen dynamic global illumination, and Chaos Physics. Best suited for high-end AAA, photorealistic VR, and PC/Console.\n        ",
        "codeSnippet": "// Unity C# Script Example: Smooth Movement & Interaction\nusing UnityEngine;\n\npublic class PlayerController : MonoBehaviour\n{\n    [SerializeField] private float moveSpeed = 6.5f;\n    [SerializeField] private Rigidbody rb;\n\n    private Vector3 movementInput;\n\n    void Update()\n    {\n        // Read input on render frame\n        float h = Input.GetAxisRaw(\"Horizontal\");\n        float v = Input.GetAxisRaw(\"Vertical\");\n        movementInput = new Vector3(h, 0f, v).normalized;\n    }\n\n    void FixedUpdate()\n    {\n        // Physics calculations in fixed timestep\n        Vector3 targetVelocity = movementInput * moveSpeed;\n        rb.linearVelocity = new Vector3(targetVelocity.x, rb.linearVelocity.y, targetVelocity.z);\n    }\n}",
        "quiz": [
            {
                "q": "Why is physics movement handled in FixedUpdate() rather than Update() in Unity?",
                "options": [
                    "FixedUpdate runs faster than Update",
                    "FixedUpdate executes at a consistent time interval independent of frame rate",
                    "Update cannot access Rigidbody components",
                    "FixedUpdate automatically handles graphics rendering"
                ],
                "answer": 1,
                "explanation": "Update() is tied to variable frame rate (FPS), which causes inconsistent physics behavior if FPS drops. FixedUpdate() runs on a deterministic fixed timestep (default 0.02s / 50Hz)."
            },
            {
                "q": "In Unreal Engine, what is the base class for all objects that can be placed or spawned in a level?",
                "options": [
                    "UObject",
                    "AActor",
                    "APawn",
                    "UComponent"
                ],
                "answer": 1,
                "explanation": "AActor is the base class for any object that can be placed or spawned into an Unreal level. UObject is the foundational base class but cannot be placed in a world directly."
            },
            {
                "q": "What is the primary benefit of Unity's ScriptableObject?",
                "options": [
                    "It renders 3D models with lower poly count",
                    "It stores shared data independently of MonoBehaviour instances to avoid duplication",
                    "It speeds up network socket connections",
                    "It compiles C# directly to machine code"
                ],
                "answer": 1,
                "explanation": "ScriptableObjects are data containers used to store shared data independent of GameObject instances, saving memory and decoupling architecture."
            }
        ],
        "resources": [
            {
                "title": "Unity Learn Official Fundamentals",
                "url": "https://learn.unity.com",
                "type": "docs"
            },
            {
                "title": "Unreal Engine 5 Official Documentation",
                "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine",
                "type": "docs"
            },
            {
                "title": "Brackeys: Unity Beginner Complete Series",
                "url": "https://www.youtube.com/user/Brackeys",
                "type": "video"
            },
            {
                "title": "Unreal Sensei: UE5 Full Course for Beginners",
                "url": "https://www.youtube.com/c/UnrealSensei",
                "type": "video"
            }
        ],
        "cheatsheetNotes": "GAME ENGINE CHEATSHEET:\n- Unity Lifecycle: Awake() -> OnEnable() -> Start() -> FixedUpdate() -> Update() -> LateUpdate() -> OnGUI() -> OnDisable() -> OnDestroy()\n- Coordinate Systems: Unity is Left-Handed (Y Up, Z Forward). Unreal is Left-Handed (Z Up, X Forward).\n- Transform Math: P_world = M_parent * P_local. Matrix multiplications must follow hierarchy order.\n- DeltaTime: Always multiply speed by Time.deltaTime in Update() to make movement frame-rate independent."
    },
    {
        "id": 2,
        "slug": "3d-modeling-animation",
        "title": "3D Modeling & Animation",
        "subtitle": "Create stunning 3D assets.",
        "icon": "fa-solid fa-cube",
        "secondaryIcon": "fa-solid fa-shapes",
        "badge": "Art & Assets",
        "level": "Beginner to Intermediate",
        "duration": "3 Weeks",
        "progress": 0,
        "description": "Learn 3D geometry fundamentals: polygon budgets, low-poly vs high-poly workflows, PBR UV texturing, skeletal rigging, skinning, and blend shapes.",
        "conceptDetails": "\n### 1. Polygons, Vertices & Normals\n- **Vertex**: A point in 3D coordinate space (X, Y, Z).\n- **Edge**: Line connecting two vertices.\n- **Polygon (Face)**: Closed planar surface. In realtime game engines, all polygons are converted to **Triangles (Tris)**.\n- **Normal Vector**: Perpendicular vector to a surface or vertex used by lighting shaders to compute reflection and shading.\n\n### 2. Realtime Asset Optimization\n- **Polygon Budget**: Mobile/VR requires strict budgets (e.g. 5,000\u201315,000 tris per character for mobile/standalone VR like Meta Quest).\n- **Topology & Edge Loops**: Clean edge loops around joints (shoulders, knees, elbows) are required to prevent pinching during skeletal animation.\n- **LOD (Level of Detail)**: Generating progressive mesh reductions (LOD0 at 100%, LOD1 at 50%, LOD2 at 25%) swapped based on screen percentage or camera distance.\n\n### 3. UV Unwrapping & PBR Workflow\nPhysically Based Rendering (PBR) uses standardized material maps:\n- **Albedo / Base Color**: Pure surface color without lighting.\n- **Metallic & Roughness / Smoothness**: Defines surface reflectance and microfacet scattering.\n- **Normal Map**: Tangent space RGB map simulating high-frequency surface details without extra geometry.\n- **Ambient Occlusion (AO)**: Precomputed soft contact shadows in crevices.\n        ",
        "codeSnippet": "// Unity C# Script: Controlling 3D Skeletal Animation via Animator\nusing UnityEngine;\n\npublic class CharacterAnimator : MonoBehaviour\n{\n    private Animator animator;\n    private static readonly int SpeedHash = Animator.StringToHash(\"Speed\");\n    private static readonly int IsGroundedHash = Animator.StringToHash(\"IsGrounded\");\n\n    void Awake()\n    {\n        animator = GetComponent<Animator>();\n    }\n\n    public void UpdateAnimationState(float currentSpeed, bool grounded)\n    {\n        animator.SetFloat(SpeedHash, currentSpeed, 0.1f, Time.deltaTime);\n        animator.SetBool(IsGroundedHash, grounded);\n    }\n}",
        "quiz": [
            {
                "q": "Why are 3D meshes triangulated in realtime game engines?",
                "options": [
                    "Triangles occupy less storage than quads",
                    "Three points are always coplanar, eliminating rendering ambiguities",
                    "Triangles allow higher resolution textures",
                    "Game engines cannot store quad coordinates"
                ],
                "answer": 1,
                "explanation": "Any three points in 3D space are strictly coplanar, meaning a triangle can never be non-planar or ambiguous for GPU rasterization."
            },
            {
                "q": "What is the purpose of Normal Mapping in game art?",
                "options": [
                    "It increases the vertex count of low-poly models",
                    "It simulates surface height details and bumps without adding actual geometric vertices",
                    "It reduces the file size of 3D animations",
                    "It calculates the physical weight of 3D models"
                ],
                "answer": 1,
                "explanation": "Normal maps store perturbed surface normals in an RGB texture to calculate accurate lighting highlights, making low-poly meshes look high-detail."
            }
        ],
        "resources": [
            {
                "title": "Blender Official Manual",
                "url": "https://docs.blender.org/manual/en/latest/",
                "type": "docs"
            },
            {
                "title": "Substance 3D PBR Guide",
                "url": "https://substance3d.adobe.com/tutorials/courses/the-pbr-guide-part-1",
                "type": "docs"
            },
            {
                "title": "Blender Guru: 3D Donut & Modeling Basics",
                "url": "https://www.youtube.com/c/BlenderGuruOfficial",
                "type": "video"
            }
        ],
        "cheatsheetNotes": "3D ASSET GUIDELINES:\n- Texel Density: Keep uniform texel density (e.g. 10.24 px/cm for first-person, 5.12 px/cm for props).\n- Smoothing Groups: Hard edges require split UV seams to avoid shading artifacts.\n- Draw Calls: Combine static materials into texture atlases where possible to reduce draw calls."
    },
    {
        "id": 3,
        "slug": "gamedev-basics",
        "title": "Game Development Basics",
        "subtitle": "Start building games.",
        "icon": "fa-solid fa-gamepad",
        "secondaryIcon": "fa-solid fa-puzzle-piece",
        "badge": "Core Logic",
        "level": "Beginner",
        "duration": "3 Weeks",
        "progress": 0,
        "description": "Master game design loops, player states, inventory management, scoring systems, health logic, audio triggers, and camera tracking.",
        "conceptDetails": "\n### 1. The Core Gameplay Loop\nThe player loop: **Action -> Feedback -> Challenge -> Reward**.\n- **Player State Machine**: Idle -> Running -> Jumping -> Falling -> Attacking.\n- **Health & Damage System**: Health component with events (`OnDamaged`, `OnHealed`, `OnDeath`).\n- **Game Manager & Singleton Pattern**: Manages high-level state (MainMenu, Playing, Paused, GameOver).\n\n### 2. Camera Systems & Game Feel (Juice)\n- **Cinemachine / Spring Arm**: Smooth camera framing, dead zones, and framing transposers.\n- **Screen Shake & Hit Stop**: Micro-pauses (30-60ms) and camera impulses on impact to communicate weight.\n- **Audio Spatialization**: Falloff curves (Linear vs. Logarithmic) for 3D sounds.\n        ",
        "codeSnippet": "// C# Observer Pattern: Health System with Events\nusing System;\nusing UnityEngine;\n\npublic class HealthSystem : MonoBehaviour\n{\n    public event Action<float, float> OnHealthChanged; // current, max\n    public event Action OnDeath;\n\n    [SerializeField] private float maxHealth = 100f;\n    private float currentHealth;\n\n    void Awake() => currentHealth = maxHealth;\n\n    public void TakeDamage(float amount)\n    {\n        if (currentHealth <= 0) return;\n        currentHealth = Mathf.Max(0, currentHealth - amount);\n        OnHealthChanged?.Invoke(currentHealth, maxHealth);\n\n        if (currentHealth == 0) OnDeath?.Invoke();\n    }\n}",
        "quiz": [
            {
                "q": "What design pattern is most commonly used for central GameManagers that persist across levels?",
                "options": [
                    "Factory Pattern",
                    "Singleton Pattern",
                    "Flyweight Pattern",
                    "Decorator Pattern"
                ],
                "answer": 1,
                "explanation": "The Singleton pattern ensures only one instance of a manager exists and provides global access to game state and persistent data."
            }
        ],
        "resources": [
            {
                "title": "Unity Game Architecture Fundamentals",
                "url": "https://unity.com/resources/level-up-your-code-with-game-programming-patterns",
                "type": "docs"
            },
            {
                "title": "Game Programming Patterns by Robert Nystrom",
                "url": "https://gameprogrammingpatterns.com",
                "type": "docs"
            }
        ],
        "cheatsheetNotes": "GAME LOGIC CHEATSHEET:\n- Decouple Systems: Use C# Events or ScriptableObject architecture rather than hard GameObject.Find calls.\n- Time Scale: Use Time.timeScale = 0 for pauses; UI animations should use unscaledDeltaTime.\n- Audio: Always manage audio through an AudioMixer with Master, SFX, and Music channels."
    },
    {
        "id": 4,
        "slug": "ar-vr-fundamentals",
        "title": "AR/VR Fundamentals",
        "subtitle": "Explore Augmented & Virtual Reality.",
        "icon": "fa-solid fa-vr-cardboard",
        "secondaryIcon": "fa-solid fa-headset",
        "badge": "XR Frontier",
        "level": "Intermediate",
        "duration": "4 Weeks",
        "progress": 0,
        "description": "Understand 6DoF tracking, OpenXR standards, AR plane detection & raycasting, WebXR, spatial anchors, eye tracking, and haptic feedback.",
        "conceptDetails": "\n### 1. Degrees of Freedom (DoF) & Tracking\n- **3DoF (Rotational)**: Pitch, Yaw, Roll. (Example: mobile Google Cardboard).\n- **6DoF (Positional + Rotational)**: Adds X, Y, Z translation. Allows walking around virtual objects.\n- **Inside-Out Tracking**: Headset cameras track real-world features using SLAM (Simultaneous Localization and Mapping).\n- **Outside-In Tracking**: External base stations / sensors emit infrared grids (SteamVR / HTC Vive).\n\n### 2. The OpenXR Standard\nOpenXR is the royalty-free open standard by the Khronos Group providing cross-platform access to XR hardware across Meta Quest, Apple Vision Pro, Valve Index, HTC Vive, and Windows Mixed Reality without vendor lock-in.\n\n### 3. Augmented Reality Pipeline (ARCore & ARKit)\n- **Feature Points & Sparse Point Clouds**: Identifying high-contrast visual features in camera feeds.\n- **Plane Detection**: Classifying horizontal (floors, tables) and vertical (walls) planes.\n- **Raycasting**: Shooting rays from 2D screen touches to intersect with physical real-world planes.\n- **Light Estimation & Environmental Probes**: Matching ambient real-world lighting onto 3D virtual objects.\n\n### 4. VR Performance & Cyber Sickness\n- **Motion-to-Photon Latency**: Must be under **20 milliseconds** to prevent nausea.\n- **Frame Rate Target**: 72Hz, 90Hz, or 120Hz locked with zero frame drops.\n- **Asynchronous SpaceWarp / Reprojection**: Synthesizing missing frames using head motion extrapolation if a frame misses its deadline.\n        ",
        "codeSnippet": "// Unity AR Foundation: Spawning Object on Real-World Plane Raycast\nusing System.Collections.Generic;\nusing UnityEngine;\nusing UnityEngine.XR.ARFoundation;\nusing UnityEngine.XR.ARSubsystems;\n\npublic class ARPlacementManager : MonoBehaviour\n{\n    [SerializeField] private ARRaycastManager raycastManager;\n    [SerializeField] private GameObject spawnedPrefab;\n    private static readonly List<ARRaycastHit> hits = new List<ARRaycastHit>();\n\n    void Update()\n    {\n        if (Input.touchCount > 0 && Input.GetTouch(0).phase == TouchPhase.Began)\n        {\n            Vector2 touchPos = Input.GetTouch(0).position;\n            if (raycastManager.Raycast(touchPos, hits, TrackableType.PlaneWithinPolygon))\n            {\n                Pose hitPose = hits[0].pose;\n                Instantiate(spawnedPrefab, hitPose.position, hitPose.rotation);\n            }\n        }\n    }\n}",
        "quiz": [
            {
                "q": "What is the maximum recommended motion-to-photon latency in VR to prevent cybersickness?",
                "options": [
                    "50 milliseconds",
                    "20 milliseconds",
                    "100 milliseconds",
                    "5 milliseconds"
                ],
                "answer": 1,
                "explanation": "Research shows that motion-to-photon latency must stay below 20ms to prevent visual-vestibular mismatch, which triggers simulator sickness."
            },
            {
                "q": "What is the primary standard maintained by Khronos Group for cross-platform XR runtime portability?",
                "options": [
                    "DirectX XR",
                    "OpenXR",
                    "VulkanXR",
                    "ARFoundation API"
                ],
                "answer": 1,
                "explanation": "OpenXR is the industry standard developed by Khronos Group unifying AR and VR hardware APIs across manufacturers."
            }
        ],
        "resources": [
            {
                "title": "OpenXR Specification Overview",
                "url": "https://www.khronos.org/openxr/",
                "type": "docs"
            },
            {
                "title": "Unity AR Foundation Docs",
                "url": "https://docs.unity3d.com/Packages/com.unity.xr.arfoundation@5.1/manual/index.html",
                "type": "docs"
            },
            {
                "title": "Valem Tutorials: Unity VR & XR Development",
                "url": "https://www.youtube.com/c/ValemVR",
                "type": "video"
            }
        ],
        "cheatsheetNotes": "AR/VR CHEATSHEET:\n- 6DoF vs 3DoF: 6DoF = Position (XYZ) + Orientation (Pitch, Yaw, Roll). 3DoF = Orientation only.\n- Foveated Rendering: Tracking eyes to render high resolution only at the center of the pupil, reducing peripheral pixel cost by 40-60%.\n- Vignetting / Tunneling: Constricting Field of View during artificial locomotion greatly reduces motion sickness."
    },
    {
        "id": 5,
        "slug": "game-physics",
        "title": "Game Physics",
        "subtitle": "Bring realism to your games.",
        "icon": "fa-solid fa-atom",
        "secondaryIcon": "fa-solid fa-circle-nodes",
        "badge": "Simulation",
        "level": "Intermediate",
        "duration": "3 Weeks",
        "progress": 0,
        "description": "Master rigid body dynamics, collision detection algorithms (AABB, OBB, SAT, GJK), friction, bounciness materials, joints, and ragdolls.",
        "conceptDetails": "\n### 1. Collision Detection Hierarchy\n- **Broad Phase**: Quick spatial partitioning (Grid, Quadtree, BVH) to eliminate non-colliding pairs.\n- **Narrow Phase**: Exact geometric intersection tests:\n  - **AABB (Axis-Aligned Bounding Box)**: Quick interval overlap checks.\n  - **SAT (Separating Axis Theorem)**: Finds a separating plane between convex polyhedra.\n  - **GJK (Gilbert-Johnson-Keerthi)**: Calculates distance and collision of arbitrary convex hulls.\n\n### 2. Discrete vs. Continuous Collision Detection (CCD)\n- **Tunneling Problem**: Fast-moving small objects (like bullets) can pass entirely through thin walls between frames in discrete physics.\n- **Continuous Collision Detection (CCD)**: Sweeps a collision volume along the object's velocity trajectory to calculate time of impact (TOI).\n        ",
        "codeSnippet": "// Unity C# Script: Physics Raycasting with LayerMask\nusing UnityEngine;\n\npublic class WeaponRaycaster : MonoBehaviour\n{\n    [SerializeField] private float range = 100f;\n    [SerializeField] private LayerMask hitLayers;\n\n    public void FireRaycast()\n    {\n        Ray ray = new Ray(transform.position, transform.forward);\n        if (Physics.Raycast(ray, out RaycastHit hit, range, hitLayers))\n        {\n            Debug.Log($\"Hit: {hit.collider.name} at distance {hit.distance}m\");\n            if (hit.rigidbody != null)\n            {\n                hit.rigidbody.AddForceAtPosition(-hit.normal * 500f, hit.point);\n            }\n        }\n    }\n}",
        "quiz": [
            {
                "q": "What causes the 'tunneling effect' in video game physics?",
                "options": [
                    "Gravity pulling objects downwards too fast",
                    "An object moving faster than its collision thickness within a single timestep",
                    "Incorrect friction coefficient on physics materials",
                    "Using sphere colliders instead of mesh colliders"
                ],
                "answer": 1,
                "explanation": "Tunneling happens when an object moves so fast in a single physics frame that its position at t and t+dt are on opposite sides of an obstacle without intersecting it during any discrete step."
            }
        ],
        "resources": [
            {
                "title": "Unity Physics Architecture Documentation",
                "url": "https://docs.unity3d.com/Manual/PhysicsOverview.html",
                "type": "docs"
            },
            {
                "title": "Unreal Engine Chaos Physics Guide",
                "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/chaos-physics-in-unreal-engine",
                "type": "docs"
            }
        ],
        "cheatsheetNotes": "PHYSICS CHEATSHEET:\n- Triggers vs Colliders: Colliders execute physical impulse response. Triggers report overlaps without applying mechanical reaction forces.\n- Primitive Colliders: Box, Sphere, and Capsule colliders are mathematically 100x cheaper than Mesh Colliders."
    },
    {
        "id": 6,
        "slug": "game-ui-ux",
        "title": "Game UI/UX Design",
        "subtitle": "Design engaging interfaces.",
        "icon": "fa-solid fa-palette",
        "secondaryIcon": "fa-solid fa-display",
        "badge": "Interface",
        "level": "Beginner to Intermediate",
        "duration": "2 Weeks",
        "progress": 0,
        "description": "Design diegetic vs non-diegetic interfaces, responsive HUDs, world-space VR UI, radial menus, and controller navigation systems.",
        "conceptDetails": "\n### 1. UI Categorization in Games\n- **Non-Diegetic**: Completely outside the game world (Standard HUD, health bar on screen, pause menu).\n- **Diegetic**: Exists within the game story and world visible to characters (Dead Space spine health rig, Pip-Boy in Fallout).\n- **Spatial**: 3D UI floating in the game space but invisible to characters (Nameplates, objective waypoints).\n- **Meta**: Exists in the game fiction but not physically as an object (Blood splatters on camera lens, screen blur).\n\n### 2. World-Space UI in VR\nIn VR, screen-space UI glued to the camera causes severe eye strain and depth conflict (vergence-accommodation conflict). UI must be placed as **World Space canvases** at a comfortable reading distance (1.5 to 2.5 meters) with laser pointer ray interactors.\n        ",
        "codeSnippet": "// Unity C# Script: UI Animation with DOTween\nusing UnityEngine;\nusing DG.Tweening;\n\npublic class GameUIAnimator : MonoBehaviour\n{\n    [SerializeField] private CanvasGroup panelCanvasGroup;\n    [SerializeField] private RectTransform panelRect;\n\n    public void ShowPanel()\n    {\n        panelRect.localScale = Vector3.zero;\n        panelCanvasGroup.alpha = 0f;\n\n        panelRect.DOScale(Vector3.one, 0.35f).SetEase(Ease.OutBack);\n        panelCanvasGroup.DOFade(1f, 0.25f);\n    }\n}",
        "quiz": [
            {
                "q": "Which type of UI exists physically in the game world and is perceived by the game character?",
                "options": [
                    "Non-diegetic UI",
                    "Spatial UI",
                    "Diegetic UI",
                    "Meta UI"
                ],
                "answer": 2,
                "explanation": "Diegetic UI is part of the game world and perceived by the characters (e.g., an in-game wristwatch displaying time/health)."
            }
        ],
        "resources": [
            {
                "title": "Unity UI Toolkit Guide",
                "url": "https://docs.unity3d.com/Manual/UIElements.html",
                "type": "docs"
            },
            {
                "title": "Meta Quest VR UI Guidelines",
                "url": "https://developer.oculus.com/design/latest/concepts/book-ui/",
                "type": "docs"
            }
        ],
        "cheatsheetNotes": "UI/UX CHEATSHEET:\n- Canvas Scaler: Set Canvas Scaler to 'Scale with Screen Size' (1920x1080 reference) with 0.5 Match Width/Height.\n- VR Comfort Zone: World Space UI should maintain text height of at least 32 dmm (distance millimeters) for readability."
    },
    {
        "id": 7,
        "slug": "multiplayer-networking",
        "title": "Multiplayer & Networking",
        "subtitle": "Add multiplayer features.",
        "icon": "fa-solid fa-network-wired",
        "secondaryIcon": "fa-solid fa-server",
        "badge": "Network & Backend",
        "level": "Advanced",
        "duration": "4 Weeks",
        "progress": 0,
        "description": "Architect authoritative client-server models, UDP sockets, client-side prediction, server reconciliation, lag compensation, and RPC protocols.",
        "conceptDetails": "\n### 1. Multiplayer Topology\n- **Peer-to-Peer (P2P)**: Clients send data directly to each other. Cheap to host, but vulnerable to cheating and host-advantage latency.\n- **Dedicated Authoritative Server**: Server runs headless game simulation, validates all physics and inputs, and sends snapshot state to clients. Standard for competitive games.\n\n### 2. Latency Compensation Techniques\n- **Client-Side Prediction**: Client applies local inputs immediately without waiting for server response, ensuring responsive movement.\n- **Server Reconciliation**: When server sends authoritative position, client rewinds and replays unacknowledged inputs if differences exceed threshold.\n- **Entity Interpolation**: Rendering other remote players slightly delayed in the past to smoothly interpolate between networked tick snapshots.\n        ",
        "codeSnippet": "// Unity Netcode for GameObjects: NetworkVariable & ServerRPC\nusing Unity.Netcode;\nusing UnityEngine;\n\npublic class PlayerNetworkSync : NetworkBehaviour\n{\n    private NetworkVariable<Vector3> netPosition = new NetworkVariable<Vector3>(\n        NetworkVariableReadPermission.Everyone,\n        NetworkVariableWritePermission.Server\n    );\n\n    [ServerRpc]\n    public void SubmitInputServerRpc(Vector3 inputVelocity)\n    {\n        // Server validates and updates authoritative position\n        transform.position += inputVelocity * Time.fixedDeltaTime;\n        netPosition.Value = transform.position;\n    }\n}",
        "quiz": [
            {
                "q": "Why do competitive realtime multiplayer games prefer UDP over TCP for gameplay packets?",
                "options": [
                    "UDP encrypts data by default",
                    "UDP does not block waiting for lost packets, preventing head-of-line blocking delays",
                    "UDP guarantees 100% packet delivery",
                    "TCP cannot transport binary streams"
                ],
                "answer": 1,
                "explanation": "TCP enforces in-order delivery and retransmits lost packets, causing lag spikes (head-of-line blocking). UDP allows discarding obsolete movement ticks for freshest data."
            }
        ],
        "resources": [
            {
                "title": "Unity Netcode for GameObjects Docs",
                "url": "https://docs-multiplayer.unity3d.com/netcode/current/about/",
                "type": "docs"
            },
            {
                "title": "Gabriel Gambetta: Fast-Paced Multiplayer Architecture",
                "url": "https://www.gabrielgambetta.com/client-server-game-architecture.html",
                "type": "docs"
            }
        ],
        "cheatsheetNotes": "NETWORKING CHEATSHEET:\n- Never Trust the Client: All critical logic (health, currency, hit detection) must be computed on the authoritative server.\n- Bandwidth Budget: Quantize floating-point vectors into integers or half-floats to keep packet sizes below MTU (1400 bytes)."
    },
    {
        "id": 8,
        "slug": "game-graphics-shaders",
        "title": "Game Graphics & Shaders",
        "subtitle": "Create stunning visuals.",
        "icon": "fa-solid fa-wand-magic-sparkles",
        "secondaryIcon": "fa-solid fa-sun",
        "badge": "Graphics & Tech Art",
        "level": "Intermediate to Advanced",
        "duration": "3 Weeks",
        "progress": 0,
        "description": "Learn GPU rasterization, vertex and fragment shaders, HLSL code, Unity Shader Graph, Fresnel effects, and procedural material animation.",
        "conceptDetails": "\n### 1. The Rendering Pipeline\n1. **Vertex Shader**: Runs once per vertex. Transforms 3D object vertices from Object Space -> World Space -> View (Camera) Space -> Clip Space (projection).\n2. **Primitive Assembly & Triangle Clipping**: Discarding geometry outside camera frustum.\n3. **Rasterization**: Converting triangles into pixel fragments.\n4. **Fragment (Pixel) Shader**: Runs once per fragment. Computes lighting, texture sampling, shadows, and final RGB color.\n5. **Frame Buffer & Depth Stencil**: Depth testing (Z-buffering) and alpha blending.\n        ",
        "codeSnippet": "// HLSL Vertex & Fragment Shader: Holographic Scanline Effect\nShader \"Custom/HoloScanline\"\n{\n    Properties\n    {\n        _Color (\"Holo Color\", Color) = (0, 0.8, 1, 1)\n        _ScanFreq (\"Scanline Frequency\", Float) = 50.0\n    }\n    SubShader\n    {\n        Tags { \"RenderType\"=\"Transparent\" \"Queue\"=\"Transparent\" }\n        Blend SrcAlpha OneMinusSrcAlpha\n        ZWrite Off\n\n        Pass\n        {\n            HLSLPROGRAM\n            #pragma vertex vert\n            #pragma fragment frag\n            #include \"UnityCG.cginc\"\n\n            struct appdata { float4 vertex : POSITION; float3 normal : NORMAL; };\n            struct v2f { float4 pos : SV_POSITION; float3 worldPos : TEXCOORD0; float3 normal : TEXCOORD1; };\n\n            float4 _Color;\n            float _ScanFreq;\n\n            v2f vert(appdata v)\n            {\n                v2f o;\n                o.pos = UnityObjectToClipPos(v.vertex);\n                o.worldPos = mul(unity_ObjectToWorld, v.vertex).xyz;\n                o.normal = UnityObjectToWorldNormal(v.normal);\n                return o;\n            }\n\n            float4 frag(v2f i) : SV_Target\n            {\n                float scanline = sin(i.worldPos.y * _ScanFreq + _Time.y * 5.0) * 0.5 + 0.5;\n                return float4(_Color.rgb, scanline * _Color.a);\n            }\n            ENDHLSL\n        }\n    }\n}",
        "quiz": [
            {
                "q": "Which programmable shader stage is responsible for determining the final color of each screen pixel?",
                "options": [
                    "Vertex Shader",
                    "Geometry Shader",
                    "Fragment (Pixel) Shader",
                    "Tessellation Shader"
                ],
                "answer": 2,
                "explanation": "The Fragment (Pixel) shader calculates the final color of fragments after rasterization using textures, normals, and lighting."
            }
        ],
        "resources": [
            {
                "title": "The Book of Shaders",
                "url": "https://thebookofshaders.com",
                "type": "docs"
            },
            {
                "title": "Catlike Coding: Unity Rendering Tutorials",
                "url": "https://catlikecoding.com/unity/tutorials/",
                "type": "docs"
            }
        ],
        "cheatsheetNotes": "SHADER CHEATSHEET:\n- Dot Product Lighting: N \u00b7 L (Lambertian diffuse) computes cosine of angle between surface normal and light direction.\n- Alpha Clipping: 'clip(col.a - 0.5)' is used for foliage/cutout materials to avoid alpha-blending depth sorting bugs."
    },
    {
        "id": 9,
        "slug": "game-ai-pathfinding",
        "title": "Game AI & Pathfinding",
        "subtitle": "Build smart game logic.",
        "icon": "fa-solid fa-brain",
        "secondaryIcon": "fa-solid fa-robot",
        "badge": "Artificial Intelligence",
        "level": "Intermediate",
        "duration": "3 Weeks",
        "progress": 0,
        "description": "Program responsive game AI using Finite State Machines (FSM), Behavior Trees, NavMesh navigation, A* search algorithms, and sensory perception systems.",
        "conceptDetails": "\n### 1. Navigation Meshes (NavMesh) & A*\n- **NavMesh**: Polygon mesh representing the walkable surface of an environment.\n- **A* Algorithm**: Heuristic-guided shortest-path algorithm using $f(n) = g(n) + h(n)$, where $g(n)$ is cost from start, and $h(n)$ is heuristic estimate to goal (Euclidean or Manhattan distance).\n- **Funnel Algorithm**: Smooths zigzag path node points into natural direct lines of travel.\n\n### 2. AI Decision Architectures\n- **Finite State Machine (FSM)**: Nodes represent states (Patrol, Investigate, Chase, Attack); edges represent transition conditions.\n- **Behavior Trees**: Hierarchical tree evaluated from root to leaves with Composites (Selector, Sequence), Decorators, and Tasks.\n        ",
        "codeSnippet": "// Unity C# Script: NavMesh Agent Patrol & Chase AI\nusing UnityEngine;\nusing UnityEngine.AI;\n\npublic class EnemyAI : MonoBehaviour\n{\n    [SerializeField] private NavMeshAgent agent;\n    [SerializeField] private Transform[] waypoints;\n    [SerializeField] private Transform playerTransform;\n    [SerializeField] private float sightRange = 12f;\n\n    private int currentWaypointIndex = 0;\n\n    void Update()\n    {\n        float distToPlayer = Vector3.Distance(transform.position, playerTransform.position);\n        if (distToPlayer <= sightRange)\n        {\n            agent.SetDestination(playerTransform.position); // Chase\n        }\n        else if (!agent.pathPending && agent.remainingDistance < 0.5f)\n        {\n            // Patrol to next waypoint\n            currentWaypointIndex = (currentWaypointIndex + 1) % waypoints.Length;\n            agent.SetDestination(waypoints[currentWaypointIndex].position);\n        }\n    }\n}",
        "quiz": [
            {
                "q": "In Behavior Trees, what does a 'Sequence' composite node do?",
                "options": [
                    "Executes children until one succeeds, then returns Success",
                    "Executes children in order; returns Failure if any child fails, and Success only if all succeed",
                    "Randomly selects one child node to run",
                    "Loops the first child node forever"
                ],
                "answer": 1,
                "explanation": "A Sequence node acts as an AND gate: it runs child tasks sequentially, failing immediately if any child fails."
            }
        ],
        "resources": [
            {
                "title": "Unity Navigation & NavMesh Manual",
                "url": "https://docs.unity3d.com/Manual/nav-Overview.html",
                "type": "docs"
            },
            {
                "title": "Behavior Trees in Game AI Explained",
                "url": "https://www.gamedeveloper.com/programming/behavior-trees-for-ai-how-they-work",
                "type": "docs"
            }
        ],
        "cheatsheetNotes": "GAME AI CHEATSHEET:\n- Spatial Partitioning: Avoid calling Vector3.Distance to every entity every frame; use square distance (sqrMagnitude) to avoid expensive square root math."
    },
    {
        "id": 10,
        "slug": "game-data-assets",
        "title": "Game Data & Asset Management",
        "subtitle": "Manage game data efficiently.",
        "icon": "fa-solid fa-database",
        "secondaryIcon": "fa-solid fa-boxes-stacked",
        "badge": "Architecture",
        "level": "Intermediate",
        "duration": "2 Weeks",
        "progress": 0,
        "description": "Implement object pooling patterns, save/load systems with JSON & encryption, Addressables dynamic asset streaming, and memory profiling.",
        "conceptDetails": "\n### 1. Object Pooling\nCalling `Instantiate()` and `Destroy()` frequently (e.g. firing 50 bullets per second) causes memory fragmentation and triggers the C# Garbage Collector (GC), resulting in stuttering frame drops. Object Pooling pre-instantiates a pool of inactive objects, re-activating them on demand and deactivating upon use.\n\n### 2. Addressables & AssetBundles\nModern mobile and cloud games cannot ship with 50GB of initial app size. Unity Addressables allow streaming textures, audio, and scenes asynchronously from remote CDNs based on address keys.\n        ",
        "codeSnippet": "// High Performance Object Pool in Unity C#\nusing System.Collections.Generic;\nusing UnityEngine;\n\npublic class BulletPool : MonoBehaviour\n{\n    [SerializeField] private GameObject bulletPrefab;\n    [SerializeField] private int initialPoolSize = 50;\n    private readonly Queue<GameObject> poolQueue = new Queue<GameObject>();\n\n    void Awake()\n    {\n        for (int i = 0; i < initialPoolSize; i++)\n        {\n            GameObject obj = Instantiate(bulletPrefab, transform);\n            obj.SetActive(false);\n            poolQueue.Enqueue(obj);\n        }\n    }\n\n    public GameObject GetBullet()\n    {\n        GameObject bullet = poolQueue.Count > 0 ? poolQueue.Dequeue() : Instantiate(bulletPrefab, transform);\n        bullet.SetActive(true);\n        return bullet;\n    }\n\n    public void ReturnBullet(GameObject bullet)\n    {\n        bullet.SetActive(false);\n        poolQueue.Enqueue(bullet);\n    }\n}",
        "quiz": [
            {
                "q": "Why is frequent instantiation and destruction of game objects discouraged in high-performance games?",
                "options": [
                    "It increases GPU vertex count",
                    "It causes memory fragmentation and forces CPU Garbage Collection spikes causing frame stutter",
                    "It corrupts the save file on disk",
                    "It breaches the 3D polygon budget"
                ],
                "answer": 1,
                "explanation": "Frequent heap allocation and deallocation triggers GC pauses, causing sudden frame drops (hiccups) unacceptable in competitive or VR titles."
            }
        ],
        "resources": [
            {
                "title": "Unity Addressable Asset System",
                "url": "https://docs.unity3d.com/Packages/com.unity.addressables@1.21/manual/index.html",
                "type": "docs"
            },
            {
                "title": "Game Programming Patterns: Object Pool",
                "url": "https://gameprogrammingpatterns.com/object-pool.html",
                "type": "docs"
            }
        ],
        "cheatsheetNotes": "DATA MANAGEMENT CHEATSHEET:\n- Save Files: Store save states as encrypted binary or JSON with hash checksums to prevent player tampering.\n- Memory Profiling: Regularly check Mono Heap vs Native Memory in Unity Memory Profiler."
    },
    {
        "id": 11,
        "slug": "game-deployment",
        "title": "Game Deployment",
        "subtitle": "Publish your game worldwide.",
        "icon": "fa-solid fa-rocket",
        "secondaryIcon": "fa-solid fa-cloud-arrow-up",
        "badge": "DevOps & Release",
        "level": "Intermediate",
        "duration": "2 Weeks",
        "progress": 0,
        "description": "Build configuration, IL2CPP compilation, app signing, Steamworks integration, Google Play AAB bundles, and Meta Quest Store deployment.",
        "conceptDetails": "\n### 1. Compilers: Mono vs. IL2CPP\n- **Mono**: JIT (Just-In-Time) compilation. Fast build times during development.\n- **IL2CPP (Intermediate Language to C++)**: Converts .NET bytecode to native C++ before platform compilation. Results in 2-3x faster execution, smaller binary size, and meets 64-bit store requirements (required for Google Play & Meta Quest).\n\n### 2. Multi-Platform Build Targets\n- **PC (Steam / Epic)**: Steamworks SDK integration for achievements, cloud saves, and DRM.\n- **Mobile (Android/iOS)**: Google Play App Bundles (.aab) with Play Asset Delivery; Xcode code signing and entitlements for iOS.\n- **VR (Meta Quest / Pico)**: Android APK / AAB package targeting Quest V2/V3 hardware with custom XR manifest settings.\n        ",
        "codeSnippet": "// C# Automated Build Script for Unity CLI Pipeline\n#if UNITY_EDITOR\nusing UnityEditor;\nusing UnityEditor.Build.Reporting;\nusing UnityEngine;\n\npublic class BuildPipelineAutomation\n{\n    public static void BuildStandaloneWindows()\n    {\n        BuildPlayerOptions buildOptions = new BuildPlayerOptions();\n        buildOptions.scenes = new[] { \"Assets/Scenes/MainLevel.unity\" };\n        buildOptions.locationPathName = \"Builds/Win64/Game.exe\";\n        buildOptions.target = BuildTarget.StandaloneWindows64;\n        buildOptions.options = BuildOptions.None;\n\n        BuildReport report = BuildPipeline.BuildPlayer(buildOptions);\n        Debug.Log($\"Build Result: {report.summary.result}\");\n    }\n}\n#endif",
        "quiz": [
            {
                "q": "What is the primary advantage of choosing IL2CPP over Mono for production builds in Unity?",
                "options": [
                    "Faster compile times in the Unity Editor",
                    "Converts C# bytecode to native C++ for superior runtime performance and 64-bit architecture support",
                    "Allows runtime loading of non-compiled C# scripts",
                    "Automatically renders high dynamic range textures"
                ],
                "answer": 1,
                "explanation": "IL2CPP compiles intermediate bytecode into optimized native C++ binaries, unlocking significant CPU speed improvements."
            }
        ],
        "resources": [
            {
                "title": "Unity Publishing Manual",
                "url": "https://docs.unity3d.com/Manual/PublishingBuilds.html",
                "type": "docs"
            },
            {
                "title": "Meta Quest Store Deployment Documentation",
                "url": "https://developer.oculus.com/documentation/native/ps-store/",
                "type": "docs"
            }
        ],
        "cheatsheetNotes": "DEPLOYMENT CHEATSHEET:\n- Stripping Level: Set Managed Stripping Level to 'High' to remove unused assembly code.\n- Keystores: Keep your Android release keystores safely backed up; losing a keystore prevents updating an existing published game."
    },
    {
        "id": 12,
        "slug": "vfx-shaders",
        "title": "VFX & Shaders",
        "subtitle": "Create visual effects.",
        "icon": "fa-solid fa-burst",
        "secondaryIcon": "fa-solid fa-fire-flame-curved",
        "badge": "Visuals & Tech Art",
        "level": "Intermediate to Advanced",
        "duration": "3 Weeks",
        "progress": 0,
        "description": "Build immersive visual effects using GPU Particle Systems (Unity VFX Graph / Unreal Niagara), ribbon trails, dissolve shaders, and screen distortions.",
        "conceptDetails": "\n### 1. GPU vs. CPU Particle Systems\n- **CPU Particles (Unity Shuriken)**: Excellent for low particle counts (< 2,000) that interact closely with physics colliders.\n- **GPU Particles (Unity VFX Graph / Unreal Niagara)**: Simulates millions of particles on the graphics card using compute shaders with turbulent vector fields and curl noise.\n\n### 2. Dissolve & Portal Shaders\nDissolve shaders use a grayscale Perlin or Simplex noise texture:\n$$\\text{If } \\text{Noise}(x, y) < \\text{Threshold}, \\text{ Discard fragment}$$\nBy rendering a glowing emission border around the cutoff edge ($Threshold \\pm \\epsilon$), a burning embers/energy dissolve effect is achieved.\n        ",
        "codeSnippet": "// HLSL Dissolve Effect with Glowing Burning Edge\nfloat4 frag(v2f i) : SV_Target\n{\n    float noise = tex2D(_NoiseTex, i.uv).r;\n    float dissolveAmount = _Cutoff; // Animated 0 to 1\n\n    // Discard burned fragments\n    clip(noise - dissolveAmount);\n\n    // Calculate glowing edge border\n    float edge = step(noise - dissolveAmount, _EdgeWidth);\n    float4 baseColor = tex2D(_MainTex, i.uv) * _Color;\n    float4 finalColor = lerp(baseColor, _EdgeColor * _EdgeIntensity, edge);\n\n    return finalColor;\n}",
        "quiz": [
            {
                "q": "Why can GPU particle systems simulate millions of particles simultaneously while CPU particle systems cannot?",
                "options": [
                    "GPU particles do not consume RAM",
                    "GPUs have thousands of cores designed for massively parallel mathematical simulation of independent particles",
                    "GPU particles don't require texture sampling",
                    "CPU particles only support square shapes"
                ],
                "answer": 1,
                "explanation": "GPUs excel at parallel floating-point processing across thousands of streaming multiprocessor cores, simulating millions of particles per frame."
            }
        ],
        "resources": [
            {
                "title": "Unity Visual Effect Graph Guide",
                "url": "https://docs.unity3d.com/Packages/com.unity.visualeffectgraph@12.0/manual/index.html",
                "type": "docs"
            },
            {
                "title": "Unreal Engine Niagara VFX Documentation",
                "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/niagara-visual-effects-in-unreal-engine",
                "type": "docs"
            }
        ],
        "cheatsheetNotes": "VFX CHEATSHEET:\n- Overdraw: High particle overdraw (transparent particles stacking on screen) is the #1 cause of GPU fillrate bottlenecks in VR.\n- Soft Particles: Always enable Soft Particles to blend particle intersections smoothly with world geometry."
    }
];
