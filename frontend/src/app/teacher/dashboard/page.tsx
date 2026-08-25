"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { 
  Users, 
  BarChart3, 
  AlertTriangle, 
  Sparkles, 
  ArrowRight, 
  BookOpen, 
  FileText, 
  Award,
  ChevronRight,
  TrendingUp
} from "lucide-react";
import { api, ClassroomInsights } from "@/lib/api";
import MisconceptionDonut from "@/components/charts/MisconceptionDonut";
import ConceptHeatmap from "@/components/charts/ConceptHeatmap";

export default function TeacherDashboard() {
  const [insights, setInsights] = useState<ClassroomInsights | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getClassroomInsights("class_3a").then((data) => {
      setInsights(data);
      setLoading(false);
    });
  }, []);

  if (loading || !insights) {
    return (
      <div className="p-12 text-center text-slate-500 animate-pulse font-medium">
        Loading Classroom Intelligence...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* High-Priority Diagnostic Alert Banner */}
      <div className="bg-gradient-to-r from-rose-50 via-orange-50 to-amber-50 border border-rose-200 rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start space-x-3.5">
          <div className="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center font-bold shrink-0 shadow">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="bg-rose-100 text-rose-800 text-[11px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wider">
                Common Misconception Alert
              </span>
              <span className="text-xs font-bold text-slate-600">12 / 40 Students Affected</span>
            </div>
            <h3 className="font-extrabold text-slate-900 text-base mt-1">
              "Treating multiplication as direct addition of operands (3 × 4 = 7)"
            </h3>
            <p className="text-xs text-slate-600 mt-0.5 font-medium">
              Recommended action: Conduct a 10-minute visual grouping intervention using mangoes/beads arrays.
            </p>
          </div>
        </div>

        <Link
          href="/teacher/class-insights"
          className="px-4 py-2.5 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold shadow transition flex items-center justify-center space-x-1.5 shrink-0"
        >
          <span>View Affected Students</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-slate-500">Enrolled Students</div>
            <div className="text-2xl font-black text-slate-900 mt-1">40</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Class 3-A (Rajkiya Vidyalaya)</div>
          </div>
          <div className="w-11 h-11 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-slate-500">Average Class Score</div>
            <div className="text-2xl font-black text-slate-900 mt-1">68.0%</div>
            <div className="text-[11px] text-emerald-600 font-bold mt-0.5">+4.5% vs Last Checkpoint</div>
          </div>
          <div className="w-11 h-11 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-slate-500">Active Learning Gaps</div>
            <div className="text-2xl font-black text-amber-600 mt-1">2 Concepts</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Division & Multiplication</div>
          </div>
          <div className="w-11 h-11 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-slate-500">Pending Remediation</div>
            <div className="text-2xl font-black text-purple-600 mt-1">1 Worksheet</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Ready for print & distribution</div>
          </div>
          <div className="w-11 h-11 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Analysis Section: Error Distribution & Concept Heatmap */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Error Clustering Chart */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3 lg:col-span-1">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-extrabold text-slate-900 text-sm">Classroom Error Clustering</h3>
              <p className="text-[11px] text-slate-500">Diagnostic distribution of 40 students</p>
            </div>
            <span className="text-[10px] bg-slate-100 text-slate-700 font-bold px-2 py-0.5 rounded">
              AI Categorized
            </span>
          </div>

          <MisconceptionDonut data={insights.error_type_distribution} />

          <div className="pt-2 border-t border-slate-100 text-center">
            <Link
              href="/teacher/class-insights"
              className="text-xs font-bold text-sky-700 hover:text-sky-800 inline-flex items-center space-x-1"
            >
              <span>Explore all error patterns</span>
              <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
        </div>

        {/* Concept Mastery Heatmap */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4 lg:col-span-2">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-extrabold text-slate-900 text-sm">Class 3 Mathematics Curriculum Heatmap</h3>
              <p className="text-[11px] text-slate-500">NIPUN Bharat competency tracking across 7 core concepts</p>
            </div>
            <span className="text-[10px] bg-emerald-50 text-emerald-800 font-bold px-2 py-0.5 rounded border border-emerald-200">
              Auto-Synced
            </span>
          </div>

          <ConceptHeatmap concepts={insights.concept_mastery} />
        </div>
      </div>

      {/* Quick Action Navigation Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <Link
          href="/teacher/textbook"
          className="p-4 rounded-xl bg-white border border-slate-200 hover:border-sky-300 hover:shadow-md transition group"
        >
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center group-hover:bg-sky-700 group-hover:text-white transition">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-900">1. Upload Textbook Page</h4>
              <p className="text-xs text-slate-500">Extract, simplify & translate into vernacular</p>
            </div>
          </div>
        </Link>

        <Link
          href="/teacher/assessment"
          className="p-4 rounded-xl bg-white border border-slate-200 hover:border-sky-300 hover:shadow-md transition group"
        >
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center group-hover:bg-sky-700 group-hover:text-white transition">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-900">2. Evaluate Answer Sheets</h4>
              <p className="text-xs text-slate-500">OCR student sheets with diagnostic confidence</p>
            </div>
          </div>
        </Link>

        <Link
          href="/teacher/worksheets"
          className="p-4 rounded-xl bg-white border border-slate-200 hover:border-sky-300 hover:shadow-md transition group"
        >
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center group-hover:bg-sky-700 group-hover:text-white transition">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-900">3. Print Remedial Sheets</h4>
              <p className="text-xs text-slate-500">Generate 4-tier customized worksheets</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
