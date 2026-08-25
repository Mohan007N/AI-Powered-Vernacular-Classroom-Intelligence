"use client";

import { useEffect, useState } from "react";
import { 
  Users, 
  User, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight, 
  TrendingUp,
  Volume2,
  BookOpen
} from "lucide-react";
import { api, StudentProfile } from "@/lib/api";

export default function StudentsRosterPage() {
  const [students, setStudents] = useState<any[]>([]);
  const [selectedStudentId, setSelectedStudentId] = useState("stud_1");
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.listStudents().then((data) => {
      setStudents(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (selectedStudentId) {
      api.getStudentProfile(selectedStudentId).then((prof) => {
        setProfile(prof);
      });
    }
  }, [selectedStudentId]);

  if (loading) {
    return <div className="p-12 text-center text-slate-500 animate-pulse">Loading Students Roster...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Student Knowledge Profiles</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Continuous Bayesian diagnostic mastery profiles across Class 3-A students.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Student List Sidebar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3 lg:col-span-1 max-h-[600px] overflow-y-auto">
          <h3 className="font-extrabold text-slate-900 text-sm px-2">
            Class 3-A Roster ({students.length} Students)
          </h3>

          <div className="space-y-1.5">
            {students.map((stud) => (
              <div
                key={stud.id}
                onClick={() => setSelectedStudentId(stud.id)}
                className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                  selectedStudentId === stud.id
                    ? "bg-sky-50 border-sky-300 ring-2 ring-sky-200"
                    : "bg-slate-50/50 border-slate-200 hover:bg-slate-100"
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <span className="text-xl">{stud.avatar || "👦"}</span>
                  <div>
                    <div className="font-bold text-xs text-slate-900">{stud.name}</div>
                    <div className="text-[10px] text-slate-500 font-medium">
                      Roll {stud.roll_number} • {stud.preferred_language}
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <span
                    className={`text-[10px] font-extrabold px-2 py-0.5 rounded ${
                      stud.learning_level === "Proficient"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {stud.learning_level}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Student Diagnostic Profile */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6 lg:col-span-2">
          {profile ? (
            <>
              {/* Profile Card Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div className="flex items-center space-x-3.5">
                  <div className="w-14 h-14 rounded-2xl bg-sky-100 flex items-center justify-center text-3xl shadow-sm">
                    {profile.avatar}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="font-black text-slate-900 text-lg">{profile.name}</h3>
                      <span className="text-xs bg-slate-100 text-slate-700 font-bold px-2.5 py-0.5 rounded">
                        Roll #{profile.roll_number}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 font-medium mt-0.5">
                      Class 3-A • Mother Tongue: <strong>{profile.preferred_language}</strong>
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <div className="bg-amber-50 border border-amber-200 text-amber-900 px-3 py-1.5 rounded-xl text-xs font-bold">
                    Focus Gap: {profile.current_focus?.toUpperCase()}
                  </div>
                </div>
              </div>

              {/* Recent Improvement Highlight */}
              {profile.recent_improvement && (
                <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 p-4 rounded-xl flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <TrendingUp className="w-5 h-5 text-emerald-600 shrink-0" />
                    <div>
                      <div className="text-xs font-extrabold text-emerald-950">
                        Recent Learning Trajectory Jump
                      </div>
                      <div className="text-xs text-emerald-800 font-semibold">
                        {profile.recent_improvement.label}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-black text-emerald-700 bg-white px-2.5 py-1 rounded-lg border border-emerald-300">
                    +25% Jump
                  </span>
                </div>
              )}

              {/* Concept Mastery Breakdown */}
              <div className="space-y-3">
                <h4 className="font-extrabold text-slate-900 text-sm">
                  Class 3 Mathematics Concept Mastery Breakdown
                </h4>

                <div className="space-y-2.5">
                  {Object.entries(profile.mastery).map(([concept, score]) => (
                    <div key={concept} className="space-y-1">
                      <div className="flex justify-between items-center text-xs font-semibold">
                        <span className="capitalize text-slate-700 font-bold">
                          {concept.replace("_", " ")}
                        </span>
                        <span
                          className={`font-black ${
                            score >= 80
                              ? "text-emerald-700"
                              : score >= 60
                              ? "text-sky-700"
                              : "text-rose-600"
                          }`}
                        >
                          {Math.round(score)}%
                        </span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                        <div
                          className={`h-2 rounded-full transition-all duration-500 ${
                            score >= 80
                              ? "bg-emerald-500"
                              : score >= 60
                              ? "bg-sky-500"
                              : "bg-rose-500"
                          }`}
                          style={{ width: `${score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Detected Misconceptions */}
              {profile.detected_misconceptions.length > 0 && (
                <div className="bg-rose-50 border border-rose-200 p-4 rounded-xl space-y-2">
                  <div className="flex items-center space-x-2 text-rose-900 font-bold text-xs">
                    <AlertTriangle className="w-4 h-4 text-rose-600" />
                    <span>Active Diagnosed Misconceptions</span>
                  </div>
                  <ul className="list-disc list-inside text-xs text-rose-800 space-y-1 font-medium">
                    {profile.detected_misconceptions.map((m, idx) => (
                      <li key={idx}>{m}</li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          ) : (
            <div className="p-8 text-center text-slate-400">Select a student from the roster.</div>
          )}
        </div>
      </div>
    </div>
  );
}
