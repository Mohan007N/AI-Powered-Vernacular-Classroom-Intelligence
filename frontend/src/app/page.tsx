"use client";

import Link from "next/link";
import { 
  GraduationCap, 
  BarChart3, 
  Sparkles, 
  CheckCircle, 
  ArrowRight, 
  Volume2, 
  ShieldCheck, 
  Languages,
  BookOpen,
  HelpCircle,
  Award
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-4 max-w-3xl mx-auto pt-4">
        <div className="inline-flex items-center space-x-2 bg-sky-50 text-sky-800 px-3 py-1 rounded-full text-xs font-bold border border-sky-200">
          <Sparkles className="w-3.5 h-3.5 text-sky-600" />
          <span>SIH26042 • NIPUN Bharat Foundation Stage</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
          Don't just grade the answer. <br />
          <span className="bg-gradient-to-r from-sky-700 via-blue-600 to-emerald-600 bg-clip-text text-transparent">
            Understand the learner.
          </span>
        </h1>

        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          <strong>KAKSHA AI</strong> is a closed-loop vernacular classroom intelligence platform designed for primary school teachers, students, and parents in rural and tribal India.
        </p>

        {/* Demo Portals Call to Action */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Link
            href="/teacher/dashboard"
            className="px-6 py-3 rounded-xl bg-sky-700 hover:bg-sky-800 text-white font-bold text-sm shadow-md hover:shadow-lg transition flex items-center space-x-2"
          >
            <BarChart3 className="w-4 h-4" />
            <span>Launch Teacher Portal (Class 3-A)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/student/dashboard"
            className="px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm shadow-md hover:shadow-lg transition flex items-center space-x-2"
          >
            <GraduationCap className="w-4 h-4" />
            <span>Launch Student Portal (Rahul)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Core Innovation Comparison: Normal System vs KAKSHA */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <h3 className="text-center font-extrabold text-slate-900 text-lg mb-6">
          The Core Innovation: Closing the Pedagogical Loop
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Traditional Way */}
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center space-x-2 text-rose-700 font-bold text-sm">
              <div className="w-6 h-6 rounded-full bg-rose-100 flex items-center justify-center text-xs">✕</div>
              <span>Traditional Grading (Marks Only)</span>
            </div>
            <p className="text-xs text-slate-500">
              Labels an incorrect answer as "Wrong" with zero insight into why the child thought that way.
            </p>
            <div className="bg-white p-3 rounded-lg border border-slate-200 text-xs font-mono text-slate-700 space-y-1">
              <div>Question: 3 × 4 = ?</div>
              <div>Student Answer: "7"</div>
              <div className="text-rose-600 font-bold">Grade: 0 / 1 (Wrong) ➔ Fails silently</div>
            </div>
          </div>

          {/* KAKSHA Way */}
          <div className="p-5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-3">
            <div className="flex items-center space-x-2 text-emerald-800 font-bold text-sm">
              <div className="w-6 h-6 rounded-full bg-emerald-200 flex items-center justify-center text-xs">✓</div>
              <span>KAKSHA Closed-Loop Intelligence</span>
            </div>
            <p className="text-xs text-emerald-900 font-medium">
              Diagnoses the underlying thought pattern, clusters class gaps, and prescribes vernacular remediation.
            </p>
            <div className="bg-white p-3 rounded-lg border border-emerald-200 text-xs font-mono text-slate-700 space-y-1">
              <div>Diagnosis: <span className="text-orange-700 font-bold">Operand Addition Misconception (3+4=7)</span></div>
              <div>Class Impact: <span className="font-bold text-sky-700">12 / 40 students affected</span></div>
              <div className="text-emerald-700 font-bold">Action: Visual Mangoes Analogy + Adaptive Practice (43% ➔ 68%)</div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Showcase Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-xl bg-white border border-slate-200 shadow-sm space-y-2">
          <div className="w-10 h-10 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center">
            <BookOpen className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-sm text-slate-900">Textbook OCR & Simplification</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Upload any textbook page. AI extracts core concepts and creates Grade 3 child-friendly local stories.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-white border border-slate-200 shadow-sm space-y-2">
          <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
            <Languages className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-sm text-slate-900">Multi-Dialect Vernacular AI</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Instant pedagogy translation into Hindi, Tamil, Telugu, Bengali, Odia, Mundari, and Santhali.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-white border border-slate-200 shadow-sm space-y-2">
          <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
            <Volume2 className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-sm text-slate-900">Voice "Ask Kaksha"</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Students ask doubts with voice in their mother tongue and receive visual animated explanations.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-white border border-slate-200 shadow-sm space-y-2">
          <div className="w-10 h-10 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-sm text-slate-900">Remedial Worksheets</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            1-click generation of 4-tier differentiated printable worksheets targeted to student error clusters.
          </p>
        </div>
      </div>
    </div>
  );
}
