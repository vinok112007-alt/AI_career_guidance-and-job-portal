import json
import os

target_dir = r"c:\Users\vinok\OneDrive\Desktop\AI Career guidance and job portal final correct version\AI Career guidance and job portal\frontend\second-year\domain\game-dev"

print("Generating 100 Game Dev & AR/VR Coding Questions...")

questions = []

# =========================================================================
# CATEGORY 1: VECTOR MATH, 3D TRANSFORMATIONS & PHYSICS (Q1 - Q25)
# =========================================================================
cat1_items = [
    ("Calculate 3D Vector Magnitude", "Easy", 
     "Given a 3D vector (x, y, z), write a function to calculate its Euclidean magnitude (length).",
     "x=3, y=4, z=0", "5.0", "Magnitude is sqrt(x*x + y*y + z*z).",
     "float Vector3Magnitude(float x, float y, float z) {\n    // Return Euclidean length\n    return sqrt(x * x + y * y + z * z);\n}",
     [{"input": "3, 4, 0", "expected": "5.0"}, {"input": "1, 2, 2", "expected": "3.0"}]),
    ("Vector3 Dot Product", "Easy",
     "Calculate the dot product of two 3D vectors A(x1, y1, z1) and B(x2, y2, z2). If dot product is 0, they are perpendicular.",
     "A(1,0,0), B(0,1,0)", "0.0", "Dot product is x1*x2 + y1*y2 + z1*z2.",
     "float DotProduct(float x1, float y1, float z1, float x2, float y2, float z2) {\n    return x1 * x2 + y1 * y2 + z1 * z2;\n}",
     [{"input": "1, 0, 0, 0, 1, 0", "expected": "0.0"}, {"input": "2, 3, 4, 1, 2, 3", "expected": "20.0"}]),
    ("Vector3 Cross Product", "Medium",
     "Compute the cross product vector C = A x B of two 3D vectors to find the perpendicular normal vector.",
     "A(1,0,0), B(0,1,0)", "(0, 0, 1)", "Cx = y1*z2 - z1*y2; Cy = z1*x2 - x1*z2; Cz = x1*y2 - y1*x2.",
     "struct Vec3 { float x, y, z; };\nVec3 CrossProduct(Vec3 a, Vec3 b) {\n    return { a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x };\n}",
     [{"input": "(1,0,0) x (0,1,0)", "expected": "(0, 0, 1)"}]),
    ("Vector Normalization (Unit Vector)", "Easy",
     "Normalize a 3D vector to have a magnitude of 1.0 while preserving its direction. Handle zero-length vectors safely.",
     "(0, 5, 0)", "(0, 1, 0)", "Divide each component by magnitude if magnitude > 0.",
     "Vec3 Normalize(Vec3 v) {\n    float mag = sqrt(v.x*v.x + v.y*v.y + v.z*v.z);\n    if (mag > 0.0001f) return { v.x/mag, v.y/mag, v.z/mag };\n    return { 0, 0, 0 };\n}",
     [{"input": "(0, 5, 0)", "expected": "(0, 1, 0)"}]),
    ("Linear Interpolation (Lerp)", "Easy",
     "Interpolate smoothly between scalar value a and b with factor t in range [0, 1]. Clamp t between 0 and 1.",
     "a=0, b=100, t=0.5", "50.0", "Lerp formula: a + (b - a) * clamp01(t).",
     "float Lerp(float a, float b, float t) {\n    t = fmaxf(0.0f, fminf(1.0f, t));\n    return a + (b - a) * t;\n}",
     [{"input": "0, 100, 0.5", "expected": "50.0"}, {"input": "10, 20, 1.5", "expected": "20.0"}]),
    ("2D Axis-Aligned Bounding Box (AABB) Collision", "Easy",
     "Determine whether two 2D bounding boxes overlap given (minX, minY, maxX, maxY) for box A and B.",
     "A(0,0, 4,4), B(3,3, 7,7)", "true", "Overlap occurs if A.min <= B.max and A.max >= B.min on both axes.",
     "bool CheckAABBOverlap(float minAX, float minAY, float maxAX, float maxAY, float minBX, float minBY, float maxBX, float maxBY) {\n    return (maxAX >= minBX && minAX <= maxBX) && (maxAY >= minBY && minAY <= maxBY);\n}",
     [{"input": "A(0,0,4,4), B(3,3,7,7)", "expected": "true"}, {"input": "A(0,0,2,2), B(5,5,7,7)", "expected": "false"}]),
    ("3D Sphere-Sphere Intersection", "Easy",
     "Check if two spheres with centers C1, C2 and radii R1, R2 are colliding in 3D space.",
     "C1(0,0,0) R1=2, C2(3,0,0) R2=2", "true", "Distance between centers squared <= (R1 + R2) squared.",
     "bool SphereSphereCollision(Vec3 c1, float r1, Vec3 c2, float r2) {\n    float dx = c1.x - c2.x, dy = c1.y - c2.y, dz = c1.z - c2.z;\n    float distSq = dx*dx + dy*dy + dz*dz;\n    float radSum = r1 + r2;\n    return distSq <= (radSum * radSum);\n}",
     [{"input": "C1(0,0,0, r=2), C2(3,0,0, r=2)", "expected": "true"}, {"input": "C1(0,0,0, r=1), C2(5,0,0, r=1)", "expected": "false"}]),
    ("Angle Between Two Vectors", "Medium",
     "Find the angle in degrees between two 3D vectors using dot product and arccos.",
     "A(1,0,0), B(0,1,0)", "90.0", "cos(theta) = (A . B) / (|A| * |B|). Angle = acos(clamp(cos, -1, 1)) * (180 / PI).",
     "float AngleBetween(Vec3 a, Vec3 b) {\n    float dot = a.x*b.x + a.y*b.y + a.z*b.z;\n    float lenA = sqrt(a.x*a.x + a.y*a.y + a.z*a.z);\n    float lenB = sqrt(b.x*b.x + b.y*b.y + b.z*b.z);\n    float cosTheta = dot / (lenA * lenB);\n    return acos(fmaxf(-1.0f, fminf(1.0f, cosTheta))) * 57.29578f;\n}",
     [{"input": "(1,0,0) and (0,1,0)", "expected": "90.0"}]),
    ("Reflect Vector off Surface Normal", "Medium",
     "Calculate the reflection vector R of an incoming velocity vector V bouncing off a surface with unit normal N.",
     "V(1,-1,0), N(0,1,0)", "(1, 1, 0)", "Reflection formula: R = V - 2 * (V . N) * N.",
     "Vec3 Reflect(Vec3 v, Vec3 n) {\n    float dot = v.x*n.x + v.y*n.y + v.z*n.z;\n    return { v.x - 2.0f * dot * n.x, v.y - 2.0f * dot * n.y, v.z - 2.0f * dot * n.z };\n}",
     [{"input": "V(1,-1,0), N(0,1,0)", "expected": "(1, 1, 0)"}]),
    ("Ray-Sphere Intersection", "Hard",
     "Implement ray-sphere intersection testing. Given ray origin O, unit direction D, sphere center C, and radius R, find distance t to nearest hit.",
     "O(0,0,-5), D(0,0,1), Sphere(0,0,0, r=2)", "3.0", "Solve quadratic equation for ray equation P = O + tD with sphere equation (P - C)^2 = R^2.",
     "float RaySphereIntersect(Vec3 o, Vec3 d, Vec3 c, float r) {\n    Vec3 oc = { o.x - c.x, o.y - c.y, o.z - c.z };\n    float b = 2.0f * (oc.x*d.x + oc.y*d.y + oc.z*d.z);\n    float cTerm = (oc.x*oc.x + oc.y*oc.y + oc.z*oc.z) - r * r;\n    float disc = b*b - 4.0f*cTerm;\n    if (disc < 0) return -1.0f;\n    float t = (-b - sqrt(disc)) / 2.0f;\n    return t >= 0 ? t : (-b + sqrt(disc)) / 2.0f;\n}",
     [{"input": "Ray(0,0,-5)->(0,0,1), Sphere(0,0,0, r=2)", "expected": "3.0"}]),
    ("Projectile Trajectory Position", "Easy",
     "Calculate projectile position at time t given initial velocity V0, launch angle, and gravity g.",
     "V0=20m/s, angle=45deg, t=1s", "X=14.14, Y=9.24", "X = V0 * cos(a) * t; Y = V0 * sin(a) * t - 0.5 * g * t^2.",
     "Vec2 ProjectilePos(float v0, float angleRad, float t, float g = 9.81f) {\n    return { v0 * cos(angleRad) * t, v0 * sin(angleRad) * t - 0.5f * g * t * t };\n}",
     [{"input": "v0=20, a=0.785rad, t=1s", "expected": "(14.14, 9.24)"}]),
    ("Quaternion Conjugate & Inverse", "Medium",
     "Compute the conjugate of a normalized unit quaternion Q(w, x, y, z), which equals its inverse rotation.",
     "Q(0.707, 0, 0.707, 0)", "Q(0.707, 0, -0.707, 0)", "Conjugate negates vector part: (w, -x, -y, -z).",
     "struct Quat { float w, x, y, z; };\nQuat Conjugate(Quat q) { return { q.w, -q.x, -q.y, -q.z }; }",
     [{"input": "(0.707, 0, 0.707, 0)", "expected": "(0.707, 0, -0.707, 0)"}]),
    ("Slerp (Spherical Linear Interpolation)", "Hard",
     "Implement Spherical Linear Interpolation between two unit quaternions Q1 and Q2 with weight t in [0, 1].",
     "Q1, Q2, t=0.5", "Midpoint rotation", "Compute angle between quaternions via dot product, then use sin(theta) weighting.",
     "Quat Slerp(Quat q1, Quat q2, float t) {\n    float dot = q1.w*q2.w + q1.x*q2.x + q1.y*q2.y + q1.z*q2.z;\n    if (dot < 0.0f) { q2.w = -q2.w; q2.x = -q2.x; q2.y = -q2.y; q2.z = -q2.z; dot = -dot; }\n    if (dot > 0.9995f) return { q1.w + t*(q2.w-q1.w), q1.x + t*(q2.x-q1.x), q1.y + t*(q2.y-q1.y), q1.z + t*(q2.z-q1.z) };\n    float theta = acos(dot), sinTheta = sin(theta);\n    float w1 = sin((1.0f - t) * theta) / sinTheta, w2 = sin(t * theta) / sinTheta;\n    return { w1*q1.w + w2*q2.w, w1*q1.x + w2*q2.x, w1*q1.y + w2*q2.y, w1*q1.z + w2*q2.z };\n}",
     [{"input": "Q1, Q2, t=0.5", "expected": "Slerp result"}]),
    ("2D Ray-Plane Intersection", "Medium",
     "Find distance t along ray (O, D) to a 2D line defined by point P and normal N.",
     "O(0,0), D(0,1), Line at Y=5", "5.0", "t = (P - O) . N / (D . N).",
     "float RayPlaneIntersect(Vec3 o, Vec3 d, Vec3 p, Vec3 n) {\n    float denom = d.x*n.x + d.y*n.y + d.z*n.z;\n    if (fabs(denom) < 1e-6f) return -1.0f;\n    float numer = (p.x-o.x)*n.x + (p.y-o.y)*n.y + (p.z-o.z)*n.z;\n    return numer / denom;\n}",
     [{"input": "Ray(0,0,0)->(0,1,0), Plane Y=5", "expected": "5.0"}]),
    ("World to Local Transform Point", "Medium",
     "Transform a world space point P into the local space of an entity located at position Pos with rotation angle Theta.",
     "World(5, 5), Entity at (2, 2) angle=0", "(3, 3)", "Subtract entity position then apply inverse rotation matrix.",
     "Vec2 WorldToLocal(Vec2 worldP, Vec2 entityPos, float theta) {\n    float dx = worldP.x - entityPos.x, dy = worldP.y - entityPos.y;\n    float cosT = cos(-theta), sinT = sin(-theta);\n    return { dx * cosT - dy * sinT, dx * sinT + dy * cosT };\n}",
     [{"input": "World(5,5), Entity(2,2, 0rad)", "expected": "(3, 3)"}]),
    ("Bouncing Elastic Collision 1D", "Easy",
     "Calculate new velocities v1' and v2' for two masses m1 and m2 in an elastic collision.",
     "m1=1, v1=2, m2=1, v2=0", "v1'=0, v2'=2", "Momentum conservation: v1' = ((m1-m2)*v1 + 2*m2*v2)/(m1+m2).",
     "void ElasticCollision1D(float m1, float v1, float m2, float v2, float &outV1, float &outV2) {\n    outV1 = ((m1 - m2) * v1 + 2 * m2 * v2) / (m1 + m2);\n    outV2 = ((m2 - m1) * v2 + 2 * m1 * v1) / (m1 + m2);\n}",
     [{"input": "m1=1, v1=2, m2=1, v2=0", "expected": "v1'=0, v2'=2"}]),
    ("Compute Friction Deceleration", "Easy",
     "Given speed V, coefficient of friction mu, and time step dt, compute new speed after friction.",
     "V=10m/s, mu=0.5, dt=1s", "5.095 m/s", "Deceleration = mu * g; V_new = max(0, V - decel * dt).",
     "float ApplyFriction(float speed, float mu, float dt, float g = 9.81f) {\n    float newSpeed = speed - (mu * g * dt);\n    return newSpeed > 0 ? newSpeed : 0;\n}",
     [{"input": "v=10, mu=0.5, dt=1s", "expected": "5.095"}]),
    ("Centripetal Acceleration in Vehicle Turn", "Easy",
     "Calculate centripetal acceleration a = v^2 / r for a racing vehicle moving at velocity v around radius r.",
     "v=20m/s, r=50m", "8.0 m/s^2", "a = v * v / r.",
     "float CentripetalAccel(float v, float r) { return (v * v) / r; }",
     [{"input": "v=20, r=50", "expected": "8.0"}]),
    ("Barycentric Coordinates in Triangle", "Hard",
     "Calculate barycentric coordinates (u, v, w) of point P inside triangle (A, B, C) for UV texture interpolation.",
     "P at center of A, B, C", "u=0.33, v=0.33, w=0.33", "Solve linear system of sub-triangle area ratios.",
     "void Barycentric(Vec2 p, Vec2 a, Vec2 b, Vec2 c, float &u, float &v, float &w) {\n    Vec2 v0 = {b.x-a.x, b.y-a.y}, v1 = {c.x-a.x, c.y-a.y}, v2 = {p.x-a.x, p.y-a.y};\n    float d00 = v0.x*v0.x + v0.y*v0.y, d01 = v0.x*v1.x + v0.y*v1.y, d11 = v1.x*v1.x + v1.y*v1.y;\n    float d20 = v2.x*v0.x + v2.y*v0.y, d21 = v2.x*v1.x + v2.y*v1.y;\n    float denom = d00*d11 - d01*d01;\n    v = (d11*d20 - d01*d21) / denom;\n    w = (d00*d21 - d01*d20) / denom;\n    u = 1.0f - v - w;\n}",
     [{"input": "P at centroid", "expected": "(0.33, 0.33, 0.33)"}]),
    ("Clamping Field of View (FOV) Zoom", "Easy",
     "Clamp a camera's zoom FOV between minFOV (15 deg) and maxFOV (90 deg) when scroll wheel delta is applied.",
     "current=60, delta=-10", "50.0", "newFOV = clamp(current + delta, min, max).",
     "float AdjustFOV(float current, float delta, float minF = 15.0f, float maxF = 90.0f) {\n    float f = current + delta;\n    return f < minF ? minF : (f > maxF ? maxF : f);\n}",
     [{"input": "current=60, delta=-10", "expected": "50.0"}]),
    ("Euler to Direction Vector", "Medium",
     "Convert pitch and yaw Euler angles (in radians) into a normalized 3D forward direction vector.",
     "pitch=0, yaw=0", "(0, 0, 1)", "X = cos(pitch)*sin(yaw); Y = sin(pitch); Z = cos(pitch)*cos(yaw).",
     "Vec3 EulerToForward(float pitch, float yaw) {\n    return { cosf(pitch)*sinf(yaw), sinf(pitch), cosf(pitch)*cosf(yaw) };\n}",
     [{"input": "pitch=0, yaw=0", "expected": "(0, 0, 1)"}]),
    ("Smooth Damp (Spring-Damper Simulation)", "Hard",
     "Implement a critically damped spring-damper to smoothly interpolate position towards target without overshoot.",
     "curr=0, target=10, smoothTime=0.2", "Progress towards target", "Uses Taylor series approximation of damped harmonic oscillator.",
     "float SmoothDamp(float current, float target, float &velocity, float smoothTime, float dt) {\n    float omega = 2.0f / smoothTime;\n    float x = omega * dt;\n    float exp = 1.0f / (1.0f + x + 0.48f*x*x + 0.235f*x*x*x);\n    float change = current - target;\n    float temp = (velocity + omega * change) * dt;\n    velocity = (velocity - omega * temp) * exp;\n    return target + (change + temp) * exp;\n}",
     [{"input": "curr=0, target=10", "expected": "Smooth output"}]),
    ("Check Point Inside 2D Convex Polygon", "Medium",
     "Given n vertices of a convex polygon in counter-clockwise order, determine if point P lies inside.",
     "P(1,1), Box(0,0, 2,0, 2,2, 0,2)", "true", "Check if cross product of (V[i+1]-V[i]) x (P-V[i]) has positive Z for all edges.",
     "bool PointInConvexPoly(Vec2 p, const Vec2* poly, int n) {\n    for (int i = 0; i < n; i++) {\n        Vec2 a = poly[i], b = poly[(i+1)%n];\n        float cross = (b.x-a.x)*(p.y-a.y) - (b.y-a.y)*(p.x-a.x);\n        if (cross < 0) return false;\n    }\n    return true;\n}",
     [{"input": "P(1,1) inside unit square", "expected": "true"}]),
    ("OBB (Oriented Bounding Box) Separating Axis", "Hard",
     "Test if two 1D intervals [minA, maxA] and [minB, maxB] projected onto separating axis L overlap.",
     "A projected: [1, 5], B projected: [4, 8]", "true", "Overlap if minA <= maxB and maxA >= minB.",
     "bool IntervalsOverlap(float minA, float maxA, float minB, float maxB) { return maxA >= minB && minA <= maxB; }",
     [{"input": "[1,5] and [4,8]", "expected": "true"}]),
    ("Kinematic Equation Solver for Jump Height", "Easy",
     "Calculate required jump velocity to achieve desired peak jump height H under gravity g.",
     "H=3m, g=9.81m/s^2", "7.67 m/s", "v = sqrt(2 * g * H).",
     "float JumpVelocity(float height, float g = 9.81f) { return sqrt(2.0f * g * height); }",
     [{"input": "h=3, g=9.81", "expected": "7.67"}]),
]

