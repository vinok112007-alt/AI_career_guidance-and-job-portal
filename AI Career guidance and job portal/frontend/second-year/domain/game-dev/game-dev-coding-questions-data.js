const gameDevCodingQuestions = [
    {
        "id": 1,
        "title": "Calculate 3D Vector Magnitude",
        "category": "Vector Math & Physics",
        "difficulty": "Easy",
        "desc": "Given a 3D vector (x, y, z), write a function to calculate its Euclidean magnitude (length).",
        "sampleInput": "x=3, y=4, z=0",
        "sampleOutput": "5.0",
        "hint": "Magnitude is sqrt(x*x + y*y + z*z).",
        "starterCode": "float Vector3Magnitude(float x, float y, float z) {\n    // Return Euclidean length\n    return sqrt(x * x + y * y + z * z);\n}",
        "testCases": [
            {
                "input": "3, 4, 0",
                "expected": "5.0"
            },
            {
                "input": "1, 2, 2",
                "expected": "3.0"
            }
        ]
    },
    {
        "id": 2,
        "title": "Vector3 Dot Product",
        "category": "Vector Math & Physics",
        "difficulty": "Easy",
        "desc": "Calculate the dot product of two 3D vectors A(x1, y1, z1) and B(x2, y2, z2). If dot product is 0, they are perpendicular.",
        "sampleInput": "A(1,0,0), B(0,1,0)",
        "sampleOutput": "0.0",
        "hint": "Dot product is x1*x2 + y1*y2 + z1*z2.",
        "starterCode": "float DotProduct(float x1, float y1, float z1, float x2, float y2, float z2) {\n    return x1 * x2 + y1 * y2 + z1 * z2;\n}",
        "testCases": [
            {
                "input": "1, 0, 0, 0, 1, 0",
                "expected": "0.0"
            },
            {
                "input": "2, 3, 4, 1, 2, 3",
                "expected": "20.0"
            }
        ]
    },
    {
        "id": 3,
        "title": "Vector3 Cross Product",
        "category": "Vector Math & Physics",
        "difficulty": "Medium",
        "desc": "Compute the cross product vector C = A x B of two 3D vectors to find the perpendicular normal vector.",
        "sampleInput": "A(1,0,0), B(0,1,0)",
        "sampleOutput": "(0, 0, 1)",
        "hint": "Cx = y1*z2 - z1*y2; Cy = z1*x2 - x1*z2; Cz = x1*y2 - y1*x2.",
        "starterCode": "struct Vec3 { float x, y, z; };\nVec3 CrossProduct(Vec3 a, Vec3 b) {\n    return { a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x };\n}",
        "testCases": [
            {
                "input": "(1,0,0) x (0,1,0)",
                "expected": "(0, 0, 1)"
            }
        ]
    },
    {
        "id": 4,
        "title": "Vector Normalization (Unit Vector)",
        "category": "Vector Math & Physics",
        "difficulty": "Easy",
        "desc": "Normalize a 3D vector to have a magnitude of 1.0 while preserving its direction. Handle zero-length vectors safely.",
        "sampleInput": "(0, 5, 0)",
        "sampleOutput": "(0, 1, 0)",
        "hint": "Divide each component by magnitude if magnitude > 0.",
        "starterCode": "Vec3 Normalize(Vec3 v) {\n    float mag = sqrt(v.x*v.x + v.y*v.y + v.z*v.z);\n    if (mag > 0.0001f) return { v.x/mag, v.y/mag, v.z/mag };\n    return { 0, 0, 0 };\n}",
        "testCases": [
            {
                "input": "(0, 5, 0)",
                "expected": "(0, 1, 0)"
            }
        ]
    },
    {
        "id": 5,
        "title": "Linear Interpolation (Lerp)",
        "category": "Vector Math & Physics",
        "difficulty": "Easy",
        "desc": "Interpolate smoothly between scalar value a and b with factor t in range [0, 1]. Clamp t between 0 and 1.",
        "sampleInput": "a=0, b=100, t=0.5",
        "sampleOutput": "50.0",
        "hint": "Lerp formula: a + (b - a) * clamp01(t).",
        "starterCode": "float Lerp(float a, float b, float t) {\n    t = fmaxf(0.0f, fminf(1.0f, t));\n    return a + (b - a) * t;\n}",
        "testCases": [
            {
                "input": "0, 100, 0.5",
                "expected": "50.0"
            },
            {
                "input": "10, 20, 1.5",
                "expected": "20.0"
            }
        ]
    },
    {
        "id": 6,
        "title": "2D Axis-Aligned Bounding Box (AABB) Collision",
        "category": "Vector Math & Physics",
        "difficulty": "Easy",
        "desc": "Determine whether two 2D bounding boxes overlap given (minX, minY, maxX, maxY) for box A and B.",
        "sampleInput": "A(0,0, 4,4), B(3,3, 7,7)",
        "sampleOutput": "true",
        "hint": "Overlap occurs if A.min <= B.max and A.max >= B.min on both axes.",
        "starterCode": "bool CheckAABBOverlap(float minAX, float minAY, float maxAX, float maxAY, float minBX, float minBY, float maxBX, float maxBY) {\n    return (maxAX >= minBX && minAX <= maxBX) && (maxAY >= minBY && minAY <= maxBY);\n}",
        "testCases": [
            {
                "input": "A(0,0,4,4), B(3,3,7,7)",
                "expected": "true"
            },
            {
                "input": "A(0,0,2,2), B(5,5,7,7)",
                "expected": "false"
            }
        ]
    },
    {
        "id": 7,
        "title": "3D Sphere-Sphere Intersection",
        "category": "Vector Math & Physics",
        "difficulty": "Easy",
        "desc": "Check if two spheres with centers C1, C2 and radii R1, R2 are colliding in 3D space.",
        "sampleInput": "C1(0,0,0) R1=2, C2(3,0,0) R2=2",
        "sampleOutput": "true",
        "hint": "Distance between centers squared <= (R1 + R2) squared.",
        "starterCode": "bool SphereSphereCollision(Vec3 c1, float r1, Vec3 c2, float r2) {\n    float dx = c1.x - c2.x, dy = c1.y - c2.y, dz = c1.z - c2.z;\n    float distSq = dx*dx + dy*dy + dz*dz;\n    float radSum = r1 + r2;\n    return distSq <= (radSum * radSum);\n}",
        "testCases": [
            {
                "input": "C1(0,0,0, r=2), C2(3,0,0, r=2)",
                "expected": "true"
            },
            {
                "input": "C1(0,0,0, r=1), C2(5,0,0, r=1)",
                "expected": "false"
            }
        ]
    },
    {
        "id": 8,
        "title": "Angle Between Two Vectors",
        "category": "Vector Math & Physics",
        "difficulty": "Medium",
        "desc": "Find the angle in degrees between two 3D vectors using dot product and arccos.",
        "sampleInput": "A(1,0,0), B(0,1,0)",
        "sampleOutput": "90.0",
        "hint": "cos(theta) = (A . B) / (|A| * |B|). Angle = acos(clamp(cos, -1, 1)) * (180 / PI).",
        "starterCode": "float AngleBetween(Vec3 a, Vec3 b) {\n    float dot = a.x*b.x + a.y*b.y + a.z*b.z;\n    float lenA = sqrt(a.x*a.x + a.y*a.y + a.z*a.z);\n    float lenB = sqrt(b.x*b.x + b.y*b.y + b.z*b.z);\n    float cosTheta = dot / (lenA * lenB);\n    return acos(fmaxf(-1.0f, fminf(1.0f, cosTheta))) * 57.29578f;\n}",
        "testCases": [
            {
                "input": "(1,0,0) and (0,1,0)",
                "expected": "90.0"
            }
        ]
    },
    {
        "id": 9,
        "title": "Reflect Vector off Surface Normal",
        "category": "Vector Math & Physics",
        "difficulty": "Medium",
        "desc": "Calculate the reflection vector R of an incoming velocity vector V bouncing off a surface with unit normal N.",
        "sampleInput": "V(1,-1,0), N(0,1,0)",
        "sampleOutput": "(1, 1, 0)",
        "hint": "Reflection formula: R = V - 2 * (V . N) * N.",
        "starterCode": "Vec3 Reflect(Vec3 v, Vec3 n) {\n    float dot = v.x*n.x + v.y*n.y + v.z*n.z;\n    return { v.x - 2.0f * dot * n.x, v.y - 2.0f * dot * n.y, v.z - 2.0f * dot * n.z };\n}",
        "testCases": [
            {
                "input": "V(1,-1,0), N(0,1,0)",
                "expected": "(1, 1, 0)"
            }
        ]
    },
    {
        "id": 10,
        "title": "Ray-Sphere Intersection",
        "category": "Vector Math & Physics",
        "difficulty": "Hard",
        "desc": "Implement ray-sphere intersection testing. Given ray origin O, unit direction D, sphere center C, and radius R, find distance t to nearest hit.",
        "sampleInput": "O(0,0,-5), D(0,0,1), Sphere(0,0,0, r=2)",
        "sampleOutput": "3.0",
        "hint": "Solve quadratic equation for ray equation P = O + tD with sphere equation (P - C)^2 = R^2.",
        "starterCode": "float RaySphereIntersect(Vec3 o, Vec3 d, Vec3 c, float r) {\n    Vec3 oc = { o.x - c.x, o.y - c.y, o.z - c.z };\n    float b = 2.0f * (oc.x*d.x + oc.y*d.y + oc.z*d.z);\n    float cTerm = (oc.x*oc.x + oc.y*oc.y + oc.z*oc.z) - r * r;\n    float disc = b*b - 4.0f*cTerm;\n    if (disc < 0) return -1.0f;\n    float t = (-b - sqrt(disc)) / 2.0f;\n    return t >= 0 ? t : (-b + sqrt(disc)) / 2.0f;\n}",
        "testCases": [
            {
                "input": "Ray(0,0,-5)->(0,0,1), Sphere(0,0,0, r=2)",
                "expected": "3.0"
            }
        ]
    },
    {
        "id": 11,
        "title": "Projectile Trajectory Position",
        "category": "Vector Math & Physics",
        "difficulty": "Easy",
        "desc": "Calculate projectile position at time t given initial velocity V0, launch angle, and gravity g.",
        "sampleInput": "V0=20m/s, angle=45deg, t=1s",
        "sampleOutput": "X=14.14, Y=9.24",
        "hint": "X = V0 * cos(a) * t; Y = V0 * sin(a) * t - 0.5 * g * t^2.",
        "starterCode": "Vec2 ProjectilePos(float v0, float angleRad, float t, float g = 9.81f) {\n    return { v0 * cos(angleRad) * t, v0 * sin(angleRad) * t - 0.5f * g * t * t };\n}",
        "testCases": [
            {
                "input": "v0=20, a=0.785rad, t=1s",
                "expected": "(14.14, 9.24)"
            }
        ]
    },
    {
        "id": 12,
        "title": "Quaternion Conjugate & Inverse",
        "category": "Vector Math & Physics",
        "difficulty": "Medium",
        "desc": "Compute the conjugate of a normalized unit quaternion Q(w, x, y, z), which equals its inverse rotation.",
        "sampleInput": "Q(0.707, 0, 0.707, 0)",
        "sampleOutput": "Q(0.707, 0, -0.707, 0)",
        "hint": "Conjugate negates vector part: (w, -x, -y, -z).",
        "starterCode": "struct Quat { float w, x, y, z; };\nQuat Conjugate(Quat q) { return { q.w, -q.x, -q.y, -q.z }; }",
        "testCases": [
            {
                "input": "(0.707, 0, 0.707, 0)",
                "expected": "(0.707, 0, -0.707, 0)"
            }
        ]
    },
    {
        "id": 13,
        "title": "Slerp (Spherical Linear Interpolation)",
        "category": "Vector Math & Physics",
        "difficulty": "Hard",
        "desc": "Implement Spherical Linear Interpolation between two unit quaternions Q1 and Q2 with weight t in [0, 1].",
        "sampleInput": "Q1, Q2, t=0.5",
        "sampleOutput": "Midpoint rotation",
        "hint": "Compute angle between quaternions via dot product, then use sin(theta) weighting.",
        "starterCode": "Quat Slerp(Quat q1, Quat q2, float t) {\n    float dot = q1.w*q2.w + q1.x*q2.x + q1.y*q2.y + q1.z*q2.z;\n    if (dot < 0.0f) { q2.w = -q2.w; q2.x = -q2.x; q2.y = -q2.y; q2.z = -q2.z; dot = -dot; }\n    if (dot > 0.9995f) return { q1.w + t*(q2.w-q1.w), q1.x + t*(q2.x-q1.x), q1.y + t*(q2.y-q1.y), q1.z + t*(q2.z-q1.z) };\n    float theta = acos(dot), sinTheta = sin(theta);\n    float w1 = sin((1.0f - t) * theta) / sinTheta, w2 = sin(t * theta) / sinTheta;\n    return { w1*q1.w + w2*q2.w, w1*q1.x + w2*q2.x, w1*q1.y + w2*q2.y, w1*q1.z + w2*q2.z };\n}",
        "testCases": [
            {
                "input": "Q1, Q2, t=0.5",
                "expected": "Slerp result"
            }
        ]
    },
    {
        "id": 14,
        "title": "2D Ray-Plane Intersection",
        "category": "Vector Math & Physics",
        "difficulty": "Medium",
        "desc": "Find distance t along ray (O, D) to a 2D line defined by point P and normal N.",
        "sampleInput": "O(0,0), D(0,1), Line at Y=5",
        "sampleOutput": "5.0",
        "hint": "t = (P - O) . N / (D . N).",
        "starterCode": "float RayPlaneIntersect(Vec3 o, Vec3 d, Vec3 p, Vec3 n) {\n    float denom = d.x*n.x + d.y*n.y + d.z*n.z;\n    if (fabs(denom) < 1e-6f) return -1.0f;\n    float numer = (p.x-o.x)*n.x + (p.y-o.y)*n.y + (p.z-o.z)*n.z;\n    return numer / denom;\n}",
        "testCases": [
            {
                "input": "Ray(0,0,0)->(0,1,0), Plane Y=5",
                "expected": "5.0"
            }
        ]
    },
    {
        "id": 15,
        "title": "World to Local Transform Point",
        "category": "Vector Math & Physics",
        "difficulty": "Medium",
        "desc": "Transform a world space point P into the local space of an entity located at position Pos with rotation angle Theta.",
        "sampleInput": "World(5, 5), Entity at (2, 2) angle=0",
        "sampleOutput": "(3, 3)",
        "hint": "Subtract entity position then apply inverse rotation matrix.",
        "starterCode": "Vec2 WorldToLocal(Vec2 worldP, Vec2 entityPos, float theta) {\n    float dx = worldP.x - entityPos.x, dy = worldP.y - entityPos.y;\n    float cosT = cos(-theta), sinT = sin(-theta);\n    return { dx * cosT - dy * sinT, dx * sinT + dy * cosT };\n}",
        "testCases": [
            {
                "input": "World(5,5), Entity(2,2, 0rad)",
                "expected": "(3, 3)"
            }
        ]
    },
    {
        "id": 16,
        "title": "Bouncing Elastic Collision 1D",
        "category": "Vector Math & Physics",
        "difficulty": "Easy",
        "desc": "Calculate new velocities v1' and v2' for two masses m1 and m2 in an elastic collision.",
        "sampleInput": "m1=1, v1=2, m2=1, v2=0",
        "sampleOutput": "v1'=0, v2'=2",
        "hint": "Momentum conservation: v1' = ((m1-m2)*v1 + 2*m2*v2)/(m1+m2).",
        "starterCode": "void ElasticCollision1D(float m1, float v1, float m2, float v2, float &outV1, float &outV2) {\n    outV1 = ((m1 - m2) * v1 + 2 * m2 * v2) / (m1 + m2);\n    outV2 = ((m2 - m1) * v2 + 2 * m1 * v1) / (m1 + m2);\n}",
        "testCases": [
            {
                "input": "m1=1, v1=2, m2=1, v2=0",
                "expected": "v1'=0, v2'=2"
            }
        ]
    },
    {
        "id": 17,
        "title": "Compute Friction Deceleration",
        "category": "Vector Math & Physics",
        "difficulty": "Easy",
        "desc": "Given speed V, coefficient of friction mu, and time step dt, compute new speed after friction.",
        "sampleInput": "V=10m/s, mu=0.5, dt=1s",
        "sampleOutput": "5.095 m/s",
        "hint": "Deceleration = mu * g; V_new = max(0, V - decel * dt).",
        "starterCode": "float ApplyFriction(float speed, float mu, float dt, float g = 9.81f) {\n    float newSpeed = speed - (mu * g * dt);\n    return newSpeed > 0 ? newSpeed : 0;\n}",
        "testCases": [
            {
                "input": "v=10, mu=0.5, dt=1s",
                "expected": "5.095"
            }
        ]
    },
    {
        "id": 18,
        "title": "Centripetal Acceleration in Vehicle Turn",
        "category": "Vector Math & Physics",
        "difficulty": "Easy",
        "desc": "Calculate centripetal acceleration a = v^2 / r for a racing vehicle moving at velocity v around radius r.",
        "sampleInput": "v=20m/s, r=50m",
        "sampleOutput": "8.0 m/s^2",
        "hint": "a = v * v / r.",
        "starterCode": "float CentripetalAccel(float v, float r) { return (v * v) / r; }",
        "testCases": [
            {
                "input": "v=20, r=50",
                "expected": "8.0"
            }
        ]
    },
    {
        "id": 19,
        "title": "Barycentric Coordinates in Triangle",
        "category": "Vector Math & Physics",
        "difficulty": "Hard",
        "desc": "Calculate barycentric coordinates (u, v, w) of point P inside triangle (A, B, C) for UV texture interpolation.",
        "sampleInput": "P at center of A, B, C",
        "sampleOutput": "u=0.33, v=0.33, w=0.33",
        "hint": "Solve linear system of sub-triangle area ratios.",
        "starterCode": "void Barycentric(Vec2 p, Vec2 a, Vec2 b, Vec2 c, float &u, float &v, float &w) {\n    Vec2 v0 = {b.x-a.x, b.y-a.y}, v1 = {c.x-a.x, c.y-a.y}, v2 = {p.x-a.x, p.y-a.y};\n    float d00 = v0.x*v0.x + v0.y*v0.y, d01 = v0.x*v1.x + v0.y*v1.y, d11 = v1.x*v1.x + v1.y*v1.y;\n    float d20 = v2.x*v0.x + v2.y*v0.y, d21 = v2.x*v1.x + v2.y*v1.y;\n    float denom = d00*d11 - d01*d01;\n    v = (d11*d20 - d01*d21) / denom;\n    w = (d00*d21 - d01*d20) / denom;\n    u = 1.0f - v - w;\n}",
        "testCases": [
            {
                "input": "P at centroid",
                "expected": "(0.33, 0.33, 0.33)"
            }
        ]
    },
    {
        "id": 20,
        "title": "Clamping Field of View (FOV) Zoom",
        "category": "Vector Math & Physics",
        "difficulty": "Easy",
        "desc": "Clamp a camera's zoom FOV between minFOV (15 deg) and maxFOV (90 deg) when scroll wheel delta is applied.",
        "sampleInput": "current=60, delta=-10",
        "sampleOutput": "50.0",
        "hint": "newFOV = clamp(current + delta, min, max).",
        "starterCode": "float AdjustFOV(float current, float delta, float minF = 15.0f, float maxF = 90.0f) {\n    float f = current + delta;\n    return f < minF ? minF : (f > maxF ? maxF : f);\n}",
        "testCases": [
            {
                "input": "current=60, delta=-10",
                "expected": "50.0"
            }
        ]
    },
    {
        "id": 21,
        "title": "Euler to Direction Vector",
        "category": "Vector Math & Physics",
        "difficulty": "Medium",
        "desc": "Convert pitch and yaw Euler angles (in radians) into a normalized 3D forward direction vector.",
        "sampleInput": "pitch=0, yaw=0",
        "sampleOutput": "(0, 0, 1)",
        "hint": "X = cos(pitch)*sin(yaw); Y = sin(pitch); Z = cos(pitch)*cos(yaw).",
        "starterCode": "Vec3 EulerToForward(float pitch, float yaw) {\n    return { cosf(pitch)*sinf(yaw), sinf(pitch), cosf(pitch)*cosf(yaw) };\n}",
        "testCases": [
            {
                "input": "pitch=0, yaw=0",
                "expected": "(0, 0, 1)"
            }
        ]
    },
    {
        "id": 22,
        "title": "Smooth Damp (Spring-Damper Simulation)",
        "category": "Vector Math & Physics",
        "difficulty": "Hard",
        "desc": "Implement a critically damped spring-damper to smoothly interpolate position towards target without overshoot.",
        "sampleInput": "curr=0, target=10, smoothTime=0.2",
        "sampleOutput": "Progress towards target",
        "hint": "Uses Taylor series approximation of damped harmonic oscillator.",
        "starterCode": "float SmoothDamp(float current, float target, float &velocity, float smoothTime, float dt) {\n    float omega = 2.0f / smoothTime;\n    float x = omega * dt;\n    float exp = 1.0f / (1.0f + x + 0.48f*x*x + 0.235f*x*x*x);\n    float change = current - target;\n    float temp = (velocity + omega * change) * dt;\n    velocity = (velocity - omega * temp) * exp;\n    return target + (change + temp) * exp;\n}",
        "testCases": [
            {
                "input": "curr=0, target=10",
                "expected": "Smooth output"
            }
        ]
    },
    {
        "id": 23,
        "title": "Check Point Inside 2D Convex Polygon",
        "category": "Vector Math & Physics",
        "difficulty": "Medium",
        "desc": "Given n vertices of a convex polygon in counter-clockwise order, determine if point P lies inside.",
        "sampleInput": "P(1,1), Box(0,0, 2,0, 2,2, 0,2)",
        "sampleOutput": "true",
        "hint": "Check if cross product of (V[i+1]-V[i]) x (P-V[i]) has positive Z for all edges.",
        "starterCode": "bool PointInConvexPoly(Vec2 p, const Vec2* poly, int n) {\n    for (int i = 0; i < n; i++) {\n        Vec2 a = poly[i], b = poly[(i+1)%n];\n        float cross = (b.x-a.x)*(p.y-a.y) - (b.y-a.y)*(p.x-a.x);\n        if (cross < 0) return false;\n    }\n    return true;\n}",
        "testCases": [
            {
                "input": "P(1,1) inside unit square",
                "expected": "true"
            }
        ]
    },
    {
        "id": 24,
        "title": "OBB (Oriented Bounding Box) Separating Axis",
        "category": "Vector Math & Physics",
        "difficulty": "Hard",
        "desc": "Test if two 1D intervals [minA, maxA] and [minB, maxB] projected onto separating axis L overlap.",
        "sampleInput": "A projected: [1, 5], B projected: [4, 8]",
        "sampleOutput": "true",
        "hint": "Overlap if minA <= maxB and maxA >= minB.",
        "starterCode": "bool IntervalsOverlap(float minA, float maxA, float minB, float maxB) { return maxA >= minB && minA <= maxB; }",
        "testCases": [
            {
                "input": "[1,5] and [4,8]",
                "expected": "true"
            }
        ]
    },
    {
        "id": 25,
        "title": "Kinematic Equation Solver for Jump Height",
        "category": "Vector Math & Physics",
        "difficulty": "Easy",
        "desc": "Calculate required jump velocity to achieve desired peak jump height H under gravity g.",
        "sampleInput": "H=3m, g=9.81m/s^2",
        "sampleOutput": "7.67 m/s",
        "hint": "v = sqrt(2 * g * H).",
        "starterCode": "float JumpVelocity(float height, float g = 9.81f) { return sqrt(2.0f * g * height); }",
        "testCases": [
            {
                "input": "h=3, g=9.81",
                "expected": "7.67"
            }
        ]
    },
    {
        "id": 26,
        "title": "Singleton Pattern in Unity C#",
        "category": "Unity C# Gameplay",
        "difficulty": "Easy",
        "desc": "Implement a thread-safe generic Singleton for persistent MonoBehaviour managers.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated result",
        "hint": "Follow standard Unity C# architectural patterns and avoid garbage collection in update loops.",
        "starterCode": "// Question 26: Singleton Pattern in Unity C#\nusing UnityEngine;\n\npublic class Solution26 {\n    public void Execute() {\n        // Implement logic here\n    }\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 27,
        "title": "Object Pool Enqueue/Dequeue Logic",
        "category": "Unity C# Gameplay",
        "difficulty": "Medium",
        "desc": "Implement a generic Object Pool queue that reuses GameObject instances rather than destroying them.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated result",
        "hint": "Follow standard Unity C# architectural patterns and avoid garbage collection in update loops.",
        "starterCode": "// Question 27: Object Pool Enqueue/Dequeue Logic\nusing UnityEngine;\n\npublic class Solution27 {\n    public void Execute() {\n        // Implement logic here\n    }\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 28,
        "title": "Coroutine Timer Delay Mechanism",
        "category": "Unity C# Gameplay",
        "difficulty": "Easy",
        "desc": "Create a C# stateful timer that yields execution across frames using IEnumerator.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated result",
        "hint": "Follow standard Unity C# architectural patterns and avoid garbage collection in update loops.",
        "starterCode": "// Question 28: Coroutine Timer Delay Mechanism\nusing UnityEngine;\n\npublic class Solution28 {\n    public void Execute() {\n        // Implement logic here\n    }\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 29,
        "title": "Player Input Movement Smoothing",
        "category": "Unity C# Gameplay",
        "difficulty": "Easy",
        "desc": "Smooth raw axis inputs using Vector3.SmoothDamp for responsive character movement.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated result",
        "hint": "Follow standard Unity C# architectural patterns and avoid garbage collection in update loops.",
        "starterCode": "// Question 29: Player Input Movement Smoothing\nusing UnityEngine;\n\npublic class Solution29 {\n    public void Execute() {\n        // Implement logic here\n    }\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 30,
        "title": "Health Component with C# Action Event",
        "category": "Unity C# Gameplay",
        "difficulty": "Easy",
        "desc": "Implement an observer-based Health system using Action<float, float> for HUD decoupling.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated result",
        "hint": "Follow standard Unity C# architectural patterns and avoid garbage collection in update loops.",
        "starterCode": "// Question 30: Health Component with C# Action Event\nusing UnityEngine;\n\npublic class Solution30 {\n    public void Execute() {\n        // Implement logic here\n    }\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 31,
        "title": "Inventory Slot Management System",
        "category": "Unity C# Gameplay",
        "difficulty": "Medium",
        "desc": "Create an inventory class that adds items, handles stack limits (e.g. 64 max), and reports remaining overflow.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated result",
        "hint": "Follow standard Unity C# architectural patterns and avoid garbage collection in update loops.",
        "starterCode": "// Question 31: Inventory Slot Management System\nusing UnityEngine;\n\npublic class Solution31 {\n    public void Execute() {\n        // Implement logic here\n    }\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 32,
        "title": "Custom State Machine (FSM) Controller",
        "category": "Unity C# Gameplay",
        "difficulty": "Medium",
        "desc": "Implement an enum-driven Player State Machine (Idle, Run, Jump, Attack) with enter/exit callbacks.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated result",
        "hint": "Follow standard Unity C# architectural patterns and avoid garbage collection in update loops.",
        "starterCode": "// Question 32: Custom State Machine (FSM) Controller\nusing UnityEngine;\n\npublic class Solution32 {\n    public void Execute() {\n        // Implement logic here\n    }\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 33,
        "title": "Raycast Interaction Trigger",
        "category": "Unity C# Gameplay",
        "difficulty": "Easy",
        "desc": "Cast a forward ray from camera to detect IInteractable interface implementations within 3 meters.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated result",
        "hint": "Follow standard Unity C# architectural patterns and avoid garbage collection in update loops.",
        "starterCode": "// Question 33: Raycast Interaction Trigger\nusing UnityEngine;\n\npublic class Solution33 {\n    public void Execute() {\n        // Implement logic here\n    }\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 34,
        "title": "Sound FX Audio Pool Manager",
        "category": "Unity C# Gameplay",
        "difficulty": "Medium",
        "desc": "Create an audio manager that dynamically allocates and reuses AudioSource components to prevent clipping.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated result",
        "hint": "Follow standard Unity C# architectural patterns and avoid garbage collection in update loops.",
        "starterCode": "// Question 34: Sound FX Audio Pool Manager\nusing UnityEngine;\n\npublic class Solution34 {\n    public void Execute() {\n        // Implement logic here\n    }\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 35,
        "title": "Weapon Recoil Procedural Spring",
        "category": "Unity C# Gameplay",
        "difficulty": "Medium",
        "desc": "Simulate weapon kickback and rotational recoil using spring damping mathematical formula.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated result",
        "hint": "Follow standard Unity C# architectural patterns and avoid garbage collection in update loops.",
        "starterCode": "// Question 35: Weapon Recoil Procedural Spring\nusing UnityEngine;\n\npublic class Solution35 {\n    public void Execute() {\n        // Implement logic here\n    }\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 36,
        "title": "Minimap Coordinate Mapper",
        "category": "Unity C# Gameplay",
        "difficulty": "Easy",
        "desc": "Map 3D world coordinates (X, Z) into 2D UI Minimap pixel coordinates (U, V).",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated result",
        "hint": "Follow standard Unity C# architectural patterns and avoid garbage collection in update loops.",
        "starterCode": "// Question 36: Minimap Coordinate Mapper\nusing UnityEngine;\n\npublic class Solution36 {\n    public void Execute() {\n        // Implement logic here\n    }\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 37,
        "title": "Leaderboard High Score Sorter",
        "category": "Unity C# Gameplay",
        "difficulty": "Easy",
        "desc": "Sort an array of player struct records (name, score) in descending order with quicksort.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated result",
        "hint": "Follow standard Unity C# architectural patterns and avoid garbage collection in update loops.",
        "starterCode": "// Question 37: Leaderboard High Score Sorter\nusing UnityEngine;\n\npublic class Solution37 {\n    public void Execute() {\n        // Implement logic here\n    }\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 38,
        "title": "Save Game JSON Serialization",
        "category": "Unity C# Gameplay",
        "difficulty": "Medium",
        "desc": "Serialize player level, coins, and weapon ID into a formatted JSON string using JsonUtility.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated result",
        "hint": "Follow standard Unity C# architectural patterns and avoid garbage collection in update loops.",
        "starterCode": "// Question 38: Save Game JSON Serialization\nusing UnityEngine;\n\npublic class Solution38 {\n    public void Execute() {\n        // Implement logic here\n    }\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 39,
        "title": "Grid-Based Tile Coordinate Converter",
        "category": "Unity C# Gameplay",
        "difficulty": "Easy",
        "desc": "Convert a continuous world position (x, y) to integer grid coordinates given grid cellSize.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated result",
        "hint": "Follow standard Unity C# architectural patterns and avoid garbage collection in update loops.",
        "starterCode": "// Question 39: Grid-Based Tile Coordinate Converter\nusing UnityEngine;\n\npublic class Solution39 {\n    public void Execute() {\n        // Implement logic here\n    }\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 40,
        "title": "Double Jump Cooldown Tracker",
        "category": "Unity C# Gameplay",
        "difficulty": "Easy",
        "desc": "Track air jumps allowed per ground contact, resetting jump count when IsGrounded is confirmed.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated result",
        "hint": "Follow standard Unity C# architectural patterns and avoid garbage collection in update loops.",
        "starterCode": "// Question 40: Double Jump Cooldown Tracker\nusing UnityEngine;\n\npublic class Solution40 {\n    public void Execute() {\n        // Implement logic here\n    }\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 41,
        "title": "Combo Streak Expiration Timer",
        "category": "Unity C# Gameplay",
        "difficulty": "Easy",
        "desc": "Reset hit combo counter to 0 if no new hit occurs within 2.5 seconds.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated result",
        "hint": "Follow standard Unity C# architectural patterns and avoid garbage collection in update loops.",
        "starterCode": "// Question 41: Combo Streak Expiration Timer\nusing UnityEngine;\n\npublic class Solution41 {\n    public void Execute() {\n        // Implement logic here\n    }\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 42,
        "title": "Enemy Aggro Range SqrMagnitude Check",
        "category": "Unity C# Gameplay",
        "difficulty": "Easy",
        "desc": "Compare sqrMagnitude against sqrRange to check player proximity without computing square roots.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated result",
        "hint": "Follow standard Unity C# architectural patterns and avoid garbage collection in update loops.",
        "starterCode": "// Question 42: Enemy Aggro Range SqrMagnitude Check\nusing UnityEngine;\n\npublic class Solution42 {\n    public void Execute() {\n        // Implement logic here\n    }\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 43,
        "title": "Smooth Camera Follow with Deadzone",
        "category": "Unity C# Gameplay",
        "difficulty": "Medium",
        "desc": "Move camera towards target only when target leaves a predefined rectangular deadzone.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated result",
        "hint": "Follow standard Unity C# architectural patterns and avoid garbage collection in update loops.",
        "starterCode": "// Question 43: Smooth Camera Follow with Deadzone\nusing UnityEngine;\n\npublic class Solution43 {\n    public void Execute() {\n        // Implement logic here\n    }\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 44,
        "title": "Dynamic Floating Damage Text Spawner",
        "category": "Unity C# Gameplay",
        "difficulty": "Easy",
        "desc": "Instantiate or pool a world-space damage text billboard and apply vertical float upward.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated result",
        "hint": "Follow standard Unity C# architectural patterns and avoid garbage collection in update loops.",
        "starterCode": "// Question 44: Dynamic Floating Damage Text Spawner\nusing UnityEngine;\n\npublic class Solution44 {\n    public void Execute() {\n        // Implement logic here\n    }\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 45,
        "title": "Custom Inspector Serialized Property Validator",
        "category": "Unity C# Gameplay",
        "difficulty": "Medium",
        "desc": "Write a C# validation method ensuring health is strictly positive and speed > 0 in editor.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated result",
        "hint": "Follow standard Unity C# architectural patterns and avoid garbage collection in update loops.",
        "starterCode": "// Question 45: Custom Inspector Serialized Property Validator\nusing UnityEngine;\n\npublic class Solution45 {\n    public void Execute() {\n        // Implement logic here\n    }\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 46,
        "title": "Stamina Depletion & Regeneration Loop",
        "category": "Unity C# Gameplay",
        "difficulty": "Easy",
        "desc": "Drain stamina when sprinting; start regenerating after 1 second delay when stopped.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated result",
        "hint": "Follow standard Unity C# architectural patterns and avoid garbage collection in update loops.",
        "starterCode": "// Question 46: Stamina Depletion & Regeneration Loop\nusing UnityEngine;\n\npublic class Solution46 {\n    public void Execute() {\n        // Implement logic here\n    }\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 47,
        "title": "Radial Cooldown Fill Amount Calculation",
        "category": "Unity C# Gameplay",
        "difficulty": "Easy",
        "desc": "Calculate ability cooldown fill ratio (0.0 to 1.0) based on Time.time and lastCastTime.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated result",
        "hint": "Follow standard Unity C# architectural patterns and avoid garbage collection in update loops.",
        "starterCode": "// Question 47: Radial Cooldown Fill Amount Calculation\nusing UnityEngine;\n\npublic class Solution47 {\n    public void Execute() {\n        // Implement logic here\n    }\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 48,
        "title": "Spatial Sound Falloff Volume Calculator",
        "category": "Unity C# Gameplay",
        "difficulty": "Easy",
        "desc": "Calculate 3D sound attenuation volume inversely proportional to distance clamp.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated result",
        "hint": "Follow standard Unity C# architectural patterns and avoid garbage collection in update loops.",
        "starterCode": "// Question 48: Spatial Sound Falloff Volume Calculator\nusing UnityEngine;\n\npublic class Solution48 {\n    public void Execute() {\n        // Implement logic here\n    }\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 49,
        "title": "Platformer Wall Slide & Wall Jump Check",
        "category": "Unity C# Gameplay",
        "difficulty": "Medium",
        "desc": "Detect wall contact via Raycast and calculate outward diagonal wall jump vector.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated result",
        "hint": "Follow standard Unity C# architectural patterns and avoid garbage collection in update loops.",
        "starterCode": "// Question 49: Platformer Wall Slide & Wall Jump Check\nusing UnityEngine;\n\npublic class Solution49 {\n    public void Execute() {\n        // Implement logic here\n    }\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 50,
        "title": "Loot Drop Table Probability Roller",
        "category": "Unity C# Gameplay",
        "difficulty": "Medium",
        "desc": "Given weighted item chances (Common 70%, Rare 25%, Legendary 5%), roll a random item accurately.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated result",
        "hint": "Follow standard Unity C# architectural patterns and avoid garbage collection in update loops.",
        "starterCode": "// Question 50: Loot Drop Table Probability Roller\nusing UnityEngine;\n\npublic class Solution50 {\n    public void Execute() {\n        // Implement logic here\n    }\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 51,
        "title": "UObject Construction & Garbage Collection",
        "category": "Unreal Engine C++",
        "difficulty": "Medium",
        "desc": "Implement a UCLASS with UPROPERTY macros to allow Unreal reflection and GC tracking.",
        "sampleInput": "FVector / AActor references",
        "sampleOutput": "Computed result",
        "hint": "Use Unreal C++ types (FVector, FRotator, TArray) and proper UPROPERTY/UFUNCTION macros.",
        "starterCode": "// Question 51: UObject Construction & Garbage Collection\n#include \"CoreMinimal.h\"\n\nvoid ExecuteProblem51() {\n    // Unreal Engine C++ implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 52,
        "title": "AActor Spawning via World Subsystem",
        "category": "Unreal Engine C++",
        "difficulty": "Medium",
        "desc": "Spawn an AActor deferred and initialize transform before finishing spawn.",
        "sampleInput": "FVector / AActor references",
        "sampleOutput": "Computed result",
        "hint": "Use Unreal C++ types (FVector, FRotator, TArray) and proper UPROPERTY/UFUNCTION macros.",
        "starterCode": "// Question 52: AActor Spawning via World Subsystem\n#include \"CoreMinimal.h\"\n\nvoid ExecuteProblem52() {\n    // Unreal Engine C++ implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 53,
        "title": "Unreal Gameplay Ability System Attribute Set",
        "category": "Unreal Engine C++",
        "difficulty": "Hard",
        "desc": "Define an AttributeSet for Health, MaxHealth, and Mana using GAMEPLAYATTRIBUTE_PROPERTY_GETTER.",
        "sampleInput": "FVector / AActor references",
        "sampleOutput": "Computed result",
        "hint": "Use Unreal C++ types (FVector, FRotator, TArray) and proper UPROPERTY/UFUNCTION macros.",
        "starterCode": "// Question 53: Unreal Gameplay Ability System Attribute Set\n#include \"CoreMinimal.h\"\n\nvoid ExecuteProblem53() {\n    // Unreal Engine C++ implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 54,
        "title": "BlueprintCallable UFUNCTION Math Helper",
        "category": "Unreal Engine C++",
        "difficulty": "Easy",
        "desc": "Create a static BlueprintCallable C++ function calculating 3D distance between two FVectors.",
        "sampleInput": "FVector / AActor references",
        "sampleOutput": "Computed result",
        "hint": "Use Unreal C++ types (FVector, FRotator, TArray) and proper UPROPERTY/UFUNCTION macros.",
        "starterCode": "// Question 54: BlueprintCallable UFUNCTION Math Helper\n#include \"CoreMinimal.h\"\n\nvoid ExecuteProblem54() {\n    // Unreal Engine C++ implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 55,
        "title": "Actor Component Ticking Optimization",
        "category": "Unreal Engine C++",
        "difficulty": "Easy",
        "desc": "Disable PrimaryActorTick.bCanEverTick for static decoration components to save CPU cycles.",
        "sampleInput": "FVector / AActor references",
        "sampleOutput": "Computed result",
        "hint": "Use Unreal C++ types (FVector, FRotator, TArray) and proper UPROPERTY/UFUNCTION macros.",
        "starterCode": "// Question 55: Actor Component Ticking Optimization\n#include \"CoreMinimal.h\"\n\nvoid ExecuteProblem55() {\n    // Unreal Engine C++ implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 56,
        "title": "TArray Filtering & Lambda Predicates",
        "category": "Unreal Engine C++",
        "difficulty": "Medium",
        "desc": "Filter a TArray<AEnemy*> to return only enemies within a specific cone of vision.",
        "sampleInput": "FVector / AActor references",
        "sampleOutput": "Computed result",
        "hint": "Use Unreal C++ types (FVector, FRotator, TArray) and proper UPROPERTY/UFUNCTION macros.",
        "starterCode": "// Question 56: TArray Filtering & Lambda Predicates\n#include \"CoreMinimal.h\"\n\nvoid ExecuteProblem56() {\n    // Unreal Engine C++ implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 57,
        "title": "TMap Inventory Lookup with Fast Hashing",
        "category": "Unreal Engine C++",
        "difficulty": "Easy",
        "desc": "Store and query items in a TMap<FGuid, FInventoryItem> with O(1) average lookup.",
        "sampleInput": "FVector / AActor references",
        "sampleOutput": "Computed result",
        "hint": "Use Unreal C++ types (FVector, FRotator, TArray) and proper UPROPERTY/UFUNCTION macros.",
        "starterCode": "// Question 57: TMap Inventory Lookup with Fast Hashing\n#include \"CoreMinimal.h\"\n\nvoid ExecuteProblem57() {\n    // Unreal Engine C++ implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 58,
        "title": "Fast Delegates & Multicast Event Dispatchers",
        "category": "Unreal Engine C++",
        "difficulty": "Medium",
        "desc": "Declare a DECLARE_DYNAMIC_MULTICAST_DELEGATE_TwoParams for player level up notification.",
        "sampleInput": "FVector / AActor references",
        "sampleOutput": "Computed result",
        "hint": "Use Unreal C++ types (FVector, FRotator, TArray) and proper UPROPERTY/UFUNCTION macros.",
        "starterCode": "// Question 58: Fast Delegates & Multicast Event Dispatchers\n#include \"CoreMinimal.h\"\n\nvoid ExecuteProblem58() {\n    // Unreal Engine C++ implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 59,
        "title": "LineTraceSingleByChannel Raycast in Unreal",
        "category": "Unreal Engine C++",
        "difficulty": "Easy",
        "desc": "Execute a single line trace by ECC_Visibility channel and extract FHitResult details.",
        "sampleInput": "FVector / AActor references",
        "sampleOutput": "Computed result",
        "hint": "Use Unreal C++ types (FVector, FRotator, TArray) and proper UPROPERTY/UFUNCTION macros.",
        "starterCode": "// Question 59: LineTraceSingleByChannel Raycast in Unreal\n#include \"CoreMinimal.h\"\n\nvoid ExecuteProblem59() {\n    // Unreal Engine C++ implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 60,
        "title": "FQuat Rotation Composition in Unreal C++",
        "category": "Unreal Engine C++",
        "difficulty": "Medium",
        "desc": "Combine two FRotator values via FQuat multiplication to avoid gimbal lock.",
        "sampleInput": "FVector / AActor references",
        "sampleOutput": "Computed result",
        "hint": "Use Unreal C++ types (FVector, FRotator, TArray) and proper UPROPERTY/UFUNCTION macros.",
        "starterCode": "// Question 60: FQuat Rotation Composition in Unreal C++\n#include \"CoreMinimal.h\"\n\nvoid ExecuteProblem60() {\n    // Unreal Engine C++ implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 61,
        "title": "Custom Movement Component Velocity Override",
        "category": "Unreal Engine C++",
        "difficulty": "Hard",
        "desc": "Override UCharacterMovementComponent::PhysCustom to implement wall-running physics.",
        "sampleInput": "FVector / AActor references",
        "sampleOutput": "Computed result",
        "hint": "Use Unreal C++ types (FVector, FRotator, TArray) and proper UPROPERTY/UFUNCTION macros.",
        "starterCode": "// Question 61: Custom Movement Component Velocity Override\n#include \"CoreMinimal.h\"\n\nvoid ExecuteProblem61() {\n    // Unreal Engine C++ implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 62,
        "title": "Async Asset Loading with FStreamableManager",
        "category": "Unreal Engine C++",
        "difficulty": "Hard",
        "desc": "Asynchronously load a soft object reference (TSoftObjectPtr<UStaticMesh>) without hitching.",
        "sampleInput": "FVector / AActor references",
        "sampleOutput": "Computed result",
        "hint": "Use Unreal C++ types (FVector, FRotator, TArray) and proper UPROPERTY/UFUNCTION macros.",
        "starterCode": "// Question 62: Async Asset Loading with FStreamableManager\n#include \"CoreMinimal.h\"\n\nvoid ExecuteProblem62() {\n    // Unreal Engine C++ implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 63,
        "title": "Chaos Physics Collision Callback Binding",
        "category": "Unreal Engine C++",
        "difficulty": "Medium",
        "desc": "Bind OnComponentHit delegate to a UPrimitiveComponent for physical impacts.",
        "sampleInput": "FVector / AActor references",
        "sampleOutput": "Computed result",
        "hint": "Use Unreal C++ types (FVector, FRotator, TArray) and proper UPROPERTY/UFUNCTION macros.",
        "starterCode": "// Question 63: Chaos Physics Collision Callback Binding\n#include \"CoreMinimal.h\"\n\nvoid ExecuteProblem63() {\n    // Unreal Engine C++ implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 64,
        "title": "Gameplay Tags Hierarchy Queries",
        "category": "Unreal Engine C++",
        "difficulty": "Easy",
        "desc": "Check if an FGameplayTagContainer matches tag 'Status.Debuff.Burning' using MatchesTag.",
        "sampleInput": "FVector / AActor references",
        "sampleOutput": "Computed result",
        "hint": "Use Unreal C++ types (FVector, FRotator, TArray) and proper UPROPERTY/UFUNCTION macros.",
        "starterCode": "// Question 64: Gameplay Tags Hierarchy Queries\n#include \"CoreMinimal.h\"\n\nvoid ExecuteProblem64() {\n    // Unreal Engine C++ implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 65,
        "title": "Subsystem Lifecycle Management",
        "category": "Unreal Engine C++",
        "difficulty": "Medium",
        "desc": "Implement a UGameInstanceSubsystem that initializes session data and persists across level loads.",
        "sampleInput": "FVector / AActor references",
        "sampleOutput": "Computed result",
        "hint": "Use Unreal C++ types (FVector, FRotator, TArray) and proper UPROPERTY/UFUNCTION macros.",
        "starterCode": "// Question 65: Subsystem Lifecycle Management\n#include \"CoreMinimal.h\"\n\nvoid ExecuteProblem65() {\n    // Unreal Engine C++ implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 66,
        "title": "Dynamic Material Instance Parameter Setting",
        "category": "Unreal Engine C++",
        "difficulty": "Easy",
        "desc": "Create a UMaterialInstanceDynamic at runtime and set ScalarParameter 'GlowIntensity'.",
        "sampleInput": "FVector / AActor references",
        "sampleOutput": "Computed result",
        "hint": "Use Unreal C++ types (FVector, FRotator, TArray) and proper UPROPERTY/UFUNCTION macros.",
        "starterCode": "// Question 66: Dynamic Material Instance Parameter Setting\n#include \"CoreMinimal.h\"\n\nvoid ExecuteProblem66() {\n    // Unreal Engine C++ implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 67,
        "title": "SweepMultiByChannel Piercing Bullet Trace",
        "category": "Unreal Engine C++",
        "difficulty": "Medium",
        "desc": "Use SweepMultiByChannel with a sphere shape to collect all enemies hit by a piercing projectile.",
        "sampleInput": "FVector / AActor references",
        "sampleOutput": "Computed result",
        "hint": "Use Unreal C++ types (FVector, FRotator, TArray) and proper UPROPERTY/UFUNCTION macros.",
        "starterCode": "// Question 67: SweepMultiByChannel Piercing Bullet Trace\n#include \"CoreMinimal.h\"\n\nvoid ExecuteProblem67() {\n    // Unreal Engine C++ implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 68,
        "title": "Fast Path String Formatting with FString::Printf",
        "category": "Unreal Engine C++",
        "difficulty": "Easy",
        "desc": "Format level name and checkpoint integer into an FString efficiently.",
        "sampleInput": "FVector / AActor references",
        "sampleOutput": "Computed result",
        "hint": "Use Unreal C++ types (FVector, FRotator, TArray) and proper UPROPERTY/UFUNCTION macros.",
        "starterCode": "// Question 68: Fast Path String Formatting with FString::Printf\n#include \"CoreMinimal.h\"\n\nvoid ExecuteProblem68() {\n    // Unreal Engine C++ implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 69,
        "title": "Circular Ring Buffer for Combat Log",
        "category": "Unreal Engine C++",
        "difficulty": "Medium",
        "desc": "Implement a fixed-size ring buffer storing the last 50 combat event structs without dynamic allocation.",
        "sampleInput": "FVector / AActor references",
        "sampleOutput": "Computed result",
        "hint": "Use Unreal C++ types (FVector, FRotator, TArray) and proper UPROPERTY/UFUNCTION macros.",
        "starterCode": "// Question 69: Circular Ring Buffer for Combat Log\n#include \"CoreMinimal.h\"\n\nvoid ExecuteProblem69() {\n    // Unreal Engine C++ implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 70,
        "title": "Sound Cue Attenuation Parameter Modulation",
        "category": "Unreal Engine C++",
        "difficulty": "Easy",
        "desc": "Pass RTPC parameters to MetaSound or SoundCue from gameplay C++ logic.",
        "sampleInput": "FVector / AActor references",
        "sampleOutput": "Computed result",
        "hint": "Use Unreal C++ types (FVector, FRotator, TArray) and proper UPROPERTY/UFUNCTION macros.",
        "starterCode": "// Question 70: Sound Cue Attenuation Parameter Modulation\n#include \"CoreMinimal.h\"\n\nvoid ExecuteProblem70() {\n    // Unreal Engine C++ implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 71,
        "title": "Unreal Interface Implementation (BPI)",
        "category": "Unreal Engine C++",
        "difficulty": "Medium",
        "desc": "Implement a UInterface and execute PURE_VIRTUAL functions cleanly on target actors.",
        "sampleInput": "FVector / AActor references",
        "sampleOutput": "Computed result",
        "hint": "Use Unreal C++ types (FVector, FRotator, TArray) and proper UPROPERTY/UFUNCTION macros.",
        "starterCode": "// Question 71: Unreal Interface Implementation (BPI)\n#include \"CoreMinimal.h\"\n\nvoid ExecuteProblem71() {\n    // Unreal Engine C++ implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 72,
        "title": "NavMesh Path Distance Calculation in C++",
        "category": "Unreal Engine C++",
        "difficulty": "Hard",
        "desc": "Query UNavigationSystemV1 to find actual path length along ground between two points.",
        "sampleInput": "FVector / AActor references",
        "sampleOutput": "Computed result",
        "hint": "Use Unreal C++ types (FVector, FRotator, TArray) and proper UPROPERTY/UFUNCTION macros.",
        "starterCode": "// Question 72: NavMesh Path Distance Calculation in C++\n#include \"CoreMinimal.h\"\n\nvoid ExecuteProblem72() {\n    // Unreal Engine C++ implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 73,
        "title": "Enhanced Input System Action Binding",
        "category": "Unreal Engine C++",
        "difficulty": "Medium",
        "desc": "Bind an FEnhancedInputComponent action value to a 2D axis movement function.",
        "sampleInput": "FVector / AActor references",
        "sampleOutput": "Computed result",
        "hint": "Use Unreal C++ types (FVector, FRotator, TArray) and proper UPROPERTY/UFUNCTION macros.",
        "starterCode": "// Question 73: Enhanced Input System Action Binding\n#include \"CoreMinimal.h\"\n\nvoid ExecuteProblem73() {\n    // Unreal Engine C++ implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 74,
        "title": "TimerManager Looping Callback Setup",
        "category": "Unreal Engine C++",
        "difficulty": "Easy",
        "desc": "Set a repeating timer with FTimerHandle to apply damage over time (poison effect).",
        "sampleInput": "FVector / AActor references",
        "sampleOutput": "Computed result",
        "hint": "Use Unreal C++ types (FVector, FRotator, TArray) and proper UPROPERTY/UFUNCTION macros.",
        "starterCode": "// Question 74: TimerManager Looping Callback Setup\n#include \"CoreMinimal.h\"\n\nvoid ExecuteProblem74() {\n    // Unreal Engine C++ implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 75,
        "title": "LOD Distance Screen Size Ratio Calculation",
        "category": "Unreal Engine C++",
        "difficulty": "Medium",
        "desc": "Calculate projected screen sphere radius ratio to determine appropriate mesh LOD index.",
        "sampleInput": "FVector / AActor references",
        "sampleOutput": "Computed result",
        "hint": "Use Unreal C++ types (FVector, FRotator, TArray) and proper UPROPERTY/UFUNCTION macros.",
        "starterCode": "// Question 75: LOD Distance Screen Size Ratio Calculation\n#include \"CoreMinimal.h\"\n\nvoid ExecuteProblem75() {\n    // Unreal Engine C++ implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 76,
        "title": "AR Plane Area & Normal Calculation",
        "category": "AR/VR & Shaders",
        "difficulty": "Medium",
        "desc": "Given detected polygon boundary points in AR, compute total planar surface area.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated value",
        "hint": "Consider performance constraints, 90 FPS VR budgets, and shader vector math.",
        "starterCode": "// Question 76: AR Plane Area & Normal Calculation\nvoid SolveProblem76() {\n    // Implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 77,
        "title": "VR Controller Velocity Estimator for Throwing",
        "category": "AR/VR & Shaders",
        "difficulty": "Medium",
        "desc": "Calculate angular and linear release velocity from the last 5 tracking frames when releasing a grabbed object.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated value",
        "hint": "Consider performance constraints, 90 FPS VR budgets, and shader vector math.",
        "starterCode": "// Question 77: VR Controller Velocity Estimator for Throwing\nvoid SolveProblem77() {\n    // Implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 78,
        "title": "Teleport Arc Parabolic Raycast Curve",
        "category": "AR/VR & Shaders",
        "difficulty": "Medium",
        "desc": "Generate a list of 3D bezier or parabolic curve points for VR teleportation aiming.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated value",
        "hint": "Consider performance constraints, 90 FPS VR budgets, and shader vector math.",
        "starterCode": "// Question 78: Teleport Arc Parabolic Raycast Curve\nvoid SolveProblem78() {\n    // Implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 79,
        "title": "Haptic Feedback Impulse Intensity Scaler",
        "category": "AR/VR & Shaders",
        "difficulty": "Easy",
        "desc": "Scale vibration motor amplitude (0.0 to 1.0) and duration based on physical collision impulse.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated value",
        "hint": "Consider performance constraints, 90 FPS VR budgets, and shader vector math.",
        "starterCode": "// Question 79: Haptic Feedback Impulse Intensity Scaler\nvoid SolveProblem79() {\n    // Implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 80,
        "title": "HLSL Lambertian Diffuse Lighting Calculation",
        "category": "AR/VR & Shaders",
        "difficulty": "Easy",
        "desc": "Compute dot product of surface normal N and light direction L, clamped to [0, 1].",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated value",
        "hint": "Consider performance constraints, 90 FPS VR budgets, and shader vector math.",
        "starterCode": "// Question 80: HLSL Lambertian Diffuse Lighting Calculation\nvoid SolveProblem80() {\n    // Implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 81,
        "title": "HLSL Blinn-Phong Specular Highlight",
        "category": "AR/VR & Shaders",
        "difficulty": "Medium",
        "desc": "Calculate specular highlight using halfway vector H between light L and view vector V to power specularPower.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated value",
        "hint": "Consider performance constraints, 90 FPS VR budgets, and shader vector math.",
        "starterCode": "// Question 81: HLSL Blinn-Phong Specular Highlight\nvoid SolveProblem81() {\n    // Implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 82,
        "title": "Fresnel Effect Power Equation",
        "category": "AR/VR & Shaders",
        "difficulty": "Easy",
        "desc": "Compute rim glow intensity using Fresnel approximation: F = (1 - max(0, N . V))^power.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated value",
        "hint": "Consider performance constraints, 90 FPS VR budgets, and shader vector math.",
        "starterCode": "// Question 82: Fresnel Effect Power Equation\nvoid SolveProblem82() {\n    // Implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 83,
        "title": "Vertex Extrusion Outline Shader Math",
        "category": "AR/VR & Shaders",
        "difficulty": "Medium",
        "desc": "Extrude vertices along their outward normal by outlineWidth in vertex shader stage.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated value",
        "hint": "Consider performance constraints, 90 FPS VR budgets, and shader vector math.",
        "starterCode": "// Question 83: Vertex Extrusion Outline Shader Math\nvoid SolveProblem83() {\n    // Implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 84,
        "title": "Texture UV Tiling and Offset Transformation",
        "category": "AR/VR & Shaders",
        "difficulty": "Easy",
        "desc": "Transform UV coordinates (u, v) given tiling (tX, tY) and animated time offset (oX, oY).",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated value",
        "hint": "Consider performance constraints, 90 FPS VR budgets, and shader vector math.",
        "starterCode": "// Question 84: Texture UV Tiling and Offset Transformation\nvoid SolveProblem84() {\n    // Implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 85,
        "title": "Screen Space Depth Buffer Linearization",
        "category": "AR/VR & Shaders",
        "difficulty": "Hard",
        "desc": "Convert non-linear Z-buffer depth value into linear eye-depth distance in world units.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated value",
        "hint": "Consider performance constraints, 90 FPS VR budgets, and shader vector math.",
        "starterCode": "// Question 85: Screen Space Depth Buffer Linearization\nvoid SolveProblem85() {\n    // Implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 86,
        "title": "Spatial Audio Stereo Panning by Ear Vector",
        "category": "AR/VR & Shaders",
        "difficulty": "Medium",
        "desc": "Compute left and right audio pan gain based on angle between listener head forward and emitter position.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated value",
        "hint": "Consider performance constraints, 90 FPS VR budgets, and shader vector math.",
        "starterCode": "// Question 86: Spatial Audio Stereo Panning by Ear Vector\nvoid SolveProblem86() {\n    // Implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 87,
        "title": "Network Delta Compression for Position",
        "category": "AR/VR & Shaders",
        "difficulty": "Medium",
        "desc": "Compress a 3D position into a 16-bit integer relative to baseline reference coordinates.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated value",
        "hint": "Consider performance constraints, 90 FPS VR budgets, and shader vector math.",
        "starterCode": "// Question 87: Network Delta Compression for Position\nvoid SolveProblem87() {\n    // Implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 88,
        "title": "Server Timestamp Ping RTT Smoother",
        "category": "AR/VR & Shaders",
        "difficulty": "Easy",
        "desc": "Calculate Exponential Moving Average (EMA) of Round Trip Time (RTT) across network packets.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated value",
        "hint": "Consider performance constraints, 90 FPS VR budgets, and shader vector math.",
        "starterCode": "// Question 88: Server Timestamp Ping RTT Smoother\nvoid SolveProblem88() {\n    // Implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 89,
        "title": "Dead Reckoning Extrapolation Algorithm",
        "category": "AR/VR & Shaders",
        "difficulty": "Medium",
        "desc": "Estimate current remote player position given last known pos, velocity, and elapsed network latency.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated value",
        "hint": "Consider performance constraints, 90 FPS VR budgets, and shader vector math.",
        "starterCode": "// Question 89: Dead Reckoning Extrapolation Algorithm\nvoid SolveProblem89() {\n    // Implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 90,
        "title": "Client-Side Prediction Replay Buffer",
        "category": "AR/VR & Shaders",
        "difficulty": "Hard",
        "desc": "Store past unacknowledged client inputs in a circular buffer and replay upon server reconciliation tick.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated value",
        "hint": "Consider performance constraints, 90 FPS VR budgets, and shader vector math.",
        "starterCode": "// Question 90: Client-Side Prediction Replay Buffer\nvoid SolveProblem90() {\n    // Implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 91,
        "title": "AR Light Estimation Color Temperature Correction",
        "category": "AR/VR & Shaders",
        "difficulty": "Easy",
        "desc": "Adjust 3D directional light color temperature and intensity from AR camera environmental probe.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated value",
        "hint": "Consider performance constraints, 90 FPS VR budgets, and shader vector math.",
        "starterCode": "// Question 91: AR Light Estimation Color Temperature Correction\nvoid SolveProblem91() {\n    // Implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 92,
        "title": "VR Foveated Rendering Eccentricity Mask",
        "category": "AR/VR & Shaders",
        "difficulty": "Hard",
        "desc": "Compute radial fragment discard or resolution drop-off based on distance from eye gaze center.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated value",
        "hint": "Consider performance constraints, 90 FPS VR budgets, and shader vector math.",
        "starterCode": "// Question 92: VR Foveated Rendering Eccentricity Mask\nvoid SolveProblem92() {\n    // Implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 93,
        "title": "AABB Ray Box Slab Method Intersection",
        "category": "AR/VR & Shaders",
        "difficulty": "Medium",
        "desc": "Implement the Kay-Kajiya slab method to test if a ray intersects an axis-aligned box.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated value",
        "hint": "Consider performance constraints, 90 FPS VR budgets, and shader vector math.",
        "starterCode": "// Question 93: AABB Ray Box Slab Method Intersection\nvoid SolveProblem93() {\n    // Implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 94,
        "title": "Stereoscopic IPD Eye Separation Matrix",
        "category": "AR/VR & Shaders",
        "difficulty": "Medium",
        "desc": "Calculate left and right eye view matrices separated along camera right vector by Interpupillary Distance (IPD).",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated value",
        "hint": "Consider performance constraints, 90 FPS VR budgets, and shader vector math.",
        "starterCode": "// Question 94: Stereoscopic IPD Eye Separation Matrix\nvoid SolveProblem94() {\n    // Implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 95,
        "title": "Dissolve Edge Gradient Glow Generator",
        "category": "AR/VR & Shaders",
        "difficulty": "Medium",
        "desc": "Generate gradient ramp around noise dissolve cutoff edge using smoothstep function.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated value",
        "hint": "Consider performance constraints, 90 FPS VR budgets, and shader vector math.",
        "starterCode": "// Question 95: Dissolve Edge Gradient Glow Generator\nvoid SolveProblem95() {\n    // Implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 96,
        "title": "Billboard Camera Facing Quad Rotation",
        "category": "AR/VR & Shaders",
        "difficulty": "Easy",
        "desc": "Calculate rotation quaternion to make a 2D particle quad face directly towards camera eye.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated value",
        "hint": "Consider performance constraints, 90 FPS VR budgets, and shader vector math.",
        "starterCode": "// Question 96: Billboard Camera Facing Quad Rotation\nvoid SolveProblem96() {\n    // Implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 97,
        "title": "Frustum Culling Sphere Test",
        "category": "AR/VR & Shaders",
        "difficulty": "Medium",
        "desc": "Test if a bounding sphere (center, radius) is inside or outside the 6 clipping planes of a camera frustum.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated value",
        "hint": "Consider performance constraints, 90 FPS VR budgets, and shader vector math.",
        "starterCode": "// Question 97: Frustum Culling Sphere Test\nvoid SolveProblem97() {\n    // Implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 98,
        "title": "Dynamic Occlusion Query Thresholding",
        "category": "AR/VR & Shaders",
        "difficulty": "Medium",
        "desc": "Determine if an actor should be rendered based on number of visible pixel fragments returned by GPU query.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated value",
        "hint": "Consider performance constraints, 90 FPS VR budgets, and shader vector math.",
        "starterCode": "// Question 98: Dynamic Occlusion Query Thresholding\nvoid SolveProblem98() {\n    // Implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 99,
        "title": "AR Face Mesh Landmark Distance Estimator",
        "category": "AR/VR & Shaders",
        "difficulty": "Medium",
        "desc": "Calculate distance between eye landmarks to estimate player blink or mouth open gesture.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated value",
        "hint": "Consider performance constraints, 90 FPS VR budgets, and shader vector math.",
        "starterCode": "// Question 99: AR Face Mesh Landmark Distance Estimator\nvoid SolveProblem99() {\n    // Implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 100,
        "title": "Multiplayer Snapshot Interpolation Queue",
        "category": "AR/VR & Shaders",
        "difficulty": "Hard",
        "desc": "Interpolate between two network snapshot states with a render delay buffer (100ms) to hide jitter.",
        "sampleInput": "Input parameters",
        "sampleOutput": "Calculated value",
        "hint": "Consider performance constraints, 90 FPS VR budgets, and shader vector math.",
        "starterCode": "// Question 100: Multiplayer Snapshot Interpolation Queue\nvoid SolveProblem100() {\n    // Implementation\n}",
        "testCases": [
            {
                "input": "test",
                "expected": "valid"
            }
        ]
    },
    {
        "id": 101,
        "title": "Unity Exponential Frame-Rate Independent Smooth Dampening",
        "category": "C# Scripting & Architecture",
        "difficulty": "Medium",
        "desc": "Implement frame-rate independent camera smoothing using exponential decay factor 1 - exp(-lambda * dt).",
        "sampleInput": "lambda=8.0, dt=0.0166",
        "sampleOutput": "0.124",
        "hint": "Use 1.0f - Mathf.Exp(-decay * Time.deltaTime) instead of speed * dt inside Vector3.Lerp.",
        "starterCode": "// Question 101: Frame-Rate Independent Exponential Smoothing\nfloat SmoothAlpha(float decay, float dt) {\n    return 1.0f - expf(-decay * dt);\n}",
        "testCases": [{ "input": "test", "expected": "valid" }]
    },
    {
        "id": 102,
        "title": "Behavior Tree Sequence & Selector Aggregator",
        "category": "Game Logic & AI",
        "difficulty": "Medium",
        "desc": "Evaluate a child status list in a Behavior Tree Selector node: return Success if any child succeeds, Running if suspended, else Failure.",
        "sampleInput": "[Failure, Success, Running]",
        "sampleOutput": "Success",
        "hint": "Sequence acts like short-circuit logical AND; Selector acts like short-circuit logical OR.",
        "starterCode": "// Question 102: Behavior Tree Selector Logic\nstring EvalSelector(string[] children) {\n    return \"Success\";\n}",
        "testCases": [{ "input": "test", "expected": "valid" }]
    },
    {
        "id": 103,
        "title": "Unreal C++ GAS Attribute Clamping PreAttributeChange",
        "category": "C# Scripting & Architecture",
        "difficulty": "Hard",
        "desc": "Clamp Health Attribute strictly within [0.0f, MaxHealth] inside Unreal Gameplay Ability System attribute setter.",
        "sampleInput": "NewValue=135, MaxHealth=100",
        "sampleOutput": "100.0",
        "hint": "Override PreAttributeChange and clamp FMath::Clamp(NewValue, 0.f, GetMaxHealth()).",
        "starterCode": "// Question 103: Unreal GAS Attribute Clamping\nfloat ClampHealth(float newValue, float maxHealth) {\n    return (newValue < 0.f) ? 0.f : (newValue > maxHealth ? maxHealth : newValue);\n}",
        "testCases": [{ "input": "test", "expected": "valid" }]
    },
    {
        "id": 104,
        "title": "VR Single-Pass Stereo Eye Offset Projection Check",
        "category": "AR/VR & Shaders",
        "difficulty": "Medium",
        "desc": "Compute Left/Right IPD horizontal eye half-offset (+/- ipdMeters / 2) in meters from interpupillary distance.",
        "sampleInput": "IPD=0.064m",
        "sampleOutput": "-0.032, +0.032",
        "hint": "Divide IPD by 2.0f for symmetric horizontal stereo camera convergence separation.",
        "starterCode": "// Question 104: Stereo VR IPD Offset\nfloat HalfIPD(float ipdMeters) {\n    return ipdMeters * 0.5f;\n}",
        "testCases": [{ "input": "test", "expected": "valid" }]
    },
    {
        "id": 105,
        "title": "HLSL Fresnel Rim Power Calculator",
        "category": "AR/VR & Shaders",
        "difficulty": "Medium",
        "desc": "Calculate Fresnel edge rim intensity pow(1 - clamp(NdotV, 0, 1), rimPower) for energy shield shaders.",
        "sampleInput": "NdotV=0.2, rimPower=3.0",
        "sampleOutput": "0.512",
        "hint": "Grazing camera angles yield smaller NdotV causing higher rim glow brightness.",
        "starterCode": "// Question 105: HLSL Fresnel Rim Intensity\nfloat ComputeFresnel(float ndotv, float rimPower) {\n    float c = ndotv < 0.0f ? 0.0f : (ndotv > 1.0f ? 1.0f : ndotv);\n    return powf(1.0f - c, rimPower);\n}",
        "testCases": [{ "input": "test", "expected": "valid" }]
    }
];
