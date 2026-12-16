from typing import List
from sqlalchemy.orm import Session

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
)
from services.seed_assessments import ACHIEVEMENTS_DATA, QUIZZES_DATA, RESOURCES_DATA
from services.seed_curriculum import MODULES_DATA
from services.seed_practice import CODING_PROBLEMS_DATA
from services.seed_projects import PROJECTS_DATA


def seed_all_if_empty(db: Session) -> None:
    """Idempotently populate modules, lessons, problems, projects, quizzes, achievements & resources."""
    # 1. Modules + Lessons
    if db.query(LearningModule).count() == 0:
        slug_to_mod = {}
        for m in MODULES_DATA:
            mod = LearningModule(
                module_number=m["module_number"],
                slug=m["slug"],
                title=m["title"],
                subtitle=m["subtitle"],
                semester_tag=m["semester_tag"],
                difficulty=m["difficulty"],
                estimated_hours=m["estimated_hours"],
                icon_name=m["icon_name"],
                accent_color=m["accent_color"],
                overview=m["overview"],
                real_world_context=m["real_world_context"],
            )
            db.add(mod)
            db.flush()
            slug_to_mod[m["slug"]] = mod.id

            for idx, lesson_tuple in enumerate(m["lessons"], start=1):
                l_slug, l_title, l_summary, l_notes, l_example, l_diag, l_pq, l_mcq, l_res, l_mins = lesson_tuple
                db.add(
                    Lesson(
                        module_id=mod.id,
                        lesson_order=idx,
                        slug=l_slug,
                        title=l_title,
                        summary=l_summary,
                        detailed_notes=l_notes,
                        real_world_example=l_example,
                        diagram_type=l_diag,
                        practice_questions_json=l_pq,
                        mcq_check_json=l_mcq,
                        resources_json=l_res,
                        estimated_minutes=l_mins,
                    )
                )
        db.commit()

    # 2. Coding Problems
    if db.query(CodingProblem).count() == 0:
        for p in CODING_PROBLEMS_DATA:
            db.add(
                CodingProblem(
                    slug=p["slug"],
                    title=p["title"],
                    topic=p["topic"],
                    difficulty=p["difficulty"],
                    description=p["description"],
                    module_signature=p["module_signature"],
                    sample_input=p["sample_input"],
                    expected_output=p["expected_output"],
                    starter_code=p["starter_code"],
                    testbench_code=p["testbench_code"],
                    hints_json=p["hints"],
                    test_cases_json=p["test_cases"],
                )
            )
        db.commit()

    # 3. Projects
    if db.query(Project).count() == 0:
        for pr in PROJECTS_DATA:
            db.add(
                Project(
                    slug=pr["slug"],
                    title=pr["title"],
                    difficulty=pr["difficulty"],
                    category=pr["category"],
                    description=pr["description"],
                    objective=pr["objective"],
                    required_concepts_json=pr["required_concepts"],
                    diagram_type=pr["diagram_type"],
                    verilog_source=pr["verilog_source"],
                    testbench_source=pr["testbench_source"],
                    simulation_instructions=pr["simulation_instructions"],
                    expected_output=pr["expected_output"],
                )
            )
        db.commit()

    # 4. Quizzes & Questions
    if db.query(Quiz).count() == 0:
        mod_map = {m.slug: m.id for m in db.query(LearningModule).all()}
        for qz in QUIZZES_DATA:
            quiz_obj = Quiz(
                slug=qz["slug"],
                title=qz["title"],
                topic=qz["topic"],
                module_id=mod_map.get(qz.get("module_slug")),
                difficulty=qz["difficulty"],
                time_limit_minutes=qz["time_limit_minutes"],
                description=qz["description"],
            )
            db.add(quiz_obj)
            db.flush()
            for q_idx, q_item in enumerate(qz["questions"], start=1):
                q_text, opts, corr_idx, exp = q_item
                db.add(
                    QuizQuestion(
                        quiz_id=quiz_obj.id,
                        question_order=q_idx,
                        question_text=q_text,
                        options_json=opts,
                        correct_index=corr_idx,
                        explanation=exp,
                    )
                )
        db.commit()

    # 5. Achievements Catalog
    if db.query(Achievement).count() == 0:
        for code, title, desc, icon_name, badge_color, ctype, cval in ACHIEVEMENTS_DATA:
            db.add(
                Achievement(
                    code=code,
                    title=title,
                    description=desc,
                    icon_name=icon_name,
                    badge_color=badge_color,
                    criteria_type=ctype,
                    criteria_value=cval,
                )
            )
        db.commit()

    # 6. Learning Resources
    if db.query(LearningResource).count() == 0:
        for title, cat, prov, url, desc, lvl, rtype in RESOURCES_DATA:
            db.add(
                LearningResource(
                    title=title,
                    category=cat,
                    provider=prov,
                    url=url,
                    description=desc,
                    level=lvl,
                    resource_type=rtype,
                )
            )
        db.commit()


def evaluate_user_achievements(db: Session, user_id: int) -> List[str]:
    """Check progress criteria in MySQL and award any newly unlocked achievement badges."""
    lessons_completed = (
        db.query(StudentProgress)
        .filter(StudentProgress.user_id == user_id, StudentProgress.status == "completed")
        .count()
    )

    # Count modules where all lessons are completed
    modules_completed = 0
    for mod in db.query(LearningModule).all():
        total_l = db.query(Lesson).filter(Lesson.module_id == mod.id).count()
        done_l = (
            db.query(StudentProgress)
            .filter(
                StudentProgress.user_id == user_id,
                StudentProgress.module_id == mod.id,
                StudentProgress.status == "completed",
            )
            .count()
        )
        if total_l > 0 and done_l >= total_l:
            modules_completed += 1

    problems_solved = (
        db.query(CodingSubmission.problem_id)
        .filter(CodingSubmission.user_id == user_id, CodingSubmission.status == "passed")
        .distinct()
        .count()
    )
    projects_completed = (
        db.query(ProjectSubmission)
        .filter(ProjectSubmission.user_id == user_id, ProjectSubmission.status == "completed")
        .count()
    )
    best_quiz = (
        db.query(QuizAttempt)
        .filter(QuizAttempt.user_id == user_id)
        .order_by(QuizAttempt.percentage.desc())
        .first()
    )
    high_score = float(best_quiz.percentage) if best_quiz else 0.0
    profile = db.query(StudentProfile).filter(StudentProfile.user_id == user_id).first()
    streak_days = profile.streak_days if profile else 1

    metrics = {
        "lessons_completed": lessons_completed,
        "modules_completed": modules_completed,
        "problems_solved": problems_solved,
        "projects_completed": projects_completed,
        "quiz_high_score": high_score,
        "streak_days": streak_days,
    }

    already = {
        sa.achievement_id
        for sa in db.query(StudentAchievement).filter(StudentAchievement.user_id == user_id).all()
    }
    newly_unlocked: List[str] = []
    for ach in db.query(Achievement).all():
        if ach.id in already:
            continue
        if metrics.get(ach.criteria_type, 0) >= ach.criteria_value:
            db.add(StudentAchievement(user_id=user_id, achievement_id=ach.id))
            newly_unlocked.append(ach.title)

    if newly_unlocked:
        db.commit()
    return newly_unlocked

