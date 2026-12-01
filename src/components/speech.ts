"use client";
// Browser speech: recognition for the leader's answers, synthesis for the employee's replies.
// No biometric analysis: only the recognized text is used.
import { useCallback, useEffect, useRef, useState } from "react";

type Rec = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((e: { resultIndex: number; results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void) | null;
  onend: (() => void) | null;
  onerror: ((e: { error: string }) => void) | null;
};

function getRecognition(): Rec | null {
  if (typeof window === "undefined") return null;
  const W = window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec };
  const C = W.SpeechRecognition ?? W.webkitSpeechRecognition;
  return C ? new C() : null;
}

export function useDictation(onText: (text: string, final: boolean) => void) {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const rec = useRef<Rec | null>(null);
  const cb = useRef(onText);
  useEffect(() => {
    cb.current = onText;
  }, [onText]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- feature detection after mount
    setSupported(Boolean(getRecognition()));
  }, []);

  const start = useCallback(() => {
    const r = getRecognition();
    if (!r) return;
    r.lang = "de-DE";
    r.continuous = true;
    r.interimResults = true;
    let finalText = "";
    r.onresult = (e) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i];
        if (res.isFinal) finalText += res[0].transcript;
        else interim += res[0].transcript;
      }
      cb.current((finalText + interim).trim(), false);
    };
    r.onend = () => {
      setListening(false);
      cb.current(finalText.trim(), true);
    };
    r.onerror = (e) => {
      setError(e.error === "not-allowed" ? "Mikrofonzugriff wurde nicht erlaubt." : "Spracheingabe nicht verfügbar.");
      setListening(false);
    };
    rec.current = r;
    setError(null);
    setListening(true);
    r.start();
  }, []);

  const stop = useCallback(() => rec.current?.stop(), []);

  return { supported, listening, error, start, stop };
}

export function speak(text: string, pronoun: "er" | "sie") {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "de-DE";
  const voices = synth.getVoices().filter((v) => v.lang.startsWith("de"));
  const female = /(anna|petra|helena|katja|marlene|vicki|female|frau|hedda)/i;
  const pick = voices.find((v) => (pronoun === "sie" ? female.test(v.name) : !female.test(v.name))) ?? voices[0];
  if (pick) u.voice = pick;
  u.rate = 1.02;
  synth.speak(u);
}

export function stopSpeaking() {
  if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
}
