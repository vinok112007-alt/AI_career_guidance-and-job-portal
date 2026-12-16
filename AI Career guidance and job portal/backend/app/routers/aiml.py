from fastapi import APIRouter, Depends, HTTPException, Header
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
from datetime import datetime, date
import json

from app.database import get_db
from app.models.student import Student
from app.models.aiml import (
    StudentProgress,
    TestAttempt,
    Achievement,
    StudentPlannerTask,
    StudentStudyPreference
)
from app.services.aiml_curriculum import curriculum_service
from app.utils.jwt import verify_access_token

router = APIRouter(
    prefix="/api/aiml",
    tags=["AIML Learning Domain"]
)


# =========================================================
# AUTHENTICATION / STUDENT RESOLVER
# =========================================================

def get_current_student_optional(
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db)
) -> Student:
    """
    Resolves the authenticated student via Bearer token.
    If testing without a token, resolves to student #1 (Vinothini K).
    """
    if authorization and authorization.startswith("Bearer "):
        token = authorization.split(" ")[1]
        try:
            email = verify_access_token(token)
            student = db.query(Student).filter(Student.email == email).first()
            if student:
                return student
        except Exception:
            pass

    # Default to first student in DB for seamless local testing & evaluation
    student = db.query(Student).first()
    if not student:
        student = Student(
            full_name="Second Year Student",
            email="student@aicareer.edu",
            phone="9876543210",
            password="hashedpassword",
            college="Engineering College",
            department="Computer Science & Engineering",
            year="Second Year"
        )
        db.add(student)
        db.commit()
        db.refresh(student)

    return student


# =========================================================
# SCHEMAS
# =========================================================

class TaskCreateRequest(BaseModel):
    title: str
    task_type: str = "theory"  # theory, coding, revision, quiz, project
    module_id: Optional[str] = None
    lesson_id: Optional[str] = None
    target_date: str  # YYYY-MM-DD
    day_of_week: Optional[str] = "Monday"
    priority: str = "medium"  # high, medium, low
    planned_minutes: int = 45
    notes: Optional[str] = ""


class TaskUpdateRequest(BaseModel):
    title: Optional[str] = None
    task_type: Optional[str] = None
    target_date: Optional[str] = None
    day_of_week: Optional[str] = None
    priority: Optional[str] = None
    planned_minutes: Optional[int] = None
    actual_minutes: Optional[int] = None
    notes: Optional[str] = None
    status: Optional[str] = None


class QuizSubmitRequest(BaseModel):
    answers: Dict[str, int]  # question_id -> chosen option index
    time_taken_seconds: int = 120


class StudyPreferencesRequest(BaseModel):
    available_days: List[str]
    hours_per_day: float
    preferred_time: str = "evening"
    exam_dates: Optional[str] = ""
    college_constraints: Optional[str] = ""
    personal_goals: Optional[str] = ""


class PaperSaveRequest(BaseModel):
    paper_id: int
    title: str
    abstract: str
    slides_outline: str
    viva_notes: Optional[str] = ""
    status: str = "in_progress"


class CapstoneMilestoneRequest(BaseModel):
    milestone_id: str
    milestone_name: str
    status: str  # not_started, in_progress, completed
    github_link: Optional[str] = ""
    notes: Optional[str] = ""


# =========================================================
# DASHBOARD API
# =========================================================

