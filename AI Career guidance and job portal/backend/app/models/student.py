from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, Text, DateTime
from app.database import Base


class Student(Base):
    __tablename__ = "students"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, nullable=True)
    full_name = Column(String(150), nullable=False)
    email = Column(String(150), unique=True, nullable=False)
    phone = Column(String(20), nullable=True)
    password = Column(String(255), nullable=False)
    college = Column(String(200), nullable=True)
    department = Column(String(100), nullable=True)
    year = Column(String(50), nullable=True)
    semester = Column(String(20), nullable=True)
    preferred_domain = Column(String(100), nullable=True)
    skill_level = Column(String(50), nullable=True)
    career_goal = Column(String(200), nullable=True)
    xp = Column(Integer, default=0)
    streak = Column(Integer, default=0)
    placement_score = Column(Float, default=0.0)
    bio = Column(Text, nullable=True)
    github_url = Column(String(255), nullable=True)
    linkedin_url = Column(String(255), nullable=True)
    resume_data = Column(Text, nullable=True)
    skills = Column(Text, nullable=True)
    cgpa = Column(Float, nullable=True)
    graduation_year = Column(String(20), nullable=True)
    experience = Column(String(120), nullable=True)
    projects_summary = Column(Text, nullable=True)
    avatar_url = Column(String(255), nullable=True)
    account_status = Column(String(30), default="Active")
    last_login_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    




