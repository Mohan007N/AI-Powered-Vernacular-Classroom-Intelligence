from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from backend.app.database import get_db
from backend.app.services.assessment_service import assessment_service

router = APIRouter(prefix="/insights", tags=["Classroom Insights & Analytics"])

@router.get("/{classroom_id}")
async def get_classroom_insights(
    classroom_id: str = "class_3a",
    db: AsyncSession = Depends(get_db)
):
    """
    Returns aggregated classroom learning gaps, misconception clustering, and concept heatmap.
    """
    return await assessment_service.get_classroom_insights(db, classroom_id)
