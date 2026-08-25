import asyncio
import logging
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from backend.app.database import AsyncSessionLocal, init_db
from backend.app.models import Classroom, Student, StudentMastery, Misconception, Lesson, Question, Assessment, Answer

logger = logging.getLogger(__name__)

STUDENT_NAMES = [
    ("Rahul Kumar", "👦", "Hindi", 43.0, 48.0),
    ("Priya Sharma", "👧", "Hindi", 78.0, 85.0),
    ("Amit Patel", "👦", "Hindi", 65.0, 70.0),
    ("Sunita Murmu", "👧", "Santhali", 40.0, 45.0),
    ("Karan Soren", "👦", "Mundari", 42.0, 46.0),
    ("Sneha Roy", "👧", "Bengali", 88.0, 92.0),
    ("Birsa Munda", "👦", "Mundari", 44.0, 48.0),
    ("Ananya Das", "👧", "Odia", 72.0, 76.0),
    ("Ravi Hansda", "👦", "Santhali", 41.0, 44.0),
    ("Pooja Besra", "👧", "Santhali", 43.0, 47.0),
    ("Meena Kumari", "👧", "Hindi", 45.0, 48.0),
    ("Deepak Oraon", "👦", "Kurukh", 42.0, 45.0),
    ("Vikram Singh", "👦", "Hindi", 85.0, 88.0),
    ("Anita Devi", "👧", "Hindi", 46.0, 49.0),
    ("Gopal Kisku", "👦", "Santhali", 44.0, 47.0),
    ("Rohit Verma", "👦", "Hindi", 68.0, 72.0),
    ("Kavita Yadav", "👧", "Hindi", 64.0, 68.0),
    ("Sanjay Marandi", "👦", "Santhali", 42.0, 46.0),
    ("Rita Tudu", "👧", "Santhali", 43.0, 47.0),
    ("Manish Kumar", "👦", "Hindi", 75.0, 80.0),
    ("Divya Meena", "👧", "Hindi", 82.0, 86.0),
    ("Manoj Soren", "👦", "Mundari", 45.0, 48.0),
    ("Shilpa Naik", "👧", "Odia", 69.0, 73.0),
    ("Ramesh Gope", "👦", "Hindi", 62.0, 65.0),
    ("Neeta Mahto", "👧", "Hindi", 58.0, 62.0),
    ("Arjun Toppo", "👦", "Kurukh", 55.0, 60.0),
    ("Kavya Reddy", "👧", "Telugu", 90.0, 94.0),
    ("Suresh Baski", "👦", "Santhali", 52.0, 56.0),
    ("Geeta Paul", "👧", "Bengali", 80.0, 84.0),
    ("Ajay Hembrom", "👦", "Santhali", 50.0, 54.0),
    ("Sarita Ekka", "👧", "Kurukh", 54.0, 58.0),
    ("Vinod Sah", "👦", "Hindi", 76.0, 80.0),
    ("Poonam Tirkey", "👧", "Kurukh", 53.0, 57.0),
    ("Dinesh Murmu", "👦", "Santhali", 49.0, 53.0),
    ("Laxmi Karmakar", "👧", "Bengali", 85.0, 89.0),
    ("Ashok Kujur", "👦", "Kurukh", 51.0, 55.0),
    ("Suma Murmu", "👧", "Santhali", 48.0, 52.0),
    ("Rajesh Rawani", "👦", "Hindi", 74.0, 78.0),
    ("Nisha Bhagat", "👧", "Kurukh", 56.0, 60.0),
    ("Rakesh Mahli", "👦", "Hindi", 70.0, 74.0)
]

