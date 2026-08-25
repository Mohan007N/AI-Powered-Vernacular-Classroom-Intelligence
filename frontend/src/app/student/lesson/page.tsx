"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Volume2, 
  Sparkles, 
  ArrowRight, 
  Globe, 
  HelpCircle,
  BookOpen
} from "lucide-react";
import AudioPlayer from "@/components/student/AudioPlayer";
import VisualExplanation from "@/components/student/VisualExplanation";

const LESSON_CONTENT = {
  Hindi: {
    title: "पाठ ४: गुणा का जादू (गुणा = बार-बार जोड़ना)",
    story: "नमस्ते राहुल! आज हम किसान मोहन और उनके मीठे आमों के बगीचे में चलेंगे।",
    detail: "किसान मोहन के पास 3 बड़ी टोकरियाँ हैं। हर टोकरी में उन्होंने 4-4 मीठे आम रखे हैं। कुल कितने आम हुए? आइए मिलकर गिनते हैं: पहली टोकरी के 4 + दूसरी टोकरी के 4 + तीसरी टोकरी के 4 = 12 आम! इसी को गणित में हम लिखते हैं: 3 × 4 = 12!",
    rule: "⚠️ याद रखें: 3 × 4 का मतलब है 4 को 3 बार जोड़ना, 3 + 4 नहीं।"
  },
  Tamil: {
    title: "பாடம் 4: பெருக்கலின் மாயாஜாலம்",
    story: "வணக்கம் ராகுல்! பெருக்கல் என்பது ஒரே எண்ணை மீண்டும் மீண்டும் கூட்டுவதாகும்.",
    detail: "ஒரு விவசாயிடம் 3 கூடைகள் உள்ளன. ஒவ்வொரு கூடையும் 4 மாம்பழங்கள் உள்ளன. மொத்தம் 4 + 4 + 4 = 12 மாம்பழங்கள்! 3 × 4 = 12 ஆகும்.",
    rule: "⚠️ நினைவில் கொள்க: 3 × 4 என்பது 4 ஐ 3 முறை கூட்டுவது."
  },
  Telugu: {
    title: "పాఠం 4: గుణకారం అంటే పదేపదే కూడిక",
    story: "నమస్కారం రాహుల్! గుణకారం చాలా సులభం.",
    detail: "రైతు వద్ద 3 బుట్టలు ఉన్నాయి. ప్రతి బుట్టలో 4 మామిడి పండ్లు ఉన్నాయి. మొత్తం 4 + 4 + 4 = 12 పండ్లు! 3 × 4 = 12 అవుతుంది.",
    rule: "⚠️ గుర్తుంచుకోండి: 3 × 4 అంటే 4 ను 3 సార్లు కలపడం."
  },
  Bengali: {
    title: "পাঠ ৪: গুণের জাদু (বারবার যোগ করা)",
    story: "নমস্কার রাহুল! গুণ করা খুব সহজ এবং মজার।",
    detail: "একজন কৃষকের কাছে ৩টি ঝুড়ি আছে। প্রতিটি ঝুড়িতে ৪টি করে মিষ্টি আম আছে। মোট ৪ + ৪ + ৪ = ১২টি আম! ৩ × ৪ = ১২!",
    rule: "⚠️ মনে রাখবে: ৩ × ৪ মানে ৪-কে ৩ বার যোগ করা।"
  },
  Odia: {
    title: "ପାଠ ୪: ଗୁଣନର ଯାଦୁ",
    story: "ନମସ୍କାର ରାହୁଲ! ଗୁଣନ ଅର୍ଥ ଗୋଟିଏ ସଂଖ୍ୟାକୁ ବାରମ୍ବାର ଯୋଗ କରିବା।",
    detail: "୩ଟି ଟୋକେଇରେ ୪ଟି ଲେଖାଏଁ ଆମ୍ବ ଥିଲେ, ମୋଟ ୪ + ୪ + ୪ = ୧୨ଟି ଆମ୍ବ।",
    rule: "⚠️ ମନେ ରଖନ୍ତୁ: ୩ × ୪ ଅର୍ଥ ୪କୁ ୩ ଥର ମିଶାଇବା।"
  },
  Mundari: {
    title: "पाठ ४: गुणा रेयाः जादू (मुंडारी रूपांतरण)",
    story: "जोहार राहुल! गुणा दो आदि सोझा गेया।",
    detail: "मियाद् किसानाः 3 टा टोकरी मेनाः। गोतो टोकरी रे 4 टा उली मेनाः। जमा 4 + 4 + 4 = 12 टा उली!",
    rule: "⚠️ दिशुम दोहोयेमे: 3 × 4 मतलब 4 दो 3 बार जोड़ो (4+4+4=12)।"
  },
  Santhali: {
    title: "पाठ ४: गुणा रेयाः हुनर (संथाली)",
    story: "जोहार राहुल! गुणा दो बार-बार जोड़ हुयुःआ।",
    detail: "मिद् चासी ठेन 3 टी टुकी मेनाः। जतो टुकी रे 4 टी उल् मेनाः। मोट 4 + 4 + 4 = 12 टी उल्!",
    rule: "⚠️ दिशे दोहोय मे: 3 × 4 दो 4 के 3 धौ जोड़ (4+4+4=12)।"
  }
};

