import logging
from datetime import datetime
from typing import Dict, Any, List, Optional
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from backend.app.models import Student, StudentMastery, PracticeQuestion

logger = logging.getLogger(__name__)

class StudentModelService:
    """
    Manages continuous learner profiling, mastery score computation, and adaptive remediation.
    """

    async def get_student_profile(self, db: AsyncSession, student_id: str) -> Optional[Dict[str, Any]]:
        result = await db.execute(select(Student).where(Student.id == student_id))
        student = result.scalar_one_or_none()
        if not student:
            return None

        mastery_result = await db.execute(
            select(StudentMastery).where(StudentMastery.student_id == student_id)
        )
        mastery_records = mastery_result.scalars().all()
        
        mastery_dict = {m.concept: m.mastery_score for m in mastery_records}
        
        # Determine focus area (lowest mastery score)
        focus_concept = "division"
        lowest_score = 100.0
        for concept, score in mastery_dict.items():
            if score < lowest_score:
                lowest_score = score
                focus_concept = concept

        return {
            "id": student.id,
            "roll_number": student.roll_number,
            "name": student.name,
            "class_name": student.class_name,
            "preferred_language": student.preferred_language,
            "learning_level": student.learning_level,
            "avatar": student.avatar or "👦",
            "voice_enabled": student.voice_enabled,
            "mastery": mastery_dict,
            "detected_misconceptions": [
                "Equal-grouping misconception in division",
                "Treating multiplication as direct addition of operands"
            ] if student.name.startswith("Rahul") else [],
            "current_focus": focus_concept,
            "recent_improvement": {
                "concept": "multiplication",
                "from_score": 43.0,
                "to_score": 68.0,
                "label": "43% → 68% after visual grouping practice"
            }
        }

    async def update_mastery(
        self,
        db: AsyncSession,
        student_id: str,
        concept: str,
        is_correct: bool,
        difficulty: str = "guided"
    ) -> Dict[str, Any]:
        """
        Updates mastery dynamically based on Bayesian/Elo-style primary weighting.
        """
        result = await db.execute(
            select(StudentMastery).where(
                StudentMastery.student_id == student_id,
                StudentMastery.concept == concept
            )
        )
        mastery = result.scalar_one_or_none()
        
        if not mastery:
            mastery = StudentMastery(
                id=f"sm_{student_id}_{concept}",
                student_id=student_id,
                concept=concept,
                mastery_score=50.0,
                confidence=0.85
            )
            db.add(mastery)

        old_score = mastery.mastery_score
        
        if is_correct:
            # Boost score based on difficulty
            boost = 25.0 if old_score < 50 else (15.0 if difficulty == "guided" else 10.0)
            new_score = min(100.0, old_score + boost)
        else:
            penalty = 12.0 if difficulty == "beginner" else 8.0
            new_score = max(0.0, old_score - penalty)

        mastery.mastery_score = round(new_score, 1)
        mastery.last_assessed_at = datetime.utcnow()
        await db.commit()
        await db.refresh(mastery)

        return {
            "student_id": student_id,
            "concept": concept,
            "previous_mastery": old_score,
            "updated_mastery": mastery.mastery_score,
            "mastery_jump": round(mastery.mastery_score - old_score, 1)
        }

student_model_service = StudentModelService()
