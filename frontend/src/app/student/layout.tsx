import React from "react";
import Link from "next/link";
import { GraduationCap, Volume2, HelpCircle, Sparkles, Award } from "lucide-react";

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-2xl mx-auto px-4 py-4 space-y-5">
      {/* Student Top Bar */}
      <div className="bg-gradient-to-r from-emerald-700 to-teal-800 text-white rounded-2xl p-4 shadow-sm flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center text-2xl shadow">
            👦
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-base">Rahul Kumar (राहुल)</span>
              <span className="text-[10px] bg-emerald-950/60 px-2 py-0.5 rounded-full font-bold">
                Class 3-A
              </span>
            </div>
            <div className="text-xs text-emerald-200 font-medium">
              मातृभाषा: हिन्दी (Hindi) • प्राथमिक गणित
            </div>
          </div>
        </div>

        <div className="text-right">
          <div className="text-[10px] text-emerald-200 font-bold uppercase">Mastery Level</div>
          <div className="text-lg font-black text-amber-300">⭐⭐⭐</div>
        </div>
      </div>

      {children}
    </div>
  );
}
