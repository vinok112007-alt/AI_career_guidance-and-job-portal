from datetime import datetime
import json
from fastapi import APIRouter, Depends, HTTPException, Header, Request
from fastapi.security import OAuth2PasswordBearer
from fastapi.security import OAuth2PasswordRequestForm
from typing import Optional

from sqlalchemy.orm import Session
from sqlalchemy import or_, func

from app.database import SessionLocal
from app.models.student import Student
from app.models.recruiter import (
    Interview,
    Job,
    JobApplication,
    Notification,
    Recruiter,
    RecruiterMessage,
    ShortlistedCandidate,
)
from app.models.admin import AiUsageLog, CodingSubmission, MockInterviewSession, log_platform_activity
from app.models.aiml import StudentProgress, TestAttempt
from app.schemas.student import (
    StudentCreate,
    StudentResponse,
    StudentLogin,
    StudentUpdate,
    JobApplicationCreate,
    StudentMessageCreate,
    StudentAiActivityCreate,
    StudentMockInterviewCreate,
)
from app.utils.security import hash_password, verify_password
from app.utils.jwt import create_access_token, verify_access_token, decode_token_payload, oauth2_scheme

endpoints = APIRouter()
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/students/login")

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
def get_current_student(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):
    email = verify_access_token(token)

    student = db.query(Student).filter(
        Student.email == email
    ).first()

    if student is None:
        raise HTTPException(
            status_code=404,
            detail="Student not found"
        )

    return student       


def get_job_applicant(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db),
) -> Student:
    payload = decode_token_payload(token)
    if payload.get("role") not in (None, "student"):
        raise HTTPException(status_code=403, detail="Student access required")
    student = db.query(Student).filter(Student.email == payload.get("sub")).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    return student


def get_student_optional(
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db)
) -> Optional[Student]:
    if authorization and authorization.startswith("Bearer "):
        token = authorization.split(" ", 1)[1].strip()
        try:
            email = verify_access_token(token)
            student = db.query(Student).filter(Student.email == email).first()
            if student:
                return student
        except Exception:
            pass
    return db.query(Student).first()


@endpoints.get("/jobs")
def list_open_jobs(
    search: str = "",
    db: Session = Depends(get_db),
):
    jobs = (
        db.query(Job)
        .filter(or_(Job.is_active == 1, Job.is_active.is_(None)))
        .order_by(Job.created_at.desc())
        .all()
    )
    if search.strip():
        term = search.strip().lower()
        jobs = [
            job for job in jobs
            if term in (job.title or "").lower()
            or term in (job.company_name or "").lower()
            or term in (job.location or "").lower()
            or term in (job.required_skills or "").lower()
            or term in (job.description or "").lower()
        ]
    return {
        "jobs": [
            {
                "id": job.id,
                "company_name": job.company_name,
                "title": job.title,
                "job_category": job.job_category or "",
                "location": job.location or "",
                "salary_package": job.salary_package or "",
                "job_type": job.job_type or "",
                "work_mode": job.work_mode or "",
                "experience_level": job.experience_level or "",
                "description": job.description or "",
                "required_skills": _job_skills(job.required_skills),
                "qualification": job.qualification or job.eligibility_criteria or "",
                "deadline": job.deadline or "",
                "created_at": job.created_at.isoformat() if job.created_at else None,
            }
            for job in jobs
        ]
    }


def _job_skills(raw: Optional[str]) -> list:
    if not raw:
        return []
    try:
        value = json.loads(raw)
    except (TypeError, ValueError):
        value = raw.split(",")
    if not isinstance(value, list):
        value = [value]
    return [str(item).strip() for item in value if str(item).strip()]


@endpoints.post("/jobs/{job_id}/apply")
def apply_for_job(
    job_id: int,
    data: JobApplicationCreate,
    current_student: Student = Depends(get_job_applicant),
    db: Session = Depends(get_db),
):
    job = db.query(Job).filter(
        Job.id == job_id,
        or_(Job.is_active == 1, Job.is_active.is_(None)),
    ).first()
    if not job:
        raise HTTPException(status_code=404, detail="Open job not found")

    existing = db.query(JobApplication).filter(
        JobApplication.job_id == job.id,
        JobApplication.student_id == current_student.id,
    ).first()
    if existing:
        raise HTTPException(status_code=409, detail="You have already applied for this job")

    application = JobApplication(
        job_id=job.id,
        student_id=current_student.id,
        status="Pending",
        cover_note=(data.cover_note or "").strip(),
        applied_at=datetime.utcnow(),
    )
    db.add(application)
    db.flush()

    if job.recruiter_id:
        db.add(Notification(
            user_id=job.recruiter_id,
            recipient_role="recruiter",
            recruiter_id=job.recruiter_id,
            related_id=application.id,
            title=f"New Application: {job.title}",
            message=f"{current_student.full_name} applied for {job.title}.",
            notification_type="new_application",
            is_read=0,
            created_at=datetime.utcnow(),
        ))

    db.commit()
    db.refresh(application)
    return {
        "message": "Application submitted successfully",
        "application": {
            "id": application.id,
            "job_id": application.job_id,
            "status": application.status,
            "applied_at": application.applied_at.isoformat() if application.applied_at else None,
        },
    }


