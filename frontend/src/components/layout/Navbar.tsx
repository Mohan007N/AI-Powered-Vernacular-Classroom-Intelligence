"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { 
  GraduationCap, 
  BookOpen, 
  BarChart3, 
  FileText, 
  Users, 
  Sparkles, 
  Volume2, 
  Wifi, 
  WifiOff, 
  HelpCircle,
  Award
} from "lucide-react";
import { offlineStorage } from "@/lib/offline-storage";

export default function Navbar() {
  const pathname = usePathname();
  const isTeacher = pathname.startsWith("/teacher");
  const isStudent = pathname.startsWith("/student");
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    setIsOffline(offlineStorage.isOfflineMode());
  }, []);

  const toggleOffline = () => {
    const next = !isOffline;
    setIsOffline(next);
    offlineStorage.setOfflineMode(next);
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      {/* Top Ministry Accent Bar */}
      <div className="h-1 bg-gradient-to-r from-orange-500 via-white to-emerald-600"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand Logo & Tagline */}
          <div className="flex items-center space-x-3">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-lg bg-sky-700 text-white flex items-center justify-center font-bold text-xl shadow-sm">
                क
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-extrabold text-xl tracking-tight text-slate-900">KAKSHA AI</span>
                  <span className="bg-orange-100 text-orange-800 text-[10px] font-bold px-2 py-0.5 rounded border border-orange-200 uppercase">
                    SIH26042 MVP
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 hidden sm:block font-medium">
                  "Don't just grade the answer. Understand the learner."
                </p>
              </div>
            </Link>
          </div>

          {/* Navigation Links based on Role */}
          <nav className="hidden md:flex items-center space-x-1">
            {isTeacher && (
              <>
                <Link
                  href="/teacher/dashboard"
                  className={`px-3 py-2 rounded-md text-sm font-semibold flex items-center space-x-1.5 transition ${
                    pathname === "/teacher/dashboard" ? "bg-sky-50 text-sky-700" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <BarChart3 className="w-4 h-4" />
                  <span>Dashboard</span>
                </Link>
                <Link
                  href="/teacher/class-insights"
                  className={`px-3 py-2 rounded-md text-sm font-semibold flex items-center space-x-1.5 transition ${
                    pathname === "/teacher/class-insights" ? "bg-sky-50 text-sky-700" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Users className="w-4 h-4" />
                  <span>Class Insights</span>
                </Link>
                <Link
                  href="/teacher/textbook"
                  className={`px-3 py-2 rounded-md text-sm font-semibold flex items-center space-x-1.5 transition ${
                    pathname === "/teacher/textbook" ? "bg-sky-50 text-sky-700" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Textbook AI</span>
                </Link>
                <Link
                  href="/teacher/assessment"
                  className={`px-3 py-2 rounded-md text-sm font-semibold flex items-center space-x-1.5 transition ${
                    pathname === "/teacher/assessment" ? "bg-sky-50 text-sky-700" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  <span>Assessments</span>
                </Link>
                <Link
                  href="/teacher/worksheets"
                  className={`px-3 py-2 rounded-md text-sm font-semibold flex items-center space-x-1.5 transition ${
                    pathname === "/teacher/worksheets" ? "bg-sky-50 text-sky-700" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Award className="w-4 h-4" />
                  <span>Remedial Sheets</span>
                </Link>
              </>
            )}

            {isStudent && (
              <>
                <Link
                  href="/student/dashboard"
                  className={`px-3 py-2 rounded-md text-sm font-semibold flex items-center space-x-1.5 transition ${
                    pathname === "/student/dashboard" ? "bg-emerald-50 text-emerald-700" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>Home</span>
                </Link>
                <Link
                  href="/student/lesson"
                  className={`px-3 py-2 rounded-md text-sm font-semibold flex items-center space-x-1.5 transition ${
                    pathname === "/student/lesson" ? "bg-emerald-50 text-emerald-700" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Listen Lesson</span>
                </Link>
                <Link
                  href="/student/ask"
                  className={`px-3 py-2 rounded-md text-sm font-semibold flex items-center space-x-1.5 transition ${
                    pathname === "/student/ask" ? "bg-emerald-50 text-emerald-700" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <HelpCircle className="w-4 h-4" />
                  <span>Ask Kaksha</span>
                </Link>
                <Link
                  href="/student/practice"
                  className={`px-3 py-2 rounded-md text-sm font-semibold flex items-center space-x-1.5 transition ${
                    pathname === "/student/practice" ? "bg-emerald-50 text-emerald-700" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Practice</span>
                </Link>
              </>
            )}
          </nav>

          {/* Right Action Tools: Role Switcher & Offline Toggle */}
          <div className="flex items-center space-x-3">
            {/* Offline Simulation Toggle */}
            <button
              onClick={toggleOffline}
              title="Toggle Offline-first simulation"
              className={`px-2.5 py-1.5 rounded-full text-xs font-semibold flex items-center space-x-1 border transition ${
                isOffline 
                  ? "bg-amber-100 text-amber-900 border-amber-300"
                  : "bg-emerald-50 text-emerald-800 border-emerald-300"
              }`}
            >
              {isOffline ? <WifiOff className="w-3.5 h-3.5" /> : <Wifi className="w-3.5 h-3.5 text-emerald-600" />}
              <span className="hidden sm:inline">{isOffline ? "OFFLINE (Cached)" : "ONLINE"}</span>
            </button>

            {/* Portal Switcher */}
            <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs font-bold">
              <Link
                href="/teacher/dashboard"
                className={`px-3 py-1.5 rounded-md transition ${
                  isTeacher ? "bg-sky-700 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Teacher
              </Link>
              <Link
                href="/student/dashboard"
                className={`px-3 py-1.5 rounded-md transition ${
                  isStudent ? "bg-emerald-700 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Student (Rahul)
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
