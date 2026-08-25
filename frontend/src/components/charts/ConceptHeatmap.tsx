"use client";

import { AlertTriangle, CheckCircle2, TrendingDown, TrendingUp } from "lucide-react";

interface ConceptItem {
  concept: string;
  mastery: number;
  status: string;
}

interface HeatmapProps {
  concepts: ConceptItem[];
  onSelectConcept?: (concept: ConceptItem) => void;
}

export default function ConceptHeatmap({ concepts, onSelectConcept }: HeatmapProps) {
  const getStatusBg = (score: number) => {
    if (score >= 80) return "bg-emerald-50 border-emerald-200 text-emerald-900";
    if (score >= 65) return "bg-sky-50 border-sky-200 text-sky-900";
    if (score >= 50) return "bg-amber-50 border-amber-200 text-amber-900";
    return "bg-rose-50 border-rose-200 text-rose-900";
  };

  const getProgressColor = (score: number) => {
    if (score >= 80) return "bg-emerald-500";
    if (score >= 65) return "bg-sky-500";
    if (score >= 50) return "bg-amber-500";
    return "bg-rose-500";
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {concepts.map((item) => (
        <div
          key={item.concept}
          onClick={() => onSelectConcept && onSelectConcept(item)}
          className={`p-3.5 rounded-xl border transition-all cursor-pointer hover:shadow-md hover:scale-[1.01] ${getStatusBg(
            item.mastery
          )}`}
        >
          <div className="flex justify-between items-start mb-2">
            <span className="font-bold text-sm">{item.concept}</span>
            <div className="flex items-center space-x-1">
              {item.mastery < 60 ? (
                <span className="flex items-center text-[11px] font-bold text-rose-600 bg-rose-100/80 px-1.5 py-0.5 rounded">
                  <AlertTriangle className="w-3 h-3 mr-1" />
                  {item.status}
                </span>
              ) : (
                <span className="flex items-center text-[11px] font-bold text-emerald-700 bg-emerald-100/80 px-1.5 py-0.5 rounded">
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  {item.status}
                </span>
              )}
            </div>
          </div>

          <div className="flex justify-between items-center text-xs mb-1.5 font-semibold">
            <span>Classroom Mastery</span>
            <span className="text-sm font-black">{item.mastery}%</span>
          </div>

          <div className="w-full bg-slate-200/80 rounded-full h-2 overflow-hidden">
            <div
              className={`h-2 rounded-full transition-all duration-500 ${getProgressColor(item.mastery)}`}
              style={{ width: `${item.mastery}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
