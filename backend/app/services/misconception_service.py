import json
import logging
from pathlib import Path
from typing import Dict, Any, List, Optional
from backend.app.ai.provider import get_ai_provider

logger = logging.getLogger(__name__)

class MisconceptionService:
    """
    Curriculum-aligned Misconception Diagnosis Engine.
    Evaluates student answers and classifies pedagogical error types.
    """
    
    def __init__(self):
        self.ai_provider = get_ai_provider()
        self.curriculum = self._load_curriculum()

    def _load_curriculum(self) -> Dict[str, Any]:
        curr_path = Path(__file__).resolve().parent.parent / "curriculum" / "class3_math.json"
        if curr_path.exists():
            with open(curr_path, "r", encoding="utf-8") as f:
                return json.load(f)
        return {"concepts": []}

    def get_concept_details(self, concept_id: str) -> Optional[Dict[str, Any]]:
        for c in self.curriculum.get("concepts", []):
            if c["concept_id"] == concept_id:
                return c
        return None

    async def diagnose_answer(
        self,
        question: str,
        expected_answer: str,
        student_answer: str,
        concept: str,
        rubric: Optional[str] = None
    ) -> Dict[str, Any]:
        """
        Executes strict diagnostic evaluation using curriculum concept metadata.
        """
        concept_meta = self.get_concept_details(concept)
        rubric_augmented = rubric or ""
        if concept_meta:
            rubric_augmented += f" Concept info: {concept_meta.get('description', '')}"
            rubric_augmented += f" Common misconceptions: {', '.join(concept_meta.get('common_misconceptions', []))}"

        result = await self.ai_provider.evaluate_answer(
            question=question,
            expected_answer=expected_answer,
            student_answer=student_answer,
            concept=concept,
            rubric=rubric_augmented
        )
        
        # Enforce confidence thresholding
        confidence = float(result.get("confidence", 0.8))
        result["needs_teacher_review"] = confidence < 0.75
        
        return result

misconception_service = MisconceptionService()
