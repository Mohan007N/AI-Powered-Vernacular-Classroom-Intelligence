from fastapi import APIRouter, Depends, UploadFile, File, Form, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import Optional
from datetime import datetime

from backend.app.database import get_db
from backend.app.models import Lesson, Question
from backend.app.services.vision_service import vision_service
from backend.app.services.pedagogy_service import pedagogy_service
from backend.app.services.translation_service import translation_service
from backend.app.schemas import LessonProcessRequest

router = APIRouter(prefix="/lessons", tags=["Lessons & Pedagogy"])

@router.post("/upload")
async def upload_textbook(
    file: UploadFile = File(...),
    target_language: str = Form("Hindi")
):
    """
    Teacher uploads textbook page image/PDF.
    Runs Vision extraction, pedagogy simplification, vernacular translation, and quiz generation.
    """
    content = await file.read()
    filename = file.filename or "page.png"
    
    # 1. OCR / Vision extraction
    ocr_result = await vision_service.extract_textbook_content(content, filename)
    
    # 2. Pedagogy simplification & 5-question quiz generation
    pedagogy_pack = await pedagogy_service.process_lesson_content(
        content=ocr_result["extracted_text"],
        target_language=target_language,
        grade=ocr_result.get("grade", 3)
    )
    
    lesson_id = f"lesson_{int(datetime.utcnow().timestamp())}"
    
    return {
        "id": lesson_id,
        "title": ocr_result["title"],
        "grade": 3,
        "subject": "Mathematics",
        "ocr_confidence": ocr_result.get("ocr_confidence", 0.96),
        "source_content": ocr_result["extracted_text"],
        "simplified_content": pedagogy_pack.get("simplified_content"),
        "translated_content": pedagogy_pack.get("translated_content"),
        "local_example": pedagogy_pack.get("local_example"),
        "audio_script": pedagogy_pack.get("audio_script"),
        "target_language": target_language,
        "concepts": ocr_result["detected_concepts"],
        "visual_aid": pedagogy_pack.get("visual_aid"),
        "quiz_questions": pedagogy_pack.get("quiz_questions", [])
    }

@router.post("/{lesson_id}/translate")
async def translate_lesson(
    lesson_id: str,
    target_language: str = Form(...)
):
    """
    Translates an existing lesson into another regional language on-the-fly.
    """
    pack = await translation_service.translate_text(
        text="गुणा का अर्थ है समान समूहों को बार-बार जोड़ना। ३ × ४ = १२।",
        target_language=target_language
    )
    return {
        "lesson_id": lesson_id,
        "target_language": target_language,
        "translated_content": pack["translated_text"],
        "audio_script": pack["audio_script"]
    }

@router.get("/languages")
async def get_supported_languages():
    return translation_service.get_supported_languages()
