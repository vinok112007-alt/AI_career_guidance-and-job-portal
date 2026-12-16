from datetime import datetime
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import time
from typing import Any, Dict, List, Optional
import urllib.request

from fastapi import APIRouter, Depends, Header, Query
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database import Base, engine, get_db
from app.models.robotics import RoboticsProgress, RoboticsQuizAttempt
from app.models.student import Student
from app.utils.jwt import verify_access_token


router = APIRouter(
    prefix="/api/robotics",
    tags=["Robotics & Automation Hub"],
)


def _ensure_tables() -> None:
    try:
        Base.metadata.create_all(bind=engine)
    except Exception:
        pass


_ensure_tables()


# =========================================================
# AUTH / STUDENT RESOLVER
# =========================================================

def get_current_student_optional(
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
) -> Student:
    if authorization and authorization.startswith("Bearer "):
        token = authorization.split(" ", 1)[1].strip()
        try:
            email = verify_access_token(token)
            student = db.query(Student).filter(Student.email == email).first()
            if student:
                return student
        except Exception:
            pass

    student = db.query(Student).first()
    if not student:
        student = Student(
            full_name="Second Year Student",
            email="student@aicareer.edu",
            phone="9876543210",
            password="hashedpassword",
            college="Engineering College",
            department="Robotics & Automation",
            year="Second Year",
        )
        db.add(student)
        db.commit()
        db.refresh(student)
    return student


# =========================================================
# SCHEMAS
# =========================================================

class ModuleCompleteRequest(BaseModel):
    module_id: str
    completed: bool = True
    score: float = 100.0


class ProjectSubmitRequest(BaseModel):
    slug: str
    github_url: str = ""
    notes: str = ""
    completed: bool = True


class PracticeRunRequest(BaseModel):
    problem_id: int = 1
    language: str = "python"  # python | c | cpp
    code: str
    input: str = ""


class PracticeTestCase(BaseModel):
    input: str = ""
    expected: str = ""


class PracticeSubmitRequest(BaseModel):
    problem_id: int
    language: str = "python"
    code: str
    testCases: List[PracticeTestCase]


class QuizSubmitRequest(BaseModel):
    topic: str = "All Topics"
    difficulty: str = "Mixed"
    answers: Dict[str, int]
    time_taken_seconds: int = 60


# =========================================================
# VERIFIED ROBOTICS QUIZ BANK (24 ACCURATE QUESTIONS)
# =========================================================

