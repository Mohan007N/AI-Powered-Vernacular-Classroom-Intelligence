import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const studentName = body.student_ids?.includes("stud_1") ? "Rahul Kumar" : "Class 3-A Remedial Group";
  const concept = body.concept || "multiplication";

  const questions = [
    { tier: "Easy", type: "easy", question: "1. 2 टोकरियों में 3-3 सेब हैं (चित्र: 🍎🍎🍎 | 🍎🍎🍎)। कुल सेब = 3 + 3 = ____ (2 × 3 = ____)", space_for_working: "_______" },
    { tier: "Easy", type: "easy", question: "2. 3 प्लेटों में 2-2 केले हैं (🍌🍌 | 🍌🍌 | 🍌🍌)। कुल केले = 2 + 2 + 2 = ____ (3 × 2 = ____)", space_for_working: "_______" },
    { tier: "Easy", type: "easy", question: "3. 4 डिब्बों में 1-1 कंचा है। कुल कंचे = 1 + 1 + 1 + 1 = ____ (4 × 1 = ____)", space_for_working: "_______" },
    { tier: "Guided", type: "guided", question: "4. 3 × 4 को बार-बार जोड़कर हल करें: 4 + 4 + 4 = ____। (सावधानी: 3 + 4 नहीं करना है!)", space_for_working: "_______" },
    { tier: "Guided", type: "guided", question: "5. 4 × 3 को बार-बार जोड़कर हल करें: 3 + 3 + 3 + 3 = ____।", space_for_working: "_______" },
    { tier: "Standard", type: "standard", question: "6. मान ज्ञात कीजिए: 5 × 4 = ____", space_for_working: "_______" },
    { tier: "Standard", type: "standard", question: "7. मान ज्ञात कीजिए: 6 × 3 = ____", space_for_working: "_______" },
    { tier: "Application", type: "application", question: "8. मोहन के खेत में 4 क्यारियाँ हैं। प्रत्येक क्यारी में 5 गेंदे के फूल खिले हैं। मोहन के खेत में कुल कितने फूल हैं?", space_for_working: "चरण 1: क्यारियों की संख्या = ____\nचरण 2: प्रति क्यारी फूल = ____\nकुल फूल = ____ × ____ = ____ फूल" }
  ];

  return NextResponse.json({
    worksheet_id: `ws_${concept}_${Date.now()}`,
    student_name: studentName,
    concept: concept,
    concept_name: "गुणा: बार-बार जोड़ना (Multiplication as Repeated Addition)",
    detected_misconception: "Treating multiplication as direct addition (3 × 4 = 7)",
    concept_summary: "Multiplication is repeated addition of equal groups.",
    questions: questions,
    html_preview: "<div>Worksheet preview generated</div>",
    generated_at: new Date().toISOString()
  });
}
