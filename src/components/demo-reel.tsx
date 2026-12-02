"use client";
// A looping three-scene demo: pick a case → hold the conversation → read the debrief.
// Example data only. Pauses when off screen or in a background tab; reduced motion shows calm cuts.
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { castById } from "@/lib/people";
import type { Quality } from "@/lib/types";
import { cx } from "./ui";

const SCENES = [
  { id: 0, label: "Fall wählen", short: "Fall", start: 0 },
  { id: 1, label: "Gespräch führen", short: "Gespräch", start: 4200 },
  { id: 2, label: "Debrief", short: "Debrief", start: 12800 },
] as const;
const LOOP = 19800;

const CASES = [
  { nr: "05", title: "Ein Mitarbeiter hat seine Motivation verloren", who: "samuel", area: "Mitarbeiterführung" },
  { nr: "14", title: "Ein Mitarbeiter greift die Führungskraft persönlich an", who: "stefan", area: "Konfliktmanagement" },
  { nr: "27", title: "Leistungsträger mit problematischem Sozialverhalten", who: "thomas", area: "Leistungsmanagement" },
];

const TALK = [
  { at: 4800, role: "employee", text: "Du hast ja keine Ahnung von unserem Bereich. Wir dürfen es ausbaden." },
  { at: 6200, role: "leader", text: "Ich höre, dass dich die Planungsänderung wütend macht. Was hat sie für deine Schicht bedeutet?" },
  { at: 9300, role: "employee", text: "Ehrlich? Ich hatte meinen Leuten freie Samstage versprochen." },
  { at: 10600, role: "leader", text: "Dann lass uns gemeinsam klären, wie wir die Schichten fair verteilen." },
] as const;

const TRACK: { step: number; q: Quality }[] = [
  { step: 1, q: "ok" },
  { step: 2, q: "stark" },
  { step: 3, q: "stark" },
  { step: 4, q: "ok" },
  { step: 5, q: "stark" },
];
const QC: Record<Quality, string> = { stark: "var(--good)", ok: "var(--mid)", schwach: "var(--bad)" };
const BARS = [
  { label: "Souveränität", v: 8 },
  { label: "Aktives Zuhören", v: 7 },
  { label: "Verbindlichkeit", v: 6 },
];