ROBOTICS_QUIZ_BANK: List[Dict[str, Any]] = [
    {
        "id": "rq1",
        "topic": "Basics of Electronics",
        "difficulty": "Beginner",
        "question": "If a 5V microcontroller GPIO pin drives an LED (forward voltage Vf = 2.0V) at 15 mA, what series resistor value is required?",
        "options": ["100 Ω", "200 Ω", "330 Ω", "470 Ω"],
        "answer": 1,
        "explanation": "Using Ohm's Law: R = (Vs - Vf) / I = (5.0V - 2.0V) / 0.015A = 200 Ω."
    },
    {
        "id": "rq2",
        "topic": "Basics of Electronics",
        "difficulty": "Beginner",
        "question": "Why must a flyback diode (e.g., 1N4007) be placed in parallel across a relay coil or inductive DC motor winding?",
        "options": [
            "To double the motor RPM under full load",
            "To provide a safe discharge path for inductive voltage spikes when switching off",
            "To convert AC supply directly to 5V DC",
            "To increase gate capacitance on MOSFET drivers"
        ],
        "answer": 1,
        "explanation": "Inductors resist sudden current drop (V = L * dI/dt), generating large reverse voltage spikes when a transistor turns off; a reverse-biased flyback diode clamps the spike safely."
    },
    {
        "id": "rq3",
        "topic": "Programming Fundamentals",
        "difficulty": "Beginner",
        "question": "In Embedded C firmware, why should hardware status flags shared between an ISR (Interrupt Service Routine) and main loop be declared `volatile`?",
        "options": [
            "To store the variable permanently inside EEPROM flash",
            "To prevent the compiler from optimizing out repeated memory reads when an interrupt changes the value",
            "To allocate 64-bit floating-point precision automatically",
            "To enable DMA transfer without CPU clock ticks"
        ],
        "answer": 1,
        "explanation": "`volatile` tells the compiler the variable can change asynchronously outside normal program flow (e.g., inside an ISR or hardware register)."
    },
    {
        "id": "rq4",
        "topic": "Programming Fundamentals",
        "difficulty": "Intermediate",
        "question": "Which bitwise expression sets bit 3 of an 8-bit GPIO output register `PORTD` without modifying any other bits?",
        "options": [
            "PORTD &= ~(1 << 3);",
            "PORTD = (1 << 3);",
            "PORTD |= (1 << 3);",
            "PORTD ^= 0xFF;"
        ],
        "answer": 2,
        "explanation": "Bitwise OR with mask (1 << 3) sets bit 3 high while preserving all other bits."
    },
    {
        "id": "rq5",
        "topic": "Microcontrollers",
        "difficulty": "Beginner",
        "question": "For a standard hobby servo controlled at 50 Hz (20 ms period), what pulse width typically commands the center 90° position?",
        "options": ["0.5 ms", "1.0 ms", "1.5 ms", "2.5 ms"],
        "answer": 2,
        "explanation": "Standard RC hobby servos map 1.0 ms -> 0°, 1.5 ms -> 90° (neutral), and 2.0 ms -> 180° within a 20 ms (50 Hz) frame."
    },
    {
        "id": "rq6",
        "topic": "Microcontrollers",
        "difficulty": "Intermediate",
        "question": "On a 12-bit ADC (like ESP32 or STM32) with Vref = 3.3V, what approximate voltage corresponds to raw ADC reading 2048?",
        "options": ["0.825 V", "1.65 V", "2.48 V", "3.30 V"],
        "answer": 1,
        "explanation": "A 12-bit ADC ranges 0..4095. Reading 2048 is half scale: (2048 / 4095) * 3.3V ≈ 1.65 V."
    },
    {
        "id": "rq7",
        "topic": "Sensors & Actuators",
        "difficulty": "Beginner",
        "question": "An HC-SR04 ultrasonic sensor outputs an ECHO high pulse of 1176 µs (speed of sound ≈ 340 m/s = 0.034 cm/µs). What is the one-way object distance?",
        "options": ["10.0 cm", "20.0 cm", "40.0 cm", "80.0 cm"],
        "answer": 1,
        "explanation": "Distance = (duration × 0.034 cm/µs) / 2 = (1176 × 0.034) / 2 ≈ 20.0 cm."
    },
    {
        "id": "rq8",
        "topic": "Sensors & Actuators",
        "difficulty": "Intermediate",
        "question": "Why does an MPU6050 IMU fuse accelerometer and gyroscope angles via a Complementary or Kalman filter?",
        "options": [
            "Gyroscopes drift over time while accelerometers suffer from high-frequency vibration noise",
            "Accelerometers cannot measure static gravity",
            "Gyroscopes only operate over SPI while accelerometers use analog voltage",
            "Kalman filters increase PWM frequency"
        ],
        "answer": 0,
        "explanation": "Gyros give crisp short-term angular rate but integrate bias drift; accelerometers measure gravity tilt accurately long-term but are noisy under linear shocks."
    },
    {
        "id": "rq9",
        "topic": "Motors & Drivers",
        "difficulty": "Beginner",
        "question": "Why does an L298N H-Bridge drop roughly 1.8V–2.5V across its outputs under load compared to a modern TB6612FNG or DRV8833 driver?",
        "options": [
            "L298N uses Darlington BJT transistors with higher Vce(sat), whereas TB6612FNG uses low-Rds(on) MOSFETs",
            "L298N uses optical isolators inside the package",
            "TB6612FNG operates on AC induction",
            "L298N lacks current direction pins"
        ],
        "answer": 0,
        "explanation": "BJT H-bridges drop ~2V across collector-emitter junctions and waste heat, whereas MOSFET drivers have milliohm channel resistance."
    },
    {
        "id": "rq10",
        "topic": "Motors & Drivers",
        "difficulty": "Intermediate",
        "question": "A motor produces 0.4 N·m torque at its rotor shaft and drives a 5:1 planetary gearbox (efficiency η = 90%). What is the output shaft torque?",
        "options": ["1.80 N·m", "2.00 N·m", "2.22 N·m", "0.36 N·m"],
        "answer": 0,
        "explanation": "T_out = T_in × GearRatio × η = 0.4 × 5 × 0.90 = 1.80 N·m."
    },
    {
        "id": "rq11",
        "topic": "Robotics Fundamentals",
        "difficulty": "Beginner",
        "question": "In a 2-wheel differential-drive mobile robot with wheel track width L, if both wheels spin at identical forward velocity v, what happens to heading rate ω?",
        "options": [
            "ω = 2v / L",
            "ω = 0 rad/s (straight-line motion)",
            "ω = v * L",
            "The robot spins in place"
        ],
        "answer": 1,
        "explanation": "For differential drive, ω = (v_right - v_left) / L. When v_right = v_left, ω = 0 and the robot moves straight."
    },
    {
        "id": "rq12",
        "topic": "Kinematics & Dynamics",
        "difficulty": "Intermediate",
        "question": "For a planar 2-DOF R-R robotic arm with link lengths L1 and L2, what is the forward kinematics end-effector X position given joint angles θ1 and θ2 (relative)?",
        "options": [
            "X = L1*sin(θ1) + L2*sin(θ1 + θ2)",
            "X = L1*cos(θ1) + L2*cos(θ1 + θ2)",
            "X = L1*cos(θ1) - L2*sin(θ2)",
            "X = (L1 + L2) * tan(θ1 + θ2)"
        ],
        "answer": 1,
        "explanation": "Projecting links onto the horizontal axis gives X = L1·cos(θ1) + L2·cos(θ1 + θ2), and Y = L1·sin(θ1) + L2·sin(θ1 + θ2)."
    },
    {
        "id": "rq13",
        "topic": "Kinematics & Dynamics",
        "difficulty": "Advanced",
        "question": "What happens mathematically at a robotic manipulator's kinematic singularity?",
        "options": [
            "The Jacobian determinant det(J) = 0, causing infinite joint velocities for certain Cartesian directions",
            "All servo motors automatically lock via hardware fuses",
            "Forward kinematics becomes multi-valued",
            "Encoder resolution doubles"
        ],
        "answer": 0,
        "explanation": "At singularities (such as full arm extension θ2 = 0), J loses rank so det(J) = 0 and J^-1 blows up."
    },
    {
        "id": "rq14",
        "topic": "Control Systems",
        "difficulty": "Intermediate",
        "question": "In a PID controller u(t) = Kp·e + Ki·∫e dt + Kd·(de/dt), which gain primarily reduces steady-state error to zero on a tilted ramp or gravity load?",
        "options": ["Proportional (Kp)", "Integral (Ki)", "Derivative (Kd)", "Feedforward zero"],
        "answer": 1,
        "explanation": "The Integral term accumulates small persistent errors over time until steady-state error becomes zero."
    },
    {
        "id": "rq15",
        "topic": "Control Systems",
        "difficulty": "Intermediate",
        "question": "During PID tuning of a robot joint, increasing Derivative gain Kd primarily helps by:",
        "options": [
            "Removing steady-state offset permanently",
            "Adding damping to reduce overshoot and oscillation",
            "Increasing steady-state motor stall current",
            "Converting an unstable plant to open-loop"
        ],
        "answer": 1,
        "explanation": "Derivative acts on rate of change (de/dt), anticipating approach to setpoint and damping oscillations."
    },
    {
        "id": "rq16",
        "topic": "PLC & Industrial Automation",
        "difficulty": "Beginner",
        "question": "In PLC Ladder Logic, what is the standard execution cycle order of every scan?",
        "options": [
            "Write Outputs -> Read Inputs -> Execute Program",
            "Read Physical Inputs -> Execute Ladder Logic -> Update Physical Outputs -> Housekeeping",
            "Execute Interrupts -> Reset Coils -> Power Down",
            "Compile Structured Text -> Erase Memory"
        ],
        "answer": 1,
        "explanation": "PLCs deterministically snapshot inputs into the input image table, evaluate all ladder rungs top-to-bottom, and then commit outputs."
    },
    {
        "id": "rq17",
        "topic": "PLC & Industrial Automation",
        "difficulty": "Intermediate",
        "question": "Why should industrial hardware Emergency Stop (E-Stop) pushbuttons be wired using Normally Closed (NC) fail-safe contacts?",
        "options": [
            "So any broken wire, loose terminal, or pressed button immediately interrupts the safety circuit",
            "Because NC buttons consume twice the current",
            "Because PLC inputs only detect 230V AC on NC pins",
            "To bypass the safety relay automatically"
        ],
        "answer": 0,
        "explanation": "With NC wiring, a broken conductor or unplugged switch breaks the safety loop just like pressing the E-Stop (fail-safe design)."
    },
    {
        "id": "rq18",
        "topic": "Computer Vision",
        "difficulty": "Intermediate",
        "question": "Before color thresholding (e.g., detecting an orange cone or green object under changing room light) in OpenCV, images are usually converted from BGR to which color space?",
        "options": ["RGB", "CMYK", "HSV (Hue, Saturation, Value)", "YUV420"],
        "answer": 2,
        "explanation": "HSV separates color hue (H) from brightness (V), making color segmentation much more robust to shadow and lighting changes."
    },
    {
        "id": "rq19",
        "topic": "Computer Vision",
        "difficulty": "Advanced",
        "question": "In autonomous mobile robots running 2D/3D SLAM, what does Loop Closure solve?",
        "options": [
            "Re-recognizing a previously visited landmark to distribute and eliminate accumulated odometry drift across the map",
            "Spinning the LiDAR motor faster during startup",
            "Increasing camera exposure at night",
            "Closing the battery BMS MOSFET"
        ],
        "answer": 0,
        "explanation": "Loop closure detects a revisited place and runs pose-graph optimization to correct accumulated odometry/scan-matching drift."
    },
    {
        "id": "rq20",
        "topic": "ROS 2 Middleware",
        "difficulty": "Beginner",
        "question": "In ROS 2, which communication pattern is best suited for continuous high-rate sensor streams like `/scan` (LaserScan) or `/odom`?",
        "options": ["Services (Request/Response)", "Topics (Publish/Subscribe)", "Parameters only", "Static URDF XML"],
        "answer": 1,
        "explanation": "Topics provide asynchronous many-to-many publish/subscribe streaming over DDS for continuous data like sensor scans and velocity commands."
    },
    {
        "id": "rq21",
        "topic": "ROS 2 Middleware",
        "difficulty": "Intermediate",
        "question": "Which standard ROS 2 package maintains the coordinate transform tree (e.g., `map -> odom -> base_link -> laser_frame`) over time?",
        "options": ["tf2_ros", "colcon_build", "rqt_plot", "rviz_imu_only"],
        "answer": 0,
        "explanation": "`tf2_ros` manages static and dynamic 3D coordinate frame transformations across robot links and world frames."
    },
    {
        "id": "rq22",
        "topic": "IoT in Robotics",
        "difficulty": "Beginner",
        "question": "Why is MQTT QoS 1 preferred over HTTP polling for sending telemetry alerts between an ESP32 fleet rover and cloud broker?",
        "options": [
            "MQTT uses lightweight pub/sub TCP frames with guaranteed at-least-once delivery (PUBACK) and tiny header overhead",
            "MQTT transmits lossless 4K video natively",
            "HTTP does not support JSON strings",
            "MQTT works without IP addresses"
        ],
        "answer": 0,
        "explanation": "MQTT has a 2-byte minimum header, persistent connection, and QoS levels (QoS 1 = PUBACK confirmation) ideal for embedded wireless robots."
    },
    {
        "id": "rq23",
        "topic": "AI & Advanced Topics",
        "difficulty": "Intermediate",
        "question": "Which ROS 2 planning architecture computes collision-free global & local paths for differential-drive AMRs using costmaps?",
        "options": ["Nav2 (ROS 2 Navigation Stack)", "Arduino Wire.h", "Modbus RTU", "L298N PWM"],
        "answer": 0,
        "explanation": "Nav2 combines global planners (NavFn/Smac), local controllers (DWB/MPPI/Regulated Pure Pursuit), and layered 2D costmaps for autonomous navigation."
    },
    {
        "id": "rq24",
        "topic": "AI & Advanced Topics",
        "difficulty": "Advanced",
        "question": "When bridging MoveIt 2 motion plans to physical or Gazebo-simulated 6-DOF robot arms, which framework executes hardware JointTrajectory commands at fixed control loops?",
        "options": ["ros2_control", "SQLite3", "CANopen DBC viewer", "TCRT5000 ADC"],
        "answer": 0,
        "explanation": "`ros2_control` runs deterministic controller loops (such as `joint_trajectory_controller`) interfacing with Gazebo or physical motor drivers."
    },
]


