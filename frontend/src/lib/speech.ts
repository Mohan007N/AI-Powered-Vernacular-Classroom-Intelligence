/**
 * Browser Web Speech API & Indic Audio Speech synthesis / recognition helper.
 */

export function speakVernacularText(text: string, language: string = "Hindi", onEnd?: () => void) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    console.warn("Speech synthesis not supported in this browser.");
    if (onEnd) onEnd();
    return;
  }

  // Cancel ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  
  // Set language tag
  const langCodeMap: Record<string, string> = {
    Hindi: "hi-IN",
    Tamil: "ta-IN",
    Telugu: "te-IN",
    Bengali: "bn-IN",
    Odia: "hi-IN",
    Mundari: "hi-IN",
    Santhali: "hi-IN"
  };

  utterance.lang = langCodeMap[language] || "hi-IN";
  utterance.rate = 0.88; // Clear, measured tempo for Class 3 children
  utterance.pitch = 1.05;

  utterance.onend = () => {
    if (onEnd) onEnd();
  };

  utterance.onerror = (e) => {
    console.warn("Speech error:", e);
    if (onEnd) onEnd();
  };

  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking() {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}