@router.get("/dashboard")
def get_dashboard(
    student: Student = Depends(get_current_student_optional),
    db: Session = Depends(get_db)
):
    all_modules = curriculum_service.get_all_modules()
    all_lessons = curriculum_service.get_all_lessons_flat()
    total_modules = len(all_modules)
    total_lessons = len(all_lessons)

    # Fetch real completed lesson records for this student
    completed_records = db.query(StudentProgress).filter(
        StudentProgress.student_id == student.id,
        StudentProgress.module_type == "lesson",
        StudentProgress.completed == True
    ).all()

    completed_lesson_ids = set(r.module_id for r in completed_records)
    lessons_completed_count = len(completed_lesson_ids)

    # Progress formula: (Completed Lessons / Total Lessons) * 100
    overall_progress_percent = round((lessons_completed_count / total_lessons) * 100, 1) if total_lessons > 0 else 0.0

    # Modules started & completed
    modules_started = 0
    modules_completed = 0

    for m in curriculum_service.modules:
        m_lesson_ids = set(l["id"] for l in m["lessons"])
        m_completed = len(m_lesson_ids.intersection(completed_lesson_ids))
        if m_completed > 0:
            modules_started += 1
        if m_completed == len(m_lesson_ids) and len(m_lesson_ids) > 0:
            modules_completed += 1

    # Determine current stage based on progress
    if overall_progress_percent < 25.0:
        current_stage = "Stage 1 — Programming and Mathematical Foundations"
        current_stage_id = 1
    elif overall_progress_percent < 55.0:
        current_stage = "Stage 2 — Data Science and Machine Learning Fundamentals"
        current_stage_id = 2
    elif overall_progress_percent < 85.0:
        current_stage = "Stage 3 — Deep Learning and Modern AI"
        current_stage_id = 3
    else:
        current_stage = "Stage 4 — Practical Engineering and Career Readiness"
        current_stage_id = 4

    # Recommended next lesson: first uncompleted lesson in sequential order
    recommended_next_lesson = None
    for l in all_lessons:
        if l["id"] not in completed_lesson_ids:
            recommended_next_lesson = {
                "lesson_id": l["id"],
                "module_id": l["module_id"],
                "module_title": l["module_title"],
                "lesson_number": l["lesson_number"],
                "title": l["title"],
                "estimated_minutes": l["estimated_minutes"]
            }
            break

    # Real quiz attempts for this student
    quiz_attempts = db.query(TestAttempt).filter(
        TestAttempt.student_id == student.id
    ).order_by(TestAttempt.attempted_at.desc()).limit(10).all()

    formatted_quiz_scores = [
        {
            "id": qa.id,
            "test_title": qa.test_title,
            "score": qa.score,
            "total_marks": qa.total_marks,
            "percentage": qa.percentage,
            "passed": qa.passed,
            "attempted_at": qa.attempted_at.strftime("%Y-%m-%d %H:%M") if qa.attempted_at else ""
        }
        for qa in quiz_attempts
    ]

    # Student study preferences & goals
    prefs = db.query(StudentStudyPreference).filter(
        StudentStudyPreference.student_id == student.id
    ).first()

    weekly_study_goal_hours = (prefs.hours_per_day * 5.0) if prefs else 10.0

    # Real recorded planner tasks
    tasks = db.query(StudentPlannerTask).filter(
        StudentPlannerTask.student_id == student.id
    ).order_by(StudentPlannerTask.target_date.asc()).all()

    completed_tasks = [t for t in tasks if t.status == "completed"]
    pending_tasks = [t for t in tasks if t.status != "completed"]
    completed_study_minutes = sum(t.actual_minutes or t.planned_minutes for t in completed_tasks)
    completed_study_hours = round(completed_study_minutes / 60.0, 1)

    today_str = date.today().isoformat()
    today_tasks = [
        {
            "id": t.id,
            "title": t.title,
            "task_type": t.task_type,
            "priority": t.priority,
            "status": t.status,
            "planned_minutes": t.planned_minutes
        }
        for t in tasks if t.target_date == today_str
    ]

    # Real achievements unlocked
    achievements = db.query(Achievement).filter(
        Achievement.student_id == student.id
    ).order_by(Achievement.earned_at.desc()).all()

    formatted_achievements = [
        {
            "id": a.id,
            "badge_key": a.badge_key,
            "badge_name": a.badge_name,
            "badge_icon": a.badge_icon,
            "description": a.description,
            "earned_at": a.earned_at.strftime("%Y-%m-%d") if a.earned_at else ""
        }
        for a in achievements
    ]

    return {
        "student": {
            "id": student.id,
            "name": student.full_name,
            "email": student.email,
            "year": "Second Year",
            "domain": "Artificial Intelligence & Machine Learning"
        },
        "curriculum": {
            "total_modules": total_modules,
            "total_lessons": total_lessons,
            "modules_started": modules_started,
            "modules_completed": modules_completed,
            "lessons_completed": lessons_completed_count,
            "progress_percent": overall_progress_percent,
            "current_stage": current_stage,
            "current_stage_id": current_stage_id,
            "recommended_next_lesson": recommended_next_lesson
        },
        "study_plan": {
            "today_date": today_str,
            "today_tasks": today_tasks,
            "weekly_study_goal_hours": weekly_study_goal_hours,
            "completed_study_hours": completed_study_hours,
            "pending_tasks_count": len(pending_tasks),
            "completed_tasks_count": len(completed_tasks)
        },
        "quiz_scores": formatted_quiz_scores,
        "achievements": formatted_achievements
    }


