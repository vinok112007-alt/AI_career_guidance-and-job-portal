from fastapi import APIRouter
from pydantic import BaseModel
import subprocess
import tempfile
import os
import sys


router = APIRouter(
    prefix="/coding",
    tags=["Coding Practice"]
)


# ==========================================
# REQUEST MODELS
# ==========================================

class RunRequest(BaseModel):
    code: str
    input: str = ""


class SubmitRequest(BaseModel):
    code: str
    problemId: int


# ==========================================
# RUN PYTHON CODE
# ==========================================

@router.post("/run")
def run_code(data: RunRequest):

    if not data.code.strip():
        return {
            "error": "No code provided"
        }

    file_path = None

    try:

        # Create temporary Python file
        with tempfile.NamedTemporaryFile(
            mode="w",
            suffix=".py",
            delete=False,
            encoding="utf-8"
        ) as file:

            file.write(data.code)
            file_path = file.name


        # Execute Python code
        result = subprocess.run(
            [sys.executable, file_path],
            input=data.input,
            text=True,
            capture_output=True,
            timeout=5
        )


        # Program error
        if result.returncode != 0:

            return {
                "output": "",
                "error": result.stderr
            }


        # Successful execution
        return {
            "output": result.stdout,
            "error": ""
        }


    except subprocess.TimeoutExpired:

        return {
            "output": "",
            "error": "Time Limit Exceeded"
        }


    except Exception as e:

        return {
            "output": "",
            "error": str(e)
        }


    finally:

        if file_path and os.path.exists(file_path):

            os.remove(file_path)


# ==========================================
# SUBMIT CODE
# ==========================================

@router.post("/submit")
def submit_code(data: SubmitRequest):

    if not data.code.strip():

        return {
            "success": False,
            "passed": 0,
            "total": 1,
            "error": "No code provided"
        }


    file_path = None

    try:

        # Create temporary file
        with tempfile.NamedTemporaryFile(
            mode="w",
            suffix=".py",
            delete=False,
            encoding="utf-8"
        ) as file:

            file.write(data.code)
            file_path = file.name


        # Execute submitted code
        result = subprocess.run(
            [sys.executable, file_path],
            text=True,
            capture_output=True,
            timeout=5
        )


        # Wrong / runtime error
        if result.returncode != 0:

            return {
                "success": False,
                "passed": 0,
                "total": 1,
                "error": result.stderr
            }


        # Currently basic submission check
        return {
            "success": True,
            "passed": 1,
            "total": 1,
            "output": result.stdout,
            "problemId": data.problemId
        }


    except subprocess.TimeoutExpired:

        return {
            "success": False,
            "passed": 0,
            "total": 1,
            "error": "Time Limit Exceeded"
        }


    except Exception as e:

        return {
            "success": False,
            "passed": 0,
            "total": 1,
            "error": str(e)
        }


    finally:

        if file_path and os.path.exists(file_path):

            os.remove(file_path)