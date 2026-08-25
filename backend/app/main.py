import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import os

from backend.app.config import settings
from backend.app.database import init_db
from backend.app.sample_data.seed_data import seed_database
from backend.app.api import auth, lessons, assessments, students, insights, practice, worksheets, speech

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("kaksha_backend")

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Ensure DB tables and initial seed data exist
    logger.info("Initializing KAKSHA AI Database...")
    await init_db()
    try:
        await seed_database()
    except Exception as e:
        logger.warning(f"Database seed note: {e}")
    os.makedirs(settings.STORAGE_DIR, exist_ok=True)
    yield
    # Shutdown
    logger.info("Shutting down KAKSHA AI...")

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="AI-Powered Vernacular Classroom Intelligence & Personalized Learning Platform (SIH26042)",
    version="1.0.0",
    lifespan=lifespan
)

# Enable CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API Routers
app.include_router(auth.router, prefix=settings.API_V1_STR)
app.include_router(lessons.router, prefix=settings.API_V1_STR)
app.include_router(assessments.router, prefix=settings.API_V1_STR)
app.include_router(students.router, prefix=settings.API_V1_STR)
app.include_router(insights.router, prefix=settings.API_V1_STR)
app.include_router(practice.router, prefix=settings.API_V1_STR)
app.include_router(worksheets.router, prefix=settings.API_V1_STR)
app.include_router(speech.router, prefix=settings.API_V1_STR)

@app.get("/")
async def root():
    return {
        "project": "KAKSHA AI",
        "tagline": "Don't just grade the answer. Understand the learner.",
        "status": "online",
        "problem_statement": "SIH26042",
        "curriculum": "Class 3 Mathematics (NIPUN Bharat)",
        "docs": "/docs"
    }

@app.get("/api/health")
async def health_check():
    return {
        "status": "healthy",
        "ai_provider": settings.AI_PROVIDER,
        "demo_mode": settings.DEMO_MODE,
        "vision_provider": settings.VISION_PROVIDER,
        "asr_provider": settings.ASR_PROVIDER
    }
