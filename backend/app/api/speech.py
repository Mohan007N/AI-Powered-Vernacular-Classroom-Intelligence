from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional
from backend.app.services.speech_service import speech_service

router = APIRouter(prefix="/speech", tags=["Speech Recognition & Synthesis"])

class TranscribeRequest(BaseModel):
    audio_base64: str
    language: str = "Hindi"

class SynthesizeRequest(BaseModel):
    text: str
    language: str = "Hindi"

@router.post("/transcribe")
async def transcribe_audio(req: TranscribeRequest):
    return await speech_service.transcribe_audio(req.audio_base64, req.language)

@router.post("/synthesize")
async def synthesize_speech(req: SynthesizeRequest):
    return await speech_service.synthesize_speech(req.text, req.language)
