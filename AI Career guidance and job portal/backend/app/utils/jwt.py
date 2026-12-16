from datetime import datetime, timedelta
from jose import jwt, JWTError
from fastapi import HTTPException
from fastapi.security import OAuth2PasswordBearer
import os
from dotenv import load_dotenv

backend_env = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), ".env")
if os.path.exists(backend_env):
    load_dotenv(backend_env)
else:
    load_dotenv()

SECRET_KEY = os.getenv("SECRET_KEY", "career_guidance_secret_key_2026")
ALGORITHM = os.getenv("ALGORITHM", "HS256")
ACCESS_TOKEN_EXPIRE_MINUTES = int(
    os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "60")
)

# Swagger Authorization
oauth2_scheme = OAuth2PasswordBearer(
    tokenUrl="/students/login"
)


def create_access_token(data: dict):
    to_encode = data.copy()

    expire = datetime.utcnow() + timedelta(
        minutes=ACCESS_TOKEN_EXPIRE_MINUTES
    )

    to_encode.update({"exp": expire})

    encoded_jwt = jwt.encode(
        to_encode,
        SECRET_KEY,
        algorithm=ALGORITHM
    )

    return encoded_jwt


def decode_token_payload(token: str) -> dict:
    try:
        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )
        if payload.get("sub") is None:
            raise HTTPException(
                status_code=401,
                detail="Invalid Token"
            )
        return payload
    except JWTError:
        raise HTTPException(
            status_code=401,
            detail="Token Expired or Invalid"
        )


def verify_access_token(token: str):
    payload = decode_token_payload(token)
    return payload.get("sub")