import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  return NextResponse.json({
    id: params.id || "stud_1",
    roll_number: 1,
    name: "Rahul Kumar",
    class_name: "Class 3-A",
    preferred_language: "Hindi",
    learning_level: "Developing",
    avatar: "👦",
    voice_enabled: true,
    mastery: {
      addition: 91,
      subtraction: 84,
      multiplication: 48,
      division: 43,
      fractions: 71,
      place_value: 88,
      basic_geometry: 79
    },
    detected_misconceptions: [
      "Equal-grouping misconception in division",
      "Treating multiplication as direct addition of operands"
    ],
    current_focus: "division",
    recent_improvement: {
      concept: "multiplication",
      from_score: 43,
      to_score: 68,
      label: "43% → 68% after visual grouping practice"
    }
  });
}
