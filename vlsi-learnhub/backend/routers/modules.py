from typing import Optional
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models.vlsi_models import LearningModule, Lesson, StudentProfile, StudentProgress, User
from routers.auth import _touch_activity
from schemas.vlsi_schemas import LessonCompleteRequest
from security.auth import get_current_user, get_current_user_optional
from services.seed_data import evaluate_user_achievements

router = APIRouter(prefix="/api", tags=["Modules & Roadmap"])


@router.get("/modules")
def list_modules(
    current_user: Optional[User] = Depends(get_current_user_optional),
    db: Session = Depends(get_db),
):
    modules = db.query(LearningModule).order_by(LearningModule.module_number).all()
    completed_ids = set()
    if current_user:
        rows = (
            db.query(StudentProgress.lesson_id)
            .filter(StudentProgress.user_id == current_user.id, StudentProgress.status == "completed")
            .all()
        )
        completed_ids = {r[0] for r in rows}

    result = []
    for m in modules:
        lesson_list = sorted(m.lessons, key=lambda x: x.lesson_order)
        done_count = sum(1 for l in lesson_list if l.id in completed_ids)
        total_count = len(lesson_list)
        pct = round((done_count / total_count) * 100, 1) if total_count else 0.0
        result.append(
            {
                "id": m.id,
                "module_number": m.module_number,
                "slug": m.slug,
                "title": m.title,
                "subtitle": m.subtitle,
                "semester_tag": m.semester_tag,
                "difficulty": m.difficulty,
                "estimated_hours": float(m.estimated_hours),
                "icon_name": m.icon_name,
                "accent_color": m.accent_color,
                "overview": m.overview,
                "total_lessons": total_count,
                "completed_lessons": done_count,
                "progress_percent": pct,
                "is_completed": total_count > 0 and done_count >= total_count,
                "lessons_preview": [{"id": l.id, "slug": l.slug, "title": l.title, "completed": l.id in completed_ids} for l in lesson_list],
            }
        )
    return {"modules": result}


@router.get("/modules/{slug}")
def get_module_detail(
    slug: str,
    current_user: Optional[User] = Depends(get_current_user_optional),
    db: Session = Depends(get_db),
):
    mod = db.query(LearningModule).filter(LearningModule.slug == slug).first()
    if not mod:
        raise HTTPException(status_code=404, detail=f"Module '{slug}' not found.")

    completed_ids = set()
    if current_user:
        rows = (
            db.query(StudentProgress.lesson_id)
            .filter(
                StudentProgress.user_id == current_user.id,
                StudentProgress.module_id == mod.id,
                StudentProgress.status == "completed",
            )
            .all()
        )
        completed_ids = {r[0] for r in rows}

    lessons_out = []
    sorted_lessons = sorted(mod.lessons, key=lambda x: x.lesson_order)
    for l in sorted_lessons:
        lessons_out.append(
            {
                "id": l.id,
                "lesson_order": l.lesson_order,
                "slug": l.slug,
                "title": l.title,
                "summary": l.summary,
                "detailed_notes": l.detailed_notes,
                "real_world_example": l.real_world_example,
                "diagram_type": l.diagram_type,
                "practice_questions": l.practice_questions_json or [],
                "mcq_check": l.mcq_check_json or {},
                "resources": l.resources_json or [],
                "estimated_minutes": l.estimated_minutes,
                "completed": l.id in completed_ids,
            }
        )

    done_count = sum(1 for l in lessons_out if l["completed"])
    total_count = len(lessons_out)
    return {
        "module": {
            "id": mod.id,
            "module_number": mod.module_number,
            "slug": mod.slug,
            "title": mod.title,
            "subtitle": mod.subtitle,
            "semester_tag": mod.semester_tag,
            "difficulty": mod.difficulty,
            "estimated_hours": float(mod.estimated_hours),
            "icon_name": mod.icon_name,
            "accent_color": mod.accent_color,
            "overview": mod.overview,
            "real_world_context": mod.real_world_context,
            "completed_lessons": done_count,
            "total_lessons": total_count,
            "progress_percent": round((done_count / total_count) * 100, 1) if total_count else 0.0,
        },
        "lessons": lessons_out,
    }


