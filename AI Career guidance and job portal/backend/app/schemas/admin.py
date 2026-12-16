from typing import Optional, List, Any
from pydantic import BaseModel, Field


class AdminLogin(BaseModel):
    username: str
    password: str


class AdminProfileUpdate(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=150)
    email: Optional[str] = Field("", max_length=150)


class AdminPasswordChange(BaseModel):
    current_password: str
    new_password: str = Field(..., min_length=6, max_length=128)


class AccountStatusUpdate(BaseModel):
    status: str = Field(..., max_length=30)
    reason: Optional[str] = ""


class RecruiterVerificationUpdate(BaseModel):
    verification_status: str = Field(..., max_length=30)
    reason: Optional[str] = ""


class AdminJobActionRequest(BaseModel):
    action: str = Field(..., max_length=30)  # approve | reject | close | reopen
    reason: Optional[str] = ""


class AdminJobEditRequest(BaseModel):
    title: Optional[str] = Field(None, min_length=2, max_length=200)
    company_name: Optional[str] = None
    location: Optional[str] = None
    salary_package: Optional[str] = None
    job_type: Optional[str] = None
    work_mode: Optional[str] = None
    experience_level: Optional[str] = None
    required_skills: Optional[Any] = None
    deadline: Optional[str] = None
    description: Optional[str] = None
    vacancies: Optional[int] = Field(None, ge=1, le=500)


class TestQuestionCreate(BaseModel):
    test_id: Optional[int] = None
    category: Optional[str] = Field("Aptitude", max_length=100)
    question_text: str = Field(..., min_length=5)
    option_a: str = Field(..., min_length=1, max_length=500)
    option_b: str = Field(..., min_length=1, max_length=500)
    option_c: str = Field(..., min_length=1, max_length=500)
    option_d: str = Field(..., min_length=1, max_length=500)
    correct_option: str = Field(..., max_length=20)
    explanation: Optional[str] = ""
    topic: Optional[str] = Field("General", max_length=120)


class CodingProblemCreate(BaseModel):
    title: str = Field(..., min_length=2, max_length=200)
    category: str = Field("Algorithms", max_length=100)
    difficulty: str = Field("Easy", max_length=50)
    level: Optional[int] = Field(1, ge=1, le=20)
    description: str = Field(..., min_length=5)
    input_format: Optional[str] = ""
    output_format: Optional[str] = ""
    constraints: Optional[str] = ""
    sample_input: Optional[str] = ""
    sample_output: Optional[str] = ""
    hint: Optional[str] = ""
    starter_code: Optional[str] = ""
    xp_reward: int = Field(30, ge=5, le=500)


class LearningResourceCreate(BaseModel):
    title: str = Field(..., min_length=2, max_length=255)
    domain: str = Field("General", max_length=120)
    resource_type: str = Field("Material", max_length=60)
    difficulty: Optional[str] = Field("Beginner", max_length=40)
    description: Optional[str] = ""
    content_url: Optional[str] = Field("", max_length=500)
    content_body: Optional[str] = ""


class AdminNotificationSend(BaseModel):
    target_role: str = Field("student", max_length=30)  # student | recruiter | all_students | all_recruiters
    target_id: Optional[int] = None
    title: str = Field(..., min_length=2, max_length=200)
    message: str = Field(..., min_length=2)
    notification_type: str = Field("admin_notice", max_length=50)


class AnnouncementCreate(BaseModel):
    title: str = Field(..., min_length=2, max_length=255)
    message: str = Field(..., min_length=2)
    target_audience: str = Field("all", max_length=30)  # all | students | recruiters
    priority: str = Field("normal", max_length=30)


class SupportTicketCreate(BaseModel):
    user_role: str = Field("student", max_length=30)
    user_id: Optional[int] = None
    user_name: str = Field(..., min_length=2, max_length=150)
    user_email: Optional[str] = ""
    subject: str = Field(..., min_length=2, max_length=255)
    category: Optional[str] = Field("General", max_length=80)
    message: str = Field(..., min_length=2)


class SupportTicketUpdate(BaseModel):
    status: str = Field(..., max_length=30)
    admin_reply: Optional[str] = ""
