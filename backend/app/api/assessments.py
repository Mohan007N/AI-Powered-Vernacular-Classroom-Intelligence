from fastapi import APIRouter, Depends, UploadFile, File, Form, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import Optional

from backend.app.database import get_db
from backend.app.models import Assessment, Answer, Student
from backend.app.services.assessment_service import assessment_service
from backend.app.schemas import TeacherOverrideRequest

router = APIRouter(prefix="/assessments", tags=["Assessments & Diagnosis"])

@router.post("/upload-answer-sheet")
async def upload_answer_sheet(
    student_id: str = Form("stud_1"),
    classroom_id: str = Form("class_3a"),
    title: str = Form("Class 3 Mathematics Diagnostic Assessment"),
    file: Optional[UploadFile] = File(None),
    db: AsyncSession = Depends(get_db)
):
    """
    Teacher uploads student handwritten answer sheet.
    Performs Vision OCR -> Confidence scoring -> Misconception evaluation.
    """
    content = await file.read() if file else b""
    filename = file.filename if file else "handwritten_sheet.png"
    
    result = await assessment_service.evaluate_answer_sheet(
        db=db,
        student_id=student_id,
        classroom_id=classroom_id,
        title=title,
        file_bytes=content,
        filename=filename
    )
    return result

@router.get("/{assessment_id}/results")
async def get_assessment_results(
    assessment_id: str,
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(Assessment).where(Assessment.id == assessment_id))
    asmt = result.scalar_one_or_none()
    if not asmt:
        raise HTTPException(status_code=404, detail="Assessment not found")
        
    ans_result = await db.execute(select(Answer).where(Answer.assessment_id == assessment_id))
    answers = ans_result.scalars().all()
    
    return {
        "id": asmt.id,
        "student_id": asmt.student_id,
        "title": asmt.title,
        "status": asmt.status,
        "total_marks": asmt.total_marks,
        "obtained_marks": asmt.obtained_marks,
        "percentage": round((asmt.obtained_marks / asmt.total_marks) * 100, 1) if asmt.total_marks else 0,
        "answers": [
            {
                "id": a.id,
                "question_id": a.question_id,
                "raw_text": a.raw_text,
                "confidence": a.confidence,
                "score": a.score,
                "teacher_score": a.teacher_score,
                "is_override": a.is_override,
                "error_type": a.error_type,
                "reasoning_summary": a.reasoning_summary,
                "misconception_id": a.misconception_id,
                "needs_review": a.confidence < 0.75
            }
            for a in answers
        ]
    }

@router.post("/override-score")
async def override_score(
    req: TeacherOverrideRequest,
    db: AsyncSession = Depends(get_db)
):
    """
    Teacher human-in-the-loop override for low-confidence or disputed answers.
    """
    res = await assessment_service.override_score(
        db=db,
        answer_id=req.answer_id,
        teacher_score=req.teacher_score,
        teacher_notes=req.teacher_notes
    )
    return res
