from dotenv import load_dotenv
import os
from urllib.parse import parse_qsl, quote_plus, urlencode, urlsplit, urlunsplit
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# Load .env from backend directory robustly when running locally
backend_env = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), ".env")
if os.path.exists(backend_env):
    load_dotenv(backend_env)
else:
    load_dotenv()


def _build_database_config():
    raw_url = (os.getenv("DATABASE_URL") or "").strip()
    ssl_flag = (os.getenv("DB_SSL") or "").strip().lower() in {"1", "true", "yes", "required"}
    ssl_ca = (os.getenv("DB_SSL_CA") or "").strip()
    connect_args = {}

    if raw_url:
        if raw_url.startswith("mysql://"):
            raw_url = "mysql+pymysql://" + raw_url[len("mysql://"):]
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
    else:
        host = (os.getenv("DB_HOST") or "localhost").strip()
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

    return clean_url, connect_args


DATABASE_URL, _CONNECT_ARGS = _build_database_config()

engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True,
    pool_recycle=280,
    connect_args=_CONNECT_ARGS,
)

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
