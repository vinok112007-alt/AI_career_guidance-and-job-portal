from datetime import datetime
from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    Float,
    Boolean,
    DateTime,
    ForeignKey,
    text,
    inspect,
)
from app.database import Base


class Admin(Base):
    __tablename__ = "admins"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(100), unique=True, index=True, nullable=False)
    email = Column(String(150), nullable=True)
    password = Column(String(255), nullable=False)
    full_name = Column(String(150), nullable=True)
    role_label = Column(String(60), default="Super Admin")
    last_login_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)


class ActivityLog(Base):
    __tablename__ = "activity_logs"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True)
    actor_role = Column(String(30), nullable=False, index=True)
    actor_id = Column(Integer, nullable=True, index=True)
    actor_name = Column(String(150), nullable=True)
    action_type = Column(String(80), nullable=False, index=True)
    target_type = Column(String(60), nullable=True)
    target_id = Column(Integer, nullable=True)
    description = Column(Text, nullable=False)
    metadata_json = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, index=True)


class SupportTicket(Base):
    __tablename__ = "support_tickets"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True)
    user_role = Column(String(30), nullable=False, default="student")
    user_id = Column(Integer, nullable=True)
    user_name = Column(String(150), nullable=False)
    user_email = Column(String(150), nullable=True)
    subject = Column(String(255), nullable=False)
    category = Column(String(80), default="General")
    message = Column(Text, nullable=False)
    status = Column(String(30), default="Open", index=True)
    admin_reply = Column(Text, nullable=True)
    resolved_by_admin_id = Column(Integer, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class Announcement(Base):
    __tablename__ = "announcements"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True)
    admin_id = Column(Integer, nullable=True)
    title = Column(String(255), nullable=False)
    message = Column(Text, nullable=False)
    target_audience = Column(String(30), default="all")
    priority = Column(String(30), default="normal")
    is_active = Column(Integer, default=1)
    created_at = Column(DateTime, default=datetime.utcnow)


class LearningResource(Base):
    __tablename__ = "learning_resources"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    domain = Column(String(120), nullable=True, index=True)
    resource_type = Column(String(60), default="Material", index=True)
    difficulty = Column(String(40), default="Beginner")
    description = Column(Text, nullable=True)
    content_url = Column(String(500), nullable=True)
    content_body = Column(Text, nullable=True)
    created_by_admin_id = Column(Integer, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)


class AiUsageLog(Base):
    __tablename__ = "ai_usage_logs"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, nullable=True, index=True)
    feature_type = Column(String(60), nullable=False, index=True)
    prompt_summary = Column(String(255), nullable=True)
    model_or_engine = Column(String(100), default="Local Engine")
    status = Column(String(30), default="Success")
    latency_ms = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow, index=True)


# Mapped views of existing curriculum/assessment tables for Admin CRUD & monitoring
class MockTest(Base):
    __tablename__ = "mock_tests"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(200), nullable=False)
    category = Column(String(100), nullable=True)
    duration_minutes = Column(Integer, default=20)
    total_questions = Column(Integer, default=0)
    passing_score = Column(Integer, default=60)
    description = Column(Text, nullable=True)


class TestQuestion(Base):
    __tablename__ = "test_questions"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True)
    test_id = Column(Integer, ForeignKey("mock_tests.id", ondelete="CASCADE"), nullable=False, index=True)
    question_text = Column(Text, nullable=False)
    option_a = Column(String(500), nullable=False)
    option_b = Column(String(500), nullable=False)
    option_c = Column(String(500), nullable=False)
    option_d = Column(String(500), nullable=False)
    correct_option = Column(String(20), nullable=False)
    explanation = Column(Text, nullable=True)
    topic = Column(String(120), nullable=True)


class CodingProblem(Base):
    __tablename__ = "coding_problems"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(200), nullable=False)
    slug = Column(String(200), nullable=True)
    category = Column(String(100), nullable=True)
    difficulty = Column(String(50), nullable=True)
    level = Column(Integer, default=1)
    description = Column(Text, nullable=True)
    input_format = Column(Text, nullable=True)
    output_format = Column(Text, nullable=True)
    constraints = Column(Text, nullable=True)
    sample_input = Column(Text, nullable=True)
    sample_output = Column(Text, nullable=True)
    hint = Column(Text, nullable=True)
    starter_code = Column(Text, nullable=True)
    test_cases = Column(Text, nullable=True)
    xp_reward = Column(Integer, default=30)


