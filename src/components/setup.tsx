"use client";
// Conversation setup shared by the case briefing and free training.
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import type { Case } from "@/lib/cases";
import { LEVELS, STEPS, type Level } from "@/lib/model";
import { LEGAL } from "@/lib/legal";
import type { Preparation } from "@/lib/types";
import { useData } from "./data";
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

/** One-time consent to send training texts to the AI provider (needed while it runs outside the EU). */
export function useAiConsent() {
  const { profile, updateProfile } = useData();
  const s = useAiStatus();
  const needed = !LEGAL.ai.euHosted && !!s && !s.demo;
  const given = !!profile.aiConsent;
  return { needed: needed && !given, give: () => updateProfile({ aiConsent: new Date().toISOString() }) };
}

export function AiConsentBox({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="mb-3 flex cursor-pointer gap-3 rounded-[var(--radius-md)] border border-line bg-white/[0.03] p-3 text-[13px] leading-relaxed text-text-2">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-0.5 size-4 shrink-0 accent-[var(--butter)]" />
      <span>
        Ich willige ein, dass der Falltext und meine Gesprächstexte – ohne Name, E-Mail und Konto-Kennung – zur KI-Verarbeitung an {LEGAL.ai.name} ({LEGAL.ai.country}) übermittelt werden. Dort gilt kein der EU vergleichbares Datenschutzniveau. Widerruf jederzeit im Profil.{" "}
        <a href="/datenschutz" target="_blank" className="underline hover:text-text">Mehr dazu</a>
      </span>
    </label>
  );
}

export function StartButton({ onStart, busy, label = "Gespräch beginnen", minMinutes = 20, disabled }: { onStart: () => void; busy?: boolean; label?: string; minMinutes?: number; disabled?: boolean }) {
  const s = useAiStatus();
  const left = minutesLeft(s);
  const blocked = s && !s.demo && !s.available;
  const consent = useAiConsent();
  const [agree, setAgree] = useState(false);
  return (
    <div>
      {consent.needed && <AiConsentBox checked={agree} onChange={setAgree} />}
      <Button
        size="lg"
        className="w-full"
        onClick={async () => {
          if (consent.needed) await consent.give();
          onStart();
        }}
        loading={busy}
        disabled={!s || !!blocked || disabled || (consent.needed && !agree)}
      >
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

/** The case as a briefing document in continuous prose: the leader has to work out the topics themselves. */
export function CaseBriefing({ c, compact = false }: { c: Case; compact?: boolean }) {
  const e = castById(c.employee);
  const h = compact ? "mb-1.5 mt-5 text-[13px] font-medium text-text-3" : "mb-2 mt-7 text-[16px] font-semibold";
  const p = compact ? "text-[14px] leading-relaxed text-text-2" : "max-w-[68ch] text-[16px] leading-relaxed";
  const split = (t?: string) => (t ? t.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean) : []);
  const situation = [
    ...c.topics.flatMap((t) => [...split(t.text), ...(t.facts ?? []), ...split(t.after)]),
    ...(c.decided && !c.topics.some((t) => (t.after ?? "").includes(c.decided!)) ? [`Fest steht: ${c.decided}`] : []),
  ];
  return (
    <div>
      <h3 className={cx(h, "mt-0")}>Anlass</h3>
      <p className={p}>{c.occasion}</p>
      <h3 className={h}>Hintergrund zu {e.name}</h3>
      <div className="space-y-3">
        {c.background.map((para, i) => (
          <p key={i} className={p}>
            {para}
          </p>
        ))}
      </div>
      <h3 className={h}>Die aktuelle Situation</h3>
      <div className="space-y-3">
        {situation.map((para, i) => (
          <p key={i} className={p}>
            {para}
          </p>
        ))}
      </div>
      {!compact && <p className="mt-7 text-[13px] text-text-3">Es gibt keine Musterlösung. Unterschiedliche Wege können gleich gut zum Ziel führen – führe das Gespräch so, wie du es in der Realität tun würdest.</p>}
    </div>
  );
}

export const prepReady = (p: Preparation) => p.themes.trim().length >= 10 && p.goal.trim().length >= 10;

/** Required preparation: the themes the leader wants to raise and their goal for the meeting. */
export function PrepFields({ value, onChange, autoFocus }: { value: Preparation; onChange: (p: Preparation) => void; autoFocus?: boolean }) {
  const area = "w-full resize-y rounded-[var(--radius-md)] border border-line-strong bg-white/[0.04] p-4 text-[15px] leading-relaxed placeholder:text-text-3 focus:border-butter/60 focus:outline-none";
  return (
    <div className="space-y-5">
      <div>
        <label htmlFor="prep-themes" className="mb-1 block font-medium">
          Welche Themen willst du ansprechen?
        </label>
        <p className="mb-2 text-[13px] text-text-3">Eine Zeile pro Thema, gern mit den Beobachtungen, die du nennen willst.</p>
        <textarea
          id="prep-themes"
          value={value.themes}
          onChange={(e) => onChange({ ...value, themes: e.target.value })}
          rows={5}
          maxLength={2000}
          autoFocus={autoFocus}
          placeholder="Ein Thema pro Zeile"
          className={area}
        />
      </div>
      <div>
        <label htmlFor="prep-goal" className="mb-1 block font-medium">
          Was ist dein Ziel für diesen Termin?
        </label>
        <p className="mb-2 text-[13px] text-text-3">Was soll am Ende des Gesprächs erreicht oder vereinbart sein?</p>
        <textarea
          id="prep-goal"
          value={value.goal}
          onChange={(e) => onChange({ ...value, goal: e.target.value })}
          rows={3}
          maxLength={1000}
          placeholder="Was soll am Ende stehen?"
          className={area}
        />
      </div>
      <p className="text-[13px] text-text-3">Deine Vorbereitung fließt in die Analyse ein: ob du deine Themen angesprochen und dein Ziel erreicht hast.</p>
    </div>
  );
}

/** Read-only view of the preparation during the conversation. */
export function PrepView({ prep }: { prep: Preparation }) {
  return (
    <div className="space-y-3">
      <div>
        <div className="mb-1 text-[13px] font-medium text-text-3">Deine Themen</div>
        <p className="whitespace-pre-wrap rounded-[var(--radius-md)] bg-butter/[0.07] p-3 text-[14px] leading-relaxed">{prep.themes}</p>
      </div>
      <div>
        <div className="mb-1 text-[13px] font-medium text-text-3">Dein Ziel</div>
        <p className="whitespace-pre-wrap rounded-[var(--radius-md)] bg-butter/[0.07] p-3 text-[14px] leading-relaxed">{prep.goal}</p>
      </div>
    </div>
  );
}
