from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/auth", tags=["Authentication"])

class DemoLoginRequest(BaseModel):
    role: str = "teacher"  # teacher | student
    student_id: str = "stud_1"

@router.post("/demo-login")
async def demo_login(req: DemoLoginRequest):
    if req.role == "teacher":
        return {
            "token": "demo_teacher_token",
            "role": "teacher",
            "name": "Smt. Ananya Sharma",
            "school": "Rajkiya Prathamik Vidyalaya, Block 4",
            "class_assigned": "Class 3-A",
            "subject": "Mathematics"
        }
    return {
        "token": "demo_student_token",
        "role": "student",
        "student_id": req.student_id,
        "name": "Rahul Kumar",
        "class_name": "Class 3-A",
        "preferred_language": "Hindi"
    }
