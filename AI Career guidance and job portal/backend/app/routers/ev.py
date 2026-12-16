from datetime import datetime
import json
import time
from typing import Any, Dict, List
import urllib.request

from fastapi import APIRouter, Depends, Query
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database import Base, engine, get_db
from app.models.ev import EvProgress, EvQuizAttempt
from app.models.student import Student
from app.routers.robotics import (
    _execute_c_or_cpp,
    _normalize_output,
    _outputs_match,
    _run_code_single,
    get_current_student_optional,
)


router = APIRouter(
    prefix="/api/ev",
    tags=["EV Power & Electronics Hub"],
)


def _ensure_tables() -> None:
    try:
        Base.metadata.create_all(bind=engine)
    except Exception:
        pass


_ensure_tables()


# =========================================================
# REQUEST SCHEMAS
# =========================================================

class EvModuleCompleteRequest(BaseModel):
    module_id: str
    completed: bool = True
    score: float = 100.0


class EvProjectSubmitRequest(BaseModel):
    slug: str
    github_url: str = ""
    notes: str = ""
    completed: bool = True


class EvPracticeRunRequest(BaseModel):
    problem_id: int = 1
    language: str = "python"
    code: str
    input: str = ""


class EvPracticeTestCase(BaseModel):
    input: str = ""
    expected: str = ""


class EvPracticeSubmitRequest(BaseModel):
    problem_id: int
    language: str = "python"
    code: str
    testCases: List[EvPracticeTestCase]


class EvQuizSubmitRequest(BaseModel):
    topic: str = "All Topics"
    difficulty: str = "Mixed"
    answers: Dict[str, int]
    time_taken_seconds: int = 60


# =========================================================
# VERIFIED EV POWER & ELECTRONICS QUIZ BANK (24 QUESTIONS)
# =========================================================