export default function StudentLessonPage() {
  const [selectedLang, setSelectedLang] = useState<keyof typeof LESSON_CONTENT>("Hindi");

  const currentContent = LESSON_CONTENT[selectedLang] || LESSON_CONTENT.Hindi;

  return (
    <div className="space-y-5">
      {/* Lesson Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
        <div className="flex justify-between items-start">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider bg-sky-100 text-sky-800 px-2.5 py-0.5 rounded">
              कक्षा ३ गणित • Class 3 Mathematics
            </span>
            <h2 className="text-lg font-black text-slate-900 mt-1">{currentContent.title}</h2>
          </div>

          {/* Regional Dialect Selector */}
          <div className="flex items-center space-x-1.5 bg-slate-50 border border-slate-200 px-2 py-1 rounded-lg text-xs">
            <Globe className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={selectedLang}
              onChange={(e) => setSelectedLang(e.target.value as any)}
              className="bg-transparent font-bold text-slate-800 outline-none cursor-pointer"
            >
              <option value="Hindi">हिन्दी (Hindi)</option>
              <option value="Tamil">தமிழ் (Tamil)</option>
              <option value="Telugu">తెలుగు (Telugu)</option>
              <option value="Bengali">বাংলা (Bengali)</option>
              <option value="Odia">ଓଡ଼ିଆ (Odia)</option>
              <option value="Mundari">मुंडारी (Mundari)</option>
              <option value="Santhali">संथाली (Santhali)</option>
            </select>
          </div>
        </div>

        {/* Audio Player */}
        <AudioPlayer
          textToSpeak={currentContent.detail}
          language={selectedLang}
          title="मातृभाषा में पाठ सुनें (Listen to Lesson)"
        />
      </div>

      {/* Visual Story Animation */}
      <VisualExplanation
        rows={3}
        cols={4}
        total={12}
        itemIcon="🥭"
        rowLabel="3 टोकरियाँ (3 Baskets)"
        colLabel="4 आम प्रति टोकरी"
      />

      {/* Story Text Box */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
        <h4 className="font-extrabold text-slate-900 text-sm">
          कहानी से समझें (Understanding Through Story)
        </h4>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
          {currentContent.detail}
        </p>

        <div className="bg-rose-50 border border-rose-200 p-3 rounded-xl text-xs font-bold text-rose-800">
          {currentContent.rule}
        </div>

        <div className="pt-2 flex justify-between items-center">
          <Link
            href="/student/ask"
            className="text-xs font-bold text-sky-700 hover:text-sky-800 flex items-center space-x-1"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>सवाल पूछें (Ask Kaksha)</span>
          </Link>

          <Link
            href="/student/practice"
            className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow transition flex items-center space-x-1.5"
          >
            <span>हल करने का अभ्यास करें</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