# =========================================================
# REAL MULTI-LANGUAGE EXECUTION HELPERS (PYTHON / C / C++)
# =========================================================

def _find_compiler(names: List[str], fallbacks: List[str]) -> Optional[str]:
    for name in names:
        resolved = shutil.which(name)
        if resolved:
            return resolved
    for path in fallbacks:
        if Path(path).exists():
            return path
    return None


def _normalize_output(text: str) -> str:
    lines = [line.rstrip() for line in (text or "").replace("\r", "").strip().splitlines()]
    return "\n".join(lines)


def _outputs_match(actual: str, expected: str) -> bool:
    norm_a = _normalize_output(actual)
    norm_e = _normalize_output(expected)
    if norm_a == norm_e:
        return True

    # Token-by-token numeric tolerance (helpful for robotics float kinematics/PID outputs)
    tokens_a = norm_a.replace(",", " ").split()
    tokens_e = norm_e.replace(",", " ").split()
    if len(tokens_a) == len(tokens_e) and len(tokens_a) > 0:
        all_match = True
        for ta, te in zip(tokens_a, tokens_e):
            if ta == te:
                continue
            try:
                fa = float(ta)
                fe = float(te)
                if abs(fa - fe) <= 0.05:
                    continue
            except ValueError:
                pass
            all_match = False
            break
        if all_match:
            return True
    return False


