import logging
from typing import Dict, Any
from backend.app.ai.provider import get_ai_provider

logger = logging.getLogger(__name__)

class TranslationService:
    """
    Handles translation and localization across supported Indic languages.
    """
    def __init__(self):
        self.ai_provider = get_ai_provider()
        self.supported_languages = [
            {"code": "hi", "name": "Hindi", "script": "Devanagari", "status": "Full Support"},
            {"code": "ta", "name": "Tamil", "script": "Tamil", "status": "Full Support"},
            {"code": "te", "name": "Telugu", "script": "Telugu", "status": "Full Support"},
            {"code": "bn", "name": "Bengali", "script": "Bengali", "status": "Full Support"},
            {"code": "or", "name": "Odia", "script": "Odia", "status": "Full Support"},
            {"code": "unr", "name": "Mundari", "script": "Devanagari / Mundari Bani", "status": "Demo Dialect"},
            {"code": "sat", "name": "Santhali", "script": "Ol Chiki / Devanagari", "status": "Demo Dialect"}
        ]

    def get_supported_languages(self):
        return self.supported_languages

    async def translate_text(self, text: str, target_language: str) -> Dict[str, Any]:
        pack = await self.ai_provider.simplify_and_translate(text, target_language=target_language)
        return {
            "target_language": target_language,
            "translated_text": pack.get("translated_content", text),
            "audio_script": pack.get("audio_script", text)
        }

translation_service = TranslationService()