EV_QUIZ_BANK: List[Dict[str, Any]] = [
    {
        "id": "evq1",
        "topic": "Circuit Analysis (DC/AC)",
        "difficulty": "Beginner",
        "question": "A 400V EV HV bus delivers 80 kW peak acceleration power to the traction inverter. What DC bus current flows?",
        "options": ["100 A", "200 A", "320 A", "40 A"],
        "answer": 1,
        "explanation": "Power P = V × I => I = 80,000 W / 400 V = 200 A."
    },
    {
        "id": "evq2",
        "topic": "Circuit Analysis (DC/AC)",
        "difficulty": "Beginner",
        "question": "Why does an HV battery junction box engage a pre-charge resistor before closing the main HV+ contactor?",
        "options": [
            "To limit the huge inrush current into uncharged inverter DC-link capacitors",
            "To double battery open-circuit voltage",
            "To discharge lithium cells during parking",
            "To convert DC directly into 3-phase AC"
        ],
        "answer": 0,
        "explanation": "Uncharged DC-link capacitors look like a short circuit at t=0; pre-charging through a power resistor prevents contactor arc-welding."
    },
    {
        "id": "evq3",
        "topic": "Circuit Analysis (DC/AC)",
        "difficulty": "Intermediate",
        "question": "In a balanced 3-phase Y-connected AC induction traction motor with line-to-line RMS voltage V_LL = 240V, I_L = 100A, PF = 0.85, what is real electrical input power?",
        "options": ["20.4 kW", "35.3 kW", "41.6 kW", "72.0 kW"],
        "answer": 1,
        "explanation": "P = √3 × V_LL × I_L × cos(φ) = 1.732 × 240 × 100 × 0.85 ≈ 35,333 W = 35.3 kW."
    },
    {
        "id": "evq4",
        "topic": "Circuit Analysis (DC/AC)",
        "difficulty": "Intermediate",
        "question": "During AC sinusoidal PWM grid rectification, what does Total Harmonic Distortion (THD) measure?",
        "options": [
            "Ratio of RMS harmonic current distortion components to fundamental frequency RMS component",
            "DC link ripple voltage percentage only",
            "Peak IGBT junction temperature",
            "Number of winding poles inside motor stator"
        ],
        "answer": 0,
        "explanation": "THD = sqrt(sum(Ih^2)) / I1 quantifies grid current distortion from non-linear rectifiers."
    },
    {
        "id": "evq5",
        "topic": "Power Electronics (Switching Devices)",
        "difficulty": "Beginner",
        "question": "For an ideal synchronous Buck DC-DC converter stepping 48V down to 12V to power vehicle 12V auxiliaries, what steady-state duty cycle D is needed?",
        "options": ["15%", "25%", "50%", "75%"],
        "answer": 1,
        "explanation": "In continuous conduction mode (CCM), Vout = D × Vin => D = 12 / 48 = 0.25 (25%)."
    },
    {
        "id": "evq6",
        "topic": "Power Electronics (Switching Devices)",
        "difficulty": "Intermediate",
        "question": "Why are Silicon Carbide (SiC) MOSFETs increasingly preferred over Silicon IGBTs in 800V EV traction inverters?",
        "options": [
            "Lower switching losses at high kHz frequencies, zero tail current, and higher thermal conductivity",
            "They require no gate driver IC",
            "They operate strictly below 12V DC",
            "They contain internal permanent magnets"
        ],
        "answer": 0,
        "explanation": "Wide-bandgap SiC MOSFETs eliminate IGBT turn-off tail current, boosting inverter efficiency & range by 5–8%."
    },
    {
        "id": "evq7",
        "topic": "Power Electronics (Switching Devices)",
        "difficulty": "Intermediate",
        "question": "Why must traction inverter gate drivers insert 1–2 µs of 'dead-time' between upper and lower half-bridge switches?",
        "options": [
            "To prevent shoot-through short circuits across the high-voltage DC bus",
            "To boost stator flux by 20%",
            "To charge the 12V lead-acid battery",
            "To reduce copper wire gauge"
        ],
        "answer": 0,
        "explanation": "Dead-time ensures the outgoing transistor fully turns off before the complementary switch turns on."
    },
    {
        "id": "evq8",
        "topic": "Power Electronics (Switching Devices)",
        "difficulty": "Advanced",
        "question": "What maximum fundamental line-to-line RMS voltage can a 3-phase inverter output using Space Vector PWM (SVPWM) vs standard SPWM from DC bus Vdc?",
        "options": [
            "SVPWM delivers ~15.47% higher linear modulation amplitude (Vdc / √2 vs Vdc / √(8/3))",
            "SPWM delivers 2x higher voltage than SVPWM",
            "Both produce identical line-to-line peaks",
            "SVPWM outputs DC only"
        ],
        "answer": 0,
        "explanation": "SVPWM increases max linear modulation radius from Vdc/2 to Vdc/√3 (a 2/√3 ≈ 1.1547 boost)."
    },
    {
        "id": "evq9",
        "topic": "Electric Machines",
        "difficulty": "Beginner",
        "question": "For a 4-pole-pair (8-pole) PMSM EV traction motor driven at 120 Hz electrical frequency, what is mechanical rotor synchronous speed in RPM?",
        "options": ["900 RPM", "1800 RPM", "3600 RPM", "600 RPM"],
        "answer": 1,
        "explanation": "N_rpm = (120 × f_elec) / Poles = (120 × 120) / 8 = 1800 RPM."
    },
    {
        "id": "evq10",
        "topic": "Electric Machines",
        "difficulty": "Intermediate",
        "question": "In Field-Oriented Control (FOC) of a PMSM motor, the Clarke + Park transforms convert 3-phase AC currents into two orthogonal DC components. Which controls electromagnetic torque?",
        "options": ["d-axis current (Id)", "q-axis current (Iq)", "Zero-sequence current (I0)", "Rotor slip frequency"],
        "answer": 1,
        "explanation": "Keeping Id=0 (below base speed) aligns stator current perpendicular to rotor flux along q-axis, maximizing torque per ampere (Iq)."
    },
    {
        "id": "evq11",
        "topic": "Electric Machines",
        "difficulty": "Intermediate",
        "question": "How does a PMSM EV motor exceed its rated base speed when battery voltage hits inverter ceiling?",
        "options": [
            "Injecting negative d-axis current (-Id) for Field / Flux Weakening to counter back-EMF",
            "Shorting stator phases directly to ground",
            "Disconnecting battery BMS",
            "Reversing DC polarity"
        ],
        "answer": 0,
        "explanation": "Negative Id opposes permanent magnet air-gap flux, lowering back-EMF so the motor spins faster at constant power."
    },
    {
        "id": "evq12",
        "topic": "Electric Machines",
        "difficulty": "Beginner",
        "question": "An EV motor delivers 250 N·m torque at 3000 RPM. What mechanical shaft power is produced?",
        "options": ["39.3 kW", "78.5 kW", "150 kW", "12.5 kW"],
        "answer": 1,
        "explanation": "P = τ × ω = 250 × (2π × 3000 / 60) = 250 × 314.16 ≈ 78,540 W ≈ 78.5 kW."
    },
    {
        "id": "evq13",
        "topic": "Battery Management Systems",
        "difficulty": "Beginner",
        "question": "A lithium-ion EV pack is configured as 96S4P using 3.7V nominal, 5Ah cells. What are pack nominal voltage and total energy (kWh)?",
        "options": ["355.2 V / 7.10 kWh", "192 V / 3.55 kWh", "355.2 V / 1.77 kWh", "400 V / 14.2 kWh"],
        "answer": 0,
        "explanation": "V_nom = 96 × 3.7 = 355.2 V; Capacity = 4 × 5Ah = 20 Ah; Energy = 355.2 × 20 = 7,104 Wh = 7.10 kWh."
    },
    {
        "id": "evq14",
        "topic": "Battery Management Systems",
        "difficulty": "Intermediate",
        "question": "Which BMS hardware balancing topology dissipates excess charge of high-voltage cells as heat through bleed resistors?",
        "options": ["Active inductive shuttling", "Passive dissipative balancing", "Flying-capacitor balancing", "DC-DC pack-to-cell balancing"],
        "answer": 1,
        "explanation": "Passive balancing turns on MOSFET bleed switches across top-voltage cells until all series cells match."
    },
    {
        "id": "evq15",
        "topic": "Battery Management Systems",
        "difficulty": "Intermediate",
        "question": "Why does modern automotive BMS combine Coulomb Counting (∫I dt) with Extended Kalman Filter (EKF) OCV lookup for State of Charge (SoC)?",
        "options": [
            "Pure Coulomb counting accumulates current sensor drift, whereas EKF corrects drift dynamically using terminal voltage model",
            "EKF warms up cold cells",
            "Coulomb counting ignores discharge current",
            "Kalman filter raises cell nominal voltage"
        ],
        "answer": 0,
        "explanation": "EKF fuses open-circuit-voltage dynamics with current integration to eliminate offset drift & initial error."
    },
    {
        "id": "evq16",
        "topic": "Battery Management Systems",
        "difficulty": "Beginner",
        "question": "Within an NMC/NCA lithium-ion cell, continuous overcharging above 4.25V risks triggering:",
        "options": [
            "Cathode breakdown, lithium plating, SEI growth, and thermal runaway",
            "Permanent SoC accuracy improvement",
            "Higher motor efficiency",
            "Lower internal resistance forever"
        ],
        "answer": 0,
        "explanation": "Exceeding upper voltage cutoffs drives exothermic electrolyte decomposition & thermal runaway risk."
    },
    {
        "id": "evq17",
        "topic": "EV Control Systems",
        "difficulty": "Beginner",
        "question": "During regenerative braking on an EV, how does the traction inverter act to recharge the battery?",
        "options": [
            "Operates as an active Boost rectifier returning mechanical kinetic energy into the HV DC bus",
            "Connects brake lights directly across battery",
            "Disables all 6 IGBT gates permanently",
            "Reverses wheel rotation direction"
        ],
        "answer": 0,
        "explanation": "Applying negative torque current (-Iq) turns the motor into a generator and boosts back-EMF onto the HV DC bus."
    },
    {
        "id": "evq18",
        "topic": "EV Control Systems",
        "difficulty": "Intermediate",
        "question": "Which high-reliability differential bus protocol connects the Vehicle Control Unit (VCU), BMS, and Inverter at 500 kbps – 1 Mbps inside EVs?",
        "options": ["CAN / CAN-FD Bus", "9600-baud RS232", "OneWire", "PS/2 serial"],
        "answer": 0,
        "explanation": "Controller Area Network (ISO 11898 CAN / CAN-FD) provides EMI-immune twisted-pair arbitration for safety-critical ECUs."
    },
    {
        "id": "evq19",
        "topic": "EV Control Systems",
        "difficulty": "Intermediate",
        "question": "In CCS/Type-2 AC EVSE charging, what does the Control Pilot (CP) 1 kHz PWM duty cycle communicate from the charger wallbox to the vehicle OBC?",
        "options": [
            "Maximum allowed AC charging current limit in Amperes",
            "Battery warranty date",
            "Motor pole count",
            "Tire pressure psi"
        ],
        "answer": 0,
        "explanation": "SAE J1772 / IEC 61851 maps 1 kHz CP duty cycle (e.g. 50% -> 30A) to inform the onboard charger of cable/supply capacity."
    },
    {
        "id": "evq20",
        "topic": "EV Control Systems",
        "difficulty": "Advanced",
        "question": "Which open networking standard manages authorization, live kWh metering, and smart charging schedules between EV chargers and cloud CSMS?",
        "options": ["OCPP (Open Charge Point Protocol)", "SMTP", "FTP", "TFTP"],
        "answer": 0,
        "explanation": "OCPP 1.6J / 2.0.1 over WebSockets standardizes EV charger <-> backend central system operations."
    },
    {
        "id": "evq21",
        "topic": "Hybrid Powertrains",
        "difficulty": "Beginner",
        "question": "In a Series Hybrid Electric Vehicle (Series HEV), how is mechanical power delivered to the wheels?",
        "options": [
            "Internal combustion engine drives only a generator; 100% wheel traction comes from the electric motor",
            "Engine shaft bolts solidly to rear axle with zero motor",
            "Solar panels spin differential directly",
            "Hydraulic pumps drive tires"
        ],
        "answer": 0,
        "explanation": "Series HEV decouples ICE RPM from wheel speed cleanly; the engine charges the DC bus/battery via a generator."
    },
    {
        "id": "evq22",
        "topic": "Hybrid Powertrains",
        "difficulty": "Intermediate",
        "question": "What mechanical device enables Series-Parallel (Power-Split) hybrids like the Toyota Prius to blend engine and motor power seamlessly without a stepped gearbox?",
        "options": ["Planetary Gear Set (e-CVT power-split device)", "Centrifugal clutch only", "Worm gear differential", "Chain sprocket"],
        "answer": 0,
        "explanation": "Sun, Carrier, and Ring gears of a planetary gearset continuously split engine torque between generator MG1 and wheels."
    },
    {
        "id": "evq23",
        "topic": "Hybrid Powertrains",
        "difficulty": "Intermediate",
        "question": "What distinguishes a PHEV (Plug-In Hybrid) from a standard HEV?",
        "options": [
            "Larger rechargeable battery pack with an external AC/DC grid charge port allowing pure electric zero-tailpipe commutes",
            "Uses hydrogen fuel cells only",
            "Lacks an electric motor",
            "Has zero regenerative braking"
        ],
        "answer": 0,
        "explanation": "PHEVs carry onboard chargers and larger batteries specifically to operate EV-only over daily distances."
    },
    {
        "id": "evq24",
        "topic": "Hybrid Powertrains",
        "difficulty": "Advanced",
        "question": "On a solar PV EV charging microgrid, what algorithm continuously varies buck/boost duty cycle to extract peak panel watts under changing cloud irradiance?",
        "options": [
            "MPPT (Maximum Power Point Tracking — Perturb & Observe / Incremental Conductance)",
            "Open-loop constant 50% duty cycle",
            "Delta-Sigma audio modulation",
            "Linear shunt resistor dumping"
        ],
        "answer": 0,
        "explanation": "MPPT tracks the moving Maximum Power Point voltage V_mpp across solar I-V curves dynamically."
    },
]