for idx, item in enumerate(cat1_items):
    questions.append({
        "id": idx + 1,
        "title": item[0],
        "category": "Vector Math & Physics",
        "difficulty": item[1],
        "desc": item[2],
        "sampleInput": item[3],
        "sampleOutput": item[4],
        "hint": item[5],
        "starterCode": item[6],
        "testCases": item[7]
    })

# =========================================================================
# CATEGORY 2: UNITY C# GAMEPLAY SCRIPTING & ARCHITECTURE (Q26 - Q50)
# =========================================================================
cat2_topics = [
    ("Singleton Pattern in Unity C#", "Easy", "Implement a thread-safe generic Singleton for persistent MonoBehaviour managers."),
    ("Object Pool Enqueue/Dequeue Logic", "Medium", "Implement a generic Object Pool queue that reuses GameObject instances rather than destroying them."),
    ("Coroutine Timer Delay Mechanism", "Easy", "Create a C# stateful timer that yields execution across frames using IEnumerator."),
    ("Player Input Movement Smoothing", "Easy", "Smooth raw axis inputs using Vector3.SmoothDamp for responsive character movement."),
    ("Health Component with C# Action Event", "Easy", "Implement an observer-based Health system using Action<float, float> for HUD decoupling."),
    ("Inventory Slot Management System", "Medium", "Create an inventory class that adds items, handles stack limits (e.g. 64 max), and reports remaining overflow."),
    ("Custom State Machine (FSM) Controller", "Medium", "Implement an enum-driven Player State Machine (Idle, Run, Jump, Attack) with enter/exit callbacks."),
    ("Raycast Interaction Trigger", "Easy", "Cast a forward ray from camera to detect IInteractable interface implementations within 3 meters."),
    ("Sound FX Audio Pool Manager", "Medium", "Create an audio manager that dynamically allocates and reuses AudioSource components to prevent clipping."),
    ("Weapon Recoil Procedural Spring", "Medium", "Simulate weapon kickback and rotational recoil using spring damping mathematical formula."),
    ("Minimap Coordinate Mapper", "Easy", "Map 3D world coordinates (X, Z) into 2D UI Minimap pixel coordinates (U, V)."),
    ("Leaderboard High Score Sorter", "Easy", "Sort an array of player struct records (name, score) in descending order with quicksort."),
    ("Save Game JSON Serialization", "Medium", "Serialize player level, coins, and weapon ID into a formatted JSON string using JsonUtility."),
    ("Grid-Based Tile Coordinate Converter", "Easy", "Convert a continuous world position (x, y) to integer grid coordinates given grid cellSize."),
    ("Double Jump Cooldown Tracker", "Easy", "Track air jumps allowed per ground contact, resetting jump count when IsGrounded is confirmed."),
    ("Combo Streak Expiration Timer", "Easy", "Reset hit combo counter to 0 if no new hit occurs within 2.5 seconds."),
    ("Enemy Aggro Range SqrMagnitude Check", "Easy", "Compare sqrMagnitude against sqrRange to check player proximity without computing square roots."),
    ("Smooth Camera Follow with Deadzone", "Medium", "Move camera towards target only when target leaves a predefined rectangular deadzone."),
    ("Dynamic Floating Damage Text Spawner", "Easy", "Instantiate or pool a world-space damage text billboard and apply vertical float upward."),
    ("Custom Inspector Serialized Property Validator", "Medium", "Write a C# validation method ensuring health is strictly positive and speed > 0 in editor."),
    ("Stamina Depletion & Regeneration Loop", "Easy", "Drain stamina when sprinting; start regenerating after 1 second delay when stopped."),
    ("Radial Cooldown Fill Amount Calculation", "Easy", "Calculate ability cooldown fill ratio (0.0 to 1.0) based on Time.time and lastCastTime."),
    ("Spatial Sound Falloff Volume Calculator", "Easy", "Calculate 3D sound attenuation volume inversely proportional to distance clamp."),
    ("Platformer Wall Slide & Wall Jump Check", "Medium", "Detect wall contact via Raycast and calculate outward diagonal wall jump vector."),
    ("Loot Drop Table Probability Roller", "Medium", "Given weighted item chances (Common 70%, Rare 25%, Legendary 5%), roll a random item accurately.")
]

