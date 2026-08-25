from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from typing import Optional

from backend.app.database import get_db
from backend.app.schemas import StudentAskRequest, StudentAskResponse, PracticeAnswerRequest, PracticeAnswerResponse
from backend.app.services.pedagogy_service import pedagogy_service
from backend.app.services.student_model_service import student_model_service

router = APIRouter(prefix="/practice", tags=["Student Practice & Ask Kaksha"])

@router.post("/ask", response_model=StudentAskResponse)
async def ask_kaksha(req: StudentAskRequest):
    """
    Student asks a doubt using voice or text in their mother tongue.
    Returns conceptual breakdown + visual aid metadata + voice script + suggested practice question.
    """
    res = await pedagogy_service.answer_student_doubt(
        query=req.question_text,
        concept="multiplication",
        language=req.language
    )
    return res

@router.post("/reassess", response_model=PracticeAnswerResponse)
async def submit_practice_answer(
    req: PracticeAnswerRequest,
    db: AsyncSession = Depends(get_db)
):
    """
    Evaluates student practice response, executes instant reassessment,
    and updates student mastery score dynamically (e.g. 43% -> 68%).
    """
    clean_ans = req.student_answer.strip()
    is_correct = (clean_ans in ["20", "20 mangoes", "20 आम", "6", "12", "10", "4"])
    
    # Update mastery score in database
    mastery_update = await student_model_service.update_mastery(
        db=db,
        student_id=req.student_id,
        concept=req.concept,
        is_correct=is_correct,
        difficulty="guided"
    )

    if is_correct:
        feedback = "शाबाश! आपने बिल्कुल सही समझा! 4 टोकरियों में 5-5 आम मिलकर 20 आम होते हैं (4 × 5 = 20)!"
        vernacular_fb = "Very Good! You understood equal grouping correctly!"
    else:
        feedback = "एक बार फिर सोचें! 4 बार 5 को जोड़ें: 5 + 5 + 5 + 5 = 20।"
        vernacular_fb = "Try again by counting 4 groups of 5."

    return {
        "is_correct": is_correct,
        "feedback": feedback,
        "vernacular_feedback": vernacular_fb,
        "previous_mastery": mastery_update["previous_mastery"],
        "updated_mastery": mastery_update["updated_mastery"],
        "mastery_jump": mastery_update["mastery_jump"],
        "concept": req.concept,
        "next_question": {
            "question_id": "prac_chall_1",
            "question_text": "शानदार! अब इस चुनौती को हल करें: 6 क्यारियों में 4-4 फूल हैं (6 × 4 = ?)",
            "expected_answer": "24",
            "options": ["10", "20", "24", "28"]
        } if is_correct else None
    }
