from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import List

from backend.app.database import get_db
from backend.app.models import Student, StudentMastery
from backend.app.services.student_model_service import student_model_service

router = APIRouter(prefix="/students", tags=["Student Profiles & Mastery"])

@router.get("/")
async def list_students(
    classroom_id: str = "class_3a",
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(Student).order_by(Student.roll_number))
    students = result.scalars().all()
    
    output = []
    for s in students:
        mastery_res = await db.execute(select(StudentMastery).where(StudentMastery.student_id == s.id))
        masteries = {m.concept: m.mastery_score for m in mastery_res.scalars().all()}
        output.append({
            "id": s.id,
            "roll_number": s.roll_number,
            "name": s.name,
            "class_name": s.class_name,
            "preferred_language": s.preferred_language,
            "learning_level": s.learning_level,
            "avatar": s.avatar,
            "mastery": masteries
        })
    return output

@router.get("/{student_id}/profile")
async def get_student_profile(
    student_id: str,
    db: AsyncSession = Depends(get_db)
):
    profile = await student_model_service.get_student_profile(db, student_id)
    if not profile:
        raise HTTPException(status_code=404, detail="Student not found")
    return profile