def _execute_python(code: str, stdin_data: str) -> Dict[str, Any]:
    tmp = None
    start = time.perf_counter()
    try:
        with tempfile.NamedTemporaryFile(mode="w", suffix=".py", delete=False, encoding="utf-8") as f:
            f.write(code)
            tmp = f.name
        proc = subprocess.run(
            [sys.executable, tmp],
            input=stdin_data,
            text=True,
            capture_output=True,
            timeout=5,
        )
        elapsed_ms = round((time.perf_counter() - start) * 1000, 2)
        if proc.returncode != 0:
            return {"success": False, "output": "", "error": proc.stderr.strip() or "Runtime Error", "runtimeMs": elapsed_ms}
        return {"success": True, "output": proc.stdout.strip(), "error": "", "runtimeMs": elapsed_ms}
    except subprocess.TimeoutExpired:
        return {"success": False, "output": "", "error": "Time Limit Exceeded (5s)", "runtimeMs": 5000.0}
    except Exception as exc:
        return {"success": False, "output": "", "error": str(exc), "runtimeMs": 0.0}
    finally:
        if tmp and os.path.exists(tmp):
            try:
                os.remove(tmp)
            except OSError:
                pass


def _execute_c_or_cpp(language: str, code: str, inputs: List[str]) -> List[Dict[str, Any]]:
    is_cpp = language in {"cpp", "c++", "arduino"}
    compiler = _find_compiler(
        ["g++", "clang++"] if is_cpp else ["gcc", "clang"],
        [r"C:\MinGW\bin\g++.exe", r"C:\msys64\mingw64\bin\g++.exe"]
        if is_cpp
        else [r"C:\MinGW\bin\gcc.exe", r"C:\msys64\mingw64\bin\gcc.exe"],
    )
    if not compiler:
        msg = "No C/C++ compiler (gcc/g++) found on server."
        return [{"success": False, "output": "", "error": msg, "runtimeMs": 0.0} for _ in inputs]

    cache_dir = Path(tempfile.gettempdir()) / "vp-robotics-ccache"
    cache_dir.mkdir(parents=True, exist_ok=True)
    key = hashlib.sha256(f"{compiler}|{language}|{code}".encode("utf-8")).hexdigest()[:24]
    bin_path = cache_dir / (f"{key}.exe" if os.name == "nt" else key)

    if not bin_path.exists():
        with tempfile.TemporaryDirectory(prefix="rob-cc-") as tmpdir:
            ext = ".cpp" if is_cpp else ".c"
            src = Path(tmpdir) / f"main{ext}"
            src.write_text(code, encoding="utf-8")
            tmp_bin = cache_dir / f".tmp-{key}-{os.getpid()}{'.exe' if os.name == 'nt' else ''}"
            cmd = [compiler, "-std=c++17" if is_cpp else "-std=c11", str(src), "-o", str(tmp_bin)]
            if os.name != "nt":
                cmd.append("-lm")
            try:
                comp = subprocess.run(cmd, text=True, capture_output=True, timeout=15, cwd=tmpdir)
            except subprocess.TimeoutExpired:
                tmp_bin.unlink(missing_ok=True)
                return [{"success": False, "output": "", "error": "Compilation Timed Out", "runtimeMs": 0.0} for _ in inputs]
            if comp.returncode != 0:
                tmp_bin.unlink(missing_ok=True)
                err = comp.stderr.strip() or comp.stdout.strip() or "Compilation Failed"
                return [{"success": False, "output": "", "error": err, "runtimeMs": 0.0} for _ in inputs]
            try:
                os.replace(tmp_bin, bin_path)
            except OSError:
                if not bin_path.exists():
                    shutil.copy2(tmp_bin, bin_path)
                tmp_bin.unlink(missing_ok=True)

    results: List[Dict[str, Any]] = []
    for idx, inp in enumerate(inputs):
        start = time.perf_counter()
        timeout_sec = 25 if (os.name == "nt" and idx == 0) else 5
        try:
            proc = subprocess.run([str(bin_path)], input=inp, text=True, capture_output=True, timeout=timeout_sec, cwd=str(cache_dir))
            elapsed_ms = round((time.perf_counter() - start) * 1000, 2)
            if proc.returncode != 0:
                results.append({"success": False, "output": "", "error": proc.stderr.strip() or f"Exit code {proc.returncode}", "runtimeMs": elapsed_ms})
            else:
                results.append({"success": True, "output": proc.stdout.strip(), "error": "", "runtimeMs": elapsed_ms})
        except subprocess.TimeoutExpired:
            results.append({"success": False, "output": "", "error": "Time Limit Exceeded", "runtimeMs": 5000.0})
        except Exception as exc:
            results.append({"success": False, "output": "", "error": str(exc), "runtimeMs": 0.0})
    return results


