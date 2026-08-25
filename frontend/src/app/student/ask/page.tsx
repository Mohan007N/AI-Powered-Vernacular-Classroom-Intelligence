"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  HelpCircle, 
  Sparkles, 
  ArrowRight, 
  Volume2, 
  Send,
  RotateCcw
} from "lucide-react";
import { api, AskKakshaResponse } from "@/lib/api";
import VoiceInputButton from "@/components/student/VoiceInputButton";
import VisualExplanation from "@/components/student/VisualExplanation";
import AudioPlayer from "@/components/student/AudioPlayer";

export default function AskKakshaPage() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<AskKakshaResponse | null>(null);

  const handleAsk = async (textToAsk: string) => {
    if (!textToAsk.trim()) return;
    setLoading(true);
    try {
      const data = await api.askKaksha(textToAsk);
      setResponse(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm text-center space-y-2">
        <div className="inline-flex items-center space-x-1.5 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full">
          <Sparkles className="w-3.5 h-3.5" />
          <span>कक्षा एआई — आपका मित्रवत गणित शिक्षक</span>
        </div>
        <h2 className="text-xl font-black text-slate-900">कक्षा से पूछें (Ask Kaksha)</h2>
        <p className="text-xs text-slate-500 max-w-sm mx-auto">
          कोई भी संदेह या प्रश्न अपनी मातृभाषा में पूछें। माइक दबाकर बोलें!
        </p>
      </div>

      {/* Interactive Voice Mic Area */}
      <div className="bg-gradient-to-b from-sky-50 to-white rounded-2xl border border-sky-200 p-6 text-center space-y-4 shadow-sm">
        <VoiceInputButton
          onTranscript={(text) => {
            setQuery(text);
            handleAsk(text);
          }}
        />

        {/* Text Input Option */}
        <div className="max-w-md mx-auto flex items-center space-x-2 pt-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="या यहाँ प्रश्न टाइप करें (उदा. 3 × 4 = 12 क्यों होता है?)..."
            className="flex-1 border border-slate-300 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-800 focus:outline-none focus:border-sky-500"
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAsk(query);
            }}
          />
          <button
            onClick={() => handleAsk(query)}
            disabled={loading}
            className="p-2 rounded-xl bg-sky-700 hover:bg-sky-800 text-white shadow transition disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Demo Prompts */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          <span className="text-[11px] font-bold text-slate-400">सुझाए गए प्रश्न:</span>
          <button
            onClick={() => {
              setQuery("3 × 4 = 12 क्यों होता है?");
              handleAsk("3 × 4 = 12 क्यों होता है?");
            }}
            className="text-[11px] font-bold text-sky-700 bg-sky-100/70 hover:bg-sky-200 px-2.5 py-1 rounded-full border border-sky-200 transition"
          >
            "3 × 4 = 12 क्यों होता है?"
          </button>
          <button
            onClick={() => {
              setQuery("12 ÷ 3 का क्या मतलब है?");
              handleAsk("12 ÷ 3 का क्या मतलब है?");
            }}
            className="text-[11px] font-bold text-sky-700 bg-sky-100/70 hover:bg-sky-200 px-2.5 py-1 rounded-full border border-sky-200 transition"
          >
            "12 ÷ 3 का क्या मतलब है?"
          </button>
        </div>
      </div>

      {/* Answer & Visual Explanation Display */}
      {loading ? (
        <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center space-y-2">
          <div className="animate-spin w-8 h-8 border-4 border-sky-600 border-t-transparent rounded-full mx-auto" />
          <p className="text-xs font-bold text-slate-600">
            कक्षा आपके प्रश्न को समझ रही है... (Thinking...)
          </p>
        </div>
      ) : response ? (
        <div className="space-y-4">
          {/* Audio Explanation */}
          <AudioPlayer
            textToSpeak={response.audio_narration_text}
            title="कक्षा का उत्तर सुनें (Listen to Kaksha's Answer)"
          />

          {/* Visual Aid */}
          {response.visual_aid && (
            <VisualExplanation
              rows={response.visual_aid.rows || 3}
              cols={response.visual_aid.cols || 4}
              total={response.visual_aid.total || 12}
              itemIcon={response.visual_aid.item_icon || "🥭"}
              rowLabel={response.visual_aid.row_label}
              colLabel={response.visual_aid.col_label}
            />
          )}

          {/* Child-friendly text breakdown */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
            <h4 className="font-extrabold text-slate-900 text-sm">
              कक्षा का सरल स्पष्टीकरण (Kaksha's Explanation)
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
              {response.simplified_explanation}
            </p>

            {/* Suggested Practice Challenge */}
            {response.suggested_practice && (
              <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl space-y-2 mt-4">
                <div className="flex items-center space-x-2 text-emerald-900 font-bold text-xs">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  <span>अब आपकी बारी! (Try one practice question)</span>
                </div>
                <p className="text-xs font-bold text-slate-900">
                  {response.suggested_practice.question_text}
                </p>

                <div className="pt-2 flex justify-end">
                  <Link
                    href="/student/practice"
                    className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow transition flex items-center space-x-1.5"
                  >
                    <span>अभ्यास हल करें (Practice Now)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
