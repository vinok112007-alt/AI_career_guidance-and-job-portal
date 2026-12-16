/**
 * ============================================================================
 * GAME DEV & AR/VR ADVANCED CURRICULUM DATA (3RD YEAR & FINAL YEAR — 24 MODULES)
 * Exact 12 modules for Third Year + 12 modules for Final Year matching uploaded boards
 * Compatible with game-dev-module.html interactive 5-tab layout
 * ============================================================================
 */
window.GAMEDEV_ADVANCED_MODULES = {
  "3": [
    {
      id: 1,
      slug: "adv-unity-dev",
      img: "../../../assets/domains/gamedev-y3-m01.png",
      title: "Advanced Unity Development",
      subtitle: "C# ScriptableObjects, Events, Addressables & DOTS",
      badge: "3rd Year • Mod 01",
      level: "Intermediate to Advanced",
      duration: "3 Weeks",
      icon: "fa-brands fa-unity",
      description: "Architect modular Unity systems with ScriptableObject Event Channels, C# Job System + Burst, Async/UniTask workflows, and Unity Addressables asset streaming.",
      conceptDetails: `### 1. Decoupled Architecture with ScriptableObjects & Events
Avoid fragile \`FindObjectOfType\` Singletons. Package shared weapon definitions, stats, and ScriptableObject \`GameEvent\` channels as asset references so UI, Audio, and Gameplay listen without referencing each other's GameObjects.

### 2. Data-Oriented Technology Stack (DOTS) & Burst
When simulating 5,000+ projectiles or crowd NPCs, MonoBehaviour cache misses bottleneck CPU main thread. \`IJobParallelFor\` + NativeArrays + \`[BurstCompile]\` pack structs contiguously and auto-vectorize loops into SIMD native instructions.

### 3. Addressables & Async Resource Loading
\`Resources.Load\` inflates APK sizes and locks memory. Unity Addressables group assets by label with asynchronous \`LoadAssetAsync\` loading, reference counting, and deterministic \`Addressables.Release\`.`,
      codeSnippet: `// ScriptableObject Event Channel + Burst Job Preview
using UnityEngine;
using System;

[CreateAssetMenu(menuName = "Events/Int Event Channel")]
public class IntEventChannelSO : ScriptableObject {
    public event Action<int> OnEventRaised;
    public void RaiseEvent(int value) => OnEventRaised?.Invoke(value);
}`,
      quiz: [
        { q: "Which Unity mechanism eliminates GC heap allocations while decoupling Scene UI from Player damage scripts?", options: ["Camera.main.SendMessage", "ScriptableObject Event Channels / C# Actions", "Calling Instantiate inside Update()", "Resources.LoadAll"], answer: 1, explanation: "ScriptableObject Event Channels decouple publishers from subscribers cleanly across scenes without heap-heavy SendMessage." },
        { q: "What makes Unity's Burst Compiler accelerate C# Jobs dramatically?", options: ["It translates C# into Python", "It compiles HPC# into SIMD-vectorized native machine code", "It skips physics calculations", "It runs scripts inside web browsers"], answer: 1, explanation: "Burst uses LLVM to optimize NativeArray math into SIMD CPU instructions." }
      ],
      resources: [
        { title: "Unity Learn – Intermediate C# & Design Patterns", url: "https://learn.unity.com", type: "docs" },
        { title: "Unity Manual – Addressables Asset System", url: "https://docs.unity3d.com/Packages/com.unity.addressables@latest", type: "docs" },
        { title: "Git-Amend: Advanced Unity Architecture (YouTube)", url: "https://www.youtube.com/@git-amend", type: "video" },
        { title: "Unity DOTS & Entities Official Samples", url: "https://github.com/Unity-Technologies/EntityComponentSystemSamples", type: "github" },
        { title: "Tarodev: ScriptableObjects & Clean Unity Architecture", url: "https://www.youtube.com/@Tarodev", type: "video" },
        { title: "Unity Official E-Book: Clean Code & Design Patterns", url: "https://unity.com/resources/level-up-your-code-with-game-programming-patterns", type: "docs" }
      ],
      cheatsheetNotes: "ADVANCED UNITY CHECKLIST:\n- Cache Transform & GetComponent in Awake()\n- Replace Coroutines with Awaitable / UniTask + CancellationToken\n- Use NonAlloc Physics calls (Physics.RaycastNonAlloc)\n- Release Addressables handles cleanly in OnDestroy()"
    },
    {
      id: 2,
      slug: "adv-unreal-engine",
      img: "../../../assets/domains/gamedev-y3-m02.png",
      title: "Advanced Unreal Engine",
      subtitle: "C++ UPROPERTY, GAS, Enhanced Input & Blueprints",
      badge: "3rd Year • Mod 02",
      level: "Intermediate to Advanced",
      duration: "3 Weeks",
      icon: "fa-solid fa-u",
      description: "Bridge Unreal C++ performance with Blueprint iteration using Reflection Macros, Gameplay Ability System (GAS), Enhanced Input contexts, and Subsystems.",
      conceptDetails: `### 1. C++ & Unreal Reflection (UHT)
Annotate classes with \`UCLASS()\`, fields with \`UPROPERTY(EditDefaultsOnly, Replicated)\`, and hooks with \`UFUNCTION(BlueprintCallable)\` so Garbage Collection tracks pointers safely and Blueprints extend C++ bases cleanly.

### 2. Gameplay Ability System (GAS)
Standardize cooldowns, stamina costs, status effects, and RPG combat buffs via \`UAbilitySystemComponent\`, \`UGameplayAbility\`, \`UGameplayEffect\`, and hierarchical \`FGameplayTag\` containers.

### 3. Soft Pointers & Memory Budgets
Prefer \`TSoftObjectPtr<UStaticMesh>\` over hard \`TObjectPtr\` references inside DataAssets to load massive meshes asynchronously via \`FStreamableManager\`.`,
      codeSnippet: `// Unreal C++ Actor + Enhanced Input Binding Example
UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category = "Input")
TObjectPtr<class UInputAction> DashAction;

UFUNCTION(BlueprintImplementableEvent, Category = "Combat")
void OnDashExecuted();`,
      quiz: [
        { q: "Why must raw UObject pointers stored as members in Unreal C++ classes be marked with UPROPERTY()?", options: ["To change their mesh color", "So Unreal Garbage Collection tracks references and prevents dangling pointer sweeps", "To compile faster on macOS", "To enable Nanite"], answer: 1, explanation: "Unmarked raw UObject pointers are invisible to UE's mark-and-sweep GC and can be garbage collected silently." },
        { q: "What advantage does TSoftObjectPtr give over hard UPROPERTY references?", options: ["Higher polygon count", "Asynchronous on-demand loading without blocking level load memory", "Automatic multiplayer security", "Instant shader compilation"], answer: 1, explanation: "Soft pointers prevent loading megabytes of unused meshes into RAM synchronously." }
      ],
      resources: [
        { title: "Unreal Engine 5 C++ Programming Docs", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/programming-with-cplusplus-in-unreal-engine", type: "docs" },
        { title: "Tom Looman: Unreal C++ Mastery Guide", url: "https://www.tomlooman.com/", type: "docs" },
        { title: "Unreal GAS Community Documentation", url: "https://github.com/tranek/GASDocumentation", type: "github" },
        { title: "Unreal Engine 5 Gameplay Framework Reference", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-framework-in-unreal-engine", type: "docs" },
        { title: "Stephen Ulibarri: Unreal C++ & GAS Series", url: "https://www.youtube.com/@DruidMechanics", type: "video" },
        { title: "Epic Games Lyra Starter Game Source", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/lyra-sample-game-in-unreal-engine", type: "github" }
      ],
      cheatsheetNotes: "UNREAL C++ ESSENTIALS:\n- UObject -> AActor -> APawn -> ACharacter\n- Disable Tick (bCanEverTick = false) when event-driven\n- Use Blueprint Interfaces instead of Cast<AHero> hard chains\n- Store match rules in GameMode (Server) & synced score in GameState"
    },
    {
      id: 3,
      slug: "adv-3d-blender",
      img: "../../../assets/domains/gamedev-y3-m03.png",
      title: "Advanced 3D Modeling (Blender)",
      subtitle: "Retopology, UV Packing, Baking & LOD Pipelines",
      badge: "3rd Year • Mod 03",
      level: "Intermediate",
      duration: "2 Weeks",
      icon: "fa-solid fa-cube",
      description: "Master high-to-low-poly sculpting, clean quad retopology edge loops, texel density UV packing, Cage Normal/AO baking, and automatic LOD chains.",
      conceptDetails: `### 1. High-Poly Sculpt -> Low-Poly Retopology
Sculpt organic wrinkles and hard-surface bevels cleanly in ZBrush/Blender Sculpt Mode, then build an animation-friendly clean Quad game mesh respecting strict polygon budgets (8k-25k tris for hero characters).

### 2. Normal Map Baking & Texel Density
Match uniform **Texel Density** (e.g., 512 px/m across environment props) so textures never blur next to razor-sharp floors. Bake Tangent-Space Normals, Curvature, and Ambient Occlusion cleanly inside Marmoset or Blender Cycles without ray misses.

### 3. Game Engine Asset Export Checklist
Freeze Scale \`(1,1,1)\`, clear non-manifold geometry, verify outward Face Normals, apply Smoothing Groups / Weighted Normals, and export clean FBX/glTF binaries.`,
      codeSnippet: `# Blender Python (bpy) Batch FBX Export Helper
import bpy
bpy.ops.export_scene.fbx(
    filepath="export_hero_lod0.fbx",
    use_selection=True,
    apply_scale_options='FBX_SCALE_UNITS',
    mesh_smooth_type='FACE'
)`,
      quiz: [
        { q: "What happens if an artist forgets to Apply Scale (Ctrl+A) in Blender before exporting FBX to Unity/Unreal?", options: ["Textures turn grayscale", "Non-uniform scale breaks bone animations, colliders, and physics inertia", "The file refuses to save", "Triangles double automatically"], answer: 1, explanation: "Engine Physics and Skeletal Rigs expect clean (1,1,1) local scale on imported roots." },
        { q: "Why do studios maintain consistent Texel Density across environment modular kits?", options: ["So lighting shaders skip shadows", "So adjacent walls and props share crisp uniform texture detail without blurry mismatches", "To shrink vertex buffers", "To disable mipmaps"], answer: 1, explanation: "Consistent px/meter prevents sharp props standing next to stretched blurry floor tiles." }
      ],
      resources: [
        { title: "Blender Official Modeling & Sculpting Manual", url: "https://docs.blender.org/manual/en/latest/modeling/index.html", type: "docs" },
        { title: "Blender Guru & Grant Abbitt Tutorials", url: "https://www.youtube.com/@grabbitt", type: "video" },
        { title: "Khronos glTF 2.0 Game Pipeline Spec", url: "https://www.khronos.org/gltf/", type: "docs" },
        { title: "Poly Haven – Free CC0 PBR Textures & HDRIs", url: "https://polyhaven.com/", type: "docs" },
        { title: "Blender Cloud / Studio Asset Workflows", url: "https://studio.blender.org/training/", type: "video" },
        { title: "Unity Mesh LOD & FBX Import Best Practices", url: "https://docs.unity3d.com/Manual/LevelOfDetail.html", type: "docs" }
      ],
      cheatsheetNotes: "BLENDER -> ENGINE CHECKLIST:\n- Quad topology around elbows/knees\n- UV Islands packed with 8-16px padding margin (avoid mip bleed)\n- Triangulate on export with Keep Vertex Normals\n- Prepare LOD0 (100%), LOD1 (50%), LOD2 (20%)"
    },
    {
      id: 4,
      slug: "rigging-animation",
      img: "../../../assets/domains/gamedev-y3-m04.png",
      title: "Character Rigging & Animation",
      subtitle: "IK/FK Chains, Weight Painting, Blend Trees & Retargeting",
      badge: "3rd Year • Mod 04",
      level: "Intermediate",
      duration: "2 Weeks",
      icon: "fa-solid fa-person-running",
      description: "Rig humanoid skeletons with FK/IK switches, Weight Painting, Blend Trees, Animation Events, Root Motion, and Runtime Two-Bone IK foot placement.",
      conceptDetails: `### 1. Skeletal Hierarchy, Weight Painting & Skinning
Each vertex blends transforms from up to 4 influencing bones (total normalized weights = 1.0). Test extreme limb poses while Weight Painting to eliminate mesh collapsing at shoulders and hips.

### 2. Blend Trees, Root Motion & IK Rigs
Blend seamlessly between idle/walk/strafe/sprint via 2D Freeform Directional Blend Trees. Pair Unity Animation Rigging (or Unreal Control Rig) Two-Bone IK raycasts so character feet plant naturally on uneven stairs and slopes.

### 3. Humanoid Animation Retargeting
Share massive Mixamo or motion-captured combat libraries across stylized characters of different proportions using Humanoid Avatar / Unreal IK Retargeter.`,
      codeSnippet: `// Unity Animation Rigging Runtime Two-Bone Foot IK Probe
if (Physics.Raycast(footOrigin + Vector3.up * 0.5f, Vector3.down, out RaycastHit hit, 1.2f, groundMask)) {
    footIkTarget.position = hit.point + Vector3.up * footOffset;
    footIkTarget.rotation = Quaternion.FromToRotation(Vector3.up, hit.normal) * transform.rotation;
}`,
      quiz: [
        { q: "When is Inverse Kinematics (IK) strictly superior to Forward Kinematics (FK)?", options: ["Swinging a cloth cape", "Placing hands cleanly onto moving rifle grips or planting feet onto uneven stairs", "Baking texture maps", "Generating level terrain"], answer: 1, explanation: "IK solves intermediate shoulder/elbow angles dynamically from a target world hand/foot goal." },
        { q: "Why do games limit bone vertex weights to max 4 bones per vertex?", options: ["GPU vertex shader skinning buffers match float4 registers for fast parallel math", "Blender only allows 4 bones total", "Human skeletons have 4 bones", "To disable shadows"], answer: 0, explanation: "4 bone indices + 4 normalized float weights pack cleanly into SIMD GPU registers." }
      ],
      resources: [
        { title: "Unity Animation & Rigging Package Docs", url: "https://docs.unity3d.com/Packages/com.unity.animation.rigging@latest", type: "docs" },
        { title: "Unreal Engine Control Rig & Retargeting", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/control-rig-in-unreal-engine", type: "docs" },
        { title: "Mixamo Free 3D Characters & Animations", url: "https://www.mixamo.com/", type: "docs" },
        { title: "Unity Animator Controller & Blend Trees Docs", url: "https://docs.unity3d.com/Manual/class-BlendTree.html", type: "docs" },
        { title: "Royal Skies: Fast 3D Rigging & Weight Painting", url: "https://www.youtube.com/@TheRoyalSkies", type: "video" },
        { title: "Blender Rigify Add-on Official Reference", url: "https://docs.blender.org/manual/en/latest/addons/rigging/rigify/index.html", type: "docs" }
      ],
      cheatsheetNotes: "RIGGING & ANIMATION:\n- Always orient X/Y/Z joint axes consistently across limbs\n- Use Animator.StringToHash() instead of string parameter names\n- Keep Animation Transition exit times disabled for snappy combat cancels"
    },
    {
      id: 5,
      slug: "adv-ar-dev",
      img: "../../../assets/domains/gamedev-y3-m05.png",
      title: "Advanced AR Development",
      subtitle: "AR Foundation, Plane Tracking, Occlusion & Image Anchors",
      badge: "3rd Year • Mod 05",
      level: "Intermediate to Advanced",
      duration: "2 Weeks",
      icon: "fa-solid fa-mobile-screen",
      description: "Build cross-platform iOS/Android AR apps using AR Foundation (ARCore/ARKit), Semantic Plane Detection, Depth Occlusion, Light Estimation & Cloud Anchors.",
      conceptDetails: `### 1. SLAM & Plane / Raycast Placement
Visual-Inertial Odometry fuses mobile camera features with gyroscope IMU readings to track 6-DoF phone pose. Use \`ARRaycastManager.Raycast\` against detected horizontal/vertical planes to spawn scaled 3D models at exact \`ARAnchor\` positions.

### 2. People/Environment Occlusion & Light Estimation
Enable ARCore Depth API / LiDAR Occlusion shaders so real furniture naturally hides virtual objects behind it, and sample \`ARCameraFrameEventArgs\` ambient color temperature to match physical room lighting.

### 3. Tracked Images & Geo/Cloud Anchors
Trigger interactive 3D museum overlays on recognized physical posters (\` + "\`ARTrackedImageManager\`" + \`) or persist multi-user AR placements across sessions with Cloud Anchors.`,
      codeSnippet: `// Unity AR Foundation: Tap to Place Anchor on Real-World Plane
if (raycastManager.Raycast(touchPos, hits, TrackableType.PlaneWithinPolygon)) {
    Pose hitPose = hits[0].pose;
    ARAnchor anchor = anchorManager.AddAnchor(hitPose);
    Instantiate(furniturePrefab, hitPose.position, hitPose.rotation, anchor.transform);
}`,
      quiz: [
        { q: "Why should persistent AR objects be parented to an ARAnchor instead of raw world coordinates?", options: ["To double texture size", "ARAnchors adjust automatically as SLAM refines real-world tracking maps, preventing virtual drift", "Anchors turn off camera feed", "They convert Android APKs to WebGL"], answer: 1, explanation: "SLAM relocalizes coordinate origins dynamically; Anchors lock objects cleanly to physical points." },
        { q: "What breaks realism immediately if an AR app omits the Depth Occlusion API?", options: ["Virtual objects draw ON TOP of real objects that stand closer to the camera", "The battery charges too fast", "Sound stops playing", "Wi-Fi disconnects"], answer: 0, explanation: "Without depth buffers, virtual meshes ignore physical chairs/walls standing in front of them." }
      ],
      resources: [
        { title: "Unity AR Foundation Official Manual", url: "https://docs.unity3d.com/Packages/com.unity.xr.arfoundation@latest", type: "docs" },
        { title: "Google ARCore Developer Guides", url: "https://developers.google.com/ar/develop", type: "docs" },
        { title: "Apple ARKit & RealityKit Overview", url: "https://developer.apple.com/augmented-reality/", type: "docs" },
        { title: "Unity AR Foundation Samples (GitHub)", url: "https://github.com/Unity-Technologies/arfoundation-samples", type: "github" },
        { title: "Dilmer Valecillos: ARCore / ARKit Tutorials", url: "https://www.youtube.com/@DilmerVal", type: "video" },
        { title: "Google Geospatial API & Cloud Anchors Guide", url: "https://developers.google.com/ar/develop/cloud-anchors", type: "docs" }
      ],
      cheatsheetNotes: "AR FOUNDATION ESSENTIALS:\n- Combine ARCore (Android) + ARKit (iOS) in one XR Plug-in setup\n- Limit triangle counts cleanly & compress textures with ASTC\n- Provide visual coaching UI while SLAM scans featureless floors"
    },
    {
      id: 6,
      slug: "adv-vr-dev",
      img: "../../../assets/domains/gamedev-y3-m06.png",
      title: "Advanced VR Development",
      subtitle: "OpenXR, 6-DoF Locomotion, Hand Tracking & 90 FPS Stereo",
      badge: "3rd Year • Mod 06",
      level: "Intermediate to Advanced",
      duration: "3 Weeks",
      icon: "fa-solid fa-vr-cardboard",
      description: "Build silky-smooth standalone Meta Quest & PCVR experiences with OpenXR, XR Interaction Toolkit, Physics Grabbing, Comfort Vignettes, and Single-Pass Instanced rendering.",
      conceptDetails: `### 1. OpenXR Cross-Device Portability
Develop once against Khronos OpenXR profiles (\` + "\`XRController\`" + \`, Hand Tracking Subsystem, OpenXR Haptics) to target Meta Quest 3, SteamVR, HTC Vive, and Pico smoothly.

### 2. Comfort-First VR Locomotion & Interactions
Eliminate simulator sickness: maintain locked 72-120Hz stereo frame rates, offer Teleport Curves, Snap Turning (30/45 deg), Tunneling Comfort Vignettes during smooth glide, and Diegetic Wrist UIs instead of pasted HUDs.

### 3. Single-Pass Instanced Stereo & Fixed Foveated Rendering
Enable Single-Pass Instanced rendering so CPU culls scene objects once for both eyes, and activate Quest Fixed Foveated Rendering (FFR) to save GPU fragment shading in peripheral vision.`,
      codeSnippet: `// Trigger VR Controller Impulse Haptics cleanly via XR Interaction Toolkit
public void PulseHaptic(XRBaseController controller, float amplitude = 0.65f, float duration = 0.12f) {
    if (controller != null) {
        controller.SendHapticImpulse(amplitude, duration);
    }
}`,
      quiz: [
        { q: "Why does Single-Pass Instanced Stereo Rendering outperform Multi-Pass VR rendering?", options: ["It removes one eye camera completely", "It executes CPU culling and submits GPU draw calls once into a stereo array texture instead of twice", "It lowers headset refresh rate to 30Hz", "It disables physics"], answer: 1, explanation: "Single-Pass Instanced avoids duplicating every draw call across Left and Right eyes on CPU." },
        { q: "Which VR practice best prevents motion sickness during continuous locomotion?", options: ["Using ultra-low FOV cameras", "Maintaining locked 90+ FPS with peripheral Comfort Vignettes and Snap Turn options", "Shaking the head camera continuously", "Turning off 6-DoF tracking"], answer: 1, explanation: "Comfort vignettes narrow peripheral optical flow while high FPS prevents latency nausea." }
      ],
      resources: [
        { title: "Meta XR SDK & Quest Optimization Docs", url: "https://developer.oculus.com/documentation/unity/unity-gs-overview/", type: "docs" },
        { title: "Unity XR Interaction Toolkit Manual", url: "https://docs.unity3d.com/Packages/com.unity.xr.interaction.toolkit@latest", type: "docs" },
        { title: "Valem Tutorials – Complete VR Dev Series", url: "https://www.youtube.com/@ValemVR", type: "video" },
        { title: "Unity OpenXR Plugin Official Documentation", url: "https://docs.unity3d.com/Packages/com.unity.xr.openxr@latest", type: "docs" },
        { title: "Meta Quest Performance Optimization Benchmarks", url: "https://developer.oculus.com/documentation/unity/unity-perf/", type: "docs" },
        { title: "Fist Full of Shrimp: OpenXR VR Coding Guides", url: "https://www.youtube.com/@FistFullofShrimp", type: "video" }
      ],
      cheatsheetNotes: "VR 90 FPS CHECKLIST:\n- Target < 100 Draw Calls & < 150k Tris visible per eye on Quest\n- Use Baked Lighting + Light Probes instead of heavy real-time shadows\n- Never override VR Camera local position via scripts—move XROrigin parent"
    },
    {
      id: 7,
      slug: "multiplayer-arch",
      img: "../../../assets/domains/gamedev-y3-m07.png",
      title: "Multiplayer Game Architecture",
      subtitle: "Authoritative Netcode, RPCs, Prediction & Interpolation",
      badge: "3rd Year • Mod 07",
      level: "Intermediate to Advanced",
      duration: "3 Weeks",
      icon: "fa-solid fa-wifi",
      description: "Build cheat-resistant client-server multiplayer games with Unity Netcode / Photon Fusion or Unreal Replication, client-side prediction, and entity interpolation.",
      conceptDetails: `### 1. Client-Server Authoritative State
Clients send **Inputs**; the Authoritative Server executes physics/damage/scoring and replicates compressed state (\` + "\`NetworkVariable\`" + \` / \` + "\`UPROPERTY(Replicated)\`" + \`) back. Never let clients directly transmit \`SetHealth(100)\`!

### 2. Reliable UDP, RPCs & State Sync
Use **State Synchronization** for persistent status (door open, score, inventory) so late joiners stay synchronized, and **RPCs** strictly for transient audio/VFX cues.

### 3. Client-Side Prediction & Interpolation
Apply local player movement immediately on button press while tagging input ticks; reconcile gracefully when authoritative server snapshots arrive 80ms later, and interpolate remote players smoothly.`,
      codeSnippet: `// Unity Netcode for GameObjects: Server-Authoritative Damage RPC
[ServerRpc]
void RequestFireServerRpc(Vector3 origin, Vector3 dir, ServerRpcParams rpcParams = default) {
    if (Physics.Raycast(origin, dir, out RaycastHit hit, 100f)) {
        if (hit.collider.TryGetComponent(out Health hp)) hp.TakeDamageServer(25);
    }
}`,
      quiz: [
        { q: "Why do action multiplayer games build custom reliability over UDP instead of plain TCP?", options: ["UDP encrypts textures automatically", "TCP stalls all newer movement packets behind 1 lost packet (Head-of-Line blocking)", "UDP has unlimited server RAM", "TCP forbids port 7777"], answer: 1, explanation: "Stale position packets don't matter once a newer snapshot arrives; UDP avoids TCP's stall lag." },
        { q: "When should late-joining player visibility be synced with a NetworkVariable instead of a ClientRpc?", options: ["Never", "Always for durable world state (e.g. door open/match score), since past RPCs aren't replayed to late joiners", "Only for sound effects", "Only in singleplayer"], answer: 1, explanation: "State variables automatically replicate current state to clients joining mid-match." }
      ],
      resources: [
        { title: "Unity Netcode for GameObjects (NGO) Docs", url: "https://docs-multiplayer.unity3d.com/", type: "docs" },
        { title: "Gabriel Gambetta: Fast-Paced Multiplayer", url: "https://www.gabrielgambetta.com/client-server-game-architecture.html", type: "docs" },
        { title: "Photon Fusion Client-Predicted SDK Docs", url: "https://doc.photonengine.com/fusion/current/fusion-intro", type: "docs" },
        { title: "Unity BossRoom Full Multiplayer Co-Op Sample", url: "https://github.com/Unity-Technologies/com.unity.multiplayer.samples.coop", type: "github" },
        { title: "Glenn Fiedler (Gaffer On Games) Networking Articles", url: "https://gafferongames.com/", type: "docs" },
        { title: "Code Monkey: Complete Netcode for GameObjects Course", url: "https://www.youtube.com/@CodeMonkeyUnity", type: "video" }
      ],
      cheatsheetNotes: "NETCODE PATTERNS:\n- Authoritative Server validates movement bounds & cooldowns\n- Send Deltas/Quantized Transforms instead of uncompressed floats\n- Add Lag Compensation rewind history for crisp hitscan shooting"
    },
    {
      id: 8,
      slug: "adv-game-ai",
      img: "../../../assets/domains/gamedev-y3-m08.png",
      title: "Advanced Game AI (Behavior Trees)",
      subtitle: "Behavior Trees, Blackboard, NavMesh & Stealth Perception",
      badge: "3rd Year • Mod 08",
      level: "Intermediate to Advanced",
      duration: "2 Weeks",
      icon: "fa-solid fa-robot",
      description: "Upgrade simple Finite State Machines into modular Behavior Trees, shared Blackboards, NavMesh Off-Mesh Links, and Dot-Product Stealth Vision Cones.",
      conceptDetails: `### 1. Why Behavior Trees Beat Tangled FSMs
As enemy AI gains 10+ states (Patrol, HearNoise, Investigate, TakeCover, Flank, Flee), FSM transition webs explode (\` + "\`N^2\`" + \` edges). Behavior Trees compose reusable \` + "\`Selector\`" + \` (OR), \` + "\`Sequence\`" + \` (AND), \` + "\`Decorator\`" + \` (Guards), and \` + "\`Task\`" + \` leaf nodes cleanly.

### 2. Blackboards & Spatial Perception
Share sensed knowledge (\` + "\`TargetActor\`" + \`, \` + "\`LastHeardPos\`" + \`, \` + "\`AlertLevel\`" + \`) inside a Blackboard keyed dictionary. Combine **Distance Check** + **Dot Product FOV Angle** + **Raycast Line-of-Sight** for authentic stealth AI.

### 3. Dynamic NavMesh & Agent Avoidance
Bake hierarchical \` + "\`NavMesh\`" + \` walkable polygons with Jump/Ladder Off-Mesh Links and Reciprocal Velocity Obstacles (RVO) local crowd avoidance.`,
      codeSnippet: `// Stealth AI Vision Cone Check (Distance + FOV Dot Product + Occlusion Raycast)
bool CanSeePlayer(Transform guard, Transform player, float viewDist, float cosHalfFov, LayerMask blockMask) {
    Vector3 toPlayer = player.position - guard.position;
    if (toPlayer.sqrMagnitude > viewDist * viewDist) return false;
    Vector3 dir = toPlayer.normalized;
    if (Vector3.Dot(guard.forward, dir) < cosHalfFov) return false;
    return !Physics.Raycast(guard.position + Vector3.up, dir, toPlayer.magnitude, blockMask);
}`,
      quiz: [
        { q: "In a Behavior Tree, when does a Sequence composite node succeed?", options: ["As soon as its first child fails", "Only when ALL of its child nodes return Success in order", "When random dice roll wins", "Whenever Blackboard is empty"], answer: 1, explanation: "Sequence behaves like logical AND; Selector behaves like logical OR." },
        { q: "Which vector math operation quickly verifies if an enemy is within a guard's 90-degree front cone?", options: ["Quaternion Inverse", "Normalized Vector3.Dot(guard.forward, dirToPlayer) > cos(45 deg)", "Cross Product Magnitude", "Matrix Determinant"], answer: 1, explanation: "Dot product of unit vectors equals cos(theta) directly." }
      ],
      resources: [
        { title: "Unreal Engine Behavior Trees & EQS Docs", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/behavior-trees-in-unreal-engine", type: "docs" },
        { title: "Red Blob Games – Interactive A* Pathfinding", url: "https://www.redblobgames.com/pathfinding/a-star/introduction.html", type: "docs" },
        { title: "GameAIPro: Free Industry AI Anthology", url: "https://www.gameaipro.com/", type: "docs" },
        { title: "Unity AI Navigation (NavMesh) Package Docs", url: "https://docs.unity3d.com/Packages/com.unity.ai.navigation@latest", type: "docs" },
        { title: "TheHappieCat / AI & Games Channel (GDC Breakdown)", url: "https://www.youtube.com/@AIandGames", type: "video" },
        { title: "Behavior Designer / Fluid Behavior Tree (GitHub)", url: "https://github.com/ashblue/fluid-behavior-tree", type: "github" }
      ],
      cheatsheetNotes: "AI & PATHFINDING:\n- Compare sqrMagnitude instead of slow Math.Sqrt in vision ticks\n- Stagger expensive NavMesh path queries across frames (Time Slicing)\n- Use Blackboards to decouple perception sensors from decision tasks"
    },
    {
      id: 9,
      slug: "proc-gen",
      img: "../../../assets/domains/gamedev-y3-m09.png",
      title: "Procedural Content Generation",
      subtitle: "Perlin/Simplex Noise, Dungeon BSP & Wave Function Collapse",
      badge: "3rd Year • Mod 09",
      level: "Intermediate to Advanced",
      duration: "2 Weeks",
      icon: "fa-solid fa-mountain-sun",
      description: "Generate infinite terrains, biomes, roguelike dungeons, and seamless modular architecture using Seeded Noise, Marching Cubes, BSP Trees, and WFC.",
      conceptDetails: `### 1. Seeded Fractal Noise (fBm Octaves)
Layer multiple octaves of Perlin/Simplex noise (\` + "\`frequency * lacunarity\`" + \`, \` + "\`amplitude * persistence\`" + \`) combined with Moisture noise maps to sculpt coastlines, mountain ridges, and biome scatter.

### 2. Roguelike Dungeons (BSP & Drunkard's Walk)
Partition bounding boxes recursively via Binary Space Partitioning (BSP) to guarantee non-overlapping rooms connected reliably by L-shaped hallways and A* corridors.

### 3. Wave Function Collapse (WFC)
Collapse modular 3D room/road tiles sequentially using Lowest Entropy selection and socket constraint propagation—guaranteeing zero mismatched doorway seams.`,
      codeSnippet: `// Layered Fractional Brownian Motion (fBm) Height Sample in C#
float SampleFractalTerrain(float x, float z, int octaves, float lacunarity, float gain) {
    float total = 0f, freq = 1f, amp = 1f, maxVal = 0f;
    for (int i = 0; i < octaves; i++) {
        total += Mathf.PerlinNoise(x * freq, z * freq) * amp;
        maxVal += amp;
        amp *= gain; freq *= lacunarity;
    }
    return total / maxVal;
}`,
      quiz: [
        { q: "Why do roguelikes pass an integer Seed to deterministic PRNGs for procedural dungeons?", options: ["To disable textures", "So players or co-op peers can replay or share the exact same world layout deterministically", "To avoid GPU rendering", "To encrypt audio files"], answer: 1, explanation: "Deterministic seeds reproduce identical terrains/loot across runs and network clients." },
        { q: "Which heuristic guides Wave Function Collapse (WFC) when choosing the next cell to collapse?", options: ["Maximum polygon count", "Lowest Shannon Entropy (cell with fewest remaining valid tile options)", "Alphabetical filename", "Random camera distance"], answer: 1, explanation: "Collapsing the most constrained cell first minimizes backtracking conflicts." }
      ],
      resources: [
        { title: "Sebastian Lague: Procedural Landmass Generation", url: "https://www.youtube.com/playlist?list=PLFt_AvWsXl0eBW2EiBtl_sxmDtSgZBxB3", type: "video" },
        { title: "Wave Function Collapse Explained (mxgmn)", url: "https://github.com/mxgmn/WaveFunctionCollapse", type: "github" },
        { title: "Red Blob Games: Noise & Map Generation", url: "https://www.redblobgames.com/maps/terrain-from-noise/", type: "docs" },
        { title: "Procedural Generation Wiki (Dungeons & Noise)", url: "https://pcg.wikidot.com/", type: "docs" },
        { title: "Catlike Coding: Procedural Meshes & Noise", url: "https://catlikecoding.com/unity/tutorials/procedural-meshes/", type: "docs" },
        { title: "Sunny Valley Studio: 3D Procedural Generation", url: "https://www.youtube.com/@SunnyValleyStudio", type: "video" }
      ],
      cheatsheetNotes: "PCG ESSENTIALS:\n- Always stream chunk Mesh generation on Worker/Job threads\n- Share Mesh colliders asynchronously or slice terrain per frame\n- Combine Noise with AnimationCurve falloff gradients for playable islands"
    },
    {
      id: 10,
      slug: "adv-shaders",
      img: "../../../assets/domains/gamedev-y3-m10.png",
      title: "Advanced Graphics Programming (Shaders)",
      subtitle: "HLSL, Shader Graph, PBR, Compute Shaders & Post-FX",
      badge: "3rd Year • Mod 10",
      level: "Advanced",
      duration: "3 Weeks",
      icon: "fa-solid fa-wand-magic-sparkles",
      description: "Author custom HLSL Vertex/Fragment shaders, Fresnel energy shields, Dissolve VFX, Triplanar terrain texturing, Toon lighting, and GPU Compute Shaders.",
      conceptDetails: `### 1. Vertex & Fragment Shader Math
Displace waves or foliage wind cleanly inside **Vertex Shaders** (\` + "\`Object -> Clip Space\`" + \`), then compute dot-product Blinn-Phong / PBR roughness & Fresnel rim glow per screen pixel in **Fragment Shaders**.

### 2. Custom Render Features & Post-Processing
Inject URP \` + "\`ScriptableRendererFeature\`" + \` passes for stylized edge outlines (Sobel depth-normal filter), Underwater Refraction distortions, or Bloom thresholds.

### 3. GPGPU Compute Shaders & Indirect Instancing
Simulate 500,000 grass blades bending around player feet on GPU Compute Threads and draw via \` + "\`Graphics.RenderMeshIndirect\`" + \` in a single zero-CPU draw call.`,
      codeSnippet: `// HLSL Fresnel Energy Shield Edge Glow
float NdotV = saturate(dot(normalize(worldNormal), normalize(viewDir)));
float fresnel = pow(1.0 - NdotV, _RimPower);
half4 finalColor = lerp(_BaseShieldColor, _EdgeGlowColor, fresnel);`,
      quiz: [
        { q: "In the GPU Fresnel effect, which two unit vectors are combined via dot product?", options: ["Tangent and World Origin", "Surface Normal and Camera View Direction", "UV coordinate and Sun Light", "Velocity and Gravity"], answer: 1, explanation: "Glancing view angles drive dot(N, V) toward 0, making (1 - NdotV)^power bright along grazing silhouettes." },
        { q: "Why does Triplanar Texture Mapping eliminate stretching on steep procedural cliffs?", options: ["It removes texture files", "It blends Top, Front, and Side world-space projections smoothly using surface normal weights", "It doubles screen resolution", "It disables mipmaps"], answer: 1, explanation: "Cliffs stretched vertically break 2D planar UVs; world-space triplanar projections bypass UV distortion." }
      ],
      resources: [
        { title: "Catlike Coding: Custom SRP & Shaders", url: "https://catlikecoding.com/unity/tutorials/", type: "docs" },
        { title: "The Book of Shaders (Interactive GLSL/Math)", url: "https://thebookofshaders.com/", type: "docs" },
        { title: "Freya Holmér: Shaders & Math for Game Devs", url: "https://www.youtube.com/@acegikmo", type: "video" },
        { title: "Shadertoy – Interactive Live Fragment Shader Playground", url: "https://www.shadertoy.com/", type: "docs" },
        { title: "Ben Cloward: Shader Graph & HLSL Series", url: "https://www.youtube.com/@BenCloward", type: "video" },
        { title: "Unity URP Custom Renderer Feature Samples", url: "https://docs.unity3d.com/Packages/com.unity.render-pipelines.universal@latest", type: "docs" }
      ],
      cheatsheetNotes: "SHADER OPTIMIZATION:\n- Avoid dynamic branching (if/else) inside pixel fragments when lerp/step works\n- Move calculations from Fragment to Vertex when linear interpolation suffices\n- Eliminate transparent Overdraw on dense particle bursts"
    },
    {
      id: 11,
      slug: "opt-testing",
      img: "../../../assets/domains/gamedev-y3-m11.png",
      title: "Game Optimization & Testing",
      subtitle: "CPU/GPU Profiling, Draw Call Batching, GC Zero & Unit Tests",
      badge: "3rd Year • Mod 11",
      level: "Intermediate to Advanced",
      duration: "2 Weeks",
      icon: "fa-solid fa-gauge-high",
      description: "Profile frame bottlenecks with Unity Profiler & Unreal Insights, eliminate GC allocations, slash Draw Calls via SRP Batcher/Instancing, and automate Test Runner checks.",
      conceptDetails: `### 1. Diagnosing CPU-Bound vs GPU-Bound Frames
Never optimize blindly! Measure first in Release/Development builds: check if Main/Render Thread exceeds \` + "\`16.6ms (60 FPS)\`" + \` or \` + "\`11.1ms (90 FPS VR)\`" + \`, vs GPU waiting idle or stalled on Shadow/Overdraw fills.

### 2. Draw Calls, SRP Batcher & Texture Streaming
Merge static geometry via Static Batching / HLODs, share Materials across variants via \` + "\`MaterialPropertyBlock\`" + \` / Instancing, compress mobile textures cleanly to **ASTC**, and generate Mipmaps.

### 3. Automated EditMode & PlayMode Tests
Test deterministic C# Damage, Inventory, and Save Systems in milliseconds with NUnit EditMode tests, and assert physics triggers in PlayMode scenes.`,
      codeSnippet: `// Zero-Allocation NUnit Test Example for Damage Clamping
[Test]
public void TakeDamage_DoesNotDropBelowZero() {
    var health = new HealthModel(maxHp: 100);
    health.ApplyDamage(150);
    Assert.AreEqual(0, health.CurrentHp);
}`,
      quiz: [
        { q: "Why should you always profile on target device Release/IL2CPP builds rather than the Unity Editor Play Mode?", options: ["Editor UI disables physics", "The Editor adds massive Inspector, Gizmo & Mono overhead skewing true CPU/GPU hotspots", "Release builds run slower", "Textures vanish in Editor"], answer: 1, explanation: "Editor profiling measures Editor overhead instead of genuine player runtime bottlenecks." },
        { q: "How does MaterialPropertyBlock / GPU Instancing reduce Draw Calls for 1,000 trees with varied colors?", options: ["Deletes vertex buffers", "Allows per-instance shader tint overrides without duplicating unique Material assets", "Converts 3D meshes to 2D sprites", "Disables depth buffer"], answer: 1, explanation: "Changing material.color naively clones a unique material instance breaking batching!" }
      ],
      resources: [
        { title: "Unity Best Practices: Profiling & Optimization", url: "https://unity.com/how-to/optimize-game-performance", type: "docs" },
        { title: "Unreal Insights Tracing & Profiling Docs", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-insights-in-unreal-engine", type: "docs" },
        { title: "Unity Test Framework Automated QA Docs", url: "https://docs.unity3d.com/Packages/com.unity.test-framework@latest", type: "docs" },
        { title: "Unity Profiler & Memory Profiler Package Guide", url: "https://docs.unity3d.com/Packages/com.unity.memoryprofiler@latest", type: "docs" },
        { title: "Jason Weimann: Unit Testing & Clean C# in Unity", url: "https://www.youtube.com/@Unity3dCollege", type: "video" },
        { title: "RenderDoc Open-Source GPU Frame Debugger", url: "https://renderdoc.org/docs/index.html", type: "github" }
      ],
      cheatsheetNotes: "60/90 FPS OPTIMIZATION RULES:\n- Eliminate 100% per-frame GC allocations in hot Update() paths\n- Clamp Shadow Distance & Cascaded splits strictly\n- Use NonAlloc physics & StringBuilder/cached WaitForSeconds"
    },
    {
      id: 12,
      slug: "monetization-pub",
      img: "../../../assets/domains/gamedev-y3-m12.png",
      title: "Game Monetization & Publishing",
      subtitle: "Steamworks, itch.io, Google Play IAP, Analytics & Store Launch",
      badge: "3rd Year • Mod 12",
      level: "Intermediate to Advanced",
      duration: "2 Weeks",
      icon: "fa-brands fa-steam",
      description: "Ship builds professionally to itch.io WebGL, Steamworks & Google Play: implement Server-Verified IAP, Player Retention Analytics, Trailer/Capsule Art, and Compliance.",
      conceptDetails: `### 1. Ethical F2P Economy & Server Receipt Validation
Design rewarding progression loops (cosmetics, expansion DLCs, Season Passes) without Pay-to-Win backlash. **Always validate IAP purchase receipts on a secure backend server** against Apple App Store / Google Play / Steam APIs before unlocking currency.

### 2. Analytics Funnels & Live Telemetry
Track Level Drop-off rates, Day-1 / Day-7 Retention cohorts, FPS Crash Rates, and Tutorial completion bottlenecks using Unity Analytics / Firebase / GameAnalytics.

### 3. Storefront Packaging & Launch Checklists
Package compressed WebGL builds on itch.io cleanly for recruiters, configure Steam Cloud Saves & Achievements, craft crisp 60s gameplay trailers showing hook gameplay in the first 5 seconds.`,
      codeSnippet: `// Analytics Funnel Event Hook for Level Difficulty Balancing
AnalyticsService.Instance.CustomData("level_completed", new Dictionary<string, object> {
    { "level_id", currentLevelIndex },
    { "clear_time_sec", elapsedSec },
    { "deaths_count", deaths }
});`,
      quiz: [
        { q: "Why is client-side-only In-App Purchase verification trivially bypassed by cheaters?", options: ["Unity compiles slower", "Rooted phones or memory tools spoof local 'PurchaseSucceeded' callbacks unless verified with Apple/Google/Steam servers", "It drains Wi-Fi", "Players dislike buttons"], answer: 1, explanation: "Cryptographic receipt checks must happen between your backend and platform storefront APIs." },
        { q: "What makes a showcase WebGL / itch.io build essential for student Game Dev resumes?", options: ["Big file downloads", "Recruiters can play your vertical slice instantly inside Chrome without installing 2GB executables", "It disables shaders", "It hides source code"], answer: 1, explanation: "Frictionless instant browser playability boosts portfolio review completion drastically." }
      ],
      resources: [
        { title: "Steamworks Partner Documentation", url: "https://partner.steamgames.com/doc/home", type: "docs" },
        { title: "itch.io Creator Docs & Butler CLI Uploader", url: "https://itch.io/docs/creators/faq", type: "docs" },
        { title: "Chris Zukowski: How To Market A Game (Steam Benchmarks)", url: "https://howtomarketagame.com/", type: "docs" },
        { title: "Unity Gaming Services: Cloud Save & Analytics", url: "https://docs.unity.com/ugs/manual/overview/manual/unity-gaming-services-home", type: "docs" },
        { title: "Google Play Billing & Server Receipt Security", url: "https://developer.android.com/google/play/billing", type: "docs" },
        { title: "Jonas Tyroller / Thomas Brush Indie Launch Strategy", url: "https://www.youtube.com/@JonasTyroller", type: "video" }
      ],
      cheatsheetNotes: "SHIPPING CHECKLIST:\n- First 5s of trailer must show real core gameplay\n- Support Cloud Saves, Rebindable Controls & Pause-on-Focus-Lost\n- Automate builds cleanly with itch.io butler or SteamPipe CLI"
    }
  ],
  "4": [
    {
      id: 1,
      slug: "game-arch-patterns",
      img: "../../../assets/domains/gamedev-y4-m01.png",
      title: "Game Architecture & Design Patterns",
      subtitle: "Command, Observer, State, DI Containers & Clean Codebases",
      badge: "Final Year • Mod 01",
      level: "Advanced / Professional",
      duration: "2 Weeks",
      icon: "fa-solid fa-layer-group",
      description: "Scale 100k-LOC studio codebases cleanly using Command undo/replay, Event Bus / Observer decoupling, State Machines, Dependency Injection (VContainer), and ECS.",
      conceptDetails: `### 1. Eliminating God Objects & Spaghetti Singletons
Monolithic \`GameManager.cs\` files with 4,000 lines cripple multi-engineer teams. Apply **Composition over Inheritance**, scoped Dependency Injection (\` + "\`VContainer\`" + \` / \` + "\`Zenject\`" + \` / UE Subsystems), and clean Model-View-Presenter UI boundaries.

### 2. Essential AAA Patterns in Production
- **Command Pattern**: Turn inputs into executable objects supporting frame-exact Input Buffering, Replay systems, and Turn-Based Undo.
- **Observer / Typed Event Bus**: Broadcast \`PlayerDiedEvent\` without coupling Audio, HUD, and Achievement subsystems.
- **Flyweight**: Share immutable ScriptableObject/DataAsset stats cleanly across 10,000 spawned actors.`,
      codeSnippet: `// Production Command Pattern Supporting Replays & Undo
public interface IGameCommand {
    void Execute();
    void Undo();
}

public class MoveCommand : IGameCommand {
    private readonly IUnit _unit; private readonly Vector3 _delta;
    public MoveCommand(IUnit unit, Vector3 delta) { _unit = unit; _delta = delta; }
    public void Execute() => _unit.Move(_delta);
    public void Undo() => _unit.Move(-_delta);
}`,
      quiz: [
        { q: "Which design pattern encapsulates player actions as objects enabling Replay logs, Input Buffering, and Turn Undo cleanly?", options: ["Singleton", "Command Pattern", "Proxy Pattern", "Abstract Factory"], answer: 1, explanation: "Command objects store action state & timestamp cleanly for undo stacks and deterministic replays." },
        { q: "Why do large studios prefer VContainer / Unreal Subsystems over static global Singletons?", options: ["Easier mock testing, clear lifetime scoping per Scene/World, and zero hidden global coupling", "Static singletons won't compile in C#", "Subsystems double polygon counts", "It disables Git LFS"], answer: 0, explanation: "Explicit lifetime scopes avoid cross-scene state leaks cleanly." }
      ],
      resources: [
        { title: "Game Programming Patterns (Robert Nystrom – Free Book)", url: "https://gameprogrammingpatterns.com/", type: "docs" },
        { title: "Unity Official: Level Up Your Code with Design Patterns", url: "https://unity.com/resources/level-up-your-code-with-game-programming-patterns", type: "docs" },
        { title: "VContainer Zero-Alloc DI Framework (Unity)", url: "https://vcontainer.hadashikick.jp/", type: "docs" },
        { title: "Refactoring Guru: OOP Design Patterns Reference", url: "https://refactoring.guru/design-patterns", type: "docs" },
        { title: "Unity PaddleGame & ChopChop Open Architecture", url: "https://github.com/UnityTechnologies/open-project-1", type: "github" },
        { title: "Jason Storey: Scalable Game Architecture (YouTube)", url: "https://www.youtube.com/@Unity3dCollege", type: "video" }
      ],
      cheatsheetNotes: "STUDIO ARCHITECTURE RULES:\n- Presentation UI only reads ViewModel/Events; never embeds gameplay formulas\n- Prefer pure C# Domain classes testable in EditMode without scenes\n- Version Save DTO schemas explicitly for live updates"
    },
    {
      id: 2,
      slug: "aaa-game-dev",
      img: "../../../assets/domains/gamedev-y4-m02.png",
      title: "AAA Game Development (Large-scale Games)",
      subtitle: "World Partition, HLODs, Nanite, Lumen & Async Streaming",
      badge: "Final Year • Mod 02",
      level: "Advanced / Professional",
      duration: "3 Weeks",
      icon: "fa-solid fa-mountain-city",
      description: "Build seamless massive open worlds using Unreal World Partition, Data Layers, HLODs, Nanite virtualized micropolygons, Lumen GI & Async Memory Budgets.",
      conceptDetails: `### 1. World Partition & One File Per Actor (OFPA)
Large open worlds cannot stay locked by one designer inside a single \`.umap\` file. **World Partition** divides vast maps into automatic streaming grid cells while **OFPA** stores each placed prop in its own file so 30 level artists collaborate in Perforce/Git without lock collisions.

### 2. Hierarchical LODs (HLOD) & Streaming Budgets
Faraway cities collapse into lightweight merged HLOD proxy meshes + baked impostor billboards, freeing memory budgets via Async Level Streaming and Texture Pool limits (\` + "\`r.Streaming.PoolSize\`" + \`).

### 3. Nanite + Lumen Production Budgets
Profile Nanite Rasterizer clusters, WPO foliage draw cost, and Lumen Software/Hardware Ray Tracing GI probes cleanly at strict 60 FPS console budgets.`,
      codeSnippet: `// Unreal C++ Async Level Streaming & AssetManager Streamable Load
UAssetManager::GetStreamableManager().RequestAsyncLoad(
    RegionSoftPtr.ToSoftObjectPath(),
    FStreamableDelegate::CreateUObject(this, &AWorldStreamer::OnRegionLoaded)
);`,
      quiz: [
        { q: "How does Unreal Engine's One File Per Actor (OFPA) empower large open-world AAA teams?", options: ["Deletes lighting passes", "Saves each actor independently so dozens of artists edit the same giant map simultaneously without file conflicts", "Forces singleplayer only", "Removes collision boxes"], answer: 1, explanation: "Multiple level designers work cleanly inside the same persistent world map concurrently." },
        { q: "What problem do Hierarchical LODs (HLODs) solve across distant open-world horizons?", options: ["Increases keyboard latency", "Merges dozens of distant buildings into 1 low-draw-call proxy cluster mesh", "Generates dialogue lines", "Turns off audio"], answer: 1, explanation: "HLODs slash distant city draw calls dramatically while maintaining skyline silhouettes." }
      ],
      resources: [
        { title: "Unreal Engine 5 World Partition Docs", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/world-partition-in-unreal-engine", type: "docs" },
        { title: "UE5 Nanite & Lumen Technical Guide", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/nanite-virtualized-geometry-in-unreal-engine", type: "docs" },
        { title: "Lyra Starter Game – AAA Sample Project", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/lyra-sample-game-in-unreal-engine", type: "docs" },
        { title: "Unreal Engine HLOD & Data Layers Guide", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/world-partition---hierarchical-level-of-detail-in-unreal-engine", type: "docs" },
        { title: "Unreal Engine Official Channel: AAA World Building", url: "https://www.youtube.com/@UnrealEngine", type: "video" },
        { title: "Epic City Sample – Open World Reference (UE5)", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/city-sample-project-unreal-engine-demonstration", type: "github" }
      ],
      cheatsheetNotes: "AAA PRODUCTION BUDGETS:\n- Track Memory Budgets strictly across Meshes, Textures & Audio Pools\n- Pair World Partition Data Layers (Night/Day, Destruction states) cleanly\n- Profile Nanite Overdraw with Visualization Viewmodes early"
    },
    {
      id: 3,
      slug: "adv-xr-dev",
      img: "../../../assets/domains/gamedev-y4-m03.png",
      title: "Advanced XR Development (AR/VR/MR)",
      subtitle: "Mixed Reality Passthrough, Scene Mesh & Co-Located Anchors",
      badge: "Final Year • Mod 03",
      level: "Advanced / Professional",
      duration: "3 Weeks",
      icon: "fa-solid fa-vr-cardboard",
      description: "Build next-gen Spatial Computing Mixed Reality apps combining Stereoscopic Passthrough, 3D Room Scene Meshes, Shared Cloud Spatial Anchors & Hand Tracking.",
      conceptDetails: `### 1. Stereoscopic Passthrough & Depth Occlusion
Transform standalone Quest 3 / Vision-class headsets from isolated VR boxes into full Mixed Reality (MR) canvases where virtual portals tear straight out of real living-room walls using depth-aware passthrough layers.

### 2. Scene Understanding & Real-World Physics Collisions
Query OS Room Capture \` + "\`SceneMesh\`" + \` semantic labels (Floor, Wall, Desk, Sofa) so bouncing virtual drones ricochet off physical furniture cleanly.

### 3. Shared Cloud Spatial Anchors (Co-Located Multiplayer)
Persist and share encrypted spatial anchor UUIDs across two headsets sitting in the same classroom so two players battle across the same physical table in synchronized 1:1 space.`,
      codeSnippet: `// Meta XR Shared Spatial Anchor Bind Flow
async void ShareTableAnchor(OVRSpatialAnchor anchor, List<ulong> peerUserIds) {
    bool saved = await anchor.SaveAsync();
    if (saved) await anchor.ShareAsync(OVRSpatialAnchor.ShareTarget.Group(peerUserIds));
}`,
      quiz: [
        { q: "What enables virtual characters in Mixed Reality to hide cleanly behind a real physical desk?", options: ["Higher volume speakers", "Real-time Environment Depth / Room Scene Mesh occlusion writing into the Z-buffer", "Disabling Wi-Fi", "2D UI overlays"], answer: 1, explanation: "Scene Meshes & Depth APIs let virtual depth tests occlude pixels behind real furniture." },
        { q: "How do Shared Spatial Anchors enable co-located local Mixed Reality multiplayer?", options: ["They share the Wi-Fi password", "Headsets align their local coordinate origins precisely to a shared physical anchor pose", "They lower FPS to 24Hz", "They run inside cloud browsers only"], answer: 1, explanation: "Cloud Spatial Anchors align different headsets into one common physical frame of reference." }
      ],
      resources: [
        { title: "Meta Presence Platform – Mixed Reality & Anchors", url: "https://developer.oculus.com/documentation/unity/unity-mr-overview/", type: "docs" },
        { title: "Khronos OpenXR 1.1 Specification", url: "https://www.khronos.org/openxr/", type: "docs" },
        { title: "Unity Mixed Reality & Polyspatial Docs", url: "https://docs.unity3d.com/Manual/XR.html", type: "docs" },
        { title: "Meta Presence Platform Mixed Reality Samples (GitHub)", url: "https://github.com/oculus-samples/Unity-Discover", type: "github" },
        { title: "Valem Tutorials: Mixed Reality Passthrough & Scene Mesh", url: "https://www.youtube.com/@ValemVR", type: "video" },
        { title: "OpenXR Spatial Anchors Extension Spec", url: "https://registry.khronos.org/OpenXR/specs/1.0/html/xrspec.html", type: "docs" }
      ],
      cheatsheetNotes: "MIXED REALITY DESIGN:\n- Keep 70%+ of physical room uncluttered when MR overlays stay active\n- Match virtual directional shadow alpha to ambient room light estimation\n- Provide seamless fallback when room scan labels are missing"
    },
    {
      id: 4,
      slug: "vr-interaction-sim",
      img: "../../../assets/domains/gamedev-y4-m04.png",
      title: "VR Interaction & Simulation (Haptics, Immersion)",
      subtitle: "Physics Hands, Configurable Joints, Haptic Telemetry & Spatial Audio",
      badge: "Final Year • Mod 04",
      level: "Advanced / Professional",
      duration: "2 Weeks",
      icon: "fa-solid fa-hands",
      description: "Engineer tactile physics-driven VR hands with ConfigurableJoints, Weight/Torque feel, Surgical/Industrial Sim precision, Dual-Handed Props & HRTF Audio.",
      conceptDetails: `### 1. Kinematic Clipping vs Physics-Driven VR Hands
Simply parenting grabbed swords or surgical tools straight to controller transforms clips through tables horribly. Drive virtual physics hands cleanly toward controller targets via spring forces (\` + "\`ConfigurableJoint\`" + \`) so heavy crates exhibit realistic mass & wall resistance.

### 2. Tactile Haptics & Procedural Audio Feedback
Map collision impulse velocity cleanly into variable controller vibration frequency/amplitude curves paired with pitch-varied impact sounds and **HRTF 3D Spatial Audio** + raycast wall occlusion.

### 3. Industrial & Medical VR Simulation Rigor
Implement millimeter-accurate tool sockets, rotary valve angle constraints, and diegetic checklist scoring logs for enterprise B2B XR roles.`,
      codeSnippet: `// Drive Physics VR Hand Target via ConfigurableJoint PD Spring
void FixedUpdate() {
    joint.targetPosition = Quaternion.Inverse(connectedOrigin.rotation) * (handTarget.position - connectedOrigin.position);
    joint.targetRotation = Quaternion.Inverse(handTarget.localRotation);
}`,
      quiz: [
        { q: "Why do high-immersion VR games like Half-Life: Alyx or Boneworks simulate physics-driven hands instead of naive Transform parenting?", options: ["To lower resolution", "To prevent grabbed tools from clipping through solid walls and give objects realistic weight/inertia", "To remove controller buttons", "To skip lighting"], answer: 1, explanation: "ConfigurableJoint spring-driven hands respect environmental collisions and leverage mass realistically." },
        { q: "What does HRTF Audio simulate in VR headsets?", options: ["2D stereo panning only", "Subtle ear-shape pinna & interaural timing delays so sounds localize 360 degrees above and behind you", "Frame rate locking", "Shader textures"], answer: 1, explanation: "Head-Related Transfer Functions model physical head/ear acoustics for true 3D localization." }
      ],
      resources: [
        { title: "Meta Haptics Studio & XR Interaction Toolkit", url: "https://developer.oculus.com/documentation/unity/unity-haptics/", type: "docs" },
        { title: "Steam Audio – Physics-Based HRTF Spatial Audio", url: "https://valvesoftware.github.io/steam-audio/", type: "docs" },
        { title: "Unity ConfigurableJoint Physics Reference", url: "https://docs.unity3d.com/Manual/class-ConfigurableJoint.html", type: "docs" },
        { title: "Unity XR Hands & Physics Finger Tracking Docs", url: "https://docs.unity3d.com/Packages/com.unity.xr.hands@latest", type: "docs" },
        { title: "Hurricane VR / Auto Hand Physics Framework Guides", url: "https://www.youtube.com/results?search_query=unity+physics+vr+hands+configurable+joint", type: "video" },
        { title: "Meta XR Audio SDK – Spatial Acoustics & Reflections", url: "https://developer.oculus.com/documentation/unity/meta-xr-audio-sdk-unity/", type: "docs" }
      ],
      cheatsheetNotes: "VR SIMULATION TIPS:\n- Match Physics Fixed Timestep (e.g. 90Hz = 0.0111s) cleanly to VR Refresh Rate\n- Smooth micro-jitter on controller poses with exponential smoothing\n- Never block player headset camera inside solid wall colliders"
    },
    {
      id: 5,
      slug: "ai-genai-npcs",
      img: "../../../assets/domains/gamedev-y4-m05.png",
      title: "AI in Game Development (Generative AI, NPCs)",
      subtitle: "LLM NPCs, Function Calling, Utility AI & ML-Agents",
      badge: "Final Year • Mod 05",
      level: "Advanced / Professional",
      duration: "2 Weeks",
      icon: "fa-solid fa-microchip",
      description: "Combine real-time Utility AI, Unity ML-Agents reinforcement learning bots, Vector Lore Memory (RAG), and Async LLM + Lip-Sync NPC Dialogue safely.",
      conceptDetails: `### 1. Integrating Generative LLMs Safely in Real Time
Never stall the 16ms frame loop awaiting an LLM HTTP response! Stream LLM responses asynchronously via \` + "\`UniTask\` / \`WebSocket\`" + \`, apply strict **JSON Function Calling** (\` + "\`GiveQuestItem\`" + \`, \` + "\`OpenShop\`" + \`) gated by deterministic C# game rules, and cache common barks.

### 2. Utility AI & GOAP Decision Scoring
Move beyond rigid priority trees cleanly by evaluating normalized Utility Curves (\` + "\`Hungry * 0.8 + Danger * 1.2\`" + \`) so dynamic companions balance healing teammates, reloading, and flanking organically.

### 3. Reinforcement Learning with Unity ML-Agents
Train adaptive boss phases, racing bots, or automated QA stress-testing agents inside parallel PyTorch PPO headless Unity arenas.`,
      codeSnippet: `// Structured NPC Function-Calling JSON Contract from Async LLM Client
[Serializable]
public class NpcAiResponse {
    public string spokenDialogue;
    public string emotionTag; // "happy", "suspicious", "angry"
    public string gameAction; // "UNLOCK_GATE", "NONE", "ATTACK"
}`,
      quiz: [
        { q: "How should studios prevent Generative AI NPCs from hallucinating invalid gold/quest rewards?", options: ["Trust raw text strings blindly", "Constrain AI outputs to validated JSON schemas whose actions are verified by deterministic engine code", "Run LLMs inside vertex shaders", "Remove quests completely"], answer: 1, explanation: "Engine game-state invariants must verify and execute any AI-requested state mutation cleanly." },
        { q: "What makes Unity ML-Agents valuable even for games without runtime AI bots?", options: ["Compresses 4K textures", "Trained RL bots play levels thousands of times overnight to detect out-of-bounds bugs & exploit routes", "Generates C++ compilers", "Replaces Audio Sources"], answer: 1, explanation: "Automated RL playtesting bots uncover geometry soft-locks and pacing spikes fast." }
      ],
      resources: [
        { title: "Unity ML-Agents Toolkit (GitHub)", url: "https://github.com/Unity-Technologies/ml-agents", type: "github" },
        { title: "Inworld / Gemini NPC Structured Function Calling", url: "https://ai.google.dev/gemini-api/docs/function-calling", type: "docs" },
        { title: "Dave Mark: Behavioral Mathematics for Utility AI", url: "https://www.gameaipro.com/", type: "docs" },
        { title: "OpenAI & Gemini Structured JSON Outputs Guide", url: "https://ai.google.dev/gemini-api/docs/structured-output", type: "docs" },
        { title: "Code Monkey: Unity ML-Agents Neural Networks Tutorial", url: "https://www.youtube.com/watch?v=zPFU30tbyKs", type: "video" },
        { title: "Sentis – Unity On-Device Neural Net Inference", url: "https://docs.unity3d.com/Packages/com.unity.sentis@latest", type: "docs" }
      ],
      cheatsheetNotes: "GENAI & AGENT CHECKLIST:\n- Keep latency < 600ms via streaming STT -> LLM -> streaming TTS chunks\n- Maintain compact NPC lore summaries in local vector memory\n- Always have deterministic offline dialogue fallbacks"
    },
    {
      id: 6,
      slug: "multiplayer-backend",
      img: "../../../assets/domains/gamedev-y4-m06.png",
      title: "Multiplayer Backend Systems (Cloud & Servers)",
      subtitle: "Dedicated Servers, Matchmaking, Agones K8s & PlayFab",
      badge: "Final Year • Mod 06",
      level: "Advanced / Professional",
      duration: "3 Weeks",
      icon: "fa-solid fa-cloud",
      description: "Architect scalable game backends: Dedicated Linux Server Containers (Agones/K8s), ELO/MMR Matchmaking Queues, Cloud Leaderboards, Cross-Progression & Economy APIs.",
      conceptDetails: `### 1. Headless Dedicated Server Fleets (Agones / GameLift)
Compile Unity/Unreal Dedicated Linux Server (\` + "\`-nographics -batchmode\`" + \`) targets packaged into minimal Docker containers orchestrated automatically on **Kubernetes + Agones** (or AWS GameLift / Unity Multiplay) matching real-time concurrent spikes.

### 2. Skill-Based Matchmaking & Party Lobbies
Design ticketed MMR/Ping-aware matchmaking services that pair balanced teams across regions, reserve dedicated game server IP:Port allocations, and issue short-lived signed Join Tokens.

### 3. Persistent Player Inventories & Rate-Limited Microservices
Separate real-time UDP Tick Loops (Game Server) from HTTP/gRPC backend persistence (Redis caches + Postgres Accounts + Anti-Cheat Audit Logs).`,
      codeSnippet: `// Headless Dedicated Server Entry Check (Unity Netcode)
#if UNITY_SERVER
    Application.targetFrameRate = 60; // Deterministic 60Hz server tick rate
    NetworkManager.Singleton.StartServer();
#endif`,
      quiz: [
        { q: "Why do studios run Dedicated Game Servers using '-batchmode -nographics' Linux builds inside Docker/Agones?", options: ["To render ultra graphics on cloud GPUs", "Strips GPU rendering overhead so each lightweight cloud container simulates game physics/netcode cleanly at scale", "To block player logins", "To run inside browsers"], answer: 1, explanation: "Dedicated servers skip raster graphics completely, saving massive cloud compute costs." },
        { q: "Which database architecture handles live match leaderboards and matchmaking queues cleanly at sub-millisecond reads?", options: ["Flat CSV spreadsheets", "Redis Sorted Sets (ZADD/ZREVRANGE) paired with Postgres durable user records", "Local PlayerPrefs", "Static HTML tables"], answer: 1, explanation: "Redis Sorted Sets power instantaneous global rank lookups cleanly." }
      ],
      resources: [
        { title: "Agones – Open-Source Kubernetes Game Server Hosting", url: "https://agones.dev/site/docs/", type: "docs" },
        { title: "AWS GameLift & Backend Reference Architectures", url: "https://docs.aws.amazon.com/gamelift/", type: "docs" },
        { title: "Nakama Open-Source Distributed Game Server", url: "https://heroiclabs.com/docs/nakama/", type: "docs" },
        { title: "PlayFab Multiplayer Servers & Matchmaking Docs", url: "https://learn.microsoft.com/en-us/gaming/playfab/", type: "docs" },
        { title: "Unity Multiplay Hosting & Matchmaker Docs", url: "https://docs.unity.com/ugs/en-us/manual/game-server-hosting/manual/overview", type: "docs" },
        { title: "Agones Game Server Scaling on Kubernetes (Video)", url: "https://www.youtube.com/results?search_query=agones+kubernetes+game+server", type: "video" }
      ],
      cheatsheetNotes: "BACKEND ARCHITECTURE:\n- Validate every currency/loot mutation atomically on server DB\n- Never accept client-reported Match Results in competitive PvP\n- Use Server Tick Budget <= 16ms at 60Hz cleanly"
    },
    {
      id: 7,
      slug: "realtime-virtual-prod",
      img: "../../../assets/domains/gamedev-y4-m07.png",
      title: "Real-Time Rendering & Virtual Production",
      subtitle: "PBR Ray Tracing, nDisplay LED Walls, Sequencer & ICVFX",
      badge: "Final Year • Mod 07",
      level: "Advanced / Professional",
      duration: "2 Weeks",
      icon: "fa-solid fa-film",
      description: "Explore Unreal Sequencer cinematics, Camera Tracking LiveLink, nDisplay In-Camera VFX LED Volumes, Ray Traced Reflections, and Real-Time Path Tracing.",
      conceptDetails: `### 1. In-Camera VFX (ICVFX) & LED Volumes
Modern film/episodic studios replace greenscreens with curved LED walls running Unreal Engine in real time. Hardware Genlock syncs studio cinema camera shutters to multi-GPU \` + "\`nDisplay\`" + \` cluster frustum renders so parallax updates live as cinematographers pan cameras.

### 2. LiveLink Camera & Motion Capture Integration
Stream optical body/face mocap (LiveLink / Vicon / Apple ARKit Face) directly onto MetaHumans at 60 FPS inside Sequencer for interactive cutscenes and broadcast sports AR.

### 3. Movie Render Queue & Custom Color Pipelines (ACES)
Export studio-grade 16-bit EXR sequences with spatial/temporal anti-aliasing samples and industry-standard **ACEScg** cinematic color grading.`,
      codeSnippet: `// Unreal Sequencer + LiveLink Sync Check Concepts:
// 1. LiveLink Subject Streams Lens FOV + Focal Distance over UDP
// 2. Inner Frustum renders full 1:1 perspective view locked to physical camera
// 3. Outer Frustum renders ambient sky/bounce reflections onto remaining LED panels`,
      quiz: [
        { q: "In Unreal ICVFX LED Volumes, what does Genlock synchronization prevent between cinema cameras and GPU nodes?", options: ["Color blindness", "Screen tearing and dark rolling shutter scanlines across filmed LED tiles", "Character physics clipping", "Voice echo"], answer: 1, explanation: "Genlock locks camera shutter exposure strictly to synchronized GPU frame flips across nDisplay clusters." },
        { q: "Why does ACES color space matter in Real-Time Rendering & Virtual Production?", options: ["Deletes normal maps", "Standardizes physically accurate wide-gamut HDR highlight roll-off across monitors, VR & film", "Compresses C# files", "Speeds up matchmaking"], answer: 1, explanation: "ACES ensures consistent filmlike contrast & color fidelity across mixed real and CG footage." }
      ],
      resources: [
        { title: "Unreal Engine Virtual Production & nDisplay Docs", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/in-camera-vfx-in-unreal-engine", type: "docs" },
        { title: "Movie Render Queue Cinematic Guide", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/movie-render-queue-in-unreal-engine", type: "docs" },
        { title: "MetaHuman Creator Documentation", url: "https://www.unrealengine.com/en-US/metahuman", type: "docs" },
        { title: "ACEScg Color Management Pipeline for Real-Time VFX", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/color-management-with-opencolorio-in-unreal-engine", type: "docs" },
        { title: "NVIDIA Omniverse & OpenUSD Real-Time Workflows", url: "https://docs.omniverse.nvidia.com/", type: "docs" },
        { title: "Unreal Virtual Production Masterclasses", url: "https://www.youtube.com/@UnrealEngine/search?query=virtual%20production", type: "video" }
      ],
      cheatsheetNotes: "RENDERING & VIRTUAL PROD:\n- Calibrate Camera Lens Distortion + Nodal Offset before LiveLink shoots\n- Match physical stage key lighting direction dynamically in UE Sky/Directional lights\n- Profile GPU shader complexity strictly on multi-viewport Inner Frustums"
    },
    {
      id: 8,
      slug: "game-security-anticheat",
      img: "../../../assets/domains/gamedev-y4-m08.png",
      title: "Game Security & Anti-Cheat",
      subtitle: "Server Authority, Fog-of-War Culling, IL2CPP & Cheat Defense",
      badge: "Final Year • Mod 08",
      level: "Advanced / Professional",
      duration: "2 Weeks",
      icon: "fa-solid fa-shield-halved",
      description: "Defend multiplayer & mobile games against Speedhacks, Wallhacks, Memory Editors & Packet Spoofing via Server Validation, Fog-of-War Relevancy & Anti-Tamper.",
      conceptDetails: `### 1. Never Trust the Client (Rule #1 of Game Security)
Assume attackers can read every byte in local RAM (\` + "\`Cheat Engine\`" + \`), decompile C# Mono DLLs (\` + "\`dnSpy\`" + \`), intercept/replay packets, and inspect occluded client geometry.

### 2. Stopping Wallhacks, Speedhacks & Economy Dupes
- **Wallhack Mitigation**: Enforce Server-side **Fog-of-War / Network Relevancy Culling**—if a player can't see an enemy behind a smoke grenade or distant wall, never replicate that enemy's coordinates to their client!
- **Speedhack Mitigation**: Measure server delta time between player move ticks; clamp max displacement vectors.
- **Anti-Dupe**: Use database row locks / atomic transactions on trades and shop redemptions.`,
      codeSnippet: `// Server Movement Bounds Check Against Speedhacking
float maxDist = maxRunSpeed * serverDeltaTime * 1.15f; // 15% jitter tolerance
if (Vector3.Distance(player.ServerPos, claimedNextPos) > maxDist) {
    // Reject teleport / snap back to authoritative server position!
    SendCorrectionClientRpc(player.ServerPos);
}`,
      quiz: [
        { q: "What is the most effective architectural defense against multiplayer ESP / Wallhacks?", options: ["Darkening screen brightness", "Server-side Relevancy / Fog-of-War culling so occluded enemy positions aren't even sent to the client", "Making textures bigger", "Disabling mouse input"], answer: 1, explanation: "Cheats cannot reveal enemies whose coordinates never arrived over the network." },
        { q: "Why should Unity shipped games prefer IL2CPP over Mono JIT for security?", options: ["IL2CPP compiles C# IL into stripped native C++ binaries significantly harder to reverse engineer than readable Mono DLLs", "Mono doesn't support keyboard", "IL2CPP adds multiplayer automatically", "Mono bans mobile builds"], answer: 0, explanation: "Mono Managed DLLs trivially decompile in dnSpy; IL2CPP yields native machine binaries." }
      ],
      resources: [
        { title: "Valve / GDC Talks on Anti-Cheat Engineering", url: "https://www.youtube.com/results?search_query=gdc+anti+cheat+server+authoritative", type: "video" },
        { title: "Epic Online Services – Easy Anti-Cheat Overview", url: "https://dev.epicgames.com/docs/game-services/anti-cheat", type: "docs" },
        { title: "OWASP Mobile & API Security Guidelines", url: "https://owasp.org/", type: "docs" },
        { title: "Unity IL2CPP Compilation & Code Stripping Security", url: "https://docs.unity3d.com/Manual/IL2CPP.html", type: "docs" },
        { title: "LiveOverflow: Game Hacking & Server Anti-Cheat Engineering", url: "https://www.youtube.com/@LiveOverflow", type: "video" },
        { title: "Mirror / FishNet Server-Authoritative Validation Patterns", url: "https://fish-networking.gitbook.io/docs/", type: "docs" }
      ],
      cheatsheetNotes: "GAME SECURITY CHECKLIST:\n- Obfuscate sensitive score/HP values in RAM if offline; verify online scores on server\n- Rate-limit RPC calls per client connection cleanly\n- Enforce atomic DB locks on player trade/craft endpoints"
    },
    {
      id: 9,
      slug: "cross-platform-dev",
      img: "../../../assets/domains/gamedev-y4-m09.png",
      title: "Cross-Platform Game Development",
      subtitle: "PC • Mobile • WebGL • VR Scaling, SafeArea & Dynamic Inputs",
      badge: "Final Year • Mod 09",
      level: "Advanced / Professional",
      duration: "2 Weeks",
      icon: "fa-solid fa-display",
      description: "Target PC, Android/iOS Mobile, WebGL, Consoles & VR cleanly from one codebase using Input System Abstractions, SafeArea UI, Quality Tiers & Platform Defines.",
      conceptDetails: `### 1. Unified Input System & Dynamic Glyph Prompts
Abstract gameplay actions (\` + "\`Jump\`" + \`, \` + "\`Fire\`" + \`, \` + "\`Pause\`" + \`) cleanly using Unity Input System / UE Enhanced Input so controllers, keyboards, virtual touch joysticks, and VR triggers share one gameplay script—swapping \`[E]\` / \`(A)\` button icons automatically at runtime.

### 2. Adaptive UI, Notches & Ultrawide Layouts
Wrap HUD roots inside \` + "\`Screen.safeArea\`" + \` margins for iPhone notches / Dynamic Islands, configure Canvas Scaler Match Width/Height nicely, and adjust FOV gracefully across 4:3, 16:9, and 21:9 aspect ratios.

### 3. Per-Platform Graphics & Memory Quality Profiles
Maintain clean Quality Presets: ASTC compressed textures + stripped shadows for WebGL/Mobile vs BC7 + Full Post-FX on Desktop.`,
      codeSnippet: `// Adaptive Screen.safeArea Anchoring for Mobile & Foldable HUDs
Rect safe = Screen.safeArea;
Vector2 minAnchor = safe.position / new Vector2(Screen.width, Screen.height);
Vector2 maxAnchor = (safe.position + safe.size) / new Vector2(Screen.width, Screen.height);
panelRectTransform.anchorMin = minAnchor;
panelRectTransform.anchorMax = maxAnchor;`,
      quiz: [
        { q: "Why should cross-platform HUDs wrap edges inside Screen.safeArea on iOS and Android devices?", options: ["Boosts CPU clock speed", "Prevents notch cutouts, rounded corners, and home-swipe bars from hiding pause/health buttons", "Doubles audio volume", "Enables Vulkan automatically"], answer: 1, explanation: "Modern bezel-less screens overlap hardware camera cutouts on edge UI elements." },
        { q: "What happens if a WebGL game uses multi-threaded C# Tasks or synchronous Sockets blindly?", options: ["Compiles faster", "WebAssembly browser sandboxes restrict raw OS threads and synchronous TCP blocking; use WebSockets/JS interop", "Doubles framerate to 240Hz", "Turns into APK"], answer: 1, explanation: "Browser WebGL favors async fetch/WebSockets cleanly over raw blocked sockets." }
      ],
      resources: [
        { title: "Unity Input System Cross-Device Guide", url: "https://docs.unity3d.com/Packages/com.unity.inputsystem@latest", type: "docs" },
        { title: "Unity WebGL Memory & Browser Build Guide", url: "https://docs.unity3d.com/Manual/webgl-building.html", type: "docs" },
        { title: "Unreal Cross-Platform Development Docs", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/sharing-and-releasing-projects-for-unreal-engine", type: "docs" },
        { title: "Google Android Large Screens & Foldable Game Guidelines", url: "https://developer.android.com/games", type: "docs" },
        { title: "Apple Metal & iOS Game Optimization Best Practices", url: "https://developer.apple.com/games/", type: "docs" },
        { title: "Unity Cross-Platform WebGL & Responsive UI Tutorial", url: "https://www.youtube.com/results?search_query=unity+safe+area+responsive+ui", type: "video" }
      ],
      cheatsheetNotes: "CROSS-PLATFORM TARGETS:\n- Never couple gameplay to fixed 1920x1080 pixel offsets\n- Provide Graphics Quality Preset toggles (Low/Med/High/Resolution Scale)\n- Gate platform-specific SDK APIs cleanly via #if UNITY_ANDROID / #elif UNITY_WEBGL"
    },
    {
      id: 10,
      slug: "game-prod-pipeline",
      img: "../../../assets/domains/gamedev-y4-m10.png",
      title: "Game Production & Team Management",
      subtitle: "Agile Sprints, Git LFS / Perforce, Milestones & Asset Pipelines",
      badge: "Final Year • Mod 10",
      level: "Advanced / Professional",
      duration: "2 Weeks",
      icon: "fa-solid fa-people-group",
      description: "Run multidisciplinary indie/AAA game teams smoothly with Git LFS & Perforce P4V binary locking, Vertical Slice milestones, Jira/Linear tracking & Asset Validators.",
      conceptDetails: `### 1. Version Control for Massive Binary Assets (Git LFS & Perforce)
Plain Git breaks on 100MB \`.fbx\`, \`.uasset\`, \`.psd\`, and \`.wav\` binaries because merging two binary files corrupts scenes! Configure \`.gitattributes\` cleanly with **Git LFS File Locking** or industry-standard **Perforce (P4V)** exclusive checkouts on scenes/levels.

### 2. Milestone Gates: Prototype -> Vertical Slice -> Alpha -> Beta -> Gold
- **Greybox Prototype**: Proves the core gameplay loop is genuinely fun with colored cubes.
- **Vertical Slice**: Ships 1 representative 10-minute slice at final production quality to prove tech, framerate, and art budgets before full content scale-up.

### 3. Prefab Discipline & Automated Asset Naming Validators
Keep scenes clean with Nested Prefabs and enforce AssetPostprocessor / Editor Validators rejecting un-named meshes or uncompressed 8K textures before commit.`,
      codeSnippet: `# Essential .gitattributes Rules for Unity / Unreal Binary Assets
*.fbx filter=lfs diff=lfs merge=lfs -text
*.png filter=lfs diff=lfs merge=lfs -text
*.wav filter=lfs diff=lfs merge=lfs -text
*.uasset filter=lfs diff=lfs merge=lfs -text
*.umap filter=lfs diff=lfs merge=lfs -text`,
      quiz: [
        { q: "Why does committing raw .unity scenes or .umap files without Git LFS / Perforce exclusive locking cripple 4-person student teams?", options: ["GitHub limits fonts", "Concurrent edits on binary/serialized scene files cause unreadable merge conflicts that overwrite teammates' level work", "Shaders lose colors", "Frames drop"], answer: 1, explanation: "Isolate work into Prefabs/Sublevels + enable LFS locking or Perforce exclusive checkouts." },
        { q: "What is the primary purpose of building a Vertical Slice milestone before full production?", options: ["Writing the credits screen early", "Validating final art style, framerate budgets, and fun gameplay mechanics on 1 polished slice before scaling content", "Disabling enemy AI", "Removing tests"], answer: 1, explanation: "A Vertical Slice exposes architectural & scope bottlenecks months before Alpha crunch." }
      ],
      resources: [
        { title: "Perforce P4V for Game Dev (Unreal/Unity Docs)", url: "https://www.perforce.com/solutions/industries/game-development", type: "docs" },
        { title: "Git LFS Large File Storage & File Locking Guide", url: "https://git-lfs.com/", type: "docs" },
        { title: "GDC: Production & Project Management Vault", url: "https://www.youtube.com/@Gdconf", type: "video" },
        { title: "Unreal Engine Automated Asset Validator Guide", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/data-validation-in-unreal-engine", type: "docs" },
        { title: "GitHub Unity .gitignore & Git LFS Starter", url: "https://github.com/github/gitignore/blob/main/Unity.gitignore", type: "github" },
        { title: "Extra Credits: Scoping & Minimum Viable Game Production", url: "https://www.youtube.com/@extracredits", type: "video" }
      ],
      cheatsheetNotes: "PRODUCTION BEST PRACTICES:\n- Never edit the shared Main Scene directly during sprints; split Prefabs/Additive Scenes\n- Keep Daily Standups & Weekly Playtests ruthless about cutting scope early\n- Configure .gitignore strictly (Library/, Temp/, Intermediate/, Binaries/)"
    },
    {
      id: 11,
      slug: "game-qa-automation",
      img: "../../../assets/domains/gamedev-y4-m11.png",
      title: "Game Testing & Quality Assurance",
      subtitle: "Bug Triage, Automated PlayMode QA, Soak Tests & GameCI",
      badge: "Final Year • Mod 11",
      level: "Advanced / Professional",
      duration: "2 Weeks",
      icon: "fa-solid fa-bug-slash",
      description: "Catch regressions early using EditMode/PlayMode Unit & Integration Tests, GameCI GitHub Actions headless builds, Performance Benchmark gates & Crash Telemetry.",
      conceptDetails: `### 1. Testing Pyramid for Games
- **Unit Tests (EditMode / UE Automation Spec)**: Fast deterministic tests on Damage formulas, Crafting recipes, Save serialization, and Inventory math.
- **Integration Tests (PlayMode / Functional Tests)**: Spin up real scenes testing Door triggers, Respawn loops, and AI NavMesh routes automatically.
- **Overnight Soak & Monkey Tests**: Auto-bot runs simulating 8+ hours of random combat to detect slow memory leaks and NaN crashes.

### 2. Automated GameCI Pipelines
Use GitHub Actions (\` + "\`game-ci/unity-builder\`" + \` / UE BuildGraph) to block PR merges automatically if EditMode tests fail or target framerate drops below regression baselines.`,
      codeSnippet: `// Unity PlayMode Coroutine Integration Test Example
[UnityTest]
public IEnumerator PlayerCollectsCoin_IncrementsScoreAndDestroysCoin() {
    var coin = GameObject.Instantiate(coinPrefab, Vector3.zero, Quaternion.identity);
    player.transform.position = Vector3.zero;
    yield return new WaitForFixedUpdate(); // Wait 1 physics tick for OnTriggerEnter
    Assert.AreEqual(1, ScoreSystem.CurrentCoins);
}`,
      quiz: [
        { q: "Why do studios run automated Overnight Soak Tests on release candidates?", options: ["To warm server rooms", "To uncover gradual memory leaks, NaN drift, and GC exhaustion over hours of uninterrupted play", "To boost texture resolution", "To bypass controller support"], answer: 1, explanation: "Slow memory leaks invisible in 5-minute tests crash console TRC certification runs over hours." },
        { q: "What belongs inside a complete professional QA Bug Report?", options: ["Only 'Game crashed pls fix'", "Exact Build/Commit SHA, Reproduction Steps, Expected vs Actual Behavior, Screenshot/Log Stack Trace & Severity", "Only player wishlist links", "Shader source code"], answer: 1, explanation: "Reproducible steps + build commit hash cut engineer debugging time by 80%." }
      ],
      resources: [
        { title: "GameCI – GitHub Actions CI/CD for Unity", url: "https://game.ci/docs/", type: "docs" },
        { title: "Unreal Engine Functional & Automation Testing", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/automation-system-in-unreal-engine", type: "docs" },
        { title: "Sentry Crash Reporting for Unity & Unreal", url: "https://docs.sentry.io/platforms/unity/", type: "docs" },
        { title: "GameCI – Automated Unity Build & Test Workflows (GitHub)", url: "https://github.com/game-ci/unity-test-runner", type: "github" },
        { title: "GDC: Automated Soak Testing & QA Bots at AAA Scale", url: "https://www.youtube.com/@Gdconf/search?query=automated%20qa", type: "video" },
        { title: "Firebase Crashlytics SDK for Unity & Unreal", url: "https://firebase.google.com/docs/crashlytics", type: "docs" }
      ],
      cheatsheetNotes: "QA AUTOMATION:\n- Classify bugs cleanly: Crash/Blocker (P0) > Gameplay Softlock (P1) > Visual Clip (P3)\n- Always yield WaitForFixedUpdate() cleanly when testing Physics overlaps in PlayMode\n- Assert zero Error/Exception Debug logs during automated scene smoke tests"
    },
    {
      id: 12,
      slug: "industry-portfolio-pub",
      img: "../../../assets/domains/gamedev-y4-m12.png",
      title: "Industry Portfolio & Publishing (Steam / itch.io)",
      subtitle: "Steamworks Store Launch, Technical Showreels & Placement Prep",
      badge: "Final Year • Mod 12",
      level: "Advanced / Professional",
      duration: "2 Weeks",
      icon: "fa-solid fa-trophy",
      description: "Polish flagship final-year Steam/itch.io releases and craft an irresistible Game & XR Technical Portfolio with Gameplay GIFs, Profiler Metrics & Clean Repos.",
      conceptDetails: `### 1. What AAA & Indie Engineering Leads Look For
Recruiters rarely download a 2GB unlabelled zip or read 5 pages of text. Put **30-second crisp 60 FPS gameplay + Profiler breakdown GIFs**, a 1-click **Play on itch.io WebGL / Steam Demo** button, and **concrete engineering metrics** upfront ("Implemented Object Pooling + Single-Pass VR hitting steady 90 FPS on Quest 3").

### 2. Steamworks & itch.io Distribution Mastery
Master Steam AppID depot configs via \` + "\`steamcmd\`" + \`, Cloud Save paths, Steam Input API, Achievements, Playtest branches, and Store Page Capsule A/B thumbnails.

### 3. Live Technical Interview & Code Walkthrough Readiness
Be prepared to open ANY portfolio GitHub repo during live studio panels and defend **architecture trade-offs**, **profiler wins**, and **netcode/shader bottlenecks** clearly.`,
      codeSnippet: `// Portfolio Case Study README Template That Gets Recruiter Callbacks:
// ## [Title] — Play Live on itch.io | Watch 60s Tech Breakdown
// - Engine/Stack: Unity 6 URP, C#, XR Interaction Toolkit, Netcode
// - Key Engineering Achievement: Cut draw calls 280 -> 42 via GPU Instancing & SRP Batcher
// - What I Built: Custom Command Pattern Input Buffer, Behavior Tree Boss AI, 24 PlayMode Tests`,
      quiz: [
        { q: "What boosts technical recruiter callback rates most on a Final Year Game Dev portfolio page?", options: ["10-page biography text", "Short auto-playing gameplay breakdown GIFs + measurable frame-time/tech bullets + clean GitHub link + instant itch.io build", "Hiding source code completely", "Only using default Unity cubes without metrics"], answer: 1, explanation: "Recruiters review portfolios in ~45 seconds; visual proof + concrete tech metrics win interviews." },
        { q: "Why should your resume list exact profiling wins (e.g., 'Reduced GC spikes 12ms -> 0ms via Object Pooling')?", options: ["Fills extra blank lines", "Proves production debugging capability and performance engineering rigor", "Forces mobile builds", "Removes interview tests"], answer: 1, explanation: "Studios hire engineers who diagnose and eliminate performance bottlenecks in shipped builds." }
      ],
      resources: [
        { title: "Steamworks App Release & SteamPipe Guide", url: "https://partner.steamgames.com/doc/sdk/uploading", type: "docs" },
        { title: "itch.io Developer Showcase & WebGL Publishing", url: "https://itch.io/developers", type: "docs" },
        { title: "GitHub Game Off & GMTK Jam Showcase Archive", url: "https://itch.io/jams", type: "docs" },
        { title: "Amir Satvat Game Industry Job & Portfolio Resources", url: "https://amirsatvat.com/", type: "docs" },
        { title: "Awesome Game Dev Curated GitHub List", url: "https://github.com/Kavex/GameDev-Resources", type: "github" },
        { title: "Game Maker Toolkit (GMTK): Portfolio & Polish Breakdowns", url: "https://www.youtube.com/@GMTK", type: "video" }
      ],
      cheatsheetNotes: "FINAL YEAR LAUNCH:\n- Ship 1 polished vertical slice publicly on itch.io or Steam Playtest\n- Document 3 deep engineering problem -> solution case studies cleanly\n- Practice explaining your architecture diagram clearly in 90 seconds"
    }
  ]
};