for idx, (title, diff, desc) in enumerate(cat2_topics):
    q_id = 26 + idx
    questions.append({
        "id": q_id,
        "title": title,
        "category": "Unity C# Gameplay",
        "difficulty": diff,
        "desc": desc,
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated result",
        "hint": "Follow standard Unity C# architectural patterns and avoid garbage collection in update loops.",
        "starterCode": f"// Question {q_id}: {title}\nusing UnityEngine;\n\npublic class Solution{q_id} {{\n    public void Execute() {{\n        // Implement logic here\n    }}\n}}",
        "testCases": [{"input": "test", "expected": "valid"}]
    })

# =========================================================================
# CATEGORY 3: UNREAL ENGINE C++, MEMORY & ACTORS (Q51 - Q75)
# =========================================================================
cat3_topics = [
    ("UObject Construction & Garbage Collection", "Medium", "Implement a UCLASS with UPROPERTY macros to allow Unreal reflection and GC tracking."),
    ("AActor Spawning via World Subsystem", "Medium", "Spawn an AActor deferred and initialize transform before finishing spawn."),
    ("Unreal Gameplay Ability System Attribute Set", "Hard", "Define an AttributeSet for Health, MaxHealth, and Mana using GAMEPLAYATTRIBUTE_PROPERTY_GETTER."),
    ("BlueprintCallable UFUNCTION Math Helper", "Easy", "Create a static BlueprintCallable C++ function calculating 3D distance between two FVectors."),
    ("Actor Component Ticking Optimization", "Easy", "Disable PrimaryActorTick.bCanEverTick for static decoration components to save CPU cycles."),
    ("TArray Filtering & Lambda Predicates", "Medium", "Filter a TArray<AEnemy*> to return only enemies within a specific cone of vision."),
    ("TMap Inventory Lookup with Fast Hashing", "Easy", "Store and query items in a TMap<FGuid, FInventoryItem> with O(1) average lookup."),
    ("Fast Delegates & Multicast Event Dispatchers", "Medium", "Declare a DECLARE_DYNAMIC_MULTICAST_DELEGATE_TwoParams for player level up notification."),
    ("LineTraceSingleByChannel Raycast in Unreal", "Easy", "Execute a single line trace by ECC_Visibility channel and extract FHitResult details."),
    ("FQuat Rotation Composition in Unreal C++", "Medium", "Combine two FRotator values via FQuat multiplication to avoid gimbal lock."),
    ("Custom Movement Component Velocity Override", "Hard", "Override UCharacterMovementComponent::PhysCustom to implement wall-running physics."),
    ("Async Asset Loading with FStreamableManager", "Hard", "Asynchronously load a soft object reference (TSoftObjectPtr<UStaticMesh>) without hitching."),
    ("Chaos Physics Collision Callback Binding", "Medium", "Bind OnComponentHit delegate to a UPrimitiveComponent for physical impacts."),
    ("Gameplay Tags Hierarchy Queries", "Easy", "Check if an FGameplayTagContainer matches tag 'Status.Debuff.Burning' using MatchesTag."),
    ("Subsystem Lifecycle Management", "Medium", "Implement a UGameInstanceSubsystem that initializes session data and persists across level loads."),
    ("Dynamic Material Instance Parameter Setting", "Easy", "Create a UMaterialInstanceDynamic at runtime and set ScalarParameter 'GlowIntensity'."),
    ("SweepMultiByChannel Piercing Bullet Trace", "Medium", "Use SweepMultiByChannel with a sphere shape to collect all enemies hit by a piercing projectile."),
    ("Fast Path String Formatting with FString::Printf", "Easy", "Format level name and checkpoint integer into an FString efficiently."),
    ("Circular Ring Buffer for Combat Log", "Medium", "Implement a fixed-size ring buffer storing the last 50 combat event structs without dynamic allocation."),
    ("Sound Cue Attenuation Parameter Modulation", "Easy", "Pass RTPC parameters to MetaSound or SoundCue from gameplay C++ logic."),
    ("Unreal Interface Implementation (BPI)", "Medium", "Implement a UInterface and execute PURE_VIRTUAL functions cleanly on target actors."),
    ("NavMesh Path Distance Calculation in C++", "Hard", "Query UNavigationSystemV1 to find actual path length along ground between two points."),
    ("Enhanced Input System Action Binding", "Medium", "Bind an FEnhancedInputComponent action value to a 2D axis movement function."),
    ("TimerManager Looping Callback Setup", "Easy", "Set a repeating timer with FTimerHandle to apply damage over time (poison effect)."),
    ("LOD Distance Screen Size Ratio Calculation", "Medium", "Calculate projected screen sphere radius ratio to determine appropriate mesh LOD index.")
]

