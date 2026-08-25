import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const studentAnswer = (body.student_answer || "").trim();
  const concept = body.concept || "multiplication";

  const isCorrect = studentAnswer === "20" || studentAnswer === "20 आम" || studentAnswer === "20 mangoes";

  return NextResponse.json({
    is_correct: isCorrect,
    feedback: isCorrect
      ? "शाबाश! आपने बिल्कुल सही समझा! 4 टोकरियों में 5-5 आम मिलकर 20 आम होते हैं (4 × 5 = 20)!"
      : "एक बार फिर सोचें! 4 बार 5 को जोड़ें: 5 + 5 + 5 + 5 = 20।",
    vernacular_feedback: isCorrect ? "Superb! You understood grouping!" : "Try again with equal groups.",
    previous_mastery: 43.0,
    updated_mastery: isCorrect ? 68.0 : 38.0,
    mastery_jump: isCorrect ? 25.0 : -5.0,
    concept: concept,
    next_question: isCorrect ? {
      question_id: "prac_chall_1",
      question_text: "शानदार! अब इस चुनौती को हल करें: 6 क्यारियों में 4-4 फूल हैं (6 × 4 = ?)",
      expected_answer: "24",
      options: ["10", "20", "24", "28"]
    } : null
  });
}
