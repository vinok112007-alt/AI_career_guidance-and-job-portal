from datetime import date, timedelta
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from database import get_db
from models.vlsi_models import StudentProfile, User
from schemas.vlsi_schemas import LoginRequest, ProfileUpdateRequest, RegisterRequest
from security.auth import create_access_token, get_current_user, hash_password, verify_password

router = APIRouter(prefix="/api/auth", tags=["Authentication & Profile"])


def _default_weekly_map() -> dict:
    today = date.today()
    return {(today - timedelta(days=offset)).isoformat(): 0 for offset in range(6, -1, -1)}


def _touch_activity(profile: StudentProfile, minutes: int = 10) -> None:
    today = date.today()
    today_iso = today.isoformat()
    if profile.last_active_date is None:
        profile.streak_days = 1
    elif profile.last_active_date == today:
        pass
    elif profile.last_active_date == (today - timedelta(days=1)):
        profile.streak_days = (profile.streak_days or 0) + 1
    else:
        profile.streak_days = 1
    profile.last_active_date = today

    weekly = dict(profile.weekly_activity_json or _default_weekly_map())
    weekly[today_iso] = int(weekly.get(today_iso, 0)) + minutes
    # Keep last 7 entries sorted
    keys = sorted(weekly.keys())[-7:]
    profile.weekly_activity_json = {k: weekly[k] for k in keys}


def _serialize_user(user: User, profile: StudentProfile) -> dict:
    return {
        "id": user.id,
        "full_name": user.full_name,
        "email": user.email,
        "role": user.role,
        "created_at": user.created_at.isoformat() if user.created_at else None,
        "profile": {
            "college_name": profile.college_name,
            "department": profile.department,
            "semester": profile.semester,
            "target_role": profile.target_role,
            "github_url": profile.github_url or "",
            "linkedin_url": profile.linkedin_url or "",
            "bio": profile.bio or "",
            "daily_goal_minutes": profile.daily_goal_minutes,
            "streak_days": profile.streak_days,
            "last_active_date": profile.last_active_date.isoformat() if profile.last_active_date else None,
            "weekly_activity": profile.weekly_activity_json or _default_weekly_map(),
        },
    }


@router.post("/register", status_code=status.HTTP_201_CREATED)
def register_student(payload: RegisterRequest, db: Session = Depends(get_db)):
    email_norm = payload.email.strip().lower()
    if db.query(User).filter(User.email == email_norm).first():
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email already exists. Please log in instead.",
        )

    user = User(
        full_name=payload.full_name.strip(),
        email=email_norm,
        password_hash=hash_password(payload.password),
        role="student",
    )
    db.add(user)
    db.flush()

    weekly = _default_weekly_map()
    weekly[date.today().isoformat()] = 15
    profile = StudentProfile(
        user_id=user.id,
        college_name=(payload.college_name or "Engineering Institute").strip(),
        department=(payload.department or "Electronics & Communication (ECE)").strip(),
        semester=payload.semester,
        target_role=(payload.target_role or "RTL Design Engineer").strip(),
        streak_days=1,
        last_active_date=date.today(),
        weekly_activity_json=weekly,
    )
    db.add(profile)
    db.commit()
    db.refresh(user)
    db.refresh(profile)

    token = create_access_token(user.id, user.email)
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": _serialize_user(user, profile),
    }


@router.post("/login")
def login_student(payload: LoginRequest, db: Session = Depends(get_db)):
    email_norm = payload.email.strip().lower()
    user = db.query(User).filter(User.email == email_norm).first()
    if not user or not verify_password(payload.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password.",
        )
    if not user.is_active:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Account is disabled.")

    profile = db.query(StudentProfile).filter(StudentProfile.user_id == user.id).first()
    if not profile:
        profile = StudentProfile(user_id=user.id, streak_days=1, last_active_date=date.today(), weekly_activity_json=_default_weekly_map())
        db.add(profile)
    else:
        _touch_activity(profile, minutes=5)
    db.commit()
    db.refresh(profile)

    token = create_access_token(user.id, user.email)
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": _serialize_user(user, profile),
    }


@router.get("/me")
def get_me(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    profile = db.query(StudentProfile).filter(StudentProfile.user_id == current_user.id).first()
    if not profile:
        profile = StudentProfile(user_id=current_user.id, streak_days=1, last_active_date=date.today(), weekly_activity_json=_default_weekly_map())
        db.add(profile)
        db.commit()
        db.refresh(profile)
    return _serialize_user(current_user, profile)


@router.put("/profile")
def update_profile(
    payload: ProfileUpdateRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    profile = db.query(StudentProfile).filter(StudentProfile.user_id == current_user.id).first()
    if not profile:
        profile = StudentProfile(user_id=current_user.id)
        db.add(profile)

    if payload.full_name is not None:
        current_user.full_name = payload.full_name.strip()
    if payload.college_name is not None:
        profile.college_name = payload.college_name.strip()
    if payload.department is not None:
        profile.department = payload.department.strip()
    if payload.semester is not None:
        profile.semester = payload.semester
    if payload.target_role is not None:
        profile.target_role = payload.target_role.strip()
    if payload.github_url is not None:
        profile.github_url = payload.github_url.strip()
    if payload.linkedin_url is not None:
        profile.linkedin_url = payload.linkedin_url.strip()
    if payload.bio is not None:
        profile.bio = payload.bio.strip()
    if payload.daily_goal_minutes is not None:
        profile.daily_goal_minutes = payload.daily_goal_minutes

    db.commit()
    db.refresh(current_user)
    db.refresh(profile)
    return {"message": "Profile updated successfully", "user": _serialize_user(current_user, profile)}

