"use client";

import { useState } from "react";
import { 
  Award, 
  Printer, 
  Sparkles, 
  Download, 
  CheckCircle2, 
  FileText,
  Users
} from "lucide-react";
import { api } from "@/lib/api";

export default function WorksheetsPage() {
  const [studentTarget, setStudentTarget] = useState("stud_1");
  const [concept, setConcept] = useState("multiplication");
  const [targetLanguage, setTargetLanguage] = useState("Hindi");
  const [worksheet, setWorksheet] = useState<any | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const data = await api.generateWorksheet([studentTarget], concept, targetLanguage);
      setWorksheet(data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Differentiated Remedial Worksheets</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Auto-generate 4-tier customized worksheets (3 Easy, 2 Guided, 2 Standard, 1 Application) targeting diagnosed misconceptions.
          </p>
        </div>

        {worksheet && (
          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs flex items-center space-x-1.5 shadow transition self-start sm:self-auto"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save as PDF</span>
          </button>
        )}
      </div>

      {/* Generation Control Panel */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 no-print">
        <h3 className="font-extrabold text-slate-900 text-sm">Worksheet Configuration</h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-600">Target Student(s)</label>
            <select
              value={studentTarget}
              onChange={(e) => setStudentTarget(e.target.value)}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold bg-white text-slate-800"
            >
              <option value="stud_1">Rahul Kumar (Roll 1 — Division/Multiplication Gap)</option>
              <option value="cluster_12">All 12 Students with Operand Addition Misconception</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-600">Math Concept</label>
            <select
              value={concept}
              onChange={(e) => setConcept(e.target.value)}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold bg-white text-slate-800"
            >
              <option value="multiplication">Multiplication as Repeated Addition</option>
              <option value="division">Division as Fair Sharing</option>
              <option value="addition">Addition with Regrouping</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-600">Language</label>
            <select
              value={targetLanguage}
              onChange={(e) => setTargetLanguage(e.target.value)}
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold bg-white text-slate-800"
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
        </div>

        <div className="pt-2 flex justify-end">
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="px-6 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs shadow transition flex items-center space-x-2 disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            <span>{isGenerating ? "Generating Worksheet..." : "Generate Remedial Worksheet"}</span>
          </button>
        </div>
      </div>

      {/* Printable Worksheet Render */}
      {worksheet ? (
        <div id="printable-worksheet" className="bg-white p-8 rounded-2xl border border-slate-300 shadow-md space-y-6 text-slate-900 font-sans">
          {/* Header */}
          <div className="border-b-2 border-sky-700 pb-4">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-[11px] font-extrabold text-sky-800 uppercase tracking-wider">
                  निपुण भारत मिशन • NIPUN BHARAT FOUNDATION STAGE
                </span>
                <h1 className="text-xl font-black text-slate-900 mt-0.5">
                  कक्षा ३ (Class 3) - उपचारात्मक कार्यपत्रक (Remedial Worksheet)
                </h1>
              </div>
              <div className="text-right">
                <span className="font-extrabold text-sky-800 text-sm">KAKSHA AI</span>
                <div className="text-[10px] text-slate-500 font-mono">ID: {worksheet.worksheet_id}</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200 mt-3 text-xs">
              <div><strong>विद्यार्थी (Student):</strong> {worksheet.student_name}</div>
              <div><strong>कक्षा (Class):</strong> 3-A</div>
              <div><strong>संकल्पना (Concept):</strong> {worksheet.concept_name}</div>
            </div>
          </div>

          {/* Targeted Misconception Box */}
          <div className="bg-rose-50 border-l-4 border-rose-500 p-3.5 rounded-r-xl text-xs space-y-1">
            <div className="font-extrabold text-rose-900">
              ⚠️ लक्षित भ्रांति (Diagnosed Misconception): {worksheet.detected_misconception}
            </div>
            <div className="text-slate-700">
              <strong>शिक्षक निर्देश:</strong> छात्र को याद दिलाएँ कि गुणा (×) का अर्थ "समान समूहों को बार-बार जोड़ना" है।
            </div>
          </div>

          {/* Questions Sections */}
          <div className="space-y-5 text-xs sm:text-sm">
            {/* Easy Tier */}
            <div>
              <h4 className="font-bold text-sky-900 uppercase tracking-wide border-b border-sky-200 pb-1 mb-3">
                भाग १: दृश्य समूह पहचान (Tier 1: Visual Grouping — 3 प्रश्न)
              </h4>
              <div className="space-y-4 pl-2">
                {worksheet.questions.slice(0, 3).map((q: any, i: number) => (
                  <div key={i} className="space-y-1">
                    <p className="font-medium text-slate-900">{q.question}</p>
                    <div className="text-slate-400 font-mono pl-4">उत्तर: _________________________</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Guided Tier */}
            <div>
              <h4 className="font-bold text-sky-900 uppercase tracking-wide border-b border-sky-200 pb-1 mb-3">
                भाग २: बार-बार जोड़ना चरण (Tier 2: Guided Repeated Addition — 2 प्रश्न)
              </h4>
              <div className="space-y-4 pl-2">
                {worksheet.questions.slice(3, 5).map((q: any, i: number) => (
                  <div key={i} className="space-y-1">
                    <p className="font-medium text-slate-900">{q.question}</p>
                    <div className="text-slate-400 font-mono pl-4">चरणबद्ध हल: _________________________________</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Standard Tier */}
            <div>
              <h4 className="font-bold text-sky-900 uppercase tracking-wide border-b border-sky-200 pb-1 mb-3">
                भाग ३: मानक अभ्यास (Tier 3: Standard Practice — 2 प्रश्न)
              </h4>
              <div className="space-y-4 pl-2">
                {worksheet.questions.slice(5, 7).map((q: any, i: number) => (
                  <div key={i} className="space-y-1">
                    <p className="font-medium text-slate-900">{q.question}</p>
                    <div className="text-slate-400 font-mono pl-4">उत्तर: _________________________</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Application Tier */}
            <div>
              <h4 className="font-bold text-sky-900 uppercase tracking-wide border-b border-sky-200 pb-1 mb-3">
                भाग ४: दैनिक जीवन समस्या (Tier 4: Contextual Word Problem — 1 प्रश्न)
              </h4>
              <div className="space-y-2 pl-2">
                <p className="font-medium text-slate-900">{worksheet.questions[7]?.question}</p>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 font-mono text-xs text-slate-600 space-y-2 whitespace-pre-line">
                  {worksheet.questions[7]?.space_for_working}
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-slate-200 pt-3 text-center text-[10px] text-slate-500 font-medium">
            कक्षा एआई (KAKSHA AI) • निपुण भारत मिशन • उपचारात्मक शिक्षा एवं सतत समग्र मूल्यांकन (CCE)
          </div>
        </div>
      ) : (
        <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-purple-50 text-purple-700 flex items-center justify-center mx-auto">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="font-extrabold text-slate-900 text-sm">No Worksheet Generated Yet</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Click <strong>"Generate Remedial Worksheet"</strong> to build a 4-tier customized PDF printable sheet.
          </p>
        </div>
      )}
    </div>
  );
}
