import logging
from typing import Dict, Any, List
from backend.app.ai.provider import get_ai_provider

logger = logging.getLogger(__name__)

class PedagogyService:
    """
    Transforms textbook academic language into Grade 3 child-friendly concepts,
    local Indian contextual analogies, and structured quizzes.
    """
    def __init__(self):
        self.ai_provider = get_ai_provider()

    async def process_lesson_content(
        self,
        content: str,
        target_language: str = "Hindi",
        grade: int = 3
    ) -> Dict[str, Any]:
        simplified_pack = await self.ai_provider.simplify_and_translate(
            content=content,
            target_language=target_language,
            grade=grade
        )
        
        quiz_questions = await self.ai_provider.generate_quiz(
            concept=simplified_pack.get("concept", "multiplication"),
            count=5
        )
        
        return {
            **simplified_pack,
            "quiz_questions": quiz_questions
        }

    async def answer_student_doubt(
        self,
        query: str,
        concept: str = "multiplication",
        language: str = "Hindi"
    ) -> Dict[str, Any]:
        return await self.ai_provider.answer_student_query(
            query=query,
            concept=concept,
            language=language
        )

pedagogy_service = PedagogyService()
