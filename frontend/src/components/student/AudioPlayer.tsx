"use client";

import { useState, useEffect } from "react";
import { Volume2, VolumeX, Play, Pause, RotateCcw, Globe } from "lucide-react";
import { speakVernacularText, stopSpeaking } from "@/lib/speech";

interface AudioPlayerProps {
  textToSpeak: string;
  language?: string;
  onLanguageChange?: (lang: string) => void;
  title?: string;
}

const SUPPORTED_LANGS = [
  { name: "Hindi", label: "हिन्दी (Hindi)" },
  { name: "Tamil", label: "தமிழ் (Tamil)" },
  { name: "Telugu", label: "తెలుగు (Telugu)" },
  { name: "Bengali", label: "বাংলা (Bengali)" },
  { name: "Odia", label: "ଓଡ଼ିଆ (Odia)" },
  { name: "Mundari", label: "मुंडारी (Mundari Dialect)" },
  { name: "Santhali", label: "संथाली (Santhali Dialect)" }
];

export default function AudioPlayer({
  textToSpeak,
  language = "Hindi",
  onLanguageChange,
  title = "मातृभाषा वाचन (Listen in Mother Tongue)"
}: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const handlePlayPause = () => {
    if (isPlaying) {
      stopSpeaking();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      speakVernacularText(textToSpeak, language, () => {
        setIsPlaying(false);
      });
    }
  };

  const handleRestart = () => {
    stopSpeaking();
    setIsPlaying(true);
    speakVernacularText(textToSpeak, language, () => {
      setIsPlaying(false);
    });
  };

  return (
    <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
        <div className="flex items-center space-x-2.5">
          <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-white shadow ${
            isPlaying ? "bg-emerald-600 animate-pulse" : "bg-sky-600"
          }`}>
            <Volume2 className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-extrabold text-sky-950 text-sm">{title}</h4>
            <span className="text-[11px] text-sky-700 font-medium">
              Native Cadence • 0.88x Speed for Young Learners
            </span>
          </div>
        </div>

        {/* Language Selector */}
        {onLanguageChange && (
          <div className="flex items-center space-x-1.5 bg-white px-2.5 py-1 rounded-lg border border-sky-200 text-xs">
            <Globe className="w-3.5 h-3.5 text-sky-600" />
            <select
              value={language}
              onChange={(e) => {
                stopSpeaking();
                setIsPlaying(false);
                onLanguageChange(e.target.value);
              }}
              className="bg-transparent font-bold text-slate-800 outline-none cursor-pointer"
            >
              {SUPPORTED_LANGS.map((l) => (
                <option key={l.name} value={l.name}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Controls & Spoken Text Preview */}
      <div className="bg-white rounded-xl p-3.5 border border-sky-100 flex items-center justify-between gap-3">
        <div className="text-xs text-slate-700 font-medium italic line-clamp-2 flex-1">
          "{textToSpeak}"
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          <button
            onClick={handleRestart}
            className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition"
            title="Restart Audio"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={handlePlayPause}
            className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center space-x-1.5 shadow transition ${
              isPlaying
                ? "bg-rose-600 hover:bg-rose-700 text-white"
                : "bg-sky-700 hover:bg-sky-800 text-white"
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                <span>Listen (सुनें 🔊)</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
