from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse, RedirectResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import subprocess
import tempfile
import os
import sys
import ast
import json
import re
import shutil
import sqlite3
import hashlib
from pathlib import Path


# =========================================================
# FASTAPI APP
# =========================================================

app = FastAPI(
    title="VP Career Guidance Coding API",
    version="1.0.0"
)


# =========================================================
# CORS
# =========================================================

_default_cors_origins = [
    "https://unique-licorice-851f6e.netlify.app",
    "http://127.0.0.1:8000",
    "http://localhost:8000",
    "http://127.0.0.1:5500",
    "http://localhost:5500",
]
_extra_cors = [
    o.strip().rstrip("/")
    for o in (os.getenv("CORS_ORIGINS") or os.getenv("FRONTEND_URL") or "").split(",")
    if o.strip()
]
ALLOWED_CORS_ORIGINS = list(dict.fromkeys(_default_cors_origins + _extra_cors))

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_CORS_ORIGINS,
    allow_origin_regex=r"^https://([a-z0-9-]+--)?unique-licorice-851f6e\.netlify\.app$",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.exception_handler(Exception)
async def _unhandled_exception_handler(request: Request, exc: Exception):
    print(f"Unhandled API error on {request.method} {request.url.path}: {type(exc).__name__}: {exc}")
    return JSONResponse(
        status_code=500,
        content={
            "detail": "Database connection or server error. Check Render DB environment variables and server logs.",
            "error_type": type(exc).__name__,
        },
    )


# =========================================================
# ROUTERS
# =========================================================

from app.routers import aiml, student, recruiter, admin, coding, iot, robotics, ev
from app import models as _all_models  # noqa: F401 - register all ORM models before create_all
from app.database import Base, SessionLocal, engine
from app.models.recruiter import ensure_recruiter_schema
from app.models.admin import Admin, ensure_admin_schema
from app.utils.security import hash_password


def _bootstrap_database():
    Base.metadata.create_all(bind=engine)
    ensure_recruiter_schema(engine)
    ensure_admin_schema(engine)
    admin_email = (os.getenv("ADMIN_DEFAULT_EMAIL") or "").strip().lower()
    admin_password = (os.getenv("ADMIN_DEFAULT_PASSWORD") or "").strip()
    admin_username = (os.getenv("ADMIN_DEFAULT_USERNAME") or "admin").strip()
    if admin_email and admin_password:
        db = SessionLocal()
        try:
            if db.query(Admin).count() == 0:
                db.add(Admin(
                    username=admin_username,
                    email=admin_email,
                    full_name="Portal Administrator",
                    password=hash_password(admin_password),
                    role_label="Super Admin",
                ))
                db.commit()
        finally:
            db.close()


try:
    _bootstrap_database()
except Exception as _bootstrap_err:
    print("Warning initializing MySQL schema:", type(_bootstrap_err).__name__, _bootstrap_err)

app.include_router(aiml.router)
app.include_router(student.router)
app.include_router(student.alias_router)
app.include_router(recruiter.router)
app.include_router(recruiter.alias_router)
app.include_router(admin.router)
app.include_router(coding.router)
app.include_router(iot.router)
app.include_router(robotics.router)
app.include_router(ev.router)

frontend_dir = Path(__file__).resolve().parent.parent.parent / "frontend"
if frontend_dir.exists():
    from fastapi.staticfiles import StaticFiles
    app.mount("/frontend", StaticFiles(directory=str(frontend_dir), html=True), name="frontend")



# =========================================================
# REQUEST MODELS
# =========================================================

class RunRequest(BaseModel):

    code: str

    input: str = ""

    language: str = "python"


class TestCase(BaseModel):

    input: str = ""

    expected: str = ""

    referenceQuery: str = ""


class SubmitRequest(BaseModel):

    problemId: int

    code: str

    testCases: List[TestCase]

    language: str = "python"


# =========================================================
# RESPONSE HELPERS
# =========================================================

def normalize_output(output: str):

    lines = [line.rstrip() for line in output.replace("\r", "").strip().splitlines()]
    return "\n".join(lines)


def outputs_match(actual: str, expected: str):

    try:

        return ast.literal_eval(actual) == ast.literal_eval(expected)

    except (ValueError, SyntaxError):

        return normalize_output(actual) == normalize_output(expected)