def _run_code_single(language: str, code: str, stdin_data: str) -> Dict[str, Any]:
    if len(code) > 50_000 or len(stdin_data) > 100_000:
        return {"success": False, "output": "", "error": "Code or input exceeds allowed size.", "runtimeMs": 0.0}
    lang = (language or "python").strip().lower()
    if lang in {"python", "python3"}:
        return _execute_python(code, stdin_data)
    if lang in {"c", "c11", "embedded-c", "cpp", "c++", "arduino"}:
        return _execute_c_or_cpp(lang, code, [stdin_data])[0]
    return {"success": False, "output": "", "error": f"Unsupported language '{language}'. Use python, c, or cpp.", "runtimeMs": 0.0}


def _build_dashboard_payload(db: Session, student: Student) -> Dict[str, Any]:
    _ensure_tables()
    rows = db.query(RoboticsProgress).filter(RoboticsProgress.student_id == student.id).all()
    completed_modules = sorted({r.item_id for r in rows if r.item_type == "module" and r.completed})
    solved_practice = sorted(
        {int(r.item_id) for r in rows if r.item_type == "practice" and r.completed and r.item_id.isdigit()}
    )
    completed_projects = sorted({r.item_id for r in rows if r.item_type == "project" and r.completed})

    quiz_rows = (
        db.query(RoboticsQuizAttempt)
        .filter(RoboticsQuizAttempt.student_id == student.id)
        .order_by(RoboticsQuizAttempt.attempted_at.desc())
        .limit(10)
        .all()
    )

    total_modules = 12
    total_practice = 100
    total_projects = 12

    # Overall weighted progress (modules 50%, practice 30%, projects 20%)
    mod_pct = (len(completed_modules) / total_modules) * 50.0
    prac_pct = (min(len(solved_practice), total_practice) / total_practice) * 30.0
    proj_pct = (min(len(completed_projects), total_projects) / total_projects) * 20.0
    progress_percent = min(100, round(mod_pct + prac_pct + proj_pct))

    # Active streak estimate based on activity rows
    streak_days = 1 if (rows or quiz_rows) else 0
    if len(rows) >= 5:
        streak_days = min(30, len(rows))

    return {
        "success": True,
        "student": {
            "id": student.id,
            "name": student.full_name,
            "department": student.department or "Robotics & Automation",
            "year": student.year or "Second Year",
        },
        "modulesCompleted": len(completed_modules),
        "modulesTotal": total_modules,
        "practiceSolved": len(solved_practice),
        "practiceTotal": total_practice,
        "projectsBuilt": len(completed_projects),
        "projectsTotal": total_projects,
        "streakDays": streak_days,
        "progressPercent": progress_percent,
        "completedModules": completed_modules,
        "solvedPracticeIds": solved_practice,
        "completedProjects": completed_projects,
        "recentQuizzes": [
            {
                "id": q.id,
                "topic": q.topic,
                "difficulty": q.difficulty,
                "score": q.score,
                "totalQuestions": q.total_questions,
                "percentage": q.percentage,
                "timeTakenSeconds": q.time_taken_seconds,
                "attemptedAt": q.attempted_at.isoformat() if q.attempted_at else "",
            }
            for q in quiz_rows
        ],
    }


