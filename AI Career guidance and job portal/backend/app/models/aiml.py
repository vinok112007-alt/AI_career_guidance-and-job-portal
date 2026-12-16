from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, Text
from app.database import Base
from datetime import datetime


class StudentProgress(Base):
    __tablename__ = "student_progress"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, nullable=False, index=True)
    module_type = Column(String(50), nullable=False)  # lesson, module, assignment, paper, capstone
    module_id = Column(String(100), nullable=False, index=True)
    completed = Column(Boolean, default=False)
    progress_percent = Column(Float, default=0.0)
    score = Column(Float, default=0.0)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class TestAttempt(Base):
    __tablename__ = "test_attempts"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, nullable=False, index=True)
    test_id = Column(Integer, nullable=False)
    test_title = Column(String(200), nullable=True)
    score = Column(Integer, default=0)
    total_marks = Column(Integer, default=0)
    percentage = Column(Float, default=0.0)
    passed = Column(Boolean, default=False)
    time_taken_seconds = Column(Integer, default=0)
    topic_analysis = Column(Text, nullable=True)
    attempted_at = Column(DateTime, default=datetime.utcnow)


class Achievement(Base):
    __tablename__ = "achievements"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, nullable=False, index=True)
    badge_key = Column(String(100), nullable=False)
    badge_name = Column(String(150), nullable=False)
    badge_icon = Column(String(100), nullable=True)
    description = Column(String(255), nullable=True)
    earned_at = Column(DateTime, default=datetime.utcnow)


class StudentPlannerTask(Base):
    __tablename__ = "student_planner_tasks"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, nullable=False, index=True)
    title = Column(String(255), nullable=False)
    task_type = Column(String(50), default="theory")  # theory, coding, revision, quiz, project
    module_id = Column(String(100), nullable=True)
    lesson_id = Column(String(100), nullable=True)
    target_date = Column(String(20), nullable=False)  # YYYY-MM-DD
    day_of_week = Column(String(20), nullable=True)   # Monday, Tuesday, etc.
    priority = Column(String(20), default="medium")   # high, medium, low
    status = Column(String(20), default="pending")     # pending, completed, overdue
    planned_minutes = Column(Integer, default=45)
    actual_minutes = Column(Integer, default=0)
    notes = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    completed_at = Column(DateTime, nullable=True)


class StudentStudyPreference(Base):
    __tablename__ = "student_study_preferences"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, unique=True, nullable=False, index=True)
    available_days = Column(Text, default='["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]')
    hours_per_day = Column(Float, default=2.0)
    preferred_time = Column(String(50), default="evening")
    exam_dates = Column(Text, nullable=True)
    college_constraints = Column(Text, nullable=True)
    personal_goals = Column(Text, nullable=True)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
