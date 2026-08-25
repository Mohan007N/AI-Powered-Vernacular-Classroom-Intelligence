"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  TrendingUp, 
  ArrowRight, 
  RotateCcw,
  Award,
  HelpCircle
} from "lucide-react";
import { api, ReassessResponse } from "@/lib/api";

export default function StudentPracticePage() {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<ReassessResponse | null>(null);

  const QUESTION = {
    id: "prac_adapt_1",
    title: "अनुकूली अभ्यास (Targeted Remedial Question)",
    question_text: "अगर 4 टोकरियों में 5-5 आम हैं, तो कुल कितने आम होंगे? (4 × 5 = ?)",
    options: ["9", "20", "15", "25"],
    hint: "याद रखें: 4 टोकरियों का मतलब है 5 को 4 बार जोड़ना (5 + 5 + 5 + 5 = ?)"
  };

  const handleSubmit = async () => {
    if (!selectedOption) return;
    setIsSubmitting(true);
    try {
      const data = await api.submitPracticeAnswer(selectedOption, "multiplication");
      setResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSelectedOption(null);
    setResult(null);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-[10px] font-extrabold uppercase tracking-wider bg-purple-100 text-purple-800 px-2.5 py-0.5 rounded">
            दैनिक अभ्यास • Daily Activity
          </span>
          <span className="text-xs font-bold text-slate-500">प्रश्न १ / १</span>
        </div>
        <h2 className="text-lg font-black text-slate-900">{QUESTION.title}</h2>
      </div>

      {/* Main Question Card */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
        <div className="p-4 bg-sky-50/60 rounded-xl border border-sky-100 space-y-2">
          <p className="font-extrabold text-sm sm:text-base text-slate-900">
            {QUESTION.question_text}
          </p>
          <div className="text-xs text-sky-800 font-medium bg-white p-2 rounded-lg border border-sky-200">
            💡 <strong>संकेत (Hint):</strong> {QUESTION.hint}
          </div>
        </div>

        {/* 4 Options Grid */}
        <div className="grid grid-cols-2 gap-3">
          {QUESTION.options.map((opt) => (
            <button
              key={opt}
              onClick={() => !result && setSelectedOption(opt)}
              disabled={!!result}
              className={`p-4 rounded-xl border-2 font-black text-lg transition-all ${
                selectedOption === opt
                  ? "bg-sky-600 text-white border-sky-600 shadow-md scale-[1.02]"
                  : "bg-slate-50 text-slate-800 border-slate-200 hover:border-sky-300 hover:bg-sky-50"
              } ${result ? "cursor-not-allowed" : ""}`}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* Submit Button */}
        {!result && (
          <div className="pt-2 flex justify-end">
            <button
              onClick={handleSubmit}
              disabled={!selectedOption || isSubmitting}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white font-extrabold text-xs shadow-md transition disabled:opacity-40 flex items-center space-x-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isSubmitting ? "जाँच रहे हैं..." : "उत्तर जमा करें (Submit)"}</span>
            </button>
          </div>
        )}
      </div>

      {/* Instant Reassessment & Mastery Jump Results */}
      {result && (
        <div
          className={`p-6 rounded-2xl border shadow-md space-y-5 animate-fadeIn ${
            result.is_correct
              ? "bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-300"
              : "bg-rose-50 border-rose-200"
          }`}
        >
          <div className="flex items-center space-x-3">
            {result.is_correct ? (
              <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-2xl shadow">
                ✓
              </div>
            ) : (
              <div className="w-12 h-12 rounded-full bg-rose-600 text-white flex items-center justify-center font-bold text-2xl shadow">
                ✕
              </div>
            )}
            <div>
              <h3 className="font-black text-slate-900 text-base">
                {result.is_correct ? "शाबाश राहुल! सही उत्तर!" : "एक बार फिर कोशिश करें!"}
              </h3>
              <p className="text-xs text-slate-600 font-medium">{result.feedback}</p>
            </div>
          </div>

          {/* Dynamic Mastery Jump Indicator */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-slate-500">
                गुणा दक्षता स्कोर (Updated Mastery)
              </div>
              <div className="text-xl font-black text-slate-900 flex items-center space-x-2 mt-0.5">
                <span className="text-slate-400 font-normal line-through">
                  {Math.round(result.previous_mastery)}%
                </span>
                <span>➔</span>
                <span className="text-emerald-600 font-black">
                  {Math.round(result.updated_mastery)}%
                </span>
              </div>
            </div>

            <div className="text-right">
              <span className="bg-emerald-100 text-emerald-800 text-xs font-black px-3 py-1.5 rounded-full border border-emerald-300 inline-flex items-center space-x-1">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>+{Math.round(result.mastery_jump)}% Score Jump!</span>
              </span>
            </div>
          </div>

          {/* Next Steps */}
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={handleReset}
              className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center space-x-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>पुनः अभ्यास करें (Try Again)</span>
            </button>

            <Link
              href="/student/progress"
              className="px-4 py-2 rounded-xl bg-sky-700 hover:bg-sky-800 text-white font-bold text-xs shadow transition flex items-center space-x-1.5"
            >
              <span>प्रगति कार्ड देखें (View Progress)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