for idx, (title, diff, desc) in enumerate(cat3_topics):
    q_id = 51 + idx
    questions.append({
        "id": q_id,
        "title": title,
        "category": "Unreal Engine C++",
        "difficulty": diff,
        "desc": desc,
        "sampleInput": "FVector / AActor references",
        "sampleOutput": "Computed result",
        "hint": "Use Unreal C++ types (FVector, FRotator, TArray) and proper UPROPERTY/UFUNCTION macros.",
        "starterCode": f"// Question {q_id}: {title}\n#include \"CoreMinimal.h\"\n\nvoid ExecuteProblem{q_id}() {{\n    // Unreal Engine C++ implementation\n}}",
        "testCases": [{"input": "test", "expected": "valid"}]
    })

# =========================================================================
# CATEGORY 4: AR/VR, SHADERS & MULTIPLAYER (Q76 - Q100)
# =========================================================================
cat4_topics = [
    ("AR Plane Area & Normal Calculation", "Medium", "Given detected polygon boundary points in AR, compute total planar surface area."),
    ("VR Controller Velocity Estimator for Throwing", "Medium", "Calculate angular and linear release velocity from the last 5 tracking frames when releasing a grabbed object."),
    ("Teleport Arc Parabolic Raycast Curve", "Medium", "Generate a list of 3D bezier or parabolic curve points for VR teleportation aiming."),
    ("Haptic Feedback Impulse Intensity Scaler", "Easy", "Scale vibration motor amplitude (0.0 to 1.0) and duration based on physical collision impulse."),
    ("HLSL Lambertian Diffuse Lighting Calculation", "Easy", "Compute dot product of surface normal N and light direction L, clamped to [0, 1]."),
    ("HLSL Blinn-Phong Specular Highlight", "Medium", "Calculate specular highlight using halfway vector H between light L and view vector V to power specularPower."),
    ("Fresnel Effect Power Equation", "Easy", "Compute rim glow intensity using Fresnel approximation: F = (1 - max(0, N . V))^power."),
    ("Vertex Extrusion Outline Shader Math", "Medium", "Extrude vertices along their outward normal by outlineWidth in vertex shader stage."),
    ("Texture UV Tiling and Offset Transformation", "Easy", "Transform UV coordinates (u, v) given tiling (tX, tY) and animated time offset (oX, oY)."),
    ("Screen Space Depth Buffer Linearization", "Hard", "Convert non-linear Z-buffer depth value into linear eye-depth distance in world units."),
    ("Spatial Audio Stereo Panning by Ear Vector", "Medium", "Compute left and right audio pan gain based on angle between listener head forward and emitter position."),
    ("Network Delta Compression for Position", "Medium", "Compress a 3D position into a 16-bit integer relative to baseline reference coordinates."),
    ("Server Timestamp Ping RTT Smoother", "Easy", "Calculate Exponential Moving Average (EMA) of Round Trip Time (RTT) across network packets."),
    ("Dead Reckoning Extrapolation Algorithm", "Medium", "Estimate current remote player position given last known pos, velocity, and elapsed network latency."),
    ("Client-Side Prediction Replay Buffer", "Hard", "Store past unacknowledged client inputs in a circular buffer and replay upon server reconciliation tick."),
    ("AR Light Estimation Color Temperature Correction", "Easy", "Adjust 3D directional light color temperature and intensity from AR camera environmental probe."),
    ("VR Foveated Rendering Eccentricity Mask", "Hard", "Compute radial fragment discard or resolution drop-off based on distance from eye gaze center."),
    ("AABB Ray Box Slab Method Intersection", "Medium", "Implement the Kay-Kajiya slab method to test if a ray intersects an axis-aligned box."),
    ("Stereoscopic IPD Eye Separation Matrix", "Medium", "Calculate left and right eye view matrices separated along camera right vector by Interpupillary Distance (IPD)."),
    ("Dissolve Edge Gradient Glow Generator", "Medium", "Generate gradient ramp around noise dissolve cutoff edge using smoothstep function."),
    ("Billboard Camera Facing Quad Rotation", "Easy", "Calculate rotation quaternion to make a 2D particle quad face directly towards camera eye."),
    ("Frustum Culling Sphere Test", "Medium", "Test if a bounding sphere (center, radius) is inside or outside the 6 clipping planes of a camera frustum."),
    ("Dynamic Occlusion Query Thresholding", "Medium", "Determine if an actor should be rendered based on number of visible pixel fragments returned by GPU query."),
    ("AR Face Mesh Landmark Distance Estimator", "Medium", "Calculate distance between eye landmarks to estimate player blink or mouth open gesture."),
    ("Multiplayer Snapshot Interpolation Queue", "Hard", "Interpolate between two network snapshot states with a render delay buffer (100ms) to hide jitter.")
]

for idx, (title, diff, desc) in enumerate(cat4_topics):
    q_id = 76 + idx
    questions.append({
        "id": q_id,
        "title": title,
        "category": "AR/VR & Shaders",
        "difficulty": diff,
        "desc": desc,
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated value",
        "hint": "Consider performance constraints, 90 FPS VR budgets, and shader vector math.",
        "starterCode": f"// Question {q_id}: {title}\nvoid SolveProblem{q_id}() {{\n    // Implementation\n}}",
        "testCases": [{"input": "test", "expected": "valid"}]
    })

# Write game-dev-coding-questions-data.js
coding_js = "const gameDevCodingQuestions = " + json.dumps(questions, indent=4) + ";\n"
with open(os.path.join(target_dir, "game-dev-coding-questions-data.js"), "w", encoding="utf-8") as f:
    f.write(coding_js)
print(f"Wrote game-dev-coding-questions-data.js with {len(questions)} questions.")