# =========================================================
# MODULES API
# =========================================================

@router.get("/modules")
def get_modules(
    student: Student = Depends(get_current_student_optional),
    db: Session = Depends(get_db)
):
    all_modules = curriculum_service.modules
    completed_records = db.query(StudentProgress).filter(
        StudentProgress.student_id == student.id,
        StudentProgress.module_type == "lesson",
        StudentProgress.completed == True
    ).all()

    completed_set = set(r.module_id for r in completed_records)

    result = []
    for m in all_modules:
        lesson_ids = [l["id"] for l in m["lessons"]]
        completed_in_mod = sum(1 for lid in lesson_ids if lid in completed_set)
        total_in_mod = len(lesson_ids)
        percent = round((completed_in_mod / total_in_mod) * 100, 1) if total_in_mod > 0 else 0.0

        if percent == 100.0:
            status = "Completed"
        elif percent > 0.0:
            status = "In Progress"
        else:
            status = "Not Started"

        result.append({
            "id": m["id"],
            "stage": m["stage"],
            "title": m["title"],
            "slug": m["slug"],
            "description": m["description"],
            "estimated_time": m["estimated_time"],
            "prerequisites": m["prerequisites"],
            "icon": m["icon"],
            "lesson_count": total_in_mod,
            "completed_lessons": completed_in_mod,
            "progress_percent": percent,
            "status": status
        })

    return {"modules": result, "stages": curriculum_service.get_stages()}


@router.get("/modules/{module_id}")
def get_module_details(
    module_id: int,
    student: Student = Depends(get_current_student_optional),
    db: Session = Depends(get_db)
):
    module = curriculum_service.get_module(module_id)
    if not module:
        raise HTTPException(status_code=404, detail="Module not found")

    completed_records = db.query(StudentProgress).filter(
        StudentProgress.student_id == student.id,
        StudentProgress.module_type == "lesson",
        StudentProgress.completed == True
    ).all()
    completed_set = set(r.module_id for r in completed_records)

    lessons_summary = []
    for l in module["lessons"]:
        lessons_summary.append({
            "id": l["id"],
            "lesson_number": l["lesson_number"],
            "title": l["title"],
            "estimated_minutes": l["estimated_minutes"],
            "completed": l["id"] in completed_set
        })

    total_lessons = len(module["lessons"])
    completed_count = sum(1 for l in lessons_summary if l["completed"])
    progress_percent = round((completed_count / total_lessons) * 100, 1) if total_lessons > 0 else 0.0

    return {
        "id": module["id"],
        "stage": module["stage"],
        "title": module["title"],
        "slug": module["slug"],
        "description": module["description"],
        "estimated_time": module["estimated_time"],
        "prerequisites": module["prerequisites"],
        "icon": module["icon"],
        "total_lessons": total_lessons,
        "completed_lessons": completed_count,
        "progress_percent": progress_percent,
        "lessons": lessons_summary
    }


