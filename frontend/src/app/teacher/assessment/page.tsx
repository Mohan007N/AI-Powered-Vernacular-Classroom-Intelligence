"use client";

import { useState } from "react";
import { 
  FileText, 
  Upload, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  Check, 
  X, 
  ShieldAlert, 
  Edit3,
  User
} from "lucide-react";
import { api } from "@/lib/api";

export default function AssessmentReviewPage() {
  const [isUploading, setIsUploading] = useState(false);
  const [assessmentData, setAssessmentData] = useState<any | null>(null);
  const [activeStudentId, setActiveStudentId] = useState("stud_1");
  const [overrideScores, setOverrideScores] = useState<Record<string, number>>({});

  const handleEvaluate = async () => {
    setIsUploading(true);
    try {
      const data = await api.uploadAnswerSheet(activeStudentId);
      setAssessmentData(data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsUploading(false);
    }
  };

  const handleOverride = (ansId: string, newScore: number) => {
    setOverrideScores((prev) => ({ ...prev, [ansId]: newScore }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Handwritten Answer Sheet Evaluation</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            OCR handwriting extraction with confidence estimation, misconception classification, and human-in-the-loop teacher review.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <select
            value={activeStudentId}
            onChange={(e) => setActiveStudentId(e.target.value)}
            className="border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold bg-white text-slate-800"
          >
            <option value="stud_1">Rahul Kumar (Roll 1)</option>
            <option value="stud_4">Sunita Murmu (Roll 4)</option>
            <option value="stud_5">Birsa Munda (Roll 14)</option>
          </select>

          <button
            onClick={handleEvaluate}
            disabled={isUploading}
            className="px-4 py-2 rounded-xl bg-sky-700 hover:bg-sky-800 text-white font-bold text-xs shadow transition flex items-center space-x-1.5 disabled:opacity-50"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isUploading ? "Evaluating Sheet..." : "Upload & Diagnose"}</span>
          </button>
        </div>
      </div>

      {/* Main Results or Empty State */}
      {!assessmentData ? (
        <div className="bg-white p-10 rounded-2xl border border-slate-200 text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-sky-50 text-sky-700 flex items-center justify-center mx-auto">
            <FileText className="w-7 h-7" />
          </div>
          <h3 className="font-extrabold text-slate-900 text-base">
            No Student Answer Sheet Loaded Yet
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Click <strong>"Upload & Diagnose"</strong> above to load and evaluate Rahul Kumar's Class 3 Math checkpoint sheet.
          </p>
          <button
            onClick={handleEvaluate}
            className="px-5 py-2.5 rounded-xl bg-sky-700 hover:bg-sky-800 text-white font-bold text-xs shadow"
          >
            Evaluate Rahul Kumar's Answer Sheet (Demo)
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Assessment Summary Card */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-2xl">
                👦
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="font-extrabold text-slate-900 text-base">Rahul Kumar (Roll 1)</h3>
                  <span className="text-[11px] bg-slate-100 text-slate-700 font-bold px-2 py-0.5 rounded">
                    Class 3-A
                  </span>
                </div>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  Assessment: Multiplication & Division Checkpoint
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-xs text-slate-400 font-medium">Diagnostic Score</div>
                <div className="text-xl font-black text-amber-600">
                  {assessmentData.obtained_marks} / {assessmentData.total_marks} ({assessmentData.percentage}%)
                </div>
              </div>
            </div>
          </div>

          {/* Diagnostic Question-by-Question Review */}
          <div className="space-y-4">
            <h3 className="font-extrabold text-slate-900 text-base">
              Question-by-Question Misconception Diagnosis
            </h3>

            {assessmentData.answers.map((ans: any, idx: number) => {
              const currentScore = overrideScores[ans.id] !== undefined ? overrideScores[ans.id] : ans.score;
              const isCorrect = currentScore >= 1.0;

              return (
                <div
                  key={ans.id}
                  className={`p-5 rounded-2xl border transition-all ${
                    isCorrect
                      ? "bg-emerald-50/40 border-emerald-200"
                      : "bg-white border-slate-200 shadow-sm"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-mono text-xs font-bold text-slate-500">Q{idx + 1}.</span>
                        <span className="font-extrabold text-sm text-slate-900">{ans.question_text}</span>
                        <span className="text-xs font-bold text-slate-400 font-mono">
                          (Expected: {ans.expected_answer})
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        OCR Conf: {Math.round(ans.confidence * 100)}%
                      </span>

                      {/* Error Type Badge */}
                      <span
                        className={`text-xs font-extrabold px-2.5 py-0.5 rounded uppercase tracking-wider ${
                          ans.error_type === "correct"
                            ? "bg-emerald-100 text-emerald-800"
                            : ans.error_type === "conceptual"
                            ? "bg-rose-100 text-rose-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {ans.error_type}
                      </span>
                    </div>
                  </div>

                  {/* Student Raw Answer vs Diagnosis */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 my-3">
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                      <div className="text-[11px] font-bold text-slate-500">Student Handwritten Text</div>
                      <div className="font-mono font-black text-base text-slate-800 mt-1">
                        "{ans.raw_text}"
                      </div>
                    </div>

                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 md:col-span-2 space-y-1">
                      <div className="text-[11px] font-bold text-slate-500">AI Diagnostic Reasoning</div>
                      <p className="text-xs text-slate-700 font-medium leading-relaxed">
                        {ans.reasoning_summary}
                      </p>
                      {ans.misconception_name && (
                        <div className="text-xs font-bold text-rose-700 mt-1">
                          ⚠️ Misconception: {ans.misconception_name}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Teacher Override Controls */}
                  <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <div className="text-slate-500 font-medium">
                      {ans.recommended_intervention && (
                        <span>
                          <strong>Intervention:</strong> {ans.recommended_intervention}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center space-x-2 shrink-0">
                      <span className="font-bold text-slate-700">Teacher Override:</span>
                      <button
                        onClick={() => handleOverride(ans.id, 0.0)}
                        className={`px-2.5 py-1 rounded-lg border text-xs font-bold flex items-center space-x-1 ${
                          currentScore === 0.0
                            ? "bg-rose-600 text-white border-rose-600"
                            : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                        }`}
                      >
                        <X className="w-3 h-3" />
                        <span>0 Marks</span>
                      </button>
                      <button
                        onClick={() => handleOverride(ans.id, 1.0)}
                        className={`px-2.5 py-1 rounded-lg border text-xs font-bold flex items-center space-x-1 ${
                          currentScore === 1.0
                            ? "bg-emerald-600 text-white border-emerald-600"
                            : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                        }`}
                      >
                        <Check className="w-3 h-3" />
                        <span>1 Mark</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
