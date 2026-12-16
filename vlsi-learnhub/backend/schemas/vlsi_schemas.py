from typing import Dict, List, Optional
from pydantic import BaseModel, EmailStr, Field


class RegisterRequest(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=120)
    email: EmailStr
    password: str = Field(..., min_length=6, max_length=128)
    college_name: Optional[str] = Field("Engineering Institute", max_length=180)
    department: Optional[str] = Field("Electronics & Communication (ECE)", max_length=120)
    semester: int = Field(3, ge=1, le=8)
    target_role: Optional[str] = Field("RTL Design Engineer", max_length=120)


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=1, max_length=128)


class ProfileUpdateRequest(BaseModel):
    full_name: Optional[str] = Field(None, min_length=2, max_length=120)
    college_name: Optional[str] = Field(None, max_length=180)
    department: Optional[str] = Field(None, max_length=120)
    semester: Optional[int] = Field(None, ge=1, le=8)
    target_role: Optional[str] = Field(None, max_length=120)
    github_url: Optional[str] = Field(None, max_length=255)
    linkedin_url: Optional[str] = Field(None, max_length=255)
    bio: Optional[str] = Field(None, max_length=1000)
    daily_goal_minutes: Optional[int] = Field(None, ge=10, le=480)


class LessonCompleteRequest(BaseModel):
    completed: bool = True
    time_spent_minutes: int = Field(25, ge=1, le=240)


class CodeExecuteRequest(BaseModel):
    problem_id: int
    code: str = Field(..., min_length=10, max_length=30000)
    mode: str = Field("run", pattern="^(run|submit)$")


class ProjectSubmitRequest(BaseModel):
    github_url: str = Field(..., min_length=8, max_length=300)
    summary_notes: Optional[str] = Field("", max_length=2000)
    status: str = Field("completed", pattern="^(in_progress|completed)$")


class QuizSubmitRequest(BaseModel):
    answers: Dict[str, int]
    time_taken_seconds: int = Field(0, ge=0, le=7200)