@router.post("/lessons/{lesson_id}/complete")
def toggle_lesson_completion(
    lesson_id: int,
    payload: LessonCompleteRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    lesson = db.query(Lesson).filter(Lesson.id == lesson_id).first()
    if not lesson:
        raise HTTPException(status_code=404, detail="Lesson not found.")

    existing = (
        db.query(StudentProgress)
        .filter(StudentProgress.user_id == current_user.id, StudentProgress.lesson_id == lesson.id)
        .first()
    )

    if payload.completed:
        if existing:
            existing.status = "completed"
            existing.time_spent_minutes = payload.time_spent_minutes
        else:
            db.add(
                StudentProgress(
                    user_id=current_user.id,
                    module_id=lesson.module_id,
                    lesson_id=lesson.id,
                    status="completed",
                    time_spent_minutes=payload.time_spent_minutes,
                )
            )
        profile = db.query(StudentProfile).filter(StudentProfile.user_id == current_user.id).first()
        if profile:
            _touch_activity(profile, minutes=payload.time_spent_minutes)
    else:
        if existing:
            db.delete(existing)

    db.commit()
    newly_unlocked = evaluate_user_achievements(db, current_user.id)

    total_in_mod = db.query(Lesson).filter(Lesson.module_id == lesson.module_id).count()
    done_in_mod = (
        db.query(StudentProgress)
        .filter(
            StudentProgress.user_id == current_user.id,
            StudentProgress.module_id == lesson.module_id,
            StudentProgress.status == "completed",
        )
        .count()
    )
    return {
        "lesson_id": lesson.id,
        "completed": payload.completed,
        "module_completed_lessons": done_in_mod,
        "module_total_lessons": total_in_mod,
        "module_progress_percent": round((done_in_mod / total_in_mod) * 100, 1) if total_in_mod else 0.0,
        "newly_unlocked_achievements": newly_unlocked,
    }


@router.get("/roadmap")
def get_semester_roadmap(
    current_user: Optional[User] = Depends(get_current_user_optional),
    db: Session = Depends(get_db),
):
    """Return the Semester 3 to Semester 8 structured VLSI engineering roadmap with live progress."""
    completed_lessons = 0
    if current_user:
        completed_lessons = (
            db.query(StudentProgress)
            .filter(StudentProgress.user_id == current_user.id, StudentProgress.status == "completed")
            .count()
        )
    modules_by_slug = {m.slug: m for m in db.query(LearningModule).all()}
    mod_progress = {}
    if current_user:
        for slug, m in modules_by_slug.items():
            tot = len(m.lessons)
            done = (
                db.query(StudentProgress)
                .filter(
                    StudentProgress.user_id == current_user.id,
                    StudentProgress.module_id == m.id,
                    StudentProgress.status == "completed",
                )
                .count()
            )
            mod_progress[slug] = round((done / tot) * 100, 1) if tot else 0.0

    semesters = [
        {
            "semester": 3,
            "phase": "Semester 3: Fundamentals",
            "focus": "Number Systems, CMOS Transistor Physics, Boolean Logic & Processor Basics",
            "milestones": [
                "Complete Digital Electronics (K-maps, MUX, Flip-Flops, Counters)",
                "Understand MOSFET linear/saturation curves & CMOS inverters",
                "Learn Computer Organization (ALU, Register File, Memory Hierarchy)",
                "Solve 5 Beginner Verilog problems & Logic Gate Simulator project",
            ],
            "linked_modules": ["digital-electronics", "computer-organization", "semiconductor-fundamentals"],
            "outcome": "Build intuition connecting voltage switches to binary computing hardware.",
        },
        {
            "semester": 4,
            "phase": "Semester 4: Verilog and Digital Design",
            "focus": "RTL Coding Discipline, Self-Checking Testbenches & Datapath-Control Systems",
            "milestones": [
                "Master Verilog HDL (blocking vs. non-blocking, latch-free coding)",
                "Design Moore/Mealy FSMs & parameterized Datapath controllers",
                "Build 4-bit ALU, Digital Clock & Traffic Light Controller projects",
                "Maintain active Icarus Verilog GitHub portfolio",
            ],
            "linked_modules": ["verilog-hdl", "digital-system-design"],
            "outcome": "Translate hardware specifications cleanly into bug-free synthesizable Verilog.",
        },
        {
            "semester": 5,
            "phase": "Semester 5: Advanced VLSI and EDA Tools",
            "focus": "IEEE 1800 SystemVerilog Verification, FPGA Synthesis & Industrial EDA Tooling",
            "milestones": [
                "Upgrade RTL coding to SystemVerilog (logic, always_ff, interfaces)",
                "Write SVA Assertions & Constrained-Random tests",
                "Run RTL Synthesis & FPGA prototyping in Vivado / Yosys",
                "Complete Intermediate UART Transmitter & Sync FIFO projects",
            ],
            "linked_modules": ["systemverilog", "eda-tools"],
            "outcome": "Speak the language of commercial Synopsys, Cadence & AMD Vivado flows.",
        },
        {
            "semester": 6,
            "phase": "Semester 6: Physical Design and Verification",
            "focus": "Netlist-to-GDSII Implementation, Static Timing Closure, UVM & Silicon DFT",
            "milestones": [
                "Master Floorplanning, Placement, CTS & Metal Routing stages",
                "Solve Setup vs. Hold STA slack equations under PVT corners",
                "Understand Scan Flip-Flops, JTAG & Stuck-at ATPG fault coverage",
                "Complete Advanced Mini-RISC Processor or AXI-Stream RTL IP project",
            ],
            "linked_modules": ["physical-design", "testing-and-verification"],
            "outcome": "Be project-ready for pre-silicon verification, RTL, PD, or DFT summer internships.",
        },
        {
            "semester": 7,
            "phase": "Semester 7: Internship and Industry Preparation",
            "focus": "Real Silicon Tape-Out Flows, OpenLane / UVM Deep Dives & Summer Internships",
            "milestones": [
                "Execute open-source RTL-to-GDSII flow (OpenROAD / SkyWater 130nm)",
                "Add AMBA AXI / APB bus peripheral projects to GitHub",
                "Practice TCL / Python automation scripts for EDA log parsing",
                "Complete semiconductor domain internships or research fellowships",
            ],
            "linked_modules": ["physical-design", "systemverilog"],
            "outcome": "Bridge academic projects cleanly into production chip workflows.",
        },
        {
            "semester": 8,
            "phase": "Semester 8: Placement Preparation",
            "focus": "Core Semiconductor Interviews (Intel, Qualcomm, AMD, NVIDIA, Samsung, TI)",
            "milestones": [
                "Revise Setup/Hold puzzles, FIFO depth math & FSM Verilog questions",
                "Score >=85% across all 6 VLSI LearnHub topic quizzes",
                "Polish tailored single-page VLSI resume per role (RTL / DV / PD / DFT)",
                "Crack technical whiteboard & online OA assessments confidently",
            ],
            "linked_modules": ["digital-electronics", "verilog-hdl", "testing-and-verification"],
            "outcome": "Launch your full-time semiconductor engineering career in core VLSI.",
        },
    ]

    for sem in semesters:
        linked = sem["linked_modules"]
        avg_pct = (
            round(sum(mod_progress.get(s, 0.0) for s in linked) / len(linked), 1)
            if linked and current_user
            else 0.0
        )
        sem["progress_percent"] = avg_pct
        sem["module_titles"] = [modules_by_slug[s].title for s in linked if s in modules_by_slug]

    return {
        "semesters": semesters,
        "completed_lessons_total": completed_lessons,
    }