# =========================================================
# ENDPOINTS
# =========================================================

@router.get("/dashboard")
def get_robotics_dashboard(
    student: Student = Depends(get_current_student_optional),
    db: Session = Depends(get_db),
):
    return _build_dashboard_payload(db, student)


@router.post("/module/complete")
def mark_robotics_module(
    req: ModuleCompleteRequest,
    student: Student = Depends(get_current_student_optional),
    db: Session = Depends(get_db),
):
    _ensure_tables()
    existing = (
        db.query(RoboticsProgress)
        .filter(
            RoboticsProgress.student_id == student.id,
            RoboticsProgress.item_type == "module",
            RoboticsProgress.item_id == req.module_id,
        )
        .first()
    )
    if existing:
        existing.completed = req.completed
        existing.score = req.score
        existing.updated_at = datetime.utcnow()
    else:
        db.add(
            RoboticsProgress(
                student_id=student.id,
                item_type="module",
                item_id=req.module_id,
                completed=req.completed,
                score=req.score,
            )
        )
    db.commit()
    return _build_dashboard_payload(db, student)


@router.post("/project/submit")
def submit_robotics_project(
    req: ProjectSubmitRequest,
    student: Student = Depends(get_current_student_optional),
    db: Session = Depends(get_db),
):
    _ensure_tables()
    existing = (
        db.query(RoboticsProgress)
        .filter(
            RoboticsProgress.student_id == student.id,
            RoboticsProgress.item_type == "project",
            RoboticsProgress.item_id == req.slug,
        )
        .first()
    )
    if existing:
        existing.completed = req.completed
        existing.github_url = req.github_url or existing.github_url
        existing.notes = req.notes or existing.notes
        existing.updated_at = datetime.utcnow()
    else:
        db.add(
            RoboticsProgress(
                student_id=student.id,
                item_type="project",
                item_id=req.slug,
                completed=req.completed,
                github_url=req.github_url,
                notes=req.notes,
            )
        )
    db.commit()
    return _build_dashboard_payload(db, student)


