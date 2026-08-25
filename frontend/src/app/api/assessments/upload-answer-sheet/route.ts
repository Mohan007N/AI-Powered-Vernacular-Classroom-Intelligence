import { NextResponse } from "next/server";

export async function POST(request: Request) {
  let studentId = "stud_1";
  try {
    const formData = await request.formData();
    studentId = (formData.get("student_id") as string) || "stud_1";
  } catch (e) {
    // If JSON
  }

  return NextResponse.json({
    assessment_id: `asmt_${studentId}_${Date.now()}`,
    student_id: studentId,
    title: "Class 3 Math Checkpoint: Multiplication & Division",
    total_marks: 4.0,
    obtained_marks: 2.0,
    percentage: 50.0,
    answers: [
      {
        id: "ans_1",
        question_id: "q_1",
        question_text: "3 × 4 = ?",
        expected_answer: "12",
        raw_text: "7",
        confidence: 0.94,
        score: 0.0,
        error_type: "conceptual",
        misconception_name: "Treating multiplication as direct addition of operands (3 × 4 = 7)",
        reasoning_summary: "Student computed 3 + 4 = 7 instead of interpreting 3 × 4 as 3 equal groups of 4 (12).",
        recommended_intervention: "Conduct a 10-minute visual grouping intervention with mangoes/beads.",
        needs_review: false
      },
      {
        id: "ans_2",
        question_id: "q_2",
        question_text: "12 ÷ 3 = ?",
        expected_answer: "4",
        raw_text: "5",
        confidence: 0.91,
        score: 0.0,
        error_type: "conceptual",
        misconception_name: "Equal Grouping Confusion (Unequal Shares)",
        reasoning_summary: "Student estimated without equal partition constraint.",
        recommended_intervention: "Demonstrate visual division blocks and verification by multiplication.",
        needs_review: false
      },
      {
        id: "ans_3",
        question_id: "q_3",
        question_text: "47 + 38 = ?",
        expected_answer: "85",
        raw_text: "85",
        confidence: 0.98,
        score: 1.0,
        error_type: "correct",
        reasoning_summary: "Correct addition with carry-over (7+8=15, 1+4+3=8).",
        needs_review: false
      },
      {
        id: "ans_4",
        question_id: "q_4",
        question_text: "52 - 27 = ?",
        expected_answer: "25",
        raw_text: "25",
        confidence: 0.97,
        score: 1.0,
        error_type: "correct",
        reasoning_summary: "Correct subtraction with regrouping.",
        needs_review: false
      }
    ]
  });
}
