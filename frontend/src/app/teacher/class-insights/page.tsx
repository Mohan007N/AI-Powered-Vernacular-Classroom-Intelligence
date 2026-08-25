"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { 
  Users, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight, 
  Award, 
  HelpCircle,
  Lightbulb,
  ExternalLink
} from "lucide-react";
import { api, ClassroomInsights } from "@/lib/api";

export default function ClassInsightsPage() {
  const [insights, setInsights] = useState<ClassroomInsights | null>(null);
  const [selectedMiscIndex, setSelectedMiscIndex] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getClassroomInsights("class_3a").then((data) => {
      setInsights(data);
      setLoading(false);
    });
  }, []);

  if (loading || !insights) {
    return <div className="p-12 text-center text-slate-500 animate-pulse">Loading Class Insights...</div>;
  }

  const activeMisc = insights.top_misconceptions[selectedMiscIndex] || insights.top_misconceptions[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Classroom Error Clustering & Gaps</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            AI clusters individual student errors into shared conceptual misconceptions.
          </p>
        </div>

        <Link
          href="/teacher/worksheets"
          className="px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs flex items-center space-x-1.5 shadow transition self-start sm:self-auto"
        >
          <Award className="w-4 h-4" />
          <span>Generate Remedial Worksheets</span>
        </Link>
      </div>

      {/* Misconception Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {insights.top_misconceptions.map((misc, idx) => (
          <div
            key={misc.id}
            onClick={() => setSelectedMiscIndex(idx)}
            className={`p-5 rounded-2xl border transition-all cursor-pointer ${
              selectedMiscIndex === idx
                ? "bg-rose-50/80 border-rose-300 ring-2 ring-rose-200 shadow-sm"
                : "bg-white border-slate-200 hover:border-slate-300"
            }`}
          >
            <div className="flex justify-between items-start mb-2">
              <span className="text-[11px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wider bg-rose-100 text-rose-800">
                {misc.concept} • {misc.affected_students_count} Students
              </span>
              <span className="text-xs font-bold text-slate-400">#{idx + 1} Pattern</span>
            </div>

            <h4 className="font-extrabold text-slate-900 text-sm">{misc.name}</h4>

            <div className="mt-3 flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>Sample: <code className="text-rose-700 font-bold bg-rose-100/60 px-1 py-0.5 rounded">{misc.sample_answers[0]}</code></span>
              <span className="text-sky-700 font-bold">Click to inspect students ➔</span>
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Drilldown of Selected Misconception */}
      {activeMisc && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <div className="flex items-center space-x-2">
                <span className="bg-rose-100 text-rose-800 text-xs font-black px-2.5 py-0.5 rounded">
                  {activeMisc.concept} Misconception
                </span>
                <span className="text-xs font-bold text-slate-600">
                  {activeMisc.affected_students_count} of 40 students ({Math.round((activeMisc.affected_students_count / 40) * 100)}% of class)
                </span>
              </div>
              <h3 className="text-lg font-black text-slate-900 mt-1">{activeMisc.name}</h3>
            </div>

            <Link
              href="/teacher/worksheets"
              className="px-4 py-2 rounded-xl bg-sky-700 hover:bg-sky-800 text-white font-bold text-xs flex items-center space-x-1.5 shadow transition shrink-0"
            >
              <span>Create Intervention for Group</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Recommended Teaching Intervention Box */}
          <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl space-y-1">
            <div className="flex items-center space-x-2 text-amber-900 font-bold text-xs">
              <Lightbulb className="w-4 h-4 text-amber-600" />
              <span>Recommended Pedagogical Intervention (10 Minutes)</span>
            </div>
            <p className="text-xs text-amber-900 font-medium leading-relaxed">
              {activeMisc.recommended_intervention}
            </p>
          </div>

          {/* Affected Students Roster */}
          <div>
            <h4 className="font-extrabold text-slate-900 text-sm mb-3">
              Affected Students List ({activeMisc.affected_students.length} students detected)
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {activeMisc.affected_students.map((student) => (
                <Link
                  key={student.id}
                  href="/teacher/students"
                  className="p-3 rounded-xl border border-slate-200 hover:border-sky-300 hover:bg-sky-50/50 transition flex items-center justify-between group"
                >
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-xs">
                      {student.roll}
                    </div>
                    <div>
                      <div className="font-bold text-xs text-slate-900 group-hover:text-sky-800">
                        {student.name}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        Answered: <span className="font-mono text-rose-600 font-bold">"{student.answer}"</span>
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-700" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