# ---------------- REGISTER ---------------- #

@endpoints.post("/register", response_model=StudentResponse)
def register_student(student: StudentCreate, db: Session = Depends(get_db)):
    normalized_email = student.email.strip().lower()

    existing_student = db.query(Student).filter(
        func.lower(Student.email) == normalized_email
    ).first()

    if existing_student:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    new_student = Student(
        full_name=student.full_name.strip(),
        email=normalized_email,
        phone=student.phone.strip(),
        password=hash_password(student.password),
        college=(student.college or "Engineering College").strip(),
        department=(student.department or "CSE").strip(),
        year=(student.year or "Second Year").strip(),
    )

    db.add(new_student)
    db.commit()
    db.refresh(new_student)

    log_platform_activity(
        db,
        actor_role="student",
        action_type="registration",
        description=f"New student registered: {new_student.full_name}",
        actor_id=new_student.id,
        actor_name=new_student.full_name,
        target_type="student",
        target_id=new_student.id,
    )

    return new_student



# ---------------- LOGIN ---------------- #

@endpoints.post("/login")
async def login_student(
    request: Request,
    db: Session = Depends(get_db)
):
    username = None
    password = None
    content_type = (request.headers.get("content-type") or "").lower()

    if "application/json" in content_type:
        body = await request.json()
        username = (body.get("username") or body.get("email") or "").strip().lower()
        password = body.get("password") or ""
    else:
        form = await request.form()
        username = (form.get("username") or form.get("email") or "").strip().lower()
        password = form.get("password") or ""

    if not username or not password:
        raise HTTPException(status_code=422, detail="Email and password are required")

    db_student = db.query(Student).filter(
        func.lower(Student.email) == username
    ).first()

    if db_student is None:
        raise HTTPException(
            status_code=404,
            detail="Student not found"
        )

    if not verify_password(password, db_student.password):
        raise HTTPException(
            status_code=401,
            detail="Invalid password"
        )

    if (db_student.account_status or "Active").lower() != "active":
        raise HTTPException(
            status_code=403,
            detail="Your account has been suspended or deactivated by Administrator"
        )

    db_student.last_login_at = datetime.utcnow()
    db.commit()

    log_platform_activity(
        db,
        actor_role="student",
        action_type="login",
        description=f"Student logged in: {db_student.full_name}",
        actor_id=db_student.id,
        actor_name=db_student.full_name,
        target_type="student",
        target_id=db_student.id,
    )

    access_token = create_access_token(
        data={"sub": db_student.email, "role": "student", "student_id": db_student.id}
    )

    return {
        "message": "Login Successful",
        "access_token": access_token,
        "token_type": "bearer",
        "role": "student",
        "student": {
            "id": db_student.id,
            "full_name": db_student.full_name,
            "email": db_student.email,
            "department": db_student.department or "",
            "year": db_student.year or "",
        },
    }


# ---------------- GET / UPDATE ACTIVE PROFILE ---------------- #

@endpoints.get("/me", response_model=StudentResponse)
def get_my_profile(
    current_student: Optional[Student] = Depends(get_student_optional)
):
    if current_student is None:
        raise HTTPException(status_code=404, detail="No student profile found")
    return current_student


@endpoints.put("/me", response_model=StudentResponse)
def update_my_profile(
    student_data: StudentUpdate,
    current_student: Optional[Student] = Depends(get_student_optional),
    db: Session = Depends(get_db)
):
    if current_student is None:
        raise HTTPException(status_code=404, detail="No student profile found")

    for field in (
        "full_name",
        "phone",
        "college",
        "department",
        "year",
        "skills",
        "cgpa",
        "graduation_year",
        "experience",
        "projects_summary",
        "github_url",
        "linkedin_url",
        "bio",
        "preferred_domain",
        "career_goal",
        "skill_level",
        "resume_data",
    ):
        val = getattr(student_data, field, None)
        if val is not None:
            setattr(current_student, field, val)

    db.commit()
    db.refresh(current_student)
    return current_student