@router.post("/practice/run")
def run_robotics_practice(req: PracticeRunRequest):
    if not req.code.strip():
        return {"success": False, "output": "", "error": "Code cannot be empty."}
    return _run_code_single(req.language, req.code, req.input)


@router.post("/practice/submit")
def submit_robotics_practice(
    req: PracticeSubmitRequest,
    student: Student = Depends(get_current_student_optional),
    db: Session = Depends(get_db),
):
    _ensure_tables()
    if not req.code.strip():
        return {"success": False, "passed": 0, "total": len(req.testCases), "message": "Empty code submission.", "testResults": []}

    lang = (req.language or "python").strip().lower()
    if lang in {"c", "c11", "embedded-c", "cpp", "c++", "arduino"}:
        batch = _execute_c_or_cpp(lang, req.code, [tc.input for tc in req.testCases])
    else:
        batch = [_run_code_single(lang, req.code, tc.input) for tc in req.testCases]

    test_results = []
    passed = 0
    for idx, tc in enumerate(req.testCases):
        res = batch[idx]
        if not res["success"]:
            test_results.append({
                "testCase": idx + 1,
                "input": tc.input,
                "passed": False,
                "actual": "",
                "expected": tc.expected,
                "error": res["error"],
                "runtimeMs": res.get("runtimeMs", 0.0),
            })
            continue
        actual = _normalize_output(res["output"])
        expected = _normalize_output(tc.expected)
        ok = _outputs_match(actual, expected)
        if ok:
            passed += 1
        test_results.append({
            "testCase": idx + 1,
            "input": tc.input,
            "passed": ok,
            "actual": actual,
            "expected": expected,
            "error": "" if ok else "Output mismatch",
            "runtimeMs": res.get("runtimeMs", 0.0),
        })

    total = len(req.testCases)
    all_ok = total > 0 and passed == total
    if all_ok:
        existing = (
            db.query(RoboticsProgress)
            .filter(
                RoboticsProgress.student_id == student.id,
                RoboticsProgress.item_type == "practice",
                RoboticsProgress.item_id == str(req.problem_id),
            )
            .first()
        )
        if existing:
            existing.completed = True
            existing.language = lang
            existing.submitted_code = req.code
            existing.score = 100.0
            existing.updated_at = datetime.utcnow()
        else:
            db.add(
                RoboticsProgress(
                    student_id=student.id,
                    item_type="practice",
                    item_id=str(req.problem_id),
                    completed=True,
                    language=lang,
                    submitted_code=req.code,
                    score=100.0,
                )
            )
        db.commit()

    dashboard = _build_dashboard_payload(db, student)
    return {
        "success": all_ok,
        "problemId": req.problem_id,
        "passed": passed,
        "total": total,
        "message": "All test cases passed! Progress saved to MySQL." if all_ok else f"Passed {passed}/{total} test cases.",
        "testResults": test_results,
        "dashboard": dashboard,
    }


