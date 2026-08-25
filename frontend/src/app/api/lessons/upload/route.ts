import { NextResponse } from "next/server";

const TRANSLATIONS: Record<string, { simplified: string; example: string; script: string }> = {
  Hindi: {
    simplified: "गुणा का मतलब है एक ही संख्या को बार-बार जोड़ना।",
    example: "एक किसान के पास 3 टोकरियाँ हैं। हर टोकरी में 4 मीठे आम हैं। कुल 4 + 4 + 4 = 12 आम हुए!",
    script: "नमस्ते प्यारे बच्चे! गुणा बहुत आसान है। 3 टोकरियों में 4-4 आम मिलकर 12 बनता है।"
  },
  Tamil: {
    simplified: "பெருக்கல் என்பது ஒரே எண்ணை மீண்டும் மீண்டும் கூட்டுவதாகும்.",
    example: "ஒரு விவசாயிடம் 3 கூடைகள் உள்ளன. ஒவ்வொரு கூடையும் 4 மாம்பழங்கள் உள்ளன. மொத்தம் 4 + 4 + 4 = 12 மாம்பழங்கள்!",
    script: "வணக்கம்! பெருக்கல் மிகவும் எளிது. 3 கூடைகளில் தலா 4 மாம்பழங்கள் இருந்தால், 3 பெருக்கல் 4 என்பது 12 ஆகும்."
  },
  Telugu: {
    simplified: "గుణకారం అంటే ఒకే సంఖ్యను మళ్లీ మళ్లీ కూడటం.",
    example: "రైతు వద్ద 3 బుట్టలు ఉన్నాయి. ప్రతి బుట్టలో 4 మామిడి పండ్లు ఉన్నాయి. మొత్తం 4 + 4 + 4 = 12 పండ్లు!",
    script: "నమస్కారం! గుణకారం చాలా సులభం. 3 బుట్టలలో 4 పండ్లు ఉంటే, 3 × 4 మొత్తం 12 అవుతుంది."
  },
  Bengali: {
    simplified: "গুণ মানে হলো একই সংখ্যাকে বারবার যোগ করা।",
    example: "একজন কৃষকের কাছে ৩টি ঝুড়ি আছে। প্রতিটি ঝুড়িতে ৪টি করে মিষ্টি আম আছে। মোট ৪ + ৪ + ৪ = ১২টি আম!",
    script: "নমস্কার বন্ধু! গুণ করা খুব সহজ। ৩টি ঝুড়িতে ৪টি করে আম থাকলে, ৩ গুণ ৪ হলো ১২।"
  },
  Odia: {
    simplified: "ଗୁଣନ ଅର୍ଥ ଗୋଟିଏ ସଂଖ୍ୟାକୁ ବାରମ୍ବାର ଯୋଗ କରିବା।",
    example: "ଜଣେ ଚାଷୀଙ୍କ ପାଖରେ ୩ଟି ଟୋକେଇ ଅଛି। ପ୍ରତି ଟୋକେଇରେ ୪ଟି ଆମ୍ବ ଅଛି। ମୋଟ ୪ + ୪ + ୪ = ୧୨ଟି ଆମ୍ବ!",
    script: "ନମସ୍କାର! ୩ଟି ଟୋକେଇରେ ୪ଟି ଲେଖାଏଁ ଆମ୍ବ ଥିଲେ, ୩ ଗୁଣ ୪ ହେଉଛି ୧୨।"
  },
  Mundari: {
    simplified: "गुणा रेयाः मतलब होयोःआ मिद्लेकान लेखा गे घने-घने जोड़ो।",
    example: "मियाद् किसानाः 3 टा टोकरी मेनाः। गोतो टोकरी रे 4 टा उली मेनाः। जमा 4 + 4 + 4 = 12 टा उली!",
    script: "जोहार प्यारे बच्चे! गुणा दो आदि सोझा गेया। 3 टोकरी रे 4-4 उली जमा लेरे 12 होयोःआ।"
  },
  Santhali: {
    simplified: "गुणा माना दो मिद् लेखा गे बार-बार जोड़।",
    example: "मिद् चासी ठेन 3 टी टुकी मेनाः। जतो टुकी रे 4 टी उल् मेनाः। मोट 4 + 4 + 4 = 12 टी उल्!",
    script: "जोहार! गुणा दो आदि सुबिधा गेया। 3 टुकी रे 4-4 उल् मिलाव काते 12 हुयुःआ।"
  }
};

export async function POST(request: Request) {
  let targetLanguage = "Hindi";
  try {
    const formData = await request.formData();
    targetLanguage = (formData.get("target_language") as string) || "Hindi";
  } catch (e) {
    // If JSON request
  }

  const langPack = TRANSLATIONS[targetLanguage] || TRANSLATIONS.Hindi;

  return NextResponse.json({
    id: `lesson_${Date.now()}`,
    title: "पाठ ४: गुणा का जादू (गुणा: बार-बार जोड़ना)",
    grade: 3,
    subject: "Mathematics",
    ocr_confidence: 0.96,
    source_content: "गुणा का अर्थ है समान समूहों को बार-बार जोड़ना। ३ × ४ = ४ + ४ + ४ = १२।",
    simplified_content: langPack.simplified,
    translated_content: langPack.simplified,
    local_example: langPack.example,
    audio_script: langPack.script,
    target_language: targetLanguage,
    concepts: ["multiplication", "addition"],
    visual_aid: {
      type: "grouping_grid",
      rows: 3,
      cols: 4,
      item_icon: "🥭",
      label: "3 टोकरियाँ × 4 आम = 12 आम"
    },
    quiz_questions: [
      { question_text: "2 टोकरियों में 3-3 सेब हैं। कुल कितने सेब हैं? (2 × 3 = ?)", concept: "multiplication", difficulty: "beginner", expected_answer: "6", options: ["5", "6", "8", "9"] },
      { question_text: "3 × 4 का सही मान क्या होगा?", concept: "multiplication", difficulty: "guided", expected_answer: "12", options: ["7", "10", "12", "14"] },
      { question_text: "एक बिल्ली के 4 पैर होते हैं। 5 बिल्लियों के कुल कितने पैर होंगे?", concept: "multiplication", difficulty: "standard", expected_answer: "20", options: ["9", "16", "20", "24"] },
      { question_text: "सविता के पास 6 गमले हैं। हर गमले में 4 फूल खिले हैं। कुल फूल बताओ।", concept: "multiplication", difficulty: "application", expected_answer: "24", options: ["10", "20", "24", "28"] },
      { question_text: "रोहन ने कहा: '4 × 3 = 7'। रोहन ने क्या गलती की?", concept: "multiplication", difficulty: "misconception_check", expected_answer: "उसने गुणा की जगह जोड़ दिया", options: ["उसने गुणा की जगह जोड़ दिया", "उसने घटा दिया", "उसने भाग दिया"] }
    ]
  });
}
