import datetime
from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, ForeignKey, Text, JSON
from sqlalchemy.orm import relationship
from backend.app.database import Base

class Classroom(Base):
    __tablename__ = "classrooms"
    
    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    grade = Column(Integer, default=3)
    subject = Column(String, default="Mathematics")
    teacher_name = Column(String, default="Smt. Ananya Sharma")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    
    students = relationship("Student", back_populates="classroom", cascade="all, delete-orphan")
    assessments = relationship("Assessment", back_populates="classroom", cascade="all, delete-orphan")

class Student(Base):
    __tablename__ = "students"
    
    id = Column(String, primary_key=True, index=True)
    classroom_id = Column(String, ForeignKey("classrooms.id"), nullable=True)
    roll_number = Column(Integer, nullable=True)
    name = Column(String, nullable=False)
    class_name = Column(String, default="Class 3-A")
    preferred_language = Column(String, default="Hindi")
    learning_level = Column(String, default="Beginner")
    voice_enabled = Column(Boolean, default=True)
    avatar = Column(String, default="👦")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    
    classroom = relationship("Classroom", back_populates="students")
    mastery_records = relationship("StudentMastery", back_populates="student", cascade="all, delete-orphan")
    assessments = relationship("Assessment", back_populates="student", cascade="all, delete-orphan")
    practice_questions = relationship("PracticeQuestion", back_populates="student", cascade="all, delete-orphan")

class Lesson(Base):
    __tablename__ = "lessons"
    
    id = Column(String, primary_key=True, index=True)
    title = Column(String, nullable=False)
    source_language = Column(String, default="Hindi")
    target_language = Column(String, default="Hindi")
    source_content = Column(Text, nullable=False)
    simplified_content = Column(Text, nullable=True)
    translated_content = Column(Text, nullable=True)
    audio_url = Column(String, nullable=True)
    concepts = Column(JSON, default=list)  # list of concept_ids
    visual_aid_type = Column(String, default="grouping_grid")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    
    questions = relationship("Question", back_populates="lesson", cascade="all, delete-orphan")

class Question(Base):
    __tablename__ = "questions"
    
    id = Column(String, primary_key=True, index=True)
    lesson_id = Column(String, ForeignKey("lessons.id"), nullable=True)
    question_text = Column(Text, nullable=False)
    concept = Column(String, nullable=False)
    difficulty = Column(String, default="beginner")  # beginner, guided, standard, application
    expected_answer = Column(String, nullable=False)
    rubric = Column(Text, nullable=True)
    options = Column(JSON, nullable=True)  # multiple choice options if any
    
    lesson = relationship("Lesson", back_populates="questions")
    answers = relationship("Answer", back_populates="question", cascade="all, delete-orphan")

class Misconception(Base):
    __tablename__ = "misconceptions"
    
    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    concept = Column(String, nullable=False)
    severity = Column(String, default="medium")  # low, medium, high
    recommended_intervention = Column(Text, nullable=True)
    
    answers = relationship("Answer", back_populates="misconception_rel")

class Assessment(Base):
    __tablename__ = "assessments"
    
    id = Column(String, primary_key=True, index=True)
    student_id = Column(String, ForeignKey("students.id"), nullable=True)
    classroom_id = Column(String, ForeignKey("classrooms.id"), nullable=True)
    title = Column(String, nullable=False)
    status = Column(String, default="evaluated")  # pending, evaluating, evaluated, reviewed
    total_marks = Column(Float, default=10.0)
    obtained_marks = Column(Float, default=0.0)
    sheet_image_url = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    
    student = relationship("Student", back_populates="assessments")
    classroom = relationship("Classroom", back_populates="assessments")
    answers = relationship("Answer", back_populates="assessment", cascade="all, delete-orphan")

class Answer(Base):
    __tablename__ = "answers"
    
    id = Column(String, primary_key=True, index=True)
    assessment_id = Column(String, ForeignKey("assessments.id"), nullable=False)
    question_id = Column(String, ForeignKey("questions.id"), nullable=True)
    raw_text = Column(Text, nullable=False)  # student handwritten text extracted
    confidence = Column(Float, default=0.9)
    score = Column(Float, default=0.0)
    error_type = Column(String, default="unknown")  # conceptual, procedural, calculation, interpretation, incomplete, careless, correct, unknown
    reasoning_summary = Column(Text, nullable=True)
    misconception_id = Column(String, ForeignKey("misconceptions.id"), nullable=True)
    teacher_score = Column(Float, nullable=True)
    is_override = Column(Boolean, default=False)
    teacher_notes = Column(Text, nullable=True)
    
    assessment = relationship("Assessment", back_populates="answers")
    question = relationship("Question", back_populates="answers")
    misconception_rel = relationship("Misconception", back_populates="answers")

class StudentMastery(Base):
    __tablename__ = "student_mastery"
    
    id = Column(String, primary_key=True, index=True)
    student_id = Column(String, ForeignKey("students.id"), nullable=False)
    concept = Column(String, nullable=False)
    mastery_score = Column(Float, default=50.0)  # 0 to 100%
    confidence = Column(Float, default=0.85)
    last_assessed_at = Column(DateTime, default=datetime.datetime.utcnow)
    
    student = relationship("Student", back_populates="mastery_records")

class PracticeQuestion(Base):
    __tablename__ = "practice_questions"
    
    id = Column(String, primary_key=True, index=True)
    student_id = Column(String, ForeignKey("students.id"), nullable=False)
    concept = Column(String, nullable=False)
    difficulty = Column(String, default="guided")
    question = Column(Text, nullable=False)
    expected_answer = Column(String, nullable=False)
    options = Column(JSON, nullable=True)
    hint = Column(Text, nullable=True)
    vernacular_hint = Column(Text, nullable=True)
    status = Column(String, default="unanswered")  # unanswered, correct, incorrect
    student_answer = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    
    student = relationship("Student", back_populates="practice_questions")
