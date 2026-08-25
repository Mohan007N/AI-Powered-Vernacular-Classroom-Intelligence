"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { 
  Volume2, 
  HelpCircle, 
  Sparkles, 
  TrendingUp, 
  ArrowRight, 
  Award,
  BookOpen,
  CheckCircle2,
  AlertTriangle
} from "lucide-react";
import { api, StudentProfile } from "@/lib/api";

export default function StudentDashboard() {
  const [profile, setProfile] = useState<StudentProfile | null>(null);

  useEffect(() => {
    api.getStudentProfile("stud_1").then(setProfile);
  }, []);

  if (!profile) {
    return <div className="p-8 text-center text-slate-400 animate-pulse">Loading Your Kaksha...</div>;
  }

  return (
    <div className="space-y-5">
      {/* Current Focus Highlight Card */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-5 shadow-sm space-y-3">
        <div className="flex justify-between items-start">
          <div className="flex items-center space-x-2">
            <span className="text-xl">🎯</span>
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-800 bg-amber-200/70 px-2 py-0.5 rounded">
                Your Current Learning Focus
              </span>
              <h3 className="font-black text-slate-900 text-base mt-0.5">
                गुणा और भाग (Multiplication & Division)
              </h3>
            </div>
          </div>
          <span className="text-xs font-black text-amber-700 bg-white px-2.5 py-1 rounded-lg border border-amber-200">
            43% Mastery
          </span>
        </div>

        <p className="text-xs text-amber-900 font-medium leading-relaxed bg-white/70 p-3 rounded-xl border border-amber-200">
          💡 <strong>आज का लक्ष्य:</strong> याद रखें कि 3 × 4 का मतलब है 4 को 3 बार जोड़ना (4+4+4=12), सीधा जोड़ना नहीं!
        </p>

        <div className="flex items-center justify-between pt-1">
          <span className="text-xs font-bold text-slate-600">आज की गतिविधि: ३ छोटे अभ्यास प्रश्न</span>
          <Link
            href="/student/practice"
            className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow transition flex items-center space-x-1"
          >
            <span>Start Practice</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* 3 Main Action Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* 1. Listen Lesson */}
        <Link
          href="/student/lesson"
          className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-sky-300 hover:shadow-md transition group space-y-2"
        >
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center group-hover:scale-110 transition">
              <Volume2 className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-slate-900">पाठ सुनें (Listen Lesson)</h4>
              <p className="text-[11px] text-slate-500 font-medium">आमों और टोकरियों की कहानी</p>
            </div>
          </div>
        </Link>

        {/* 2. Ask Kaksha */}
        <Link
          href="/student/ask"
          className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-md transition group space-y-2"
        >
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center group-hover:scale-110 transition">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-slate-900">कक्षा से पूछें (Ask Kaksha)</h4>
              <p className="text-[11px] text-slate-500 font-medium">माइक दबाकर सवाल पूछें 🎤</p>
            </div>
          </div>
        </Link>
      </div>

      {/* Concept Progress Stars */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
        <h4 className="font-extrabold text-slate-900 text-sm">
          आपकी गणित प्रगति (Your Mathematics Stars)
        </h4>

        <div className="space-y-2.5">
          {Object.entries(profile.mastery).slice(0, 4).map(([concept, score]) => (
            <div key={concept} className="space-y-1">
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="capitalize text-slate-700">{concept}</span>
                <span className={score >= 70 ? "text-emerald-600" : "text-amber-600"}>
                  {score >= 80 ? "⭐⭐⭐" : score >= 60 ? "⭐⭐" : "⭐"}{" "}
                  ({Math.round(score)}%)
                </span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <div
                  className={`h-2 rounded-full ${
                    score >= 70 ? "bg-emerald-500" : "bg-amber-500"
                  }`}
                  style={{ width: `${score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
