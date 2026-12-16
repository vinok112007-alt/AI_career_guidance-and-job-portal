from datetime import datetime
from sqlalchemy import Boolean, Column, DateTime, Float, Integer, String, Text
from app.database import Base


class RoboticsProgress(Base):
    __tablename__ = "robotics_progress"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, nullable=False, index=True)
    item_type = Column(String(40), nullable=False, index=True)  # module, practice, project
    item_id = Column(String(120), nullable=False, index=True)
    completed = Column(Boolean, default=False)
    score = Column(Float, default=0.0)
    language = Column(String(40), nullable=True)
    submitted_code = Column(Text, nullable=True)
    github_url = Column(String(300), nullable=True)
    notes = Column(Text, nullable=True)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class RoboticsQuizAttempt(Base):
    __tablename__ = "robotics_quiz_attempts"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, nullable=False, index=True)
    topic = Column(String(120), nullable=False, default="All Topics")
    difficulty = Column(String(40), nullable=False, default="Mixed")
    score = Column(Integer, default=0)
    total_questions = Column(Integer, default=0)
    percentage = Column(Float, default=0.0)
    time_taken_seconds = Column(Integer, default=0)
    details_json = Column(Text, nullable=True)
    attempted_at = Column(DateTime, default=datetime.utcnow)