async def seed_database():
    await init_db()
    async with AsyncSessionLocal() as session:
        # Check if already seeded
        result = await session.execute(select(Classroom))
        if result.scalar_one_or_none():
            logger.info("Database already seeded.")
            return

        logger.info("Seeding KAKSHA AI database with Class 3-A data...")
        
        # 1. Create Classroom
        classroom = Classroom(
            id="class_3a",
            name="Class 3-A",
            grade=3,
            subject="Mathematics",
            teacher_name="Smt. Ananya Sharma"
        )
        session.add(classroom)

        # 2. Create Students & Mastery Records
        for i, (name, avatar, lang, div_score, mul_score) in enumerate(STUDENT_NAMES, 1):
            stud_id = f"stud_{i}"
            student = Student(
                id=stud_id,
                classroom_id="class_3a",
                roll_number=i,
                name=name,
                class_name="Class 3-A",
                preferred_language=lang,
                learning_level="Developing" if div_score < 60 else "Proficient",
                avatar=avatar,
                voice_enabled=True
            )
            session.add(student)

            # Add baseline masteries
            concepts_scores = [
                ("addition", 91.0),
                ("subtraction", 84.0),
                ("multiplication", mul_score),
                ("division", div_score),
                ("fractions", 71.0),
                ("place_value", 88.0),
                ("basic_geometry", 79.0)
            ]
            for c_id, score in concepts_scores:
                mastery = StudentMastery(
                    id=f"sm_{stud_id}_{c_id}",
                    student_id=stud_id,
                    concept=c_id,
                    mastery_score=score,
                    confidence=0.92
                )
                session.add(mastery)

        # 3. Create Sample Lesson
        lesson = Lesson(
            id="lesson_mult_1",
            title="पाठ ४: गुणा का अर्थ (बार-बार जोड़ना)",
            source_language="Hindi",
            target_language="Hindi",
            source_content="गुणा का अर्थ है समान समूहों को बार-बार जोड़ना। ३ × ४ = ४ + ४ + ४ = १२।",
            simplified_content="गुणा का मतलब है एक ही संख्या को बार-बार जोड़ना।",
            translated_content="गुणा का मतलब है एक ही संख्या को बार-बार जोड़ना।",
            concepts=["multiplication", "addition"]
        )
        session.add(lesson)

        # 4. Create Preloaded Assessment for Rahul
        assessment = Assessment(
            id="asmt_demo_1",
            student_id="stud_1",
            classroom_id="class_3a",
            title="Class 3 Math Checkpoint: Multiplication & Division",
            status="evaluated",
            total_marks=4.0,
            obtained_marks=2.0
        )
        session.add(assessment)

        answers = [
            Answer(
                id="ans_demo_1",
                assessment_id="asmt_demo_1",
                question_id="q_math_1",
                raw_text="7",
                confidence=0.94,
                score=0.0,
                error_type="conceptual",
                reasoning_summary="Student interpreted 3 × 4 as direct addition 3 + 4 = 7 instead of 3 groups of 4.",
                misconception_id="misc_multiplication_operand_addition"
            ),
            Answer(
                id="ans_demo_2",
                assessment_id="asmt_demo_1",
                question_id="q_math_2",
                raw_text="5",
                confidence=0.91,
                score=0.0,
                error_type="conceptual",
                reasoning_summary="Student made an equal-grouping error on division 12 ÷ 3 = 5.",
                misconception_id="misc_division_equal_grouping"
            ),
            Answer(
                id="ans_demo_3",
                assessment_id="asmt_demo_1",
                question_id="q_math_3",
                raw_text="85",
                confidence=0.98,
                score=1.0,
                error_type="correct",
                reasoning_summary="Correct addition with carry-over: 47 + 38 = 85."
            ),
            Answer(
                id="ans_demo_4",
                assessment_id="asmt_demo_1",
                question_id="q_math_4",
                raw_text="25",
                confidence=0.97,
                score=1.0,
                error_type="correct",
                reasoning_summary="Correct subtraction with regrouping: 52 - 27 = 25."
            )
        ]
        for a in answers:
            session.add(a)

        await session.commit()
        logger.info("Successfully seeded Class 3-A database.")

if __name__ == "__main__":
    asyncio.run(seed_database())