# =========================================================
# LESSON DETAIL & COMPLETION API
# =========================================================

@router.get("/lessons/{lesson_id}")
def get_lesson(
    lesson_id: str,
    student: Student = Depends(get_current_student_optional),
    db: Session = Depends(get_db)
):
    lesson = curriculum_service.get_lesson(lesson_id)
    if not lesson:
        raise HTTPException(status_code=404, detail="Lesson not found")

    # Check database completion status
    progress_record = db.query(StudentProgress).filter(
        StudentProgress.student_id == student.id,
        StudentProgress.module_type == "lesson",
        StudentProgress.module_id == lesson_id
    ).first()

    completed = progress_record.completed if progress_record else False

    # Find previous and next lesson IDs
    all_lessons = curriculum_service.get_all_lessons_flat()
    current_idx = next((i for i, l in enumerate(all_lessons) if l["id"] == lesson_id), None)
    prev_lesson_id = all_lessons[current_idx - 1]["id"] if (current_idx is not None and current_idx > 0) else None
    next_lesson_id = all_lessons[current_idx + 1]["id"] if (current_idx is not None and current_idx < len(all_lessons) - 1) else None

    return {
        "lesson": lesson,
        "completed": completed,
        "prev_lesson_id": prev_lesson_id,
        "next_lesson_id": next_lesson_id
    }


@router.post("/lessons/{lesson_id}/complete")
def toggle_lesson_complete(
    lesson_id: str,
    student: Student = Depends(get_current_student_optional),
    db: Session = Depends(get_db)
):
    lesson = curriculum_service.get_lesson(lesson_id)
    if not lesson:
        raise HTTPException(status_code=404, detail="Lesson not found")

    record = db.query(StudentProgress).filter(
        StudentProgress.student_id == student.id,
        StudentProgress.module_type == "lesson",
        StudentProgress.module_id == lesson_id
    ).first()

    if not record:
        record = StudentProgress(
            student_id=student.id,
            module_type="lesson",
            module_id=lesson_id,
            completed=True,
            progress_percent=100.0,
            updated_at=datetime.utcnow()
        )
        db.add(record)
        is_completed = True
    else:
        record.completed = not record.completed
        record.progress_percent = 100.0 if record.completed else 0.0
        record.updated_at = datetime.utcnow()
        is_completed = record.completed

    db.commit()

    # Check achievements
    new_achievement = None
    if is_completed:
        total_completed = db.query(StudentProgress).filter(
            StudentProgress.student_id == student.id,
            StudentProgress.module_type == "lesson",
            StudentProgress.completed == True
        ).count()

        if total_completed == 1:
            existing = db.query(Achievement).filter(
                Achievement.student_id == student.id,
                Achievement.badge_key == "first_aiml_lesson"
            ).first()
            if not existing:
                ach = Achievement(
                    student_id=student.id,
                    badge_key="first_aiml_lesson",
                    badge_name="AI Pioneer",
                    badge_icon="fa-rocket",
                    description="Completed your first second-year AIML curriculum lesson!"
                )
                db.add(ach)
                db.commit()
                new_achievement = "AI Pioneer"

    return {
        "success": True,
        "lesson_id": lesson_id,
        "completed": is_completed,
        "new_achievement": new_achievement,
        "message": "Lesson status updated successfully"
    }


# =========================================================
# QUIZZES API
# =========================================================

