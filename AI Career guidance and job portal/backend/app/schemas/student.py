from typing import Optional
from pydantic import BaseModel, EmailStr, Field


class StudentCreate(BaseModel):
    full_name: str
    email: EmailStr
    phone: str
    password: str
    college: Optional[str] = "Engineering College"
    department: Optional[str] = "CSE"
    year: Optional[str] = "Second Year"


class StudentLogin(BaseModel):
    email: Optional[EmailStr] = None
    username: Optional[str] = None
    password: str


class StudentResponse(BaseModel):
    id: int
    full_name: str
    email: EmailStr
    phone: Optional[str] = ""
    college: Optional[str] = ""
    department: Optional[str] = ""
    year: Optional[str] = ""
    skills: Optional[str] = ""
    cgpa: Optional[float] = None
    graduation_year: Optional[str] = ""
    experience: Optional[str] = ""
    projects_summary: Optional[str] = ""
    github_url: Optional[str] = ""
    linkedin_url: Optional[str] = ""
    bio: Optional[str] = ""
    resume_data: Optional[str] = None

    class Config:
        from_attributes = True


class StudentUpdate(BaseModel):
    full_name: Optional[str] = None
    phone: Optional[str] = None
    college: Optional[str] = None
    department: Optional[str] = None
    year: Optional[str] = None
    skills: Optional[str] = None
    cgpa: Optional[float] = None
    graduation_year: Optional[str] = None
    experience: Optional[str] = None
    projects_summary: Optional[str] = None
    github_url: Optional[str] = None
    linkedin_url: Optional[str] = None
    bio: Optional[str] = None
    preferred_domain: Optional[str] = None
    career_goal: Optional[str] = None
    skill_level: Optional[str] = None
    resume_data: Optional[str] = None

    class Config:
        from_attributes = True


class JobApplicationCreate(BaseModel):
    cover_note: Optional[str] = Field("", max_length=5000)


class StudentMessageCreate(BaseModel):
    recruiter_id: int
    subject: Optional[str] = Field("Student Inquiry", max_length=200)
    body: str = Field(..., min_length=1)


class StudentAiActivityCreate(BaseModel):
    feature_type: str = Field("chatbot", max_length=60)
    prompt_summary: Optional[str] = Field("", max_length=255)
    model_or_engine: Optional[str] = Field("Local Engine", max_length=100)


class StudentMockInterviewCreate(BaseModel):
    category: str = Field("General", max_length=100)
    questions_count: int = Field(0, ge=0)
    overall_score: float = Field(0.0, ge=0.0)
    feedback: Optional[str] = ""
