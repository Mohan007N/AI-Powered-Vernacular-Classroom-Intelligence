import React from "react";

export default function TeacherLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Teacher Context Banner */}
      <div className="bg-gradient-to-r from-sky-800 to-blue-900 text-white rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="bg-sky-700/80 text-sky-200 text-xs font-bold px-2.5 py-0.5 rounded-full border border-sky-600">
              Primary Teacher Portal
            </span>
            <span className="text-xs text-sky-300">Class 3-A • Mathematics</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black mt-1">
            Rajkiya Prathamik Vidyalaya — Dashboard
          </h2>
          <p className="text-xs text-sky-200 mt-0.5">
            Teacher: Smt. Ananya Sharma • 40 Students Enrolled
          </p>
        </div>

        <div className="flex items-center space-x-3 text-xs">
          <div className="bg-sky-950/60 p-2.5 rounded-xl border border-sky-700 text-center">
            <div className="text-slate-400 font-medium">Class Avg</div>
            <div className="text-lg font-black text-emerald-400">68%</div>
          </div>
          <div className="bg-sky-950/60 p-2.5 rounded-xl border border-sky-700 text-center">
            <div className="text-slate-400 font-medium">Top Gap</div>
            <div className="text-lg font-black text-amber-400">Division (48%)</div>
          </div>
        </div>
      </div>

      {children}
    </div>
  );
}
