"use client";
// Conversation setup shared by the case briefing and free training.
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { LEVELS, STEPS, type Level } from "@/lib/model";
import { PERSONAS, castById, personaById } from "@/lib/people";
import { clock, minutesLeft, useAiStatus } from "./ai-status";
import { Button, Portrait, cx } from "./ui";

export function Segmented<T extends string | number>({ value, options, onChange, label }: { value: T; options: { id: T; label: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="grid rounded-full border border-line bg-white/[0.03] p-1" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0,1fr))` }}>
      {options.map((o) => (
        <button
          key={String(o.id)}
          type="button"
          role="radio"
          aria-checked={value === o.id}
          onClick={() => onChange(o.id)}
          className={cx("h-9 rounded-full px-2 text-[13px] font-medium transition-colors duration-150", value === o.id ? "bg-text text-ground" : "text-text-2 hover:text-text")}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function EmployeeCard({ employee, persona, onPersona }: { employee: string; persona: string; onPersona?: (p: string) => void }) {
  const e = castById(employee);
  const p = personaById(persona);
  return (
    <div className="flex gap-4">
      <Portrait person={e} size={64} />
      <div className="min-w-0 flex-1">
        <div className="font-semibold">{e.name}</div>
        <div className="text-[14px] text-text-2">
          {e.role} · <span className="num">{e.age}</span> Jahre · seit <span className="num">{e.years}</span> {e.years === 1 ? "Jahr" : "Jahren"} im Unternehmen
        </div>
        {onPersona ? (
          <label className="relative mt-3 block">
            <span className="sr-only">Persönlichkeit</span>
            <select
              value={persona}
              onChange={(ev) => onPersona(ev.target.value)}
              className="h-10 w-full appearance-none rounded-full border border-line-strong bg-white/[0.05] pl-4 pr-10 text-[14px] focus:border-butter/60 focus:outline-none"
            >
              {PERSONAS.map((x) => (
                <option key={x.id} value={x.id} className="bg-panel-solid">
                  {x.label}
                </option>
              ))}
            </select>
            <ChevronDown size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-text-3" />
          </label>
        ) : null}
        <p className="mt-2 text-[13px] text-text-3">{p.short}</p>
      </div>
    </div>
  );
}

export function LevelPicker({ level, onChange }: { level: Level; onChange: (l: Level) => void }) {
  return (
    <div>
      <Segmented label="Schwierigkeit" value={level} onChange={onChange} options={LEVELS.map((l) => ({ id: l.id as Level, label: `${l.id} · ${l.label}` }))} />
      <p className="mt-2 text-[13px] text-text-3">{LEVELS.find((l) => l.id === level)?.text}</p>
    </div>
  );
}

export function FiveSteps({ defaultOpen = false }: { defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-[var(--radius-md)] border border-line bg-white/[0.02]">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left">
        <span className="font-medium">Gesprächsmodell in fünf Schritten</span>
        <ChevronDown size={18} className={cx("text-text-3 transition-transform duration-200", open && "rotate-180")} />
      </button>
      {open && (
        <ol className="space-y-3 px-4 pb-4">
          {STEPS.map((s) => (
            <li key={s.id} className="flex gap-3">
              <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-[12px] font-semibold text-ground num" style={{ background: `var(--step-${s.id})` }}>
                {s.id}
              </span>
              <span className="text-[14px]">
                <span className="font-medium">{s.label}.</span> <span className="text-text-2">{s.text}</span>
              </span>
            </li>
          ))}
          <li className="pl-9 text-[13px] text-text-3">Eine Orientierung, kein Skript. Gute andere Wege werden ebenso anerkannt.</li>
        </ol>
      )}
    </div>
  );
}

export function StartButton({ onStart, busy, label = "Gespräch beginnen", minMinutes = 20 }: { onStart: () => void; busy?: boolean; label?: string; minMinutes?: number }) {
  const s = useAiStatus();
  const left = minutesLeft(s);
  const blocked = s && !s.demo && !s.available;
  return (
    <div>
      <Button size="lg" className="w-full" onClick={onStart} loading={busy} disabled={!s || !!blocked}>
        {label}
      </Button>
      {blocked ? (
        <p className="mt-3 text-[13px] text-text-2">KI-Gespräche sind ab {clock(s.changesAt)} wieder möglich. Bis dahin kannst du Fälle ansehen, Analysen lesen und dich vorbereiten.</p>
      ) : left !== null && left < minMinutes ? (
        <p className="mt-3 text-[13px] text-butter">Die KI-Zeit endet in {left} Minuten ({clock(s!.changesAt)}). Ein angefangenes Gespräch wird gespeichert und kann danach weitergeführt werden.</p>
      ) : s?.demo ? (
        <p className="mt-3 text-[13px] text-text-3">Demo-Modus: Der Mitarbeiter antwortet nach einfachen Regeln, die Analyse ist eine grobe Vorschau.</p>
      ) : null}
    </div>
  );
}
