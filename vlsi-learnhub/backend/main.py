import os
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from database import Base, SessionLocal, engine, ensure_database_exists
from models import vlsi_models  # noqa: F401
from routers import auth, career_resources, coding, dashboard, modules, projects, quizzes
from services.seed_data import seed_all_if_empty


@asynccontextmanager
async def lifespan(app: FastAPI):
    ensure_database_exists()
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        seed_all_if_empty(db)
    finally:
        db.close()
    yield


app = FastAPI(
    title="VLSI LearnHub API",
    description="Full-stack VLSI & Chip Design Learning Management Portal for Second-Year Engineering Students",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(modules.router)
app.include_router(coding.router)
app.include_router(projects.router)
app.include_router(quizzes.router)
app.include_router(dashboard.router)
app.include_router(career_resources.router)


@app.get("/api/health")
def health_check():
    return {"status": "ok", "service": "VLSI LearnHub FastAPI + MySQL"}


FRONTEND_DIR = Path(__file__).resolve().parent.parent / "frontend"
if FRONTEND_DIR.exists():
    app.mount("/", StaticFiles(directory=str(FRONTEND_DIR), html=True), name="frontend")


if __name__ == "__main__":
    import uvicorn

    port = int(os.getenv("APP_PORT", "8001"))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=False)

