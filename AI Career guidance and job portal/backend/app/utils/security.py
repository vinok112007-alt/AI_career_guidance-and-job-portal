import bcrypt
from app.utils.jwt import create_access_token  # noqa: F401


def _to_bcrypt_bytes(password: str) -> bytes:
    raw = (password or "").encode("utf-8")
    # bcrypt hard-limits input length to 72 bytes
    return raw[:72]


def hash_password(password: str) -> str:
    salt = bcrypt.gensalt(rounds=12)
    return bcrypt.hashpw(_to_bcrypt_bytes(password), salt).decode("utf-8")


def verify_password(plain_password: str, hashed_password: str) -> bool:
    if not hashed_password:
        return False
    try:
        if hashed_password.startswith(("$2a$", "$2b$", "$2y$")):
            return bcrypt.checkpw(
                _to_bcrypt_bytes(plain_password),
                hashed_password.encode("utf-8"),
            )
    except Exception:
        return False
    return plain_password == hashed_password
