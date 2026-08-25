from fastapi import APIRouter, Depends
from backend.app.schemas import WorksheetGenerateRequest, WorksheetResponse
from backend.app.services.worksheet_service import worksheet_service

router = APIRouter(prefix="/worksheets", tags=["Remedial Worksheets"])

@router.post("/generate", response_model=WorksheetResponse)
async def generate_worksheet(req: WorksheetGenerateRequest):
    """
    Generates a targeted, 4-tier remedial worksheet for specific students & misconceptions.
    """
    student_name = "Rahul Kumar" if "stud_1" in req.student_ids else "Class 3-A Remedial Group"
    res = await worksheet_service.generate_worksheet(
        student_name=student_name,
        concept=req.concept,
        target_language=req.target_language
    )
    return res
