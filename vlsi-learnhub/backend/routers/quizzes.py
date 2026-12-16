from typing import Optional
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models.vlsi_models import Quiz, QuizAttempt, QuizQuestion, StudentProfile, User
from routers.auth import _touch_activity
from schemas.vlsi_schemas import QuizSubmitRequest
from security.auth import get_current_user, get_current_user_optional
from services.seed_data import evaluate_user_achievements

router = APIRouter(prefix="/api/quizzes", tags=["Quizzes & Assessments"])


@router.get("")
def list_quizzes(
    topic: Optional[str] = None,
    difficulty: Optional[str] = None,
    current_user: Optional[User] = Depends(get_current_user_optional),
    db: Session = Depends(get_db),
):
    query = db.query(Quiz)
    if topic and topic != "All":
        query = query.filter(Quiz.topic == topic)
    if difficulty and difficulty != "All":
        query = query.filter(Quiz.difficulty == difficulty)
    quizzes = query.order_by(Quiz.id).all()

    best_map = {}
    if current_user:
        attempts = db.query(QuizAttempt).filter(QuizAttempt.user_id == current_user.id).all()
        for a in attempts:
            prev = best_map.get(a.quiz_id, 0.0)
            pct = float(a.percentage)
            if pct > prev:
                best_map[a.quiz_id] = pct

    return {
        "quizzes": [
            {
                "id": q.id,
                "slug": q.slug,
                "title": q.title,
                "topic": q.topic,
                "difficulty": q.difficulty,
                "time_limit_minutes": q.time_limit_minutes,
                "description": q.description,
                "question_count": len(q.questions),
                "best_percentage": best_map.get(q.id),
            }
            for q in quizzes
        ]
    }


@router.get("/attempts/history")
def get_quiz_history(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    rows = (
        db.query(QuizAttempt, Quiz.title, Quiz.topic)
        .join(Quiz, QuizAttempt.quiz_id == Quiz.id)
        .filter(QuizAttempt.user_id == current_user.id)
        .order_by(QuizAttempt.attempted_at.desc())
        .limit(25)
        .all()
    )
    return {
        "attempts": [
            {
                "id": att.id,
                "quiz_id": att.quiz_id,
                "quiz_title": q_title,
                "topic": q_topic,
                "score": att.score,
                "total_questions": att.total_questions,
                "percentage": float(att.percentage),
                "time_taken_seconds": att.time_taken_seconds,
                "attempted_at": att.attempted_at.isoformat() if att.attempted_at else None,
            }
            for att, q_title, q_topic in rows
        ]
    }


@router.get("/{slug}")
def get_quiz_detail(slug: str, db: Session = Depends(get_db)):
    quiz = db.query(Quiz).filter(Quiz.slug == slug).first()
    if not quiz:
        raise HTTPException(status_code=404, detail="Quiz not found.")

    questions = sorted(quiz.questions, key=lambda x: x.question_order)
    return {
        "quiz": {
            "id": quiz.id,
            "slug": quiz.slug,
            "title": quiz.title,
            "topic": quiz.topic,
            "difficulty": quiz.difficulty,
            "time_limit_minutes": quiz.time_limit_minutes,
            "description": quiz.description,
        },
        "questions": [
            {
                "id": q.id,
                "order": q.question_order,
                "question_text": q.question_text,
                "options": q.options_json or [],
            }
            for q in questions
        ],
    }


@router.post("/{quiz_id}/submit")
def submit_quiz_attempt(
    quiz_id: int,
    payload: QuizSubmitRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    quiz = db.query(Quiz).filter(Quiz.id == quiz_id).first()
    if not quiz:
        raise HTTPException(status_code=404, detail="Quiz not found.")

    questions = sorted(quiz.questions, key=lambda x: x.question_order)
    if not questions:
        raise HTTPException(status_code=400, detail="Quiz contains no questions.")

    score = 0
    feedback = []
    for q in questions:
        chosen = payload.answers.get(str(q.id), -1)
        is_correct = chosen == q.correct_index
        if is_correct:
            score += 1
        feedback.append(
            {
                "question_id": q.id,
                "order": q.question_order,
                "question_text": q.question_text,
                "options": q.options_json or [],
                "chosen_index": chosen,
                "correct_index": q.correct_index,
                "is_correct": is_correct,
                "explanation": q.explanation,
            }
        )

    total = len(questions)
    percentage = round((score / total) * 100.0, 2)

    attempt = QuizAttempt(
        user_id=current_user.id,
        quiz_id=quiz.id,
        score=score,
        total_questions=total,
        percentage=percentage,
        time_taken_seconds=payload.time_taken_seconds,
        answers_json=payload.answers,
    )
    db.add(attempt)

    profile = db.query(StudentProfile).filter(StudentProfile.user_id == current_user.id).first()
    if profile:
        _touch_activity(profile, minutes=max(5, payload.time_taken_seconds // 60))

    db.commit()
    db.refresh(attempt)
    newly_unlocked = evaluate_user_achievements(db, current_user.id)

    return {
        "attempt_id": attempt.id,
        "quiz_id": quiz.id,
        "quiz_title": quiz.title,
        "score": score,
        "total_questions": total,
        "percentage": percentage,
        "time_taken_seconds": payload.time_taken_seconds,
        "feedback": feedback,
        "newly_unlocked_achievements": newly_unlocked,
    }