def _build_dashboard_payload(db: Session, student: Student) -> Dict[str, Any]:
    _ensure_tables()
    rows = db.query(EvProgress).filter(EvProgress.student_id == student.id).all()
    completed_modules = sorted({r.item_id for r in rows if r.item_type == "module" and r.completed})
    solved_practice = sorted(
        {int(r.item_id) for r in rows if r.item_type == "practice" and r.completed and r.item_id.isdigit()}
    )
    completed_projects = sorted({r.item_id for r in rows if r.item_type == "project" and r.completed})

    quiz_rows = (
        db.query(EvQuizAttempt)
        .filter(EvQuizAttempt.student_id == student.id)
        .order_by(EvQuizAttempt.attempted_at.desc())
        .limit(10)
        .all()
    )

    total_modules = 6
    total_practice = 100
    total_projects = 12

    mod_pct = (len(completed_modules) / total_modules) * 50.0
    prac_pct = (min(len(solved_practice), total_practice) / total_practice) * 30.0
    proj_pct = (min(len(completed_projects), total_projects) / total_projects) * 20.0
    progress_percent = min(100, round(mod_pct + prac_pct + proj_pct))

    streak_days = 1 if (rows or quiz_rows) else 0
    if len(rows) >= 5:
        streak_days = min(30, len(rows))

    return {
        "success": True,
        "student": {
            "id": student.id,
            "name": student.full_name,
            "department": student.department or "EV & Automation Engineering",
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
                "score": q.score,
                "totalQuestions": q.total_questions,
                "percentage": q.percentage,
                "attemptedAt": q.attempted_at.isoformat() if q.attempted_at else "",
            }
            for q in quiz_rows
        ],
    }


