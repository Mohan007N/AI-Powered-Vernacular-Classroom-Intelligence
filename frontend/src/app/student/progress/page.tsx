"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { 
  Award, 
  TrendingUp, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Star
} from "lucide-react";
import { api, StudentProfile } from "@/lib/api";

export default function StudentProgressPage() {
  const [profile, setProfile] = useState<StudentProfile | null>(null);

  useEffect(() => {
    api.getStudentProfile("stud_1").then(setProfile);
  }, []);

  if (!profile) {
    return <div className="p-8 text-center text-slate-400">Loading progress card...</div>;
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm text-center space-y-1">
        <div className="inline-flex items-center space-x-1 bg-amber-100 text-amber-900 text-xs font-bold px-3 py-1 rounded-full">
          <Star className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
          <span>निपुण भारत विद्यार्थी प्रगति पत्रक</span>
        </div>
        <h2 className="text-xl font-black text-slate-900">राहुल का ज्ञान प्रगति कार्ड</h2>
        <p className="text-xs text-slate-500 font-medium">Class 3-A • NIPUN Bharat Stage</p>
      </div>

      {/* Big Mastery Jump Achievement */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white p-6 rounded-2xl shadow-md space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full">
            Today's Breakthrough
          </span>
          <Award className="w-7 h-7 text-amber-300" />
        </div>

        <h3 className="font-black text-lg sm:text-xl">
          Multiplication & Division Mastery Jump!
        </h3>
        <p className="text-xs text-emerald-100 font-medium">
          You mastered equal grouping with mango baskets. Your score improved from <strong>43% to 68%</strong>!
        </p>

        <div className="bg-white/10 backdrop-blur p-3 rounded-xl border border-white/20 flex items-center justify-between text-xs font-bold">
          <span>Previous: 43%</span>
          <span className="text-amber-300 text-sm font-black">+25% Growth 🚀</span>
          <span>Current: 68%</span>
        </div>
      </div>

      {/* Badges Collection */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
        <h4 className="font-extrabold text-slate-900 text-sm">
          अर्जित पदक (Earned Badges)
        </h4>

        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 space-y-1">
            <span className="text-2xl">🥇</span>
            <div className="text-[11px] font-bold text-slate-800">जोड़ मास्टर</div>
            <div className="text-[10px] text-amber-700 font-bold">91% Mastery</div>
          </div>

          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 space-y-1">
            <span className="text-2xl">🥭</span>
            <div className="text-[11px] font-bold text-slate-800">टोकरी समूह विजेता</div>
            <div className="text-[10px] text-emerald-700 font-bold">Equal Grouping</div>
          </div>

          <div className="p-3 bg-purple-50 rounded-xl border border-purple-200 space-y-1">
            <span className="text-2xl">🎤</span>
            <div className="text-[11px] font-bold text-slate-800">मातृभाषा वक्ता</div>
            <div className="text-[10px] text-purple-700 font-bold">Voice Explorer</div>
          </div>
        </div>
      </div>

      {/* Quick Action to Continue */}
      <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <Link
          href="/student/dashboard"
          className="text-xs font-bold text-slate-600 hover:text-slate-900"
        >
          मुख्य पृष्ठ (Home)
        </Link>

        <Link
          href="/student/practice"
          className="px-4 py-2 rounded-xl bg-sky-700 hover:bg-sky-800 text-white font-bold text-xs shadow flex items-center space-x-1"
        >
          <span>अगला अभ्यास शुरू करें</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
