"use client";

import { useState } from "react";
import { Sparkles, HelpCircle } from "lucide-react";

interface VisualProps {
  rows?: number;
  cols?: number;
  itemIcon?: string;
  rowLabel?: string;
  colLabel?: string;
  total?: number;
}

export default function VisualExplanation({
  rows = 3,
  cols = 4,
  itemIcon = "🥭",
  rowLabel = "3 टोकरियाँ (3 Baskets)",
  colLabel = "4 आम प्रति टोकरी (4 Mangoes each)",
  total = 12
}: VisualProps) {
  const [highlightedRow, setHighlightedRow] = useState<number | null>(null);

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold text-sm shadow">
            🍎
          </div>
          <div>
            <h4 className="font-extrabold text-amber-950 text-base">
              दृश्य व्याख्या (Visual Story Representation)
            </h4>
            <p className="text-xs text-amber-700 font-medium">
              "गुणा का अर्थ है समान समूहों को बार-बार जोड़ना"
            </p>
          </div>
        </div>
        <div className="bg-amber-200/80 text-amber-900 font-bold px-3 py-1 rounded-full text-xs border border-amber-300">
          {rows} × {cols} = {total}
        </div>
      </div>

      {/* Grid of Equal Baskets */}
      <div className="space-y-3 my-4">
        {Array.from({ length: rows }).map((_, rIdx) => (
          <div
            key={rIdx}
            onMouseEnter={() => setHighlightedRow(rIdx)}
            onMouseLeave={() => setHighlightedRow(null)}
            className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
              highlightedRow === rIdx
                ? "bg-amber-100 border-amber-400 shadow-sm scale-[1.01]"
                : "bg-white/80 border-amber-200"
            }`}
          >
            {/* Basket Label */}
            <div className="flex items-center space-x-2">
              <span className="w-6 h-6 rounded-full bg-amber-600 text-white text-xs font-black flex items-center justify-center">
                {rIdx + 1}
              </span>
              <span className="text-xs font-bold text-slate-700">
                टोकरी {rIdx + 1} (Basket {rIdx + 1})
              </span>
            </div>

            {/* Items inside basket */}
            <div className="flex items-center space-x-2 bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-100">
              {Array.from({ length: cols }).map((_, cIdx) => (
                <span
                  key={cIdx}
                  className="text-2xl transform hover:scale-125 transition cursor-pointer"
                  title={`Mango ${cIdx + 1}`}
                >
                  {itemIcon}
                </span>
              ))}
              <span className="text-xs font-extrabold text-amber-800 ml-1">
                = {cols} आम
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Mathematical Conclusion Equation */}
      <div className="bg-white rounded-xl p-3 border border-amber-200 text-center font-mono">
        <div className="text-xs text-slate-500 font-sans font-medium mb-1">
          बार-बार जोड़ने का रूप (Repeated Addition Step):
        </div>
        <div className="text-base sm:text-lg font-black text-slate-800">
          <span className="text-amber-600">4</span> + <span className="text-amber-600">4</span> +{" "}
          <span className="text-amber-600">4</span> = <span className="text-emerald-600 font-extrabold">{total}</span>
        </div>
        <div className="text-xs font-bold text-rose-600 mt-1 font-sans">
          ⚠️ याद रखें: 3 × 4 = 12 होता है, 3 + 4 = 7 नहीं!
        </div>
      </div>
    </div>
  );
}