@endpoints.get("/dashboard-overview")
def get_student_dashboard_overview(
    current_student: Student = Depends(get_current_student),
    db: Session = Depends(get_db),
):
    sid = current_student.id
    modules_done = db.query(StudentProgress).filter(StudentProgress.student_id == sid, StudentProgress.completed == True).count()
    test_count = db.query(TestAttempt).filter(TestAttempt.student_id == sid).count()
    coding_solved = db.query(CodingSubmission).filter(CodingSubmission.student_id == sid, func.lower(CodingSubmission.status) == "accepted").count()
    apps_count = db.query(JobApplication).filter(JobApplication.student_id == sid).count()
    shortlisted_count = db.query(ShortlistedCandidate).filter(ShortlistedCandidate.student_id == sid).count()
    interviews_count = db.query(Interview).filter(Interview.student_id == sid).count()
    unread_notifs = db.query(Notification).filter(
        Notification.user_id == sid,
        func.coalesce(Notification.recipient_role, "student") == "student",
        func.coalesce(Notification.is_read, 0) == 0,
    ).count()

    return {
        "student": {
            "id": current_student.id,
            "full_name": current_student.full_name,
            "email": current_student.email,
            "phone": current_student.phone or "",
            "college": current_student.college or "",
            "department": current_student.department or "",
            "year": current_student.year or "",
            "xp": int(current_student.xp or 0),
            "streak": int(current_student.streak or 0),
            "placement_score": float(current_student.placement_score or 0.0),
            "skills": current_student.skills or "",
            "cgpa": current_student.cgpa,
            "has_resume": bool((current_student.resume_data or "").strip()),
        },
        "stats": {
            "modules_completed": modules_done,
            "tests_attempted": test_count,
            "coding_solved": coding_solved,
            "applications": apps_count,
            "shortlisted": shortlisted_count,
            "interviews": interviews_count,
            "unread_notifications": unread_notifs,
        },
    }


@endpoints.get("/applications")
def list_my_applications(
    current_student: Student = Depends(get_current_student),
    db: Session = Depends(get_db),
):
    rows = (
        db.query(JobApplication, Job)
        .join(Job, JobApplication.job_id == Job.id)
        .filter(JobApplication.student_id == current_student.id)
        .order_by(JobApplication.applied_at.desc())
        .all()
    )
    return {
        "applications": [
            {
                "id": ap.id,
                "job_id": jb.id,
                "title": jb.title,
                "company_name": jb.company_name,
                "location": jb.location or "",
                "job_type": jb.job_type or "",
                "salary_package": jb.salary_package or "",
                "status": ap.status or "Pending",
                "applied_at": ap.applied_at.isoformat() if ap.applied_at else None,
            }
            for ap, jb in rows
        ]
    }


@endpoints.get("/interviews")
def list_my_interviews(
    current_student: Student = Depends(get_current_student),
    db: Session = Depends(get_db),
):
    rows = (
        db.query(Interview, Job, Recruiter)
        .outerjoin(Job, Interview.job_id == Job.id)
        .outerjoin(Recruiter, Interview.recruiter_id == Recruiter.id)
        .filter(Interview.student_id == current_student.id)
        .order_by(Interview.interview_date.asc(), Interview.id.desc())
        .all()
    )
    return {
        "interviews": [
            {
                "id": iv.id,
                "job_title": jb.title if jb else "Interview",
                "company_name": rec.company_name if rec else (jb.company_name if jb else ""),
                "interview_date": iv.interview_date,
                "interview_time": iv.interview_time,
                "mode": iv.mode,
                "meeting_link": iv.meeting_link or "",
                "venue": iv.venue or "",
                "round_name": iv.round_name,
                "status": iv.status,
                "notes": iv.notes or "",
            }
            for iv, jb, rec in rows
        ]
    }


@endpoints.get("/notifications")
def list_student_notifications(
    current_student: Student = Depends(get_current_student),
    db: Session = Depends(get_db),
):
    notifs = (
        db.query(Notification)
        .filter(
            Notification.user_id == current_student.id,
            func.coalesce(Notification.recipient_role, "student") == "student",
        )
        .order_by(Notification.created_at.desc(), Notification.id.desc())
        .limit(50)
        .all()
    )
    return {
        "notifications": [
            {
                "id": n.id,
                "title": n.title,
                "message": n.message,
                "notification_type": n.notification_type,
                "is_read": int(n.is_read or 0),
                "created_at": n.created_at.isoformat() if n.created_at else None,
            }
            for n in notifs
        ]
    }