@router.get("/quizzes/{module_id}")
def get_module_quiz(
    module_id: int,
    student: Student = Depends(get_current_student_optional),
    db: Session = Depends(get_db)
):
    module = curriculum_service.get_module(module_id)
    if not module:
        raise HTTPException(status_code=404, detail="Module not found")

    questions = []
    for l in module["lessons"]:
        for qc in l.get("knowledge_check", []):
            questions.append({
                "id": qc["id"],
                "lesson_title": l["title"],
                "question": qc["question"],
                "options": qc["options"]
            })

    # Limit to 10 questions per quiz
    quiz_questions = questions[:10]

    # Fetch previous attempts
    attempts = db.query(TestAttempt).filter(
        TestAttempt.student_id == student.id,
        TestAttempt.test_id == module_id
    ).order_by(TestAttempt.attempted_at.desc()).all()

    formatted_attempts = [
        {
            "id": a.id,
            "score": a.score,
            "total_marks": a.total_marks,
            "percentage": a.percentage,
            "passed": a.passed,
            "time_taken_seconds": a.time_taken_seconds,
            "attempted_at": a.attempted_at.strftime("%Y-%m-%d %H:%M") if a.attempted_at else ""
        }
        for a in attempts
    ]

    return {
        "module_id": module_id,
        "module_title": module["title"],
        "questions": quiz_questions,
        "total_questions": len(quiz_questions),
        "attempts": formatted_attempts
    }


@router.post("/quizzes/{module_id}/submit")
def submit_module_quiz(
    module_id: int,
    payload: QuizSubmitRequest,
    student: Student = Depends(get_current_student_optional),
    db: Session = Depends(get_db)
):
    module = curriculum_service.get_module(module_id)
    if not module:
        raise HTTPException(status_code=404, detail="Module not found")

    # Map question IDs to correct answers & explanations
    q_map = {}
    for l in module["lessons"]:
        for qc in l.get("knowledge_check", []):
            q_map[qc["id"]] = {
                "question": qc["question"],
                "options": qc["options"],
                "correct_option": qc["correct_option"],
                "explanation": qc["explanation"]
            }

    correct_count = 0
    total_questions = len(payload.answers)
    detailed_results = []

    for qid, chosen_idx in payload.answers.items():
        q_data = q_map.get(qid)
        if not q_data:
            continue
        is_correct = (chosen_idx == q_data["correct_option"])
        if is_correct:
            correct_count += 1
        detailed_results.append({
            "question_id": qid,
            "question": q_data["question"],
            "options": q_data["options"],
            "selected_option": chosen_idx,
            "correct_option": q_data["correct_option"],
            "is_correct": is_correct,
            "explanation": q_data["explanation"]
        })

    total_marks = max(total_questions, 1)
    percentage = round((correct_count / total_marks) * 100, 1)
    passed = percentage >= 60.0

    # Save attempt to MySQL database
    attempt = TestAttempt(
        student_id=student.id,
        test_id=module_id,
        test_title=f"Module {module_id}: {module['title']} Assessment",
        score=correct_count,
        total_marks=total_marks,
        percentage=percentage,
        passed=passed,
        time_taken_seconds=payload.time_taken_seconds,
        topic_analysis=json.dumps({"module": module["title"], "score": correct_count}),
        attempted_at=datetime.utcnow()
    )
    db.add(attempt)
    db.commit()
    db.refresh(attempt)

    return {
        "attempt_id": attempt.id,
        "score": correct_count,
        "total_marks": total_marks,
        "percentage": percentage,
        "passed": passed,
        "review": detailed_results
    }


# =========================================================
# PLANNER TASKS API (WEEKLY & MONTHLY)
# =========================================================