function useReel(paused: boolean, reduced: boolean) {
  const [t, setT] = useState(0);
  const start = useRef<number | null>(null); // wall-clock time that corresponds to t = 0
  const held = useRef(0); // position while paused
  useEffect(() => {
    if (paused) return;
    start.current = performance.now() - held.current;
    let raf = 0;
    const tick = () => {
      const now = (performance.now() - start.current!) % LOOP;
      held.current = now;
      setT(now);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused]);
  const jump = (ms: number) => {
    held.current = ms;
    start.current = performance.now() - ms;
    setT(ms);
  };
  // reduced motion: calm cuts between finished scenes every 5 s instead of playing the timeline
  const shown = reduced ? [3900, 12700, LOOP - 1][Math.floor(t / 5000) % 3] : t;
  return { t: shown, jump };
}

export function DemoReel({ className }: { className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [hidden, setHidden] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read the user's motion preference once mounted
    setReduced(mq.matches);
    const onVis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    if (box.current) io.observe(box.current);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      io.disconnect();
    };
  }, []);

  const { t, jump } = useReel(!visible || hidden, reduced);
  const scene = t >= SCENES[2].start ? 2 : t >= SCENES[1].start ? 1 : 0;
  const since = (ms: number) => t - ms;
  const on = (ms: number) => t >= ms;

  return (
    <div ref={box} className={cx("glass relative overflow-hidden rounded-[var(--radius-xl)]", className)} aria-label="Beispiel: so läuft ein Training ab" role="group">
      <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-lavender/[0.14] blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -bottom-28 -left-20 size-72 rounded-full bg-butter/[0.10] blur-3xl" aria-hidden />

      {/* stepper */}
      <div className="relative flex items-center gap-2 border-b border-line px-4 py-3 sm:px-5">
        {SCENES.map((s) => {
          const active = scene === s.id;
          const done = scene > s.id;
          const end = s.id === 2 ? LOOP : SCENES[s.id + 1].start;
          const p = active ? Math.min(1, (t - s.start) / (end - s.start)) : done ? 1 : 0;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => jump(s.start)}
              className="group flex min-w-0 flex-1 flex-col gap-1.5 text-left"
              aria-label={`${s.id + 1}. ${s.label}`}
            >
              <span className={cx("truncate text-[12px] font-medium transition-colors", active ? "text-text" : "text-text-3 group-hover:text-text-2")}>
                <span className="num">{s.id + 1}</span> · <span className="sm:hidden">{s.short}</span><span className="hidden sm:inline">{s.label}</span>
              </span>
              <span className="h-[3px] overflow-hidden rounded-full bg-white/[0.08]">
                <span className="block h-full rounded-full bg-butter" style={{ width: `${p * 100}%` }} />
              </span>
            </button>
          );
        })}
      </div>

      <div className="relative h-[400px] sm:h-[420px]">
        {/* scene 1: pick a case */}
        <Scene show={scene === 0}>
          <p className="mb-3 text-[13px] text-text-3">50 Führungssituationen · wähle eine</p>
          <div className="space-y-2.5">
            {CASES.map((c, i) => {
              const inAt = 200 + i * 140;
              const picked = c.nr === "14" && on(1800);
              const pressed = c.nr === "14" && on(2900) && !on(3200);
              const e = castById(c.who);
              return (
                <div
                  key={c.nr}
                  className={cx(
                    "flex items-center gap-3 rounded-[16px] border p-2.5 pr-3 transition-[transform,opacity,border-color,background-color,box-shadow] duration-500 ease-[var(--ease-out)]",
                    picked ? "border-butter/70 bg-butter/[0.08] shadow-[0_12px_30px_-16px_rgba(255,215,110,0.6)]" : "border-line bg-white/[0.03]",
                    !picked && on(1800) && "opacity-60",
                  )}
                  style={{ opacity: on(inAt) ? undefined : 0, transform: `${on(inAt) ? "translateY(0)" : "translateY(14px)"} scale(${pressed ? 0.97 : picked ? 1.02 : 1})` }}
                >
                  <div className="relative shrink-0">
                    <Image src={e.photo} alt="" width={52} height={52} className="size-[52px] rounded-[12px] object-cover object-[50%_25%]" />
                    <span className="absolute -bottom-1 -left-1 rounded-[8px] bg-ground px-1 text-[15px] font-semibold leading-tight num">{c.nr}</span>
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-[12px] text-text-3">{c.area}</div>
                    <div className="text-[14px] font-semibold leading-snug">{c.title}</div>
                  </div>
                </div>
              );
            })}
          </div>
          <div
            className="mt-4 inline-flex h-10 items-center rounded-full bg-butter px-5 text-[14px] font-medium text-butter-ink transition-[transform,opacity] duration-500 ease-[var(--ease-out)]"
            style={{ opacity: on(2300) ? 1 : 0, transform: on(2300) ? "none" : "translateY(8px)" }}
          >
            Vorbereiten und starten
          </div>
        </Scene>

        {/* scene 2: the conversation */}
        <Scene show={scene === 1}>
          <div className="mb-3 flex items-center gap-3">
            <Image src={castById("stefan").photo} alt="" width={36} height={36} className="size-9 rounded-full object-cover" />
            <div className="min-w-0 flex-1">
              <div className="text-[14px] font-medium">Stefan Vogel</div>
              <div className="text-[12px] text-text-3">Fertigungsleiter · Stufe 4</div>
            </div>
            <div className="w-24">
              <div className="mb-1 text-right text-[11px] text-lavender">Offenheit</div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
                <span
                  className="block h-full rounded-full bg-lavender transition-[width] duration-700 ease-[var(--ease-out)]"
                  style={{ width: `${on(12000) ? 78 : on(9300) ? 55 : on(7400) ? 30 : 15}%` }}
                />
              </div>
            </div>
          </div>
          <div className="space-y-2.5">
            {TALK.map((m, i) => {
              if (!on(m.at)) return null;
              const typed = m.role === "leader" ? Math.min(m.text.length, Math.floor(since(m.at) / 22)) : m.text.length;
              return m.role === "employee" ? (
                <div key={i} className="reel-in flex items-end gap-2">
                  <Image src={castById("stefan").photo} alt="" width={24} height={24} className="size-6 rounded-full object-cover" />
                  <p className="max-w-[85%] rounded-[16px] rounded-bl-md border border-[var(--violet-line)] bg-violet px-3 py-2 text-[13px] leading-relaxed">{m.text}</p>
                </div>
              ) : (
                <div key={i} className="reel-in flex justify-end">
                  <p className="max-w-[85%] rounded-[16px] rounded-br-md border border-butter/25 bg-butter/[0.09] px-3 py-2 text-[13px] leading-relaxed">
                    {m.text.slice(0, typed)}
                    {typed < m.text.length && <span className="ml-0.5 inline-block h-3.5 w-[2px] translate-y-0.5 animate-pulse bg-butter" />}
                  </p>
                </div>
              );
            })}
            {(on(4300) && !on(4800)) || (on(8700) && !on(9300)) ? (
              <div className="typing flex items-end gap-2">
                <span className="size-6" />
                <span className="flex gap-1 rounded-[16px] rounded-bl-md border border-[var(--violet-line)] bg-violet px-3 py-2.5">
                  <span className="size-1.5 rounded-full bg-lavender" />
                  <span className="size-1.5 rounded-full bg-lavender" />
                  <span className="size-1.5 rounded-full bg-lavender" />
                </span>
              </div>
            ) : null}
          </div>
        </Scene>

        {/* scene 3: the debrief */}
        <Scene show={scene === 2}>
          <div className="flex items-start gap-4">
            <div className="rounded-[18px] bg-lavender px-4 py-3 text-lavender-ink">
              <div className="text-[12px] font-medium opacity-75">Gesamt</div>
              <div className="text-[40px] font-semibold leading-none tracking-[-0.04em] num">
                {Math.min(7.4, (Math.max(0, since(13100)) / 1200) * 7.4).toFixed(1).replace(".", ",")}
                <span className="text-[16px] opacity-55">/10</span>
              </div>
            </div>
            <div className="min-w-0 pt-1">
              <div className="text-[14px] font-semibold">Gute Kompetenz</div>
              <p className="mt-1 text-[13px] leading-relaxed text-text-2">Du hast den Angriff ruhig begrenzt und den Grund hinter dem Ärger gefunden.</p>
            </div>
          </div>
          <div className="mt-5">
            <div className="mb-2 text-[12px] text-text-3">Gesprächsspur</div>
            <div className="relative h-[110px]">
              {[5, 4, 3, 2, 1].map((s, r) => (
                <div key={s} className="absolute inset-x-0 flex items-center gap-2" style={{ top: r * 22 }}>
                  <span className="grid size-4 place-items-center rounded-full text-[9px] font-semibold text-ground num" style={{ background: `var(--step-${s})` }}>
                    {s}
                  </span>
                  <span className="h-px flex-1 bg-white/[0.08]" />
                </div>
              ))}
              {TRACK.map((m, i) => {
                const at = 13600 + i * 260;
                return (
                  <span
                    key={i}
                    className="absolute size-3.5 rounded-full transition-[transform,opacity] duration-500 ease-[cubic-bezier(.34,1.56,.64,1)]"
                    style={{
                      left: `calc(${12 + i * 20}% )`,
                      top: (5 - m.step) * 22 + 1,
                      background: QC[m.q],
                      boxShadow: "0 0 0 2px var(--panel-solid)",
                      opacity: on(at) ? 1 : 0,
                      transform: on(at) ? "scale(1)" : "scale(0.2)",
                    }}
                  />
                );
              })}
            </div>
          </div>
          <div className="mt-3 space-y-2.5">
            {BARS.map((b, i) => {
              const at = 15200 + i * 220;
              return (
                <div key={b.label}>
                  <div className="flex justify-between text-[12px]">
                    <span className="text-text-2">{b.label}</span>
                    <span className="font-semibold num">{on(at) ? b.v : "–"}</span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
                    <span className="block h-full rounded-full bg-good transition-[width] duration-700 ease-[var(--ease-out)]" style={{ width: on(at) ? `${b.v * 10}%` : "0%" }} />
                  </div>
                </div>
              );
            })}
          </div>
        </Scene>
      </div>
      <p className="relative border-t border-line px-5 py-2.5 text-[11px] text-text-3">Beispielhafter Ablauf mit Beispieldaten</p>
    </div>
  );
}

function Scene({ show, children }: { show: boolean; children: React.ReactNode }) {
  return (
    <div
      aria-hidden={!show}
      className="absolute inset-0 px-4 py-4 transition-[opacity,transform,filter] duration-500 ease-[var(--ease-out)] sm:px-5"
      style={{ opacity: show ? 1 : 0, transform: show ? "none" : "translateY(10px) scale(0.985)", filter: show ? "none" : "blur(4px)", pointerEvents: show ? "auto" : "none" }}
    >
      {children}
    </div>
  );
}