@router.get("/dashboard")
def get_ev_dashboard(
    student: Student = Depends(get_current_student_optional),
    db: Session = Depends(get_db),
):
    return _build_dashboard_payload(db, student)


@router.post("/module/complete")
def mark_ev_module(
    req: EvModuleCompleteRequest,
    student: Student = Depends(get_current_student_optional),
    db: Session = Depends(get_db),
):
    _ensure_tables()
    existing = (
        db.query(EvProgress)
        .filter(
            EvProgress.student_id == student.id,
            EvProgress.item_type == "module",
            EvProgress.item_id == req.module_id,
        )
        .first()
    )
    if existing:
        existing.completed = req.completed
        existing.score = req.score
        existing.updated_at = datetime.utcnow()
    else:
        db.add(
            EvProgress(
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
def submit_ev_project(
    req: EvProjectSubmitRequest,
    student: Student = Depends(get_current_student_optional),
    db: Session = Depends(get_db),
):
    _ensure_tables()
    existing = (
        db.query(EvProgress)
        .filter(
            EvProgress.student_id == student.id,
            EvProgress.item_type == "project",
            EvProgress.item_id == req.slug,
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
            EvProgress(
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
def run_ev_practice(req: EvPracticeRunRequest):
    if not req.code.strip():
        return {"success": False, "output": "", "error": "Code cannot be empty."}
    return _run_code_single(req.language, req.code, req.input)


@router.post("/practice/submit")
def submit_ev_practice(
    req: EvPracticeSubmitRequest,
    student: Student = Depends(get_current_student_optional),
    db: Session = Depends(get_db),
):
    _ensure_tables()
    if not req.code.strip():
        return {"success": False, "passed": 0, "total": len(req.testCases), "message": "Empty submission.", "testResults": []}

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
            db.query(EvProgress)
            .filter(
                EvProgress.student_id == student.id,
                EvProgress.item_type == "practice",
                EvProgress.item_id == str(req.problem_id),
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
                EvProgress(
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
        "message": "All test cases passed! Saved to MySQL." if all_ok else f"Passed {passed}/{total} test cases.",
        "testResults": test_results,
        "dashboard": dashboard,
    }


@router.get("/quiz/questions")
def get_ev_quiz_questions(
    topic: str = Query("All Topics"),
    limit: int = Query(10, ge=4, le=24),
):
    filtered = list(EV_QUIZ_BANK)
    if topic and topic != "All Topics":
        filtered = [q for q in filtered if q["topic"].lower() == topic.lower()]
    if not filtered:
        filtered = list(EV_QUIZ_BANK)
    return {
        "success": True,
        "topic": topic,
        "totalAvailable": len(EV_QUIZ_BANK),
        "questions": [
            {"id": q["id"], "topic": q["topic"], "difficulty": q["difficulty"], "question": q["question"], "options": q["options"]}
            for q in filtered[:limit]
        ],
    }


@router.post("/quiz/submit")
def submit_ev_quiz(
    req: EvQuizSubmitRequest,
    student: Student = Depends(get_current_student_optional),
    db: Session = Depends(get_db),
):
    _ensure_tables()
    q_map = {q["id"]: q for q in EV_QUIZ_BANK}
    results = []
    score = 0
    for qid, chosen in req.answers.items():
        q = q_map.get(qid)
        if not q:
            continue
        ok = int(chosen) == int(q["answer"])
        if ok:
            score += 1
        results.append({
            "id": qid,
            "question": q["question"],
            "isCorrect": ok,
            "correctOption": q["options"][q["answer"]],
            "explanation": q["explanation"],
        })

    total = len(results) if results else 1
    pct = round((score / total) * 100.0, 1)
    db.add(
        EvQuizAttempt(
            student_id=student.id,
            topic=req.topic,
            difficulty=req.difficulty,
            score=score,
            total_questions=total,
            percentage=pct,
            time_taken_seconds=req.time_taken_seconds,
            details_json=json.dumps(results),
        )
    )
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


_EV_GITHUB_CACHE: Dict[str, Any] = {"ts": 0.0, "data": []}
EV_REPOS = [
    ("vedderb/bldc", "VESC BLDC / FOC Motor Firmware"),
    ("vedderb/vesc_bms_fw", "VESC Smart BMS Firmware"),
    ("ShellRechargeSolutionsEU/ocpp", "Python OCPP Charging Protocol"),
    ("m0in92/EV_sim", "EV Powertrain Drive Cycle Sim"),
    ("Akalinismet/4S-Smart-BMS-STM32", "STM32 + ESP32 Smart BMS Hardware"),
]


@router.get("/ecosystem")
def get_ev_github_ecosystem():
    now = time.time()
    if _EV_GITHUB_CACHE["data"] and (now - _EV_GITHUB_CACHE["ts"] < 300):
        return {"success": True, "repos": _EV_GITHUB_CACHE["data"]}
    out = []
    for slug, label in EV_REPOS:
        try:
            req = urllib.request.Request(
                f"https://api.github.com/repos/{slug}",
                headers={"User-Agent": "VP-EV-Hub/1.0", "Accept": "application/json"},
            )
            with urllib.request.urlopen(req, timeout=5) as resp:
                d = json.loads(resp.read().decode("utf-8"))
                out.append({
                    "repo": slug,
                    "label": label,
                    "stars": d.get("stargazers_count", 0),
                    "url": d.get("html_url", f"https://github.com/{slug}"),
                    "live": True,
                })
        except Exception as exc:
            out.append({"repo": slug, "label": label, "url": f"https://github.com/{slug}", "live": False, "error": str(exc)})
    if any(r.get("live") for r in out):
        _EV_GITHUB_CACHE["ts"] = now
        _EV_GITHUB_CACHE["data"] = out
    return {"success": True, "repos": out}

