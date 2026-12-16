from datetime import datetime
from sqlalchemy import (
    Column, Integer, String, Text, Float, DateTime, ForeignKey, text, inspect
)
from app.database import Base


class Recruiter(Base):
    __tablename__ = "recruiters"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, nullable=True)
    company_name = Column(String(200), nullable=False)
    recruiter_name = Column(String(150), nullable=False)
    email = Column(String(150), unique=True, nullable=False)
    phone = Column(String(20), nullable=True)
    password = Column(String(255), nullable=False)
    company_location = Column(String(200), nullable=True)
    website = Column(String(255), nullable=True)
    logo_url = Column(String(255), nullable=True)
    industry = Column(String(120), nullable=True)
    company_description = Column(Text, nullable=True)
    company_email = Column(String(150), nullable=True)
    notification_prefs = Column(Text, nullable=True)
    verification_status = Column(String(30), default="Pending")
    account_status = Column(String(30), default="Active")
    last_login_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)


class Job(Base):
    __tablename__ = "jobs"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True)
    recruiter_id = Column(Integer, ForeignKey("recruiters.id", ondelete="CASCADE"), nullable=True, index=True)
    company_name = Column(String(200), nullable=False)
    title = Column(String(200), nullable=False)
    job_category = Column(String(120), nullable=True)
    location = Column(String(150), nullable=True)
    salary_package = Column(String(100), nullable=True)
    job_type = Column(String(50), nullable=True)
    work_mode = Column(String(50), nullable=True)
    vacancies = Column(Integer, default=1)
    experience_level = Column(String(80), nullable=True)
    description = Column(Text, nullable=True)
    required_skills = Column(Text, nullable=True)
    eligibility_criteria = Column(Text, nullable=True)
    qualification = Column(String(200), nullable=True)
    deadline = Column(String(100), nullable=True)
    is_active = Column(Integer, default=1)
    approval_status = Column(String(30), default="Pending")
    created_at = Column(DateTime, default=datetime.utcnow)


class JobApplication(Base):
    __tablename__ = "job_applications"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True)
    job_id = Column(Integer, ForeignKey("jobs.id", ondelete="CASCADE"), nullable=False, index=True)
    student_id = Column(Integer, ForeignKey("students.id", ondelete="CASCADE"), nullable=False, index=True)
    status = Column(String(50), default="Pending")
    match_percentage = Column(Float, default=0.0)
    resume_url = Column(String(255), nullable=True)
    cover_note = Column(Text, nullable=True)
    shortlisted_at = Column(DateTime, nullable=True)
    updated_at = Column(DateTime, nullable=True)
    applied_at = Column(DateTime, default=datetime.utcnow)


class ShortlistedCandidate(Base):
    __tablename__ = "shortlisted_candidates"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True)
    recruiter_id = Column(Integer, ForeignKey("recruiters.id", ondelete="CASCADE"), nullable=False, index=True)
    student_id = Column(Integer, ForeignKey("students.id", ondelete="CASCADE"), nullable=False, index=True)
    job_id = Column(Integer, ForeignKey("jobs.id", ondelete="SET NULL"), nullable=True, index=True)
    application_id = Column(Integer, ForeignKey("job_applications.id", ondelete="SET NULL"), nullable=True)
    interview_status = Column(String(60), default="Pending Schedule")
    notes = Column(Text, nullable=True)
    shortlisted_at = Column(DateTime, default=datetime.utcnow)


class Interview(Base):
    __tablename__ = "interviews"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True)
    recruiter_id = Column(Integer, ForeignKey("recruiters.id", ondelete="CASCADE"), nullable=False, index=True)
    student_id = Column(Integer, ForeignKey("students.id", ondelete="CASCADE"), nullable=False, index=True)
    job_id = Column(Integer, ForeignKey("jobs.id", ondelete="SET NULL"), nullable=True)
    application_id = Column(Integer, ForeignKey("job_applications.id", ondelete="SET NULL"), nullable=True)
    interview_date = Column(String(30), nullable=False)
    interview_time = Column(String(30), nullable=False)
    mode = Column(String(30), default="Online")
    meeting_link = Column(String(500), nullable=True)
    venue = Column(String(300), nullable=True)
    round_name = Column(String(100), default="Technical Round")
    status = Column(String(50), default="Scheduled")
    notes = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow)


class RecruiterMessage(Base):
    __tablename__ = "recruiter_messages"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True)
    recruiter_id = Column(Integer, ForeignKey("recruiters.id", ondelete="CASCADE"), nullable=False, index=True)
    student_id = Column(Integer, ForeignKey("students.id", ondelete="CASCADE"), nullable=False, index=True)
    sender_role = Column(String(30), default="recruiter")
    subject = Column(String(200), nullable=True)
    body = Column(Text, nullable=False)
    is_read = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)


class Notification(Base):
    __tablename__ = "notifications"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, nullable=False)
    recipient_role = Column(String(30), default="student")
    recruiter_id = Column(Integer, nullable=True)
    related_id = Column(Integer, nullable=True)
    title = Column(String(200), nullable=False)
    message = Column(Text, nullable=False)
    notification_type = Column(String(50), default="general")
    is_read = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)


def ensure_recruiter_schema(engine):
    """Idempotently add missing columns to existing MySQL tables and create new recruiter tables."""
    Base.metadata.create_all(bind=engine, tables=[
        ShortlistedCandidate.__table__,
        Interview.__table__,
        RecruiterMessage.__table__,
    ])
    insp = inspect(engine)
    additions = {
        "recruiters": [
            ("industry", "VARCHAR(120) NULL"),
            ("company_description", "TEXT NULL"),
            ("company_email", "VARCHAR(150) NULL"),
            ("notification_prefs", "TEXT NULL"),
        ],
        "jobs": [
            ("job_category", "VARCHAR(120) NULL"),
            ("work_mode", "VARCHAR(50) NULL"),
            ("vacancies", "INT NULL DEFAULT 1"),
            ("qualification", "VARCHAR(200) NULL"),
        ],
        "job_applications": [
            ("resume_url", "VARCHAR(255) NULL"),
            ("cover_note", "TEXT NULL"),
            ("shortlisted_at", "DATETIME NULL"),
            ("updated_at", "DATETIME NULL"),
        ],
        "notifications": [
            ("recipient_role", "VARCHAR(30) NULL DEFAULT 'student'"),
            ("recruiter_id", "INT NULL"),
            ("related_id", "INT NULL"),
        ],
        "students": [
            ("skills", "TEXT NULL"),
            ("cgpa", "FLOAT NULL"),
            ("graduation_year", "VARCHAR(20) NULL"),
            ("experience", "VARCHAR(120) NULL"),
            ("projects_summary", "TEXT NULL"),
            ("avatar_url", "VARCHAR(255) NULL"),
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
