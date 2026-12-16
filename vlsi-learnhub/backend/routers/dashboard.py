from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database import get_db
from models.vlsi_models import (
    Achievement,
    CodingProblem,
    CodingSubmission,
    LearningModule,
    LearningResource,
    Lesson,
    Project,
    ProjectSubmission,
    Quiz,
    QuizAttempt,
    QuizQuestion,
    StudentAchievement,
    StudentProfile,
    StudentProgress,
    User,
)
from routers.auth import _default_weekly_map, _serialize_user
from security.auth import get_current_user

router = APIRouter(prefix="/api", tags=["Dashboard & Statistics"])


@router.get("/stats/platform")
def get_platform_stats(db: Session = Depends(get_db)):
    """Real database-backed platform statistics shown on Homepage."""
    return {
        "total_modules": db.query(LearningModule).count(),
        "total_lessons": db.query(Lesson).count(),
        "total_coding_problems": db.query(CodingProblem).count(),
        "total_projects": db.query(Project).count(),
        "total_quizzes": db.query(Quiz).count(),
        "total_quiz_questions": db.query(QuizQuestion).count(),
        "total_resources": db.query(LearningResource).count(),
        "registered_students": db.query(User).count(),
    }


@router.get("/dashboard/overview")
def get_student_dashboard(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    profile = db.query(StudentProfile).filter(StudentProfile.user_id == current_user.id).first()
    if not profile:
        profile = StudentProfile(user_id=current_user.id, weekly_activity_json=_default_weekly_map())
        db.add(profile)
        db.commit()
        db.refresh(profile)

    modules = db.query(LearningModule).order_by(LearningModule.module_number).all()
    completed_lesson_ids = {
        r[0]
        for r in db.query(StudentProgress.lesson_id)
        .filter(StudentProgress.user_id == current_user.id, StudentProgress.status == "completed")
        .all()
    }

    completed_modules_list = []
    pending_modules_list = []
    total_lessons = 0
    for m in modules:
        l_count = len(m.lessons)
        total_lessons += l_count
        done_count = sum(1 for l in m.lessons if l.id in completed_lesson_ids)
        pct = round((done_count / l_count) * 100, 1) if l_count else 0.0
        entry = {
            "id": m.id,
            "module_number": m.module_number,
            "slug": m.slug,
            "title": m.title,
            "semester_tag": m.semester_tag,
            "completed_lessons": done_count,
            "total_lessons": l_count,
            "progress_percent": pct,
        }
        if l_count > 0 and done_count >= l_count:
            completed_modules_list.append(entry)
        else:
            pending_modules_list.append(entry)

    total_problems = db.query(CodingProblem).count()
    problems_solved = (
        db.query(CodingSubmission.problem_id)
        .filter(CodingSubmission.user_id == current_user.id, CodingSubmission.status == "passed")
        .distinct()
        .count()
    )

    recent_coding = (
        db.query(CodingSubmission, CodingProblem.title, CodingProblem.difficulty)
        .join(CodingProblem, CodingSubmission.problem_id == CodingProblem.id)
        .filter(CodingSubmission.user_id == current_user.id)
        .order_by(CodingSubmission.submitted_at.desc())
        .limit(10)
        .all()
    )

    total_projects = db.query(Project).count()
    proj_rows = (
        db.query(ProjectSubmission, Project.title, Project.difficulty)
        .join(Project, ProjectSubmission.project_id == Project.id)
        .filter(ProjectSubmission.user_id == current_user.id)
        .order_by(ProjectSubmission.submitted_at.desc())
        .all()
    )
    projects_completed = sum(1 for s, _, _ in proj_rows if s.status == "completed")

    quiz_rows = (
        db.query(QuizAttempt, Quiz.title, Quiz.topic)
        .join(Quiz, QuizAttempt.quiz_id == Quiz.id)
        .filter(QuizAttempt.user_id == current_user.id)
        .order_by(QuizAttempt.attempted_at.desc())
        .limit(12)
        .all()
    )
    avg_quiz_pct = (
        round(sum(float(a.percentage) for a, _, _ in quiz_rows) / len(quiz_rows), 1)
        if quiz_rows
        else 0.0
    )

    # Dynamic overall completion progress (modules + coding + projects weighted cleanly)
    lessons_pct = (len(completed_lesson_ids) / total_lessons * 100) if total_lessons else 0.0
    coding_pct = (problems_solved / total_problems * 100) if total_problems else 0.0
    project_pct = (projects_completed / total_projects * 100) if total_projects else 0.0
    overall_pct = round(0.5 * lessons_pct + 0.3 * coding_pct + 0.2 * project_pct, 1)

    earned_ach_ids = {
        sa.achievement_id: sa.earned_at.isoformat() if sa.earned_at else None
        for sa in db.query(StudentAchievement).filter(StudentAchievement.user_id == current_user.id).all()
    }
    achievements = [
        {
            "id": a.id,
            "code": a.code,
            "title": a.title,
            "description": a.description,
            "icon_name": a.icon_name,
            "badge_color": a.badge_color,
            "unlocked": a.id in earned_ach_ids,
            "earned_at": earned_ach_ids.get(a.id),
        }
        for a in db.query(Achievement).order_by(Achievement.id).all()
    ]

    return {
        "user": _serialize_user(current_user, profile),
        "metrics": {
            "modules_completed": len(completed_modules_list),
            "total_modules": len(modules),
            "lessons_completed": len(completed_lesson_ids),
            "total_lessons": total_lessons,
            "problems_solved": problems_solved,
            "total_problems": total_problems,
            "projects_completed": projects_completed,
            "total_projects": total_projects,
            "streak_days": profile.streak_days,
            "daily_goal_minutes": profile.daily_goal_minutes,
            "overall_progress_percent": overall_pct,
            "average_quiz_score": avg_quiz_pct,
            "quizzes_attempted": len(quiz_rows),
        },
        "completed_modules": completed_modules_list,
        "pending_modules": pending_modules_list,
        "coding_history": [
            {
                "id": sub.id,
                "problem_title": title,
                "difficulty": diff,
                "mode": sub.mode,
                "status": sub.status,
                "submitted_at": sub.submitted_at.isoformat() if sub.submitted_at else None,
            }
            for sub, title, diff in recent_coding
        ],
        "quiz_scores": [
            {
                "id": att.id,
                "quiz_title": title,
                "topic": topic,
                "score": att.score,
                "total_questions": att.total_questions,
                "percentage": float(att.percentage),
                "attempted_at": att.attempted_at.isoformat() if att.attempted_at else None,
            }
            for att, title, topic in quiz_rows
        ],
        "project_submissions": [
            {
                "id": sub.id,
                "project_title": title,
                "difficulty": diff,
                "github_url": sub.github_url,
                "status": sub.status,
                "submitted_at": sub.submitted_at.isoformat() if sub.submitted_at else None,
            }
            for sub, title, diff in proj_rows
        ],
        "achievements": achievements,
        "weekly_stats": profile.weekly_activity_json or _default_weekly_map(),
    }