@router.get("/quiz/questions")
def get_robotics_quiz_questions(
    topic: str = Query("All Topics"),
    difficulty: str = Query("Mixed"),
    limit: int = Query(10, ge=5, le=24),
):
    filtered = list(ROBOTICS_QUIZ_BANK)
    if topic and topic != "All Topics":
        filtered = [q for q in filtered if q["topic"].lower() == topic.lower()]
    if difficulty and difficulty != "Mixed":
        filtered = [q for q in filtered if q["difficulty"].lower() == difficulty.lower()]
    if not filtered:
        filtered = list(ROBOTICS_QUIZ_BANK)

    selected = filtered[:limit]
    return {
        "success": True,
        "topic": topic,
        "difficulty": difficulty,
        "totalAvailable": len(ROBOTICS_QUIZ_BANK),
        "questions": [
            {
                "id": q["id"],
                "topic": q["topic"],
                "difficulty": q["difficulty"],
                "question": q["question"],
                "options": q["options"],
            }
            for q in selected
        ],
    }


@router.post("/quiz/submit")
def submit_robotics_quiz(
    req: QuizSubmitRequest,
    student: Student = Depends(get_current_student_optional),
    db: Session = Depends(get_db),
):
    _ensure_tables()
    q_map = {q["id"]: q for q in ROBOTICS_QUIZ_BANK}
    results = []
    score = 0
    for qid, chosen_idx in req.answers.items():
        q = q_map.get(qid)
        if not q:
            continue
        correct_idx = q["answer"]
        is_correct = int(chosen_idx) == int(correct_idx)
        if is_correct:
            score += 1
        results.append({
            "id": qid,
            "question": q["question"],
            "topic": q["topic"],
            "chosenIndex": chosen_idx,
            "correctIndex": correct_idx,
            "isCorrect": is_correct,
            "correctOption": q["options"][correct_idx],
            "explanation": q["explanation"],
        })

    total = len(results) if results else 1
    pct = round((score / total) * 100.0, 1)

    attempt = RoboticsQuizAttempt(
        student_id=student.id,
        topic=req.topic,
        difficulty=req.difficulty,
        score=score,
        total_questions=total,
        percentage=pct,
        time_taken_seconds=req.time_taken_seconds,
        details_json=json.dumps(results),
    )
    db.add(attempt)
    db.commit()

    return {
        "success": True,
        "score": score,
        "totalQuestions": total,
        "percentage": pct,
        "passed": pct >= 60.0,
        "results": results,
        "dashboard": _build_dashboard_payload(db, student),
    }


_GITHUB_CACHE: Dict[str, Any] = {"ts": 0.0, "data": []}
ROBOTICS_REPOS = [
    ("ros2/ros2", "ROS 2 Middleware"),
    ("opencv/opencv", "OpenCV Vision"),
    ("espressif/arduino-esp32", "Arduino ESP32"),
    ("thiagoralves/OpenPLC_v3", "OpenPLC Industrial"),
    ("murtazahassan/lineFollowerPID", "PID Line Follower"),
]


@router.get("/ecosystem")
def get_robotics_github_ecosystem():
    now = time.time()
    if _GITHUB_CACHE["data"] and (now - _GITHUB_CACHE["ts"] < 300):
        return {"success": True, "repos": _GITHUB_CACHE["data"]}
    out = []
    for slug, label in ROBOTICS_REPOS:
        try:
            req = urllib.request.Request(
                f"https://api.github.com/repos/{slug}",
                headers={"User-Agent": "VP-Robotics-Hub/1.0", "Accept": "application/json"},
            )
            with urllib.request.urlopen(req, timeout=5) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                out.append({
                    "repo": slug,
                    "label": label,
                    "stars": data.get("stargazers_count", 0),
                    "language": data.get("language") or "C++",
                    "url": data.get("html_url", f"https://github.com/{slug}"),
                    "live": True,
                })
        except Exception as exc:
            out.append({"repo": slug, "label": label, "url": f"https://github.com/{slug}", "live": False, "error": str(exc)})
    if any(r.get("live") for r in out):
        _GITHUB_CACHE["ts"] = now
        _GITHUB_CACHE["data"] = out
    return {"success": True, "repos": out}

