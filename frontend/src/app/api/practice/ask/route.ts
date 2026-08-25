import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const query = body.question_text || "3 × 4 = 12 क्यों होता है?";
  const language = body.language || "Hindi";

  return NextResponse.json({
    understood_question: query,
    concept: "multiplication",
    simplified_explanation: "जब आप 4 आमों को 3 बार जोड़ते हैं: 4 + 4 + 4, तो कुल 12 आम बनते हैं! इसीलिए 3 × 4 = 12 होता है, न कि 7!",
    visual_aid: {
      type: "grouping_grid",
      rows: 3,
      cols: 4,
      total: 12,
      item_icon: "🥭",
      row_label: "3 टोकरियाँ (3 Baskets)",
      col_label: "4 आम प्रति टोकरी (4 Mangoes each)"
    },
    audio_narration_text: "नमस्ते प्यारे बच्चे! 3 गुणा 4 का मतलब है 4 को 3 बार जोड़ना। 4 + 4 + 4 मिलकर 12 होता है।",
    suggested_practice: {
      question_id: "prac_adapt_1",
      question_text: "अब आपकी बारी! अगर 4 टोकरियों में 5-5 आम हैं, तो कुल कितने आम होंगे? (4 × 5 = ?)",
      expected_answer: "20",
      options: ["9", "20", "15", "25"],
      hint: "4 बार 5 को जोड़ें: 5 + 5 + 5 + 5 = 20"
    }
  });
}
