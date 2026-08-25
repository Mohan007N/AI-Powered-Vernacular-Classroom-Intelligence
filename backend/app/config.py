import os
from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import Optional

class Settings(BaseSettings):
    PROJECT_NAME: str = "KAKSHA AI"
    API_V1_STR: str = "/api"
    
    # Database
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite+aiosqlite:///./kaksha.db")
    
    # AI Providers
    AI_PROVIDER: str = os.getenv("AI_PROVIDER", "fallback")  # fallback | openai | gemini | ollama
    OPENAI_API_KEY: Optional[str] = os.getenv("OPENAI_API_KEY", None)
    OPENAI_BASE_URL: Optional[str] = os.getenv("OPENAI_BASE_URL", "https://api.openai.com/v1")
    AI_MODEL: str = os.getenv("AI_MODEL", "gpt-4o-mini")
    
    # Vision & OCR
    VISION_PROVIDER: str = os.getenv("VISION_PROVIDER", "mock_indic_ocr")
    
    # Speech
    ASR_PROVIDER: str = os.getenv("ASR_PROVIDER", "browser_indic_asr")
    TTS_PROVIDER: str = os.getenv("TTS_PROVIDER", "browser_indic_tts")
    
    # Storage
    STORAGE_DIR: str = os.getenv("STORAGE_DIR", "./uploads")
    
    # Demo & Diagnostic Mode
    DEMO_MODE: bool = True
    CONFIDENCE_THRESHOLD_REVIEW: float = 0.75

    model_config = SettingsConfigDict(env_file=".env", extra="allow")

settings = Settings()
