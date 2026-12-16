from dotenv import load_dotenv
import os
from urllib.parse import quote_plus
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# Load .env from backend directory robustly
backend_env = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), ".env")
if os.path.exists(backend_env):
    load_dotenv(backend_env)
else:
    load_dotenv()

HOST = os.getenv("DB_HOST", "localhost")
PORT = os.getenv("DB_PORT", "3306")
USER = os.getenv("DB_USER", "root")
raw_password = os.getenv("DB_PASSWORD", "Root@123")
PASSWORD = quote_plus(raw_password) if raw_password else ""
DATABASE = os.getenv("DB_NAME", "ai_career_guidance_portal")

print(HOST)
print(PORT)
print(USER)
print(PASSWORD)
print(DATABASE)

DATABASE_URL = (
    f"mysql+pymysql://{USER}:{PASSWORD}@{HOST}:{PORT}/{DATABASE}"
)

engine = create_engine(DATABASE_URL)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

Base = declarative_base()
# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()