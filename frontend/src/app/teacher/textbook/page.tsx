"use client";

import { useState } from "react";
import { 
  Upload, 
  FileText, 
  Sparkles, 
  CheckCircle2, 
  Volume2, 
  Globe, 
  ArrowRight,
  RefreshCw,
  Eye
} from "lucide-react";
import { api, LessonData } from "@/lib/api";
import AudioPlayer from "@/components/student/AudioPlayer";

export default function TextbookProcessorPage() {
  const [file, setFile] = useState<File | null>(null);
  const [targetLanguage, setTargetLanguage] = useState("Hindi");
  const [isProcessing, setIsProcessing] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [lesson, setLesson] = useState<LessonData | null>(null);

  const PIPELINE_STEPS = [
    "Analyzing document & layout...",
    "Extracting OCR text & formulas...",
    "Identifying curriculum concepts (Multiplication)...",
    "Creating Grade 3 pedagogical simplification...",
    "Translating to vernacular mother tongue...",
    "Generating 5-question diagnostic quiz..."
  ];

  const handleProcess = async () => {
    setIsProcessing(true);
    setStepIndex(0);

    // Simulate animated step transitions
    const timer1 = setTimeout(() => setStepIndex(1), 400);
    const timer2 = setTimeout(() => setStepIndex(2), 800);
    const timer3 = setTimeout(() => setStepIndex(3), 1200);
    const timer4 = setTimeout(() => setStepIndex(4), 1600);
    const timer5 = setTimeout(() => setStepIndex(5), 2000);

    try {
      const data = await api.uploadTextbook(file, targetLanguage);
      setTimeout(() => {
        setLesson(data);
        setIsProcessing(false);
      }, 2400);
    } catch (e) {
      console.error(e);
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Textbook AI & Vernacular Pedagogy</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Upload NCERT or State textbook pages to extract concepts, simplify vocabulary, and translate into vernacular languages.
          </p>
        </div>

        {lesson && (
          <button
            onClick={() => setLesson(null)}
            className="px-3.5 py-1.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-600 hover:bg-slate-50 flex items-center space-x-1"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Upload New Page</span>
          </button>
        )}
      </div>

      {/* Upload Box or Pipeline Status */}
      {!lesson ? (
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="border-2 border-dashed border-sky-200 hover:border-sky-400 bg-sky-50/50 rounded-2xl p-8 text-center transition">
            <div className="w-14 h-14 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center mx-auto mb-3">
              <Upload className="w-7 h-7" />
            </div>

            <h3 className="font-extrabold text-slate-900 text-base">
              Upload Textbook Page (Image / PDF)
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
              Supports NCERT Class 3 Math, State Board textbooks in Hindi, English, and regional scripts.
            </p>

            <div className="mt-4 flex items-center justify-center space-x-3">
              <label className="px-4 py-2 rounded-xl bg-sky-700 hover:bg-sky-800 text-white font-bold text-xs cursor-pointer shadow transition">
                <span>Browse File</span>
                <input
                  type="file"
                  accept="image/*,.pdf"
                  className="hidden"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                />
              </label>

              <button
                onClick={() => setFile(new File(["demo"], "class3_math_chapter4.png"))}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition"
              >
                Use Sample NCERT Page
              </button>
            </div>

            {file && (
              <div className="mt-3 text-xs font-bold text-sky-800 bg-sky-100/80 inline-block px-3 py-1 rounded-full">
                Selected: {file.name}
              </div>
            )}
          </div>

          {/* Config row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <div className="flex items-center space-x-2 text-xs">
              <Globe className="w-4 h-4 text-slate-400" />
              <span className="font-bold text-slate-700">Target Vernacular Language:</span>
              <select
                value={targetLanguage}
                onChange={(e) => setTargetLanguage(e.target.value)}
                className="border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs font-bold bg-white text-slate-800"
              >
                <option value="Hindi">हिन्दी (Hindi)</option>
                <option value="Tamil">தமிழ் (Tamil)</option>
                <option value="Telugu">తెలుగు (Telugu)</option>
                <option value="Bengali">বাংলা (Bengali)</option>
                <option value="Odia">ଓଡ଼ିଆ (Odia)</option>
                <option value="Mundari">मुंडारी (Mundari Dialect)</option>
                <option value="Santhali">संथाली (Santhali Dialect)</option>
              </select>
            </div>

            <button
              onClick={handleProcess}
              disabled={isProcessing}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-500 hover:to-blue-600 text-white font-black text-xs shadow-md transition disabled:opacity-50 flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isProcessing ? "Processing Pipeline..." : "Run AI Analysis"}</span>
            </button>
          </div>

          {/* Processing Animation */}
          {isProcessing && (
            <div className="bg-slate-900 text-white p-5 rounded-xl space-y-3 font-mono text-xs">
              <div className="flex justify-between items-center text-orange-400 font-bold">
                <span>AI PEDAGOGY PIPELINE ACTIVE</span>
                <span>STEP {stepIndex + 1} / 6</span>
              </div>
              <div className="space-y-1.5 text-slate-300">
                {PIPELINE_STEPS.map((step, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center space-x-2 ${
                      idx === stepIndex
                        ? "text-sky-300 font-bold animate-pulse"
                        : idx < stepIndex
                        ? "text-emerald-400"
                        : "text-slate-600"
                    }`}
                  >
                    <span>{idx < stepIndex ? "✓" : idx === stepIndex ? "➔" : "○"}</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Results Section */
        <div className="space-y-6">
          {/* Comparison Cards: Original vs Simplified vs Vernacular */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Original Text */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex justify-between items-center text-xs font-bold text-slate-500">
                <span>1. RAW TEXTBOOK CONTENT</span>
                <span className="bg-slate-100 px-2 py-0.5 rounded text-[10px]">
                  OCR Conf: {Math.round(lesson.ocr_confidence * 100)}%
                </span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-700 font-serif leading-relaxed h-44 overflow-y-auto whitespace-pre-line border border-slate-100">
                {lesson.source_content}
              </div>
            </div>

            {/* Simplified Explanation */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex justify-between items-center text-xs font-bold text-sky-700">
                <span>2. GRADE 3 SIMPLIFICATION</span>
                <span className="bg-sky-100 text-sky-800 px-2 py-0.5 rounded text-[10px]">
                  Age 7-9 Adapted
                </span>
              </div>
              <div className="p-3 bg-sky-50/50 rounded-xl text-xs text-slate-800 leading-relaxed h-44 overflow-y-auto border border-sky-100 space-y-2">
                <p className="font-semibold text-sky-950">{lesson.simplified_content}</p>
                <div className="text-[11px] text-sky-800 bg-white p-2 rounded-lg border border-sky-200">
                  <strong>स्थानीय संदर्भ (Local Analogy):</strong> {lesson.local_example}
                </div>
              </div>
            </div>

            {/* Translated Mother Tongue Explanation */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex justify-between items-center text-xs font-bold text-emerald-700">
                <span>3. VERNACULAR TRANSLATION</span>
                <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded text-[10px]">
                  {lesson.target_language}
                </span>
              </div>
              <div className="p-3 bg-emerald-50/50 rounded-xl text-xs text-slate-800 leading-relaxed h-44 overflow-y-auto border border-emerald-100 space-y-2">
                <p className="font-bold text-emerald-950">{lesson.translated_content}</p>
                <div className="text-[11px] text-emerald-800 bg-white p-2 rounded-lg border border-emerald-200">
                  {lesson.local_example}
                </div>
              </div>
            </div>
          </div>

          {/* Audio Narration Component */}
          <AudioPlayer
            textToSpeak={lesson.audio_script || lesson.translated_content}
            language={lesson.target_language}
            onLanguageChange={async (newLang) => {
              setTargetLanguage(newLang);
              const translated = await api.uploadTextbook(null, newLang);
              setLesson(translated);
            }}
          />

          {/* Generated Diagnostic Quiz Questions */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-extrabold text-slate-900 text-sm">
                  Generated 5-Question Diagnostic Quiz
                </h3>
                <p className="text-xs text-slate-500">
                  Targeted questions across beginner, guided, standard, and misconception check tiers.
                </p>
              </div>
              <span className="text-xs font-bold text-purple-700 bg-purple-100 px-2.5 py-1 rounded-full">
                5 Questions
              </span>
            </div>

            <div className="space-y-3">
              {lesson.quiz_questions.map((q, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-white hover:border-slate-300 transition space-y-2"
                >
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span className="text-slate-700">Question {idx + 1}</span>
                    <span className="bg-slate-200 text-slate-700 px-2 py-0.5 rounded text-[10px] uppercase font-mono">
                      {q.difficulty}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-slate-900">{q.question_text}</p>
                  {q.options && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {q.options.map((opt, oIdx) => (
                        <span
                          key={oIdx}
                          className={`text-xs px-2.5 py-1 rounded-lg border font-medium ${
                            opt === q.expected_answer
                              ? "bg-emerald-100 text-emerald-800 border-emerald-300 font-bold"
                              : "bg-white text-slate-700 border-slate-200"
                          }`}
                        >
                          {opt}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
