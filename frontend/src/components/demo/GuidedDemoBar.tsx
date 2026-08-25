"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { 
  Play, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  Sparkles, 
  RotateCcw,
  Zap
} from "lucide-react";

interface DemoStep {
  step: number;
  title: string;
  narrative: string;
  route: string;
  badge: string;
}

const DEMO_STEPS: DemoStep[] = [
  {
    step: 1,
    title: "1. Teacher Dashboard",
    narrative: "Observe Class 3-A overview: Average score 68%, and alert '12/40 students share a multiplication misconception'.",
    route: "/teacher/dashboard",
    badge: "Class Insights"
  },
  {
    step: 2,
    title: "2. Error Clustering",
    narrative: "Click 'Multiplication Operand Addition' to inspect the 12 affected students (Rahul, Sunita, Karan) and recommended interventions.",
    route: "/teacher/class-insights",
    badge: "Misconception Diagnosis"
  },
  {
    step: 3,
    title: "3. Student Profile (Rahul)",
    narrative: "Inspect Rahul's diagnostic profile: Division mastery 43%, Multiplication 48%, with detected equal-grouping errors.",
    route: "/teacher/students",
    badge: "Learner Knowledge Graph"
  },
  {
    step: 4,
    title: "4. Textbook AI Upload",
    narrative: "Upload NCERT/State textbook page. AI extracts content, simplifies to Grade 3 level, and translates to vernacular.",
    route: "/teacher/textbook",
    badge: "Vernacular Pedagogy"
  },
  {
    step: 5,
    title: "5. Student Vernacular Lesson",
    narrative: "Student portal: Rahul listens to the audio lesson in mother tongue with animated mangoes in baskets analogy.",
    route: "/student/lesson",
    badge: "Mother Tongue Audio"
  },
  {
    step: 6,
    title: "6. Ask Kaksha (Voice Doubt)",
    narrative: "Rahul clicks mic: 'Why does 3 × 4 = 12?' AI responds with visual grouping explanation and spoken voice.",
    route: "/student/ask",
    badge: "Voice AI Tutor"
  },
  {
    step: 7,
    title: "7. Adaptive Practice & Reassessment",
    narrative: "Rahul answers the practice question (4 × 5 = 20). AI reassesses and boosts mastery from 43% → 68%!",
    route: "/student/practice",
    badge: "Instant Reassessment"
  },
  {
    step: 8,
    title: "8. Remedial Worksheet Generator",
    narrative: "Teacher generates a targeted, 4-tier differentiated remedial worksheet with printable preview & PDF export.",
    route: "/teacher/worksheets",
    badge: "Remedial Intervention"
  }
];

export default function GuidedDemoBar() {
  const router = useRouter();
  const pathname = usePathname();
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(true);

  const currentStep = DEMO_STEPS[currentStepIndex];

  const goToStep = (index: number) => {
    if (index >= 0 && index < DEMO_STEPS.length) {
      setCurrentStepIndex(index);
      router.push(DEMO_STEPS[index].route);
    }
  };

  return (
    <div className="fixed bottom-3 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-4xl px-4 no-print">
      <div className="bg-slate-900/95 backdrop-blur text-white rounded-2xl shadow-2xl border border-slate-700/80 p-3 sm:p-4 transition-all">
        <div className="flex items-center justify-between">
          {/* Header & Step Indicator */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-black text-sm shadow">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
                  Hackathon Judge Tour (2-3 Min Flow)
                </span>
                <span className="bg-slate-800 text-slate-300 text-[10px] px-2 py-0.5 rounded-full font-mono">
                  Step {currentStepIndex + 1} of {DEMO_STEPS.length}
                </span>
              </div>
              <h4 className="font-bold text-sm sm:text-base text-slate-100 flex items-center gap-2">
                {currentStep.title}
                <span className="text-xs font-normal text-sky-300 bg-sky-950/80 border border-sky-800 px-2 py-0.5 rounded">
                  {currentStep.badge}
                </span>
              </h4>
            </div>
          </div>

          {/* Quick Step Buttons */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => goToStep(currentStepIndex - 1)}
              disabled={currentStepIndex === 0}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:hover:bg-slate-800 text-slate-200 transition"
              title="Previous Step"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              onClick={() => goToStep(currentStepIndex + 1)}
              disabled={currentStepIndex === DEMO_STEPS.length - 1}
              className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white font-bold text-xs flex items-center space-x-1.5 shadow transition disabled:opacity-40"
            >
              <span>Next Step</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-xs text-slate-400 hover:text-white px-2 py-1"
            >
              {isExpanded ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        {/* Narrative Box */}
        {isExpanded && (
          <div className="mt-2.5 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-300">
            <p className="line-clamp-2">
              <strong className="text-white">Presenter Guide:</strong> {currentStep.narrative}
            </p>
            <div className="flex space-x-1 ml-4 shrink-0">
              {DEMO_STEPS.map((s, idx) => (
                <button
                  key={s.step}
                  onClick={() => goToStep(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx === currentStepIndex
                      ? "w-5 bg-orange-400"
                      : idx < currentStepIndex
                      ? "bg-emerald-500"
                      : "bg-slate-700"
                  }`}
                  title={s.title}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