@router.get("/planner/tasks")
def get_planner_tasks(
    month: Optional[str] = None,  # YYYY-MM
    date_val: Optional[str] = None,  # YYYY-MM-DD
    student: Student = Depends(get_current_student_optional),
    db: Session = Depends(get_db)
):
    query = db.query(StudentPlannerTask).filter(
        StudentPlannerTask.student_id == student.id
    )

    if date_val:
        query = query.filter(StudentPlannerTask.target_date == date_val)
    elif month:
        query = query.filter(StudentPlannerTask.target_date.startswith(month))

    tasks = query.order_by(StudentPlannerTask.target_date.asc(), StudentPlannerTask.id.asc()).all()

    return {
        "tasks": [
            {
                "id": t.id,
                "title": t.title,
                "task_type": t.task_type,
                "module_id": t.module_id,
                "lesson_id": t.lesson_id,
                "target_date": t.target_date,
                "day_of_week": t.day_of_week,
                "priority": t.priority,
                "status": t.status,
                "planned_minutes": t.planned_minutes,
                "actual_minutes": t.actual_minutes,
                "notes": t.notes,
                "created_at": t.created_at.strftime("%Y-%m-%d %H:%M") if t.created_at else ""
            }
            for t in tasks
        ]
    }


@router.post("/planner/tasks")
def create_planner_task(
    payload: TaskCreateRequest,
    student: Student = Depends(get_current_student_optional),
    db: Session = Depends(get_db)
):
    task = StudentPlannerTask(
        student_id=student.id,
        title=payload.title,
        task_type=payload.task_type,
        module_id=payload.module_id,
        lesson_id=payload.lesson_id,
        target_date=payload.target_date,
        day_of_week=payload.day_of_week,
        priority=payload.priority,
        status="pending",
        planned_minutes=payload.planned_minutes,
        actual_minutes=0,
        notes=payload.notes,
        created_at=datetime.utcnow()
    )
    db.add(task)
    db.commit()
    db.refresh(task)

    return {"success": True, "task_id": task.id, "message": "Task created successfully"}


@router.put("/planner/tasks/{task_id}")
def update_planner_task(
    task_id: int,
    payload: TaskUpdateRequest,
    student: Student = Depends(get_current_student_optional),
    db: Session = Depends(get_db)
):
    task = db.query(StudentPlannerTask).filter(
        StudentPlannerTask.id == task_id,
        StudentPlannerTask.student_id == student.id
    ).first()

    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    if payload.title is not None:
        task.title = payload.title
    if payload.task_type is not None:
        task.task_type = payload.task_type
    if payload.target_date is not None:
        task.target_date = payload.target_date
    if payload.day_of_week is not None:
        task.day_of_week = payload.day_of_week
    if payload.priority is not None:
        task.priority = payload.priority
    if payload.planned_minutes is not None:
        task.planned_minutes = payload.planned_minutes
    if payload.actual_minutes is not None:
        task.actual_minutes = payload.actual_minutes
    if payload.notes is not None:
        task.notes = payload.notes
    if payload.status is not None:
        task.status = payload.status
        if payload.status == "completed":
            task.completed_at = datetime.utcnow()

    db.commit()
    return {"success": True, "message": "Task updated successfully"}


@router.delete("/planner/tasks/{task_id}")
def delete_planner_task(
    task_id: int,
    student: Student = Depends(get_current_student_optional),
    db: Session = Depends(get_db)
):
    task = db.query(StudentPlannerTask).filter(
        StudentPlannerTask.id == task_id,
        StudentPlannerTask.student_id == student.id
    ).first()

    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    db.delete(task)
    db.commit()
    return {"success": True, "message": "Task deleted successfully"}


@router.post("/planner/tasks/{task_id}/toggle")
def toggle_planner_task(
    task_id: int,
    student: Student = Depends(get_current_student_optional),
    db: Session = Depends(get_db)
):
    task = db.query(StudentPlannerTask).filter(
        StudentPlannerTask.id == task_id,
        StudentPlannerTask.student_id == student.id
    ).first()

    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    if task.status == "completed":
        task.status = "pending"
        task.completed_at = None
        task.actual_minutes = 0
    else:
        task.status = "completed"
        task.completed_at = datetime.utcnow()
        task.actual_minutes = task.planned_minutes

    db.commit()
    return {"success": True, "status": task.status}


# =========================================================
# STUDY PREFERENCES & SCHEDULE GENERATION
# =========================================================