class CodingSubmission(Base):
    __tablename__ = "coding_submissions"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, nullable=False, index=True)
    problem_id = Column(Integer, nullable=False, index=True)
    code = Column(Text, nullable=True)
    language = Column(String(50), nullable=True)
    status = Column(String(50), nullable=True)
    passed_cases = Column(Integer, default=0)
    total_cases = Column(Integer, default=0)
    execution_time = Column(Float, nullable=True)
    error_message = Column(Text, nullable=True)
    submitted_at = Column(DateTime, default=datetime.utcnow)


class MockInterviewSession(Base):
    __tablename__ = "mock_interviews"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, nullable=False, index=True)
    category = Column(String(100), nullable=True)
    questions_count = Column(Integer, default=0)
    overall_score = Column(Float, default=0.0)
    feedback = Column(Text, nullable=True)
    completed_at = Column(DateTime, default=datetime.utcnow)


class PortalCertificate(Base):
    __tablename__ = "certificates"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True)
    certificate_id = Column(String(120), nullable=False)
    student_id = Column(Integer, nullable=False, index=True)
    student_name = Column(String(150), nullable=True)
    title = Column(String(255), nullable=False)
    domain_or_course = Column(String(150), nullable=True)
    achievement = Column(String(255), nullable=True)
    issue_date = Column(DateTime, default=datetime.utcnow)
    verification_url = Column(String(500), nullable=True)
    is_valid = Column(Integer, default=1)


def log_platform_activity(
    db,
    actor_role: str,
    action_type: str,
    description: str,
    actor_id: int = None,
    actor_name: str = None,
    target_type: str = None,
    target_id: int = None,
    metadata_json: str = None,
):
    """Persist an authentic platform activity record without breaking caller flow."""
    try:
        entry = ActivityLog(
            actor_role=actor_role,
            actor_id=actor_id,
            actor_name=actor_name,
            action_type=action_type,
            target_type=target_type,
            target_id=target_id,
            description=description,
            metadata_json=metadata_json,
        )
        db.add(entry)
        db.commit()
    except Exception:
        db.rollback()


def ensure_admin_schema(engine):
    """Idempotently create Admin tables and add missing tracking columns to existing MySQL tables."""
    Base.metadata.create_all(
        bind=engine,
        tables=[
            ActivityLog.__table__,
            SupportTicket.__table__,
            Announcement.__table__,
            LearningResource.__table__,
            AiUsageLog.__table__,
        ],
    )
    insp = inspect(engine)
    additions = {
        "admins": [
            ("role_label", "VARCHAR(60) NULL DEFAULT 'Super Admin'"),
            ("last_login_at", "DATETIME NULL"),
        ],
        "students": [
            ("account_status", "VARCHAR(30) NULL DEFAULT 'Active'"),
            ("last_login_at", "DATETIME NULL"),
        ],
        "recruiters": [
            ("verification_status", "VARCHAR(30) NULL DEFAULT 'Pending'"),
            ("account_status", "VARCHAR(30) NULL DEFAULT 'Active'"),
            ("last_login_at", "DATETIME NULL"),
        ],
        "jobs": [
            ("approval_status", "VARCHAR(30) NULL DEFAULT 'Pending'"),
        ],
    }
    with engine.begin() as conn:
        for table, col_defs in additions.items():
            if not insp.has_table(table):
                continue
            existing = {c["name"] for c in insp.get_columns(table)}
            for col_name, col_sql in col_defs:
                if col_name not in existing:
                    conn.execute(text(f"ALTER TABLE `{table}` ADD COLUMN `{col_name}` {col_sql}"))
        # Backfill NULL statuses safely to explicit defaults without fabricating data
        if insp.has_table("students"):
            conn.execute(text("UPDATE `students` SET `account_status` = 'Active' WHERE `account_status` IS NULL"))
        if insp.has_table("recruiters"):
            conn.execute(text("UPDATE `recruiters` SET `account_status` = 'Active' WHERE `account_status` IS NULL"))
            conn.execute(text("UPDATE `recruiters` SET `verification_status` = 'Pending' WHERE `verification_status` IS NULL"))
        if insp.has_table("jobs"):
            conn.execute(
                text(
                    "UPDATE `jobs` SET `approval_status` = CASE WHEN `is_active` = 1 THEN 'Approved' ELSE 'Rejected' END "
                    "WHERE `approval_status` IS NULL"
                )
            )
