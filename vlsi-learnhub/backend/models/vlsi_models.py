from sqlalchemy import (
    BigInteger,
    Boolean,
    Column,
    Date,
    DateTime,
    Enum,
    ForeignKey,
    Integer,
    JSON,
    Numeric,
    SmallInteger,
    String,
    Text,
    UniqueConstraint,
    func,
)
from sqlalchemy.dialects.mysql import BIGINT, TINYINT, INTEGER, LONGTEXT
from sqlalchemy.orm import relationship

from database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(BIGINT(unsigned=True), primary_key=True, autoincrement=True)
    full_name = Column(String(120), nullable=False)
    email = Column(String(160), nullable=False, unique=True)
    password_hash = Column(String(255), nullable=False)
    role = Column(Enum("student", "admin", name="user_role_enum"), nullable=False, default="student")
    is_active = Column(Boolean, nullable=False, default=True)
    created_at = Column(DateTime, server_default=func.now(), nullable=False)
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now(), nullable=False)

    profile = relationship("StudentProfile", back_populates="user", uselist=False, cascade="all, delete-orphan")


class StudentProfile(Base):
    __tablename__ = "student_profiles"

    id = Column(BIGINT(unsigned=True), primary_key=True, autoincrement=True)
    user_id = Column(BIGINT(unsigned=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, unique=True)
    college_name = Column(String(180), default="Engineering Institute")
    department = Column(String(120), default="Electronics & Communication (ECE)")
    semester = Column(TINYINT(unsigned=True), nullable=False, default=3)
    target_role = Column(String(120), default="RTL Design Engineer")
    github_url = Column(String(255), default="")
    linkedin_url = Column(String(255), default="")
    bio = Column(Text, default="")
    daily_goal_minutes = Column(INTEGER(unsigned=True), nullable=False, default=45)
    streak_days = Column(INTEGER(unsigned=True), nullable=False, default=1)
    last_active_date = Column(Date, nullable=True)
    weekly_activity_json = Column(JSON, nullable=True)
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now(), nullable=False)

    user = relationship("User", back_populates="profile")


class LearningModule(Base):
    __tablename__ = "learning_modules"

    id = Column(INTEGER(unsigned=True), primary_key=True, autoincrement=True)
    module_number = Column(TINYINT(unsigned=True), nullable=False, unique=True)
    slug = Column(String(100), nullable=False, unique=True)
    title = Column(String(150), nullable=False)
    subtitle = Column(String(255), nullable=False)
    semester_tag = Column(String(50), nullable=False)
    difficulty = Column(Enum("Beginner", "Intermediate", "Advanced", name="mod_diff_enum"), nullable=False, default="Beginner")
    estimated_hours = Column(Numeric(5, 1), nullable=False, default=6.0)
    icon_name = Column(String(60), nullable=False, default="cpu")
    accent_color = Column(String(30), nullable=False, default="cyan")
    overview = Column(Text, nullable=False)
    real_world_context = Column(Text, nullable=False)
    created_at = Column(DateTime, server_default=func.now(), nullable=False)

    lessons = relationship("Lesson", back_populates="module", cascade="all, delete-orphan", order_by="Lesson.lesson_order")


class Lesson(Base):
    __tablename__ = "lessons"

    id = Column(BIGINT(unsigned=True), primary_key=True, autoincrement=True)
    module_id = Column(INTEGER(unsigned=True), ForeignKey("learning_modules.id", ondelete="CASCADE"), nullable=False)
    lesson_order = Column(INTEGER(unsigned=True), nullable=False)
    slug = Column(String(120), nullable=False, unique=True)
    title = Column(String(180), nullable=False)
    summary = Column(String(300), nullable=False)
    detailed_notes = Column(LONGTEXT, nullable=False)
    real_world_example = Column(Text, nullable=False)
    diagram_type = Column(String(80), nullable=False, default="logic_gate")
    practice_questions_json = Column(JSON, nullable=False)
    mcq_check_json = Column(JSON, nullable=False)
    resources_json = Column(JSON, nullable=False)
    estimated_minutes = Column(INTEGER(unsigned=True), nullable=False, default=25)
    created_at = Column(DateTime, server_default=func.now(), nullable=False)

    module = relationship("LearningModule", back_populates="lessons")


