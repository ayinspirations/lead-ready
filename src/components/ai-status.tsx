"use client";
import { useEffect, useState } from "react";
import type { Availability } from "@/lib/ai-window";

export type Status = Availability & { demo: boolean };

let cache: { at: number; value: Status } | null = null;

export function useAiStatus() {
  const [status, setStatus] = useState<Status | null>(cache?.value ?? null);
  useEffect(() => {
    let alive = true;
    const load = async () => {
      if (cache && Date.now() - cache.at < 30_000) {
        setStatus(cache.value);
        return;
      }
      try {
        const r = await fetch("/api/status", { cache: "no-store" });
        const v = (await r.json()) as Status;
        cache = { at: Date.now(), value: v };
        if (alive) setStatus(v);
      } catch {}
    };
    load();
    const id = setInterval(load, 60_000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, []);
  return status;
}

export function clock(iso: string | null) {
  if (!iso) return "";
  const d = new Date(iso);
  const sameDay = d.toDateString() === new Date().toDateString();
  const t = d.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });
  return sameDay ? `${t} Uhr` : `${d.toLocaleDateString("de-DE", { weekday: "short" })} ${t} Uhr`;
}

export function minutesLeft(s: Status | null) {
  if (!s?.available || !s.changesAt) return null;
  return Math.round((new Date(s.changesAt).getTime() - Date.now()) / 60000);
}

export function AiStatusLine({ compact = false, short = false }: { compact?: boolean; short?: boolean }) {
  const s = useAiStatus();
  if (!s) return <div className="h-5" aria-hidden />;
  const color = s.demo ? "var(--lavender)" : s.available ? "var(--mint)" : "var(--butter)";
  let text: string;
  const hhmm = (iso: string | null) => (iso ? new Date(iso).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" }) : "");
  if (short) text = s.demo ? "Demo-Modus" : s.available ? (s.changesAt ? `KI bis ${hhmm(s.changesAt)}` : "KI verfügbar") : `KI-Pause bis ${hhmm(s.changesAt)}`;
  else if (s.demo) text = "Demo-Modus · Gespräche ohne echte KI";
  else if (s.available) text = s.changesAt ? `KI-Gespräche verfügbar bis ${clock(s.changesAt)}` : "KI-Gespräche verfügbar";
  else text = `KI-Pause bis ${clock(s.changesAt)}${compact ? "" : " · Katalog, Analysen und Fortschritt bleiben offen"}`;
  return (
    <p className="flex min-w-0 max-w-full items-start gap-2 text-[13px] leading-snug text-text-2" role="status">
      <span className="mt-[0.35em] inline-block size-2 shrink-0 rounded-full" style={{ background: color, boxShadow: `0 0 0 3px color-mix(in srgb, ${color} 22%, transparent)` }} />
      <span className={compact || short ? "min-w-0 truncate" : "min-w-0"}>{text}</span>
    </p>
  );
}
