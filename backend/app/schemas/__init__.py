from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime

# ==================== MISCONCEPTION SCHEMAS ====================
class MisconceptionBase(BaseModel):
    id: str
    name: str
    description: str
    concept: str
    severity: str = "medium"
    recommended_intervention: Optional[str] = None

class MisconceptionEvaluation(BaseModel):
    is_correct: bool
    score: float = Field(ge=0.0, le=1.0)
    error_type: str  # conceptual, procedural, calculation, interpretation, incomplete, careless, correct, unknown
    misconception: Optional[str] = None
    concept: str
    reasoning: str
    confidence: float = Field(ge=0.0, le=1.0, default=0.9)
    recommended_intervention: Optional[str] = None

# ==================== STUDENT & MASTERY SCHEMAS ====================
class StudentMasterySchema(BaseModel):
    concept: str
    mastery_score: float
    confidence: float
    last_assessed_at: Optional[datetime] = None

class StudentProfileSchema(BaseModel):
    id: str
    roll_number: Optional[int] = None
    name: str
    class_name: str
    preferred_language: str
    learning_level: str
    avatar: str
    voice_enabled: bool
    mastery: Dict[str, float]  # concept_id -> score (0-100)
    detected_misconceptions: List[str] = []
    current_focus: Optional[str] = None
    recent_improvement: Optional[Dict[str, Any]] = None

# ==================== LESSON & PEDAGOGY SCHEMAS ====================
class QuizQuestionSchema(BaseModel):
    id: Optional[str] = None
    question_text: str
    concept: str
    difficulty: str  # beginner, guided, standard, application
    expected_answer: str
    options: Optional[List[str]] = None
    rubric: Optional[str] = None

class LessonProcessRequest(BaseModel):
    title: str
    source_content: str
    source_language: str = "Hindi"
    target_language: str = "Hindi"
    grade: int = 3
    subject: str = "Mathematics"

class LessonResponse(BaseModel):
    id: str
    title: str
    source_language: str
    target_language: str
    source_content: str
    simplified_content: Optional[str] = None
    translated_content: Optional[str] = None
    local_example: Optional[str] = None
    audio_url: Optional[str] = None
    concepts: List[str] = []
    grade: int = 3
    difficulty: str = "beginner"
    quiz_questions: List[QuizQuestionSchema] = []

# ==================== ASSESSMENT SCHEMAS ====================
class AnswerEvaluationRequest(BaseModel):
    question_id: Optional[str] = None
    question_text: str
    expected_answer: str
    student_answer_text: str
    concept: str
    rubric: Optional[str] = None

class AnswerSchema(BaseModel):
    id: str
    question_id: Optional[str] = None
    raw_text: str
    confidence: float
    score: float
    error_type: str
    reasoning_summary: Optional[str] = None
    misconception_id: Optional[str] = None
    misconception_name: Optional[str] = None
    recommended_intervention: Optional[str] = None
    teacher_score: Optional[float] = None
    is_override: bool = False
    needs_review: bool = False

class AssessmentResponse(BaseModel):
    id: str
    student_id: Optional[str] = None
    student_name: Optional[str] = None
    classroom_id: Optional[str] = None
    title: str
    status: str
    total_marks: float
    obtained_marks: float
    percentage: float
    answers: List[AnswerSchema] = []
    created_at: datetime

class TeacherOverrideRequest(BaseModel):
    answer_id: str
    teacher_score: float
    teacher_notes: Optional[str] = None

# ==================== STUDENT ASK & PRACTICE SCHEMAS ====================
class StudentAskRequest(BaseModel):
    student_id: str
    question_text: str
    audio_input_base64: Optional[str] = None
    language: str = "Hindi"

class StudentAskResponse(BaseModel):
    understood_question: str
    concept: str
    simplified_explanation: str
    visual_aid: Dict[str, Any]  # e.g., {"type": "grid", "rows": 3, "cols": 4, "total": 12, "label": "3 baskets with 4 mangoes"}
    audio_narration_text: str
    suggested_practice: Dict[str, Any]

class PracticeAnswerRequest(BaseModel):
    student_id: str
    question_id: str
    student_answer: str
    concept: str

class PracticeAnswerResponse(BaseModel):
    is_correct: bool
    feedback: str
    vernacular_feedback: str
    previous_mastery: float
    updated_mastery: float
    mastery_jump: float
    concept: str
    next_question: Optional[Dict[str, Any]] = None

# ==================== WORKSHEET SCHEMAS ====================
class WorksheetGenerateRequest(BaseModel):
    student_ids: List[str]
    concept: str
    misconception_id: Optional[str] = None
    target_language: str = "Hindi"

class WorksheetResponse(BaseModel):
    worksheet_id: str
    student_name: str
    concept: str
    concept_name: str
    detected_misconception: Optional[str] = None
    concept_summary: str
    questions: List[Dict[str, Any]]  # tiered: easy, guided, standard, application
    html_preview: str
    generated_at: str