@app.get("/portal/public-stats")
def get_portal_public_stats():
    """Return live MySQL counts so index.html reflects real DB connectivity."""
    from sqlalchemy import text
    from app.database import SessionLocal
    from app.models.student import Student
    from app.models.recruiter import Recruiter, Job, JobApplication

    db = SessionLocal()
    try:
        db.execute(text("SELECT 1"))
        students_count = db.query(Student).count()
        recruiters_count = db.query(Recruiter).count()
        active_jobs_count = db.query(Job).filter(Job.is_active == 1).count()
        applications_count = db.query(JobApplication).count()
        return {
            "database_connected": True,
            "students": students_count,
            "recruiters": recruiters_count,
            "active_jobs": active_jobs_count,
            "applications": applications_count,
        }
    finally:
        db.close()


@app.post("/contact/send")
def send_contact_message(payload: dict):
    """Save contact form submission to MySQL support_tickets and run 2-way SMTP relay if configured."""
    from app.database import SessionLocal
    from app.models.admin import SupportTicket
    from app.utils.email_sender import send_portal_email

    name = (payload.get("name") or "").strip()
    email = (payload.get("email") or "").strip()
    subject = (payload.get("subject") or "Contact Inquiry").strip()
    message = (payload.get("message") or "").strip()

    if not name or not email or not message:
        return {"ok": False, "detail": "Name, email, and message are required"}

    db = SessionLocal()
    try:
        ticket = SupportTicket(
            user_role="visitor",
            user_name=name,
            user_email=email,
            subject=subject,
            category="Contact Us",
            message=message,
            status="Open",
        )
        db.add(ticket)
        db.commit()
    finally:
        db.close()

    target_email = "vino.k112007@gmail.com"
    smtp_sent, smtp_note = send_portal_email(
        to_email=target_email,
        subject=f"[VP Career Portal Contact] {subject}",
        body=f"From: {name} <{email}>\nSubject: {subject}\n\nMessage:\n{message}",
        reply_to=email,
    )
    auto_reply_sent = False
    if smtp_sent:
        auto_reply_sent, _ = send_portal_email(
            to_email=email,
            subject=f"Re: {subject} — VP Career Guidance Support",
            body=(
                f"Hi {name},\n\n"
                "Thank you for contacting VP Career Guidance! We have received your message "
                f"regarding \"{subject}\" and will get back to you shortly.\n\n"
                "Your submitted message:\n"
                f"{message}\n\n"
                "Best regards,\nVP Career Guidance Support Team"
            ),
            reply_to=target_email,
        )

    return {
        "ok": True,
        "saved": True,
        "smtp_sent": smtp_sent,
        "smtp_note": smtp_note,
        "auto_reply_sent": auto_reply_sent,
        "recipient": target_email,
    }


# =========================================================
# RUN PYTHON CODE
# =========================================================

def execute_python(
    code: str,
    input_data: str
):

    temp_file = None

    try:

        # ---------------------------------------------
        # Create temporary Python file
        # ---------------------------------------------

        with tempfile.NamedTemporaryFile(
            mode="w",
            suffix=".py",
            delete=False,
            encoding="utf-8"
        ) as file:

            file.write(code)

            temp_file = file.name


        # ---------------------------------------------
        # Run Python
        # ---------------------------------------------

        result = subprocess.run(

            [
                sys.executable,
                temp_file
            ],

            input=input_data,

            text=True,

            capture_output=True,

            timeout=5

        )


        # ---------------------------------------------
        # Python Error
        # ---------------------------------------------

        if result.returncode != 0:

            return {

                "success": False,

                "output": "",

                "error":
                    result.stderr.strip()

            }


        # ---------------------------------------------
        # Success
        # ---------------------------------------------

        return {

            "success": True,

            "output":
                result.stdout.strip(),

            "error": ""

        }


    except subprocess.TimeoutExpired:

        return {

            "success": False,

            "output": "",

            "error":
                "Time Limit Exceeded"

        }


    except Exception as error:

        return {

            "success": False,

            "output": "",

            "error":
                str(error)

        }


    finally:

        # ---------------------------------------------
        # Delete temporary file
        # ---------------------------------------------

        if temp_file:

            try:

                os.remove(
                    temp_file
                )

            except Exception:

                pass