class StudentProgress(Base):
    __tablename__ = "student_progress"
    __table_args__ = (UniqueConstraint("user_id", "lesson_id", name="uq_progress_user_lesson"),)

    id = Column(BIGINT(unsigned=True), primary_key=True, autoincrement=True)
    user_id = Column(BIGINT(unsigned=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    module_id = Column(INTEGER(unsigned=True), ForeignKey("learning_modules.id", ondelete="CASCADE"), nullable=False)
    lesson_id = Column(BIGINT(unsigned=True), ForeignKey("lessons.id", ondelete="CASCADE"), nullable=False)
    status = Column(Enum("not_started", "in_progress", "completed", name="progress_status_enum"), nullable=False, default="completed")
    time_spent_minutes = Column(INTEGER(unsigned=True), nullable=False, default=20)
    completed_at = Column(DateTime, server_default=func.now(), nullable=False)


class CodingProblem(Base):
    __tablename__ = "coding_problems"

    id = Column(BIGINT(unsigned=True), primary_key=True, autoincrement=True)
    slug = Column(String(120), nullable=False, unique=True)
    title = Column(String(180), nullable=False)
    topic = Column(String(100), nullable=False)
    difficulty = Column(Enum("Easy", "Medium", "Hard", name="coding_diff_enum"), nullable=False, default="Easy")
    description = Column(LONGTEXT, nullable=False)
    module_signature = Column(String(255), nullable=False)
    sample_input = Column(Text, nullable=False)
    expected_output = Column(Text, nullable=False)
    starter_code = Column(LONGTEXT, nullable=False)
    testbench_code = Column(LONGTEXT, nullable=False)
    hints_json = Column(JSON, nullable=False)
    test_cases_json = Column(JSON, nullable=False)
    created_at = Column(DateTime, server_default=func.now(), nullable=False)


class CodingSubmission(Base):
    __tablename__ = "coding_submissions"

    id = Column(BIGINT(unsigned=True), primary_key=True, autoincrement=True)
    user_id = Column(BIGINT(unsigned=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    problem_id = Column(BIGINT(unsigned=True), ForeignKey("coding_problems.id", ondelete="CASCADE"), nullable=False)
    code = Column(LONGTEXT, nullable=False)
    mode = Column(Enum("run", "submit", name="coding_mode_enum"), nullable=False, default="run")
    status = Column(
        Enum("passed", "failed", "compile_error", "timeout", "simulator_missing", name="coding_status_enum"),
        nullable=False,
    )
    simulator_used = Column(String(80), nullable=False, default="iverilog")
    stdout_log = Column(LONGTEXT, default="")
    stderr_log = Column(LONGTEXT, default="")
    execution_ms = Column(INTEGER(unsigned=True), nullable=False, default=0)
    submitted_at = Column(DateTime, server_default=func.now(), nullable=False)


class Project(Base):
    __tablename__ = "projects"

    id = Column(BIGINT(unsigned=True), primary_key=True, autoincrement=True)
    slug = Column(String(120), nullable=False, unique=True)
    title = Column(String(180), nullable=False)
    difficulty = Column(Enum("Beginner", "Intermediate", "Advanced", name="proj_diff_enum"), nullable=False, default="Beginner")
    category = Column(String(100), nullable=False)
    description = Column(Text, nullable=False)
    objective = Column(Text, nullable=False)
    required_concepts_json = Column(JSON, nullable=False)
    diagram_type = Column(String(80), nullable=False, default="alu")
    verilog_source = Column(LONGTEXT, nullable=False)
    testbench_source = Column(LONGTEXT, nullable=False)
    simulation_instructions = Column(Text, nullable=False)
    expected_output = Column(Text, nullable=False)
    created_at = Column(DateTime, server_default=func.now(), nullable=False)


class ProjectSubmission(Base):
    __tablename__ = "project_submissions"
    __table_args__ = (UniqueConstraint("user_id", "project_id", name="uq_proj_sub_user"),)

    id = Column(BIGINT(unsigned=True), primary_key=True, autoincrement=True)
    user_id = Column(BIGINT(unsigned=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    project_id = Column(BIGINT(unsigned=True), ForeignKey("projects.id", ondelete="CASCADE"), nullable=False)
    github_url = Column(String(300), nullable=False)
    summary_notes = Column(Text, default="")
    status = Column(Enum("in_progress", "completed", name="proj_sub_status_enum"), nullable=False, default="completed")
    submitted_at = Column(DateTime, server_default=func.now(), nullable=False)
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now(), nullable=False)


class Quiz(Base):
    __tablename__ = "quizzes"

    id = Column(BIGINT(unsigned=True), primary_key=True, autoincrement=True)
    slug = Column(String(120), nullable=False, unique=True)
    title = Column(String(180), nullable=False)
    topic = Column(String(100), nullable=False)
    module_id = Column(INTEGER(unsigned=True), ForeignKey("learning_modules.id", ondelete="SET NULL"), nullable=True)
    difficulty = Column(Enum("Easy", "Medium", "Hard", name="quiz_diff_enum"), nullable=False, default="Medium")
    time_limit_minutes = Column(INTEGER(unsigned=True), nullable=False, default=15)
    description = Column(Text, nullable=False)
    created_at = Column(DateTime, server_default=func.now(), nullable=False)

    questions = relationship("QuizQuestion", back_populates="quiz", cascade="all, delete-orphan", order_by="QuizQuestion.question_order")


class QuizQuestion(Base):
    __tablename__ = "quiz_questions"

    id = Column(BIGINT(unsigned=True), primary_key=True, autoincrement=True)
    quiz_id = Column(BIGINT(unsigned=True), ForeignKey("quizzes.id", ondelete="CASCADE"), nullable=False)
    question_order = Column(INTEGER(unsigned=True), nullable=False)
    question_text = Column(Text, nullable=False)
    options_json = Column(JSON, nullable=False)
    correct_index = Column(TINYINT(unsigned=True), nullable=False)
    explanation = Column(Text, nullable=False)

    quiz = relationship("Quiz", back_populates="questions")


class QuizAttempt(Base):
    __tablename__ = "quiz_attempts"

    id = Column(BIGINT(unsigned=True), primary_key=True, autoincrement=True)
    user_id = Column(BIGINT(unsigned=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    quiz_id = Column(BIGINT(unsigned=True), ForeignKey("quizzes.id", ondelete="CASCADE"), nullable=False)
    score = Column(INTEGER(unsigned=True), nullable=False)
    total_questions = Column(INTEGER(unsigned=True), nullable=False)
    percentage = Column(Numeric(5, 2), nullable=False)
    time_taken_seconds = Column(INTEGER(unsigned=True), nullable=False, default=0)
    answers_json = Column(JSON, nullable=False)
    attempted_at = Column(DateTime, server_default=func.now(), nullable=False)


class Achievement(Base):
    __tablename__ = "achievements"

    id = Column(INTEGER(unsigned=True), primary_key=True, autoincrement=True)
    code = Column(String(60), nullable=False, unique=True)
    title = Column(String(120), nullable=False)
    description = Column(String(255), nullable=False)
    icon_name = Column(String(60), nullable=False, default="award")
    badge_color = Column(String(30), nullable=False, default="cyan")
    criteria_type = Column(String(50), nullable=False)
    criteria_value = Column(INTEGER(unsigned=True), nullable=False, default=1)


class StudentAchievement(Base):
    __tablename__ = "student_achievements"
    __table_args__ = (UniqueConstraint("user_id", "achievement_id", name="uq_student_ach"),)

    id = Column(BIGINT(unsigned=True), primary_key=True, autoincrement=True)
    user_id = Column(BIGINT(unsigned=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    achievement_id = Column(INTEGER(unsigned=True), ForeignKey("achievements.id", ondelete="CASCADE"), nullable=False)
    earned_at = Column(DateTime, server_default=func.now(), nullable=False)


class LearningResource(Base):
    __tablename__ = "learning_resources"

    id = Column(BIGINT(unsigned=True), primary_key=True, autoincrement=True)
    title = Column(String(200), nullable=False)
    category = Column(
        Enum(
            "NPTEL VLSI Courses",
            "Verilog Tutorials",
            "SystemVerilog Tutorials",
            "Digital Electronics Notes",
            "EDA Tool Tutorials",
            "Recommended Books",
            "YouTube Learning Resources",
            "Technical Documentation",
            name="res_category_enum",
        ),
        nullable=False,
    )
    provider = Column(String(120), nullable=False)
    url = Column(String(500), nullable=False)
    description = Column(Text, nullable=False)
    level = Column(Enum("Beginner", "Intermediate", "Advanced", name="res_level_enum"), nullable=False, default="Beginner")
    resource_type = Column(String(50), nullable=False, default="Course")
    created_at = Column(DateTime, server_default=func.now(), nullable=False)