@router.get("/preferences")
def get_study_preferences(
    student: Student = Depends(get_current_student_optional),
    db: Session = Depends(get_db)
):
    prefs = db.query(StudentStudyPreference).filter(
        StudentStudyPreference.student_id == student.id
    ).first()

    if not prefs:
        return {
            "available_days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            "hours_per_day": 2.0,
            "preferred_time": "evening",
            "exam_dates": "",
            "college_constraints": "",
            "personal_goals": "Master AIML Second Year Curriculum"
        }

    return {
        "available_days": json.loads(prefs.available_days) if prefs.available_days else [],
        "hours_per_day": prefs.hours_per_day,
        "preferred_time": prefs.preferred_time,
        "exam_dates": prefs.exam_dates or "",
        "college_constraints": prefs.college_constraints or "",
        "personal_goals": prefs.personal_goals or ""
    }


@router.post("/preferences")
def save_study_preferences(
    payload: StudyPreferencesRequest,
    student: Student = Depends(get_current_student_optional),
    db: Session = Depends(get_db)
):
    prefs = db.query(StudentStudyPreference).filter(
        StudentStudyPreference.student_id == student.id
    ).first()

    if not prefs:
        prefs = StudentStudyPreference(
            student_id=student.id,
            available_days=json.dumps(payload.available_days),
            hours_per_day=payload.hours_per_day,
            preferred_time=payload.preferred_time,
            exam_dates=payload.exam_dates,
            college_constraints=payload.college_constraints,
            personal_goals=payload.personal_goals
        )
        db.add(prefs)
    else:
        prefs.available_days = json.dumps(payload.available_days)
        prefs.hours_per_day = payload.hours_per_day
        prefs.preferred_time = payload.preferred_time
        prefs.exam_dates = payload.exam_dates
        prefs.college_constraints = payload.college_constraints
        prefs.personal_goals = payload.personal_goals

    db.commit()
    return {"success": True, "message": "Preferences saved successfully"}


# =========================================================
# RECORD WEEKLY / MONTHLY TEST ATTEMPT
# =========================================================

class TestAttemptRequest(BaseModel):
    module_id: int
    score: int
    total_marks: int
    time_taken_seconds: int = 0
    passed: bool = False
    test_title: Optional[str] = None


@router.post("/test-attempt")
def record_test_attempt(
    payload: TestAttemptRequest,
    student: Student = Depends(get_current_student_optional),
    db: Session = Depends(get_db)
):
    percentage = round((payload.score / payload.total_marks * 100), 1) if payload.total_marks > 0 else 0.0
    title = payload.test_title
    if not title:
        if payload.module_id <= 52:
            title = f"Week {payload.module_id} Test"
        else:
            title = f"Month {payload.module_id - 100} Comprehensive Exam"

    attempt = TestAttempt(
        student_id=student.id,
        test_id=payload.module_id,
        test_title=title,
        score=payload.score,
        total_marks=payload.total_marks,
        percentage=percentage,
        passed=payload.passed,
        time_taken_seconds=payload.time_taken_seconds,
        attempted_at=datetime.utcnow()
    )
    db.add(attempt)

    # Award Achievement if score >= 80%
    if percentage >= 80.0:
        badge_key = f"test_master_{payload.module_id}"
        existing = db.query(Achievement).filter(
            Achievement.student_id == student.id,
            Achievement.badge_key == badge_key
        ).first()
        if not existing:
            ach = Achievement(
                student_id=student.id,
                badge_key=badge_key,
                badge_name=f"{title} Distinction",
                badge_icon="fa-solid fa-medal",
                description=f"Scored {percentage}% on {title}."
            )
            db.add(ach)

    db.commit()
    db.refresh(attempt)
    return {
        "success": True,
        "attempt_id": attempt.id,
        "percentage": percentage,
        "passed": payload.passed
    }