def execute_java(code: str, input_data: str):

    with tempfile.TemporaryDirectory(prefix="career-java-") as temp_dir:

        source_path = Path(temp_dir) / "Main.java"

        source_path.write_text(code, encoding="utf-8")

        compile_result = subprocess.run(
            ["javac", "-encoding", "UTF-8", str(source_path)],
            text=True,
            capture_output=True,
            timeout=10,
            cwd=temp_dir,
        )

        if compile_result.returncode != 0:
            return {
                "success": False,
                "output": "",
                "error": compile_result.stderr.strip() or compile_result.stdout.strip(),
            }

        result = subprocess.run(
            ["java", "-cp", temp_dir, "Main"],
            input=input_data,
            text=True,
            capture_output=True,
            timeout=5,
            cwd=temp_dir,
        )

        if result.returncode != 0:
            return {"success": False, "output": "", "error": result.stderr.strip()}

        return {"success": True, "output": result.stdout.strip(), "error": ""}


def find_c_compiler():

    for candidate in ("gcc", "clang", "cc"):
        resolved = shutil.which(candidate)
        if resolved:
            return resolved

    for fallback in (r"C:\MinGW\bin\gcc.exe", r"C:\msys64\mingw64\bin\gcc.exe", r"C:\msys64\ucrt64\bin\gcc.exe"):
        if Path(fallback).exists():
            return fallback

    return None


def execute_c_batch(code: str, inputs: List[str]):

    if len(code) > 50_000 or any(len(item) > 100_000 for item in inputs):
        error = "Code or input exceeds the allowed size."
        return [{"success": False, "output": "", "error": error} for _ in inputs]

    compiler = find_c_compiler()
    if not compiler:
        error = "No C compiler (gcc or clang) was found on this system."
        return [{"success": False, "output": "", "error": error} for _ in inputs]

    cache_dir = Path(tempfile.gettempdir()) / "vp-career-c-cache"
    cache_dir.mkdir(parents=True, exist_ok=True)
    cache_key = hashlib.sha256(f"{compiler}|{os.name}|{code}".encode("utf-8")).hexdigest()[:24]
    binary_name = f"{cache_key}.exe" if os.name == "nt" else cache_key
    binary_path = cache_dir / binary_name
    fresh_compile = not binary_path.exists()

    if fresh_compile:
        with tempfile.TemporaryDirectory(prefix="career-c-") as temp_dir:
            source_path = Path(temp_dir) / "main.c"
            temp_binary = cache_dir / f".tmp-{cache_key}-{os.getpid()}{'.exe' if os.name == 'nt' else ''}"
            source_path.write_text(code, encoding="utf-8")

            compile_cmd = [compiler, "-std=c11", str(source_path), "-o", str(temp_binary)]
            if os.name == "nt":
                compile_cmd.insert(2, "-D__USE_MINGW_ANSI_STDIO=1")
            else:
                compile_cmd.append("-lm")

            try:
                compile_result = subprocess.run(
                    compile_cmd,
                    text=True,
                    capture_output=True,
                    timeout=15,
                    cwd=temp_dir,
                )
            except subprocess.TimeoutExpired:
                temp_binary.unlink(missing_ok=True)
                return [{"success": False, "output": "", "error": "Compilation Timed Out"} for _ in inputs]
            except Exception as error:
                temp_binary.unlink(missing_ok=True)
                return [{"success": False, "output": "", "error": str(error)} for _ in inputs]

            if compile_result.returncode != 0:
                temp_binary.unlink(missing_ok=True)
                err = compile_result.stderr.strip() or compile_result.stdout.strip() or "Compilation failed."
                return [{"success": False, "output": "", "error": err} for _ in inputs]

            try:
                os.replace(temp_binary, binary_path)
            except OSError:
                if not binary_path.exists():
                    shutil.copy2(temp_binary, binary_path)
                temp_binary.unlink(missing_ok=True)

            try:
                cached_files = sorted(
                    (p for p in cache_dir.iterdir() if p.is_file() and not p.name.startswith(".tmp-")),
                    key=lambda p: p.stat().st_mtime,
                )
                for stale in cached_files[:-100]:
                    stale.unlink(missing_ok=True)
            except OSError:
                pass

    results = []
    for index, input_data in enumerate(inputs):
        run_timeout = 40 if (os.name == "nt" and index == 0) else 5
        try:
            result = subprocess.run(
                [str(binary_path)],
                input=input_data,
                text=True,
                capture_output=True,
                timeout=run_timeout,
                cwd=str(cache_dir),
            )
        except subprocess.TimeoutExpired:
            if fresh_compile and index == 0:
                binary_path.unlink(missing_ok=True)
            results.append({"success": False, "output": "", "error": "Time Limit Exceeded"})
            continue
        except Exception as error:
            results.append({"success": False, "output": "", "error": str(error)})
            continue

        if result.returncode != 0:
            results.append({
                "success": False,
                "output": "",
                "error": result.stderr.strip() or f"Program exited with code {result.returncode}.",
            })
        else:
            results.append({"success": True, "output": result.stdout.strip(), "error": ""})

    return results