@endpoints.patch("/notifications/read-all")
def mark_student_notifications_read(
    current_student: Student = Depends(get_current_student),
    db: Session = Depends(get_db),
):
    db.query(Notification).filter(
        Notification.user_id == current_student.id,
        func.coalesce(Notification.recipient_role, "student") == "student",
        func.coalesce(Notification.is_read, 0) == 0,
    ).update({"is_read": 1}, synchronize_session=False)
    db.commit()
    return {"message": "Notifications marked as read"}


@endpoints.get("/messages")
def list_student_messages(
    current_student: Student = Depends(get_current_student),
    db: Session = Depends(get_db),
):
    rows = (
        db.query(RecruiterMessage, Recruiter)
        .join(Recruiter, RecruiterMessage.recruiter_id == Recruiter.id)
        .filter(RecruiterMessage.student_id == current_student.id)
        .order_by(RecruiterMessage.created_at.desc(), RecruiterMessage.id.desc())
        .limit(80)
        .all()
    )
    return {
        "messages": [
            {
                "id": m.id,
                "recruiter_id": rec.id,
                "company_name": rec.company_name,
                "recruiter_name": rec.recruiter_name,
                "sender_role": m.sender_role,
                "subject": m.subject or "",
                "body": m.body,
                "created_at": m.created_at.isoformat() if m.created_at else None,
            }
            for m, rec in rows
        ]
    }


@endpoints.post("/messages")
def send_student_message_to_recruiter(
    data: StudentMessageCreate,
    current_student: Student = Depends(get_current_student),
    db: Session = Depends(get_db),
):
    rec = db.query(Recruiter).filter(Recruiter.id == data.recruiter_id).first()
    if not rec:
        raise HTTPException(status_code=404, detail="Recruiter not found")
    msg = RecruiterMessage(
        recruiter_id=rec.id,
        student_id=current_student.id,
        sender_role="student",
        subject=(data.subject or "Student Reply").strip(),
        body=data.body.strip(),
        is_read=0,
    )
    db.add(msg)
    db.commit()
    db.refresh(msg)
    return {"message": "Message sent to recruiter", "id": msg.id}


@endpoints.post("/ai-activity")
def log_student_ai_activity(
    data: StudentAiActivityCreate,
    current_student: Student = Depends(get_current_student),
    db: Session = Depends(get_db),
):
    entry = AiUsageLog(
        student_id=current_student.id,
        feature_type=data.feature_type.strip(),
        prompt_summary=(data.prompt_summary or "")[:250],
        model_or_engine=(data.model_or_engine or "Local Engine").strip(),
        status="Success",
    )
    db.add(entry)
    db.commit()
    return {"ok": True, "id": entry.id}


@endpoints.post("/mock-interview")
def log_student_mock_interview(
    data: StudentMockInterviewCreate,
    current_student: Student = Depends(get_current_student),
    db: Session = Depends(get_db),
):
    session_row = MockInterviewSession(
        student_id=current_student.id,
        category=data.category.strip(),
        questions_count=data.questions_count,
        overall_score=data.overall_score,
        feedback=(data.feedback or "").strip(),
    )
    db.add(session_row)
    db.add(
        AiUsageLog(
            student_id=current_student.id,
            feature_type="mock_interview",
            prompt_summary=f"Completed {data.category} mock interview ({data.questions_count} Qs)",
            model_or_engine="Mock Interview Engine",
            status="Success",
        )
    )
    db.commit()
    return {"ok": True, "id": session_row.id}


# ---------------- GET PROFILE ---------------- #

@endpoints.get("/profile/{student_id}", response_model=StudentResponse)
def get_student_profile(student_id: int, db: Session = Depends(get_db)):

    student = db.query(Student).filter(
        Student.id == student_id
    ).first()

    if student is None:
        raise HTTPException(
            status_code=404,
            detail="Student not found"
        )

    return student


# ---------------- UPDATE PROFILE ---------------- #

@endpoints.put("/update", response_model=StudentResponse)
def update_student(
    student_data: StudentUpdate,
    current_student: Student = Depends(get_current_student),
    db: Session = Depends(get_db)
):

    current_student.full_name = student_data.full_name
    current_student.phone = student_data.phone
    current_student.college = student_data.college
    current_student.department = student_data.department
    current_student.year = student_data.year

    db.commit()
    db.refresh(current_student)

    return current_student


# ---------------- DELETE STUDENT ---------------- #

@endpoints.delete("/delete")
def delete_student(
    current_student: Student = Depends(get_current_student),
    db: Session = Depends(get_db)
):

    db.delete(current_student)
    db.commit()

    return {
        "message": "Account deleted successfully"
    }


router = APIRouter(prefix="/students", tags=["Students"])
router.include_router(endpoints)

alias_router = APIRouter(prefix="/student", tags=["Students"])
alias_router.include_router(endpoints)