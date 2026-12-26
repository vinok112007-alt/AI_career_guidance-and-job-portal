from dotenv import load_dotenv
import os
from pathlib import Path
from urllib.parse import parse_qsl, quote_plus, urlencode, urlsplit, urlunsplit
from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker, declarative_base

# Load .env from backend directory robustly when running locally
_BACKEND_DIR = Path(__file__).resolve().parent.parent
backend_env = _BACKEND_DIR / ".env"
if backend_env.exists():
    load_dotenv(backend_env)
else:
    load_dotenv()


def _sqlite_fallback(reason: str):
    sqlite_path = (_BACKEND_DIR / "vp_portal_render.db").as_posix()
    print(f"INFO: Using Render SQLite fallback ({reason}): {sqlite_path}")
    return f"sqlite:///{sqlite_path}", {"check_same_thread": False}, f"SQLite Fallback ({reason})"


def _build_database_config():
    raw_url = (os.getenv("DATABASE_URL") or "").strip()
    ssl_flag = (os.getenv("DB_SSL") or "").strip().lower() in {"1", "true", "yes", "required"}
    ssl_ca = (os.getenv("DB_SSL_CA") or "").strip()
    is_render = (
        (os.getenv("RENDER") or "").strip().lower() == "true"
        or bool((os.getenv("RENDER_SERVICE_ID") or "").strip())
    )
    connect_args = {}

    if raw_url:
        if raw_url.startswith("mysql://"):
            raw_url = "mysql+pymysql://" + raw_url[len("mysql://"):]
        if raw_url.startswith("sqlite"):
            return raw_url, {"check_same_thread": False}, "SQLite"
        parts = urlsplit(raw_url)
        kept_query = []
        for k, v in parse_qsl(parts.query, keep_blank_values=True):
            kl = k.lower().replace("_", "-")
            if kl in {"ssl-mode", "sslmode", "ssl"}:
                if v.lower() not in {"disabled", "false", "0", "off"}:
                    ssl_flag = True
            else:
                kept_query.append((k, v))
        clean_url = urlunsplit((parts.scheme, parts.netloc, parts.path, urlencode(kept_query), parts.fragment))
        if ssl_ca:
            connect_args["ssl"] = {"ca": ssl_ca}
        elif ssl_flag:
            connect_args["ssl"] = {"ssl_mode": "PREFERRED"}
        label = "MySQL"
    else:
        host = (os.getenv("DB_HOST") or "").strip()
        if (is_render and host in {"", "localhost", "127.0.0.1"}) or (os.getenv("DB_FALLBACK_SQLITE") or "").strip().lower() == "true":
            return _sqlite_fallback("MySQL host not configured on Render")

        host = host or "localhost"
        port = (os.getenv("DB_PORT") or "3306").strip()
        user = (os.getenv("DB_USER") or "root").strip()
        raw_password = os.getenv("DB_PASSWORD") or ""
        password = quote_plus(raw_password) if raw_password else ""
        database = (os.getenv("DB_NAME") or "ai_career_guidance_portal").strip()
        auth = f"{user}:{password}" if password else user
        clean_url = f"mysql+pymysql://{auth}@{host}:{port}/{database}"

        if ssl_ca:
            connect_args["ssl"] = {"ca": ssl_ca}
        elif ssl_flag:
            connect_args["ssl"] = {"ssl_mode": "PREFERRED"}
        label = "MySQL"

    # On Render, probe external MySQL quickly; if unreachable/misconfigured, fall back instead of 500ing
    if is_render:
        try:
            probe_args = {**connect_args, "connect_timeout": 5}
            test_eng = create_engine(clean_url, connect_args=probe_args)
            with test_eng.connect() as conn:
                conn.execute(text("SELECT 1"))
            test_eng.dispose()
        except Exception as exc:
            return _sqlite_fallback(f"MySQL unreachable: {type(exc).__name__}")

    return clean_url, connect_args, label


DATABASE_URL, _CONNECT_ARGS, DB_BACKEND_LABEL = _build_database_config()

_engine_kwargs = {"pool_pre_ping": True, "connect_args": _CONNECT_ARGS}
if not DATABASE_URL.startswith("sqlite"):
    _engine_kwargs["pool_recycle"] = 280

engine = create_engine(DATABASE_URL, **_engine_kwargs)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
)

Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