def execute_c(code: str, input_data: str):

    return execute_c_batch(code, [input_data])[0]


def execute_sql(code: str, setup_sql: str):

    if not re.match(r"^\s*(SELECT|WITH)\b", code, flags=re.IGNORECASE):
        return {
            "success": False,
            "output": "",
            "error": "Practice SQL accepts read-only SELECT or WITH queries.",
        }

    setup_statements = [statement.strip() for statement in setup_sql.split(";") if statement.strip()]

    if any(
        not re.match(r"^(CREATE\s+TABLE|INSERT\s+INTO)\b", statement, flags=re.IGNORECASE)
        for statement in setup_statements
    ):
        return {"success": False, "output": "", "error": "Invalid SQL practice dataset."}

    connection = sqlite3.connect(":memory:")

    try:
        if setup_sql.strip():
            connection.executescript(setup_sql)

        connection.execute("PRAGMA query_only = ON")
        cursor = connection.execute(code)

        if cursor.description is None:
            return {"success": False, "output": "", "error": "Query must return rows."}

        rows = cursor.fetchall()
        output = json.dumps(rows, ensure_ascii=False, separators=(",", ":"))
        return {"success": True, "output": output, "error": ""}

    except sqlite3.Error as error:
        return {"success": False, "output": "", "error": str(error)}

    finally:
        connection.close()


def execute_code(language: str, code: str, input_data: str):

    if len(code) > 50_000 or len(input_data) > 100_000:
        return {"success": False, "output": "", "error": "Code or input exceeds the allowed size."}

    normalized_language = language.strip().lower()

    if normalized_language in {"python", "python3"}:
        return execute_python(code, input_data)

    if normalized_language == "java":
        return execute_java(code, input_data)

    if normalized_language in {"sql", "sqlite"}:
        return execute_sql(code, input_data)

    if normalized_language in {"c", "c11", "embedded-c"}:
        return execute_c(code, input_data)

    return {
        "success": False,
        "output": "",
        "error": "Supported languages are Python, Java, SQL, and C.",
    }


# =========================================================
# ROOT
# =========================================================

@app.get("/")
def home():
    return RedirectResponse(url="/frontend/register.html")


@app.get("/register")
@app.get("/register.html")
def route_register():
    return RedirectResponse(url="/frontend/register.html")


@app.get("/login")
@app.get("/login.html")
def route_login():
    return RedirectResponse(url="/frontend/login.html")


@app.get("/home")
@app.get("/index.html")
def route_home():
    return RedirectResponse(url="/frontend/index.html")


@app.get("/student-dashboard")
@app.get("/student-dashboard.html")
def route_student_dashboard():
    return RedirectResponse(url="/frontend/student-dashboard.html")


@app.get("/recruiter-dashboard")
@app.get("/recruiter-dashboard.html")
def route_recruiter_dashboard():
    return RedirectResponse(url="/frontend/recruiter-dashboard.html")


@app.get("/admin-dashboard")
@app.get("/admin-dashboard.html")
def route_admin_dashboard():
    return RedirectResponse(url="/frontend/admin-dashboard.html")


@app.on_event("startup")
def _print_portal_urls():
    print("\n" + "=" * 64)
    print("  VP Career Guidance — Live Server URLs (Ctrl + Click to Open)")
    print("=" * 64)
    print("  Start Page (Register) : http://127.0.0.1:8000/frontend/register.html")
    print("  Login Page            : http://127.0.0.1:8000/frontend/login.html")
    print("  Home Page             : http://127.0.0.1:8000/frontend/index.html")
    print("  Student Dashboard     : http://127.0.0.1:8000/frontend/student-dashboard.html")
    print("  Recruiter Dashboard   : http://127.0.0.1:8000/frontend/recruiter-dashboard.html")
    print("  Admin Dashboard       : http://127.0.0.1:8000/frontend/admin-dashboard.html")
    print("  Backend API Docs      : http://127.0.0.1:8000/docs")
    print("=" * 64 + "\n")


# =========================================================
# HEALTH CHECK
# =========================================================

