from typing import Optional, List, Dict, Any
from pydantic import BaseModel, EmailStr, Field


class RecruiterCreate(BaseModel):
    company_name: str = Field(..., min_length=2, max_length=200)
    recruiter_name: str = Field(..., min_length=2, max_length=150)
    email: EmailStr
    phone: Optional[str] = Field("", max_length=20)
    password: str = Field(..., min_length=6, max_length=128)
    company_location: Optional[str] = Field("", max_length=200)


class RecruiterLogin(BaseModel):
    email: Optional[EmailStr] = None
    username: Optional[str] = None
    password: str


class RecruiterResponse(BaseModel):
    id: int
    company_name: str
    recruiter_name: str
    email: str
    phone: Optional[str] = ""
    company_location: Optional[str] = ""
    website: Optional[str] = ""
    logo_url: Optional[str] = ""
    industry: Optional[str] = ""
    company_description: Optional[str] = ""
    company_email: Optional[str] = ""

    class Config:
        from_attributes = True


class CompanyProfileUpdate(BaseModel):
    company_name: str = Field(..., min_length=2, max_length=200)
    industry: Optional[str] = Field("", max_length=120)
    company_description: Optional[str] = ""
    website: Optional[str] = Field("", max_length=255)
    company_location: Optional[str] = Field("", max_length=200)
    company_email: Optional[str] = Field("", max_length=150)
    logo_url: Optional[str] = Field(None, max_length=255)


class JobCreate(BaseModel):
    title: str = Field(..., min_length=2, max_length=200)
    description: str = Field(..., min_length=10)
    company_name: Optional[str] = Field(None, max_length=200)
    job_category: Optional[str] = Field("Engineering", max_length=120)
    required_skills: Any = ""
    qualification: Optional[str] = Field("", max_length=200)
    experience_level: Optional[str] = Field("Freshers / 0-1 Years", max_length=80)
    salary_package: Optional[str] = Field("", max_length=100)
    location: str = Field(..., min_length=2, max_length=150)
    job_type: str = Field("Full-time", max_length=50)
    vacancies: int = Field(1, ge=1, le=500)
    deadline: Optional[str] = Field("", max_length=100)
    work_mode: str = Field("On-site", max_length=50)


class JobUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=2, max_length=200)
    description: Optional[str] = None
    company_name: Optional[str] = None
    job_category: Optional[str] = None
    required_skills: Any = None
    qualification: Optional[str] = None
    experience_level: Optional[str] = None
    salary_package: Optional[str] = None
    location: Optional[str] = None
    job_type: Optional[str] = None
    vacancies: Optional[int] = Field(None, ge=1, le=500)
    deadline: Optional[str] = None
    work_mode: Optional[str] = None
    is_active: Optional[int] = None


class JobStatusUpdate(BaseModel):
    is_active: int = Field(..., ge=0, le=1)


class ApplicationStatusUpdate(BaseModel):
    status: str = Field(..., max_length=50)
    notes: Optional[str] = ""


class ShortlistCreate(BaseModel):
    student_id: int
    job_id: Optional[int] = None
    application_id: Optional[int] = None
    notes: Optional[str] = ""


class InterviewCreate(BaseModel):
    student_id: int
    job_id: Optional[int] = None
    application_id: Optional[int] = None
    interview_date: str = Field(..., min_length=4, max_length=30)
    interview_time: str = Field(..., min_length=2, max_length=30)
    mode: str = Field("Online", max_length=30)
    meeting_link: Optional[str] = Field("", max_length=500)
    venue: Optional[str] = Field("", max_length=300)
    round_name: str = Field("Technical Round", max_length=100)
    status: str = Field("Scheduled", max_length=50)
    notes: Optional[str] = ""


class InterviewUpdate(BaseModel):
    interview_date: Optional[str] = None
    interview_time: Optional[str] = None
    mode: Optional[str] = None
    meeting_link: Optional[str] = None
    venue: Optional[str] = None
    round_name: Optional[str] = None
    status: Optional[str] = None
    notes: Optional[str] = None


class RecruiterMessageCreate(BaseModel):
    student_id: int
    subject: Optional[str] = Field("Recruiter Message", max_length=200)
    body: str = Field(..., min_length=1)


class RecruiterProfileSettingsUpdate(BaseModel):
    recruiter_name: str = Field(..., min_length=2, max_length=150)
    email: EmailStr
    phone: Optional[str] = Field("", max_length=20)
    company_location: Optional[str] = Field("", max_length=200)


class PasswordChangeRequest(BaseModel):
    current_password: str
    new_password: str = Field(..., min_length=6, max_length=128)


class NotificationPrefsUpdate(BaseModel):
    prefs: Dict[str, Any]
