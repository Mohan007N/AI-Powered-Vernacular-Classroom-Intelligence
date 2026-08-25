import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  return NextResponse.json({
    classroom_name: "Class 3-A",
    total_students: 40,
    average_score: 68.0,
    concept_mastery: [
      { concept: "Addition", mastery: 91, status: "Mastered" },
      { concept: "Subtraction", mastery: 84, status: "Proficient" },
      { concept: "Multiplication", mastery: 62, status: "Needs Attention" },
      { concept: "Division", mastery: 48, status: "Critical Gap" },
      { concept: "Fractions", mastery: 71, status: "Developing" },
      { concept: "Place Value", mastery: 88, status: "Mastered" },
      { concept: "Basic Geometry", mastery: 79, status: "Proficient" }
    ],
    error_type_distribution: [
      { name: "Multiplication Conceptual", count: 12, percentage: 30, color: "#EF4444" },
      { name: "Calculation Errors", count: 8, percentage: 20, color: "#F59E0B" },
      { name: "Question Interpretation", count: 5, percentage: 12.5, color: "#3B82F6" },
      { name: "Incomplete Reasoning", count: 4, percentage: 10, color: "#8B5CF6" },
      { name: "Correct Answers", count: 11, percentage: 27.5, color: "#10B981" }
    ],
    top_misconceptions: [
      {
        id: "misc_multiplication_operand_addition",
        concept: "Multiplication",
        name: "Treating multiplication as direct addition of operands (3 × 4 = 7)",
        affected_students_count: 12,
        severity: "high",
        sample_answers: ["3 × 4 = 7", "4 × 5 = 9", "2 × 6 = 8"],
        affected_students: [
          { id: "stud_1", name: "Rahul Kumar", answer: "7", roll: 1 },
          { id: "stud_2", name: "Sunita Murmu", answer: "7", roll: 4 },
          { id: "stud_3", name: "Karan Soren", answer: "7", roll: 7 },
          { id: "stud_4", name: "Meena Kumari", answer: "7", roll: 11 },
          { id: "stud_5", name: "Birsa Munda", answer: "9", roll: 14 },
          { id: "stud_6", name: "Deepak Oraon", answer: "7", roll: 18 },
          { id: "stud_7", name: "Anita Devi", answer: "8", roll: 22 },
          { id: "stud_8", name: "Ravi Hansda", answer: "7", roll: 25 },
          { id: "stud_9", name: "Pooja Besra", answer: "7", roll: 29 },
          { id: "stud_10", name: "Gopal Kisku", answer: "9", roll: 32 },
          { id: "stud_11", name: "Sanjay Marandi", answer: "7", roll: 36 },
          { id: "stud_12", name: "Rita Tudu", answer: "7", roll: 39 }
        ],
        recommended_intervention: "Conduct a 10-minute visual grouping intervention using physical beads/mangoes and repeated addition arrays."
      },
      {
        id: "misc_division_equal_grouping",
        concept: "Division",
        name: "Equal-grouping and single subtraction misconception in division (12 ÷ 3 = 5 or 9)",
        affected_students_count: 9,
        severity: "high",
        sample_answers: ["12 ÷ 3 = 5", "12 ÷ 3 = 9"],
        affected_students: [
          { id: "stud_1", name: "Rahul Kumar", answer: "5", roll: 1 },
          { id: "stud_2", name: "Sunita Murmu", answer: "9", roll: 4 },
          { id: "stud_4", name: "Meena Kumari", answer: "5", roll: 11 },
          { id: "stud_5", name: "Birsa Munda", answer: "5", roll: 14 }
        ],
        recommended_intervention: "Use the 'Fair Sharing with Chapatis/Rotis' manipulatives to distribute 12 items into 3 equal plates."
      }
    ],
    recommended_action: "Conduct a 10-minute visual grouping intervention on multiplication and division before tomorrow's assessment."
  });
}