@app.get("/health")
def health():

    return {

        "success": True,

        "backend":
            "Python FastAPI",

        "status":
            "healthy"

    }


@app.get("/health/db")
def health_db():
    from sqlalchemy import text
    from app.database import DB_BACKEND_LABEL
    db = SessionLocal()
    try:
        db.execute(text("SELECT 1"))
        return {"success": True, "database": DB_BACKEND_LABEL, "status": "connected"}
    except Exception as exc:
        return JSONResponse(
            status_code=503,
            content={"success": False, "database": DB_BACKEND_LABEL, "status": "disconnected", "error": type(exc).__name__},
        )
    finally:
        db.close()


# =========================================================
# RUN CODE
# =========================================================

@app.post("/api/code/run")
def run_code(
    request: RunRequest
):

    result = execute_code(

        request.language,

        request.code,

        request.input

    )


    return result


# =========================================================
# SUBMIT CODE
# =========================================================

@app.post("/api/code/submit")
def submit_code(
    request: SubmitRequest,
    http_req: Request = None,
):

    passed = 0

    total = len(
        request.testCases
    )


    test_results = []


    # =====================================================
    # RUN EVERY TEST CASE
    # =====================================================

    normalized_language = request.language.strip().lower()
    batch_results = None
    if normalized_language in {"c", "c11", "embedded-c"}:
        batch_results = execute_c_batch(
            request.code,
            [test_case.input for test_case in request.testCases],
        )

    for index, test_case in enumerate(
        request.testCases
    ):

        result = (
            batch_results[index]
            if batch_results is not None
            else execute_code(

                request.language,

                request.code,

                test_case.input

            )
        )


        # ---------------------------------------------
        # Python execution error
        # ---------------------------------------------

        if not result["success"]:

            test_results.append({

                "testCase":
                    index + 1,

                "passed":
                    False,

                "actual":
                    "",

                "expected":
                    test_case.expected,

                "error":
                    result["error"]

            })

            continue


        actual = normalize_output(result["output"])

        expected_output = test_case.expected

        if request.language.lower() in {"sql", "sqlite"} and test_case.referenceQuery:

            reference_result = execute_sql(

                test_case.referenceQuery,

                test_case.input

            )

            if not reference_result["success"]:

                test_results.append({

                    "testCase": index + 1,

                    "passed": False,

                    "actual": actual,

                    "expected": "",

                    "error": "SQL reference test could not be evaluated."

                })

                continue

            expected_output = reference_result["output"]

        # ---------------------------------------------
        # Compare output
        # ---------------------------------------------

        expected = normalize_output(expected_output)

        is_passed = outputs_match(actual, expected)


        if is_passed:

            passed += 1


        test_results.append({

            "testCase":
                index + 1,

            "passed":
                is_passed,

            "actual":
                actual,

            "expected":
                expected,

            "error":
                ""

        })


    # =====================================================
    # FINAL RESULT
    # =====================================================

    success = (
        total > 0
        and
        passed == total
    )


    if success:

        message = (
            "All test cases passed successfully."
        )

    else:

        message = (
            f"Passed {passed}/{total} test cases."
        )

    # Persist coding submission in MySQL if student token is present
    try:
        auth = http_req.headers.get("authorization") if http_req else None
        if auth and auth.lower().startswith("bearer "):
            from app.database import SessionLocal
            from app.models.admin import CodingSubmission
            from app.models.student import Student
            from app.utils.jwt import decode_token_payload

            payload = decode_token_payload(auth.split(" ", 1)[1].strip())
            if payload.get("role") in (None, "student") and payload.get("sub"):
                db = SessionLocal()
                try:
                    stu = db.query(Student).filter(Student.email == payload.get("sub")).first()
                    if stu:
                        db.add(CodingSubmission(
                            student_id=stu.id,
                            problem_id=request.problemId,
                            code=request.code[:8000],
                            language=normalized_language,
                            status="Accepted" if success else "Wrong Answer",
                            passed_cases=passed,
                            total_cases=total,
                        ))
                        db.commit()
                finally:
                    db.close()
    except Exception:
        pass


    return {

        "success":
            success,

        "problemId":
            request.problemId,

        "passed":
            passed,

        "total":
            total,

        "message":
            message,

        "testResults":
            test_results

    }


# =========================================================
# START MESSAGE
# =========================================================

if __name__ == "__main__":

    import uvicorn

    uvicorn.run(

        "main:app",

        host="0.0.0.0",

        port=8000,

        reload=True

    )

   