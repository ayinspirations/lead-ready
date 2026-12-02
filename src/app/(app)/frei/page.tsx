"use client";
import { ShieldAlert } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { post } from "@/components/api";
import { categoryLabel } from "@/components/case-cards";
import { useData } from "@/components/data";
import { AiConsentBox, CaseBriefing, EmployeeCard, LevelPicker, PrepFields, Segmented, StartButton, prepReady, useAiConsent } from "@/components/setup";
import type { Preparation } from "@/lib/types";
import { PageHeader } from "@/components/shell";
import { makeTraining } from "@/components/start-training";
import { Button, ErrorNote, H2, Panel, Pill } from "@/components/ui";
import type { Case } from "@/lib/cases";
import { competenceLabel, type Level, type Mode } from "@/lib/model";

export default function Frei() {
  const router = useRouter();
  const { putTraining } = useData();
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [c, setC] = useState<Case | null>(null);
  const [persona, setPersona] = useState("kooperativ");
  const [level, setLevel] = useState<Level>(2);
  const [mode, setMode] = useState<Mode>("training");
  const [prep, setPrep] = useState<Preparation>({ themes: "", goal: "" });
  const consent = useAiConsent();
  const [agree, setAgree] = useState(false);

  async function build() {
    if (consent.needed) await consent.give();
    setBusy(true);
    setError(null);
    const r = await post<Case>("/api/case", { description: text });
    setBusy(false);
    if (!r.ok) return setError(r.error);
    setC(r.data);
    setPersona(r.data.persona);
    setLevel(r.data.level);
  }

  async function start() {
    if (!c) return;
    setBusy(true);
    const t = makeTraining(c, { mode, persona, level, prep, custom: true });
    await putTraining(t);
    router.push(`/gespraech/${t.id}`);
  }

  return (
    <div className="rise">
      <PageHeader title="Freies Training" sub="Beschreibe eine Situation, die dich beschäftigt – etwa ein bevorstehendes Mitarbeitergespräch. LEAD macht daraus ein Übungsgespräch." />
      <div className="grid grid-cols-1 gap-5 [&>*]:min-w-0 lg:grid-cols-[1.2fr_1fr]">
        <Panel>
          <H2>Deine Situation</H2>
          <div className="mb-4 flex gap-3 rounded-[var(--radius-md)] border border-butter/30 bg-butter/[0.07] p-4 text-[14px] leading-relaxed">
            <ShieldAlert size={18} className="mt-0.5 shrink-0 text-butter" />
            <p>Bitte anonymisiert: keine echten Namen, keine Firmennamen, keine vertraulichen Zahlen. Beschreibe Rollen statt Personen („eine Kollegin aus dem Vertrieb“).</p>
          </div>
          <label htmlFor="desc" className="sr-only">
            Beschreibung der Situation
          </label>
          <textarea
            id="desc"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={8}
            maxLength={2500}
            placeholder="Was ist passiert? Wer ist beteiligt (Rolle)? Was ist schon entschieden? Was willst du im Gespräch erreichen?"
            className="w-full resize-y rounded-[var(--radius-md)] border border-line-strong bg-white/[0.04] p-4 text-[15px] leading-relaxed placeholder:text-text-3 focus:border-butter/60 focus:outline-none"
          />
          <div className="mt-2 flex items-center justify-between text-[12px] text-text-3 num">
            <span>{text.length < 40 ? `Noch ${40 - text.length} Zeichen` : "Bereit"}</span>
            <span>{text.length}/2500</span>
          </div>
          {error && <div className="mt-4"><ErrorNote>{error}</ErrorNote></div>}
          {consent.needed && <div className="mt-4"><AiConsentBox checked={agree} onChange={setAgree} /></div>}
          <Button className="mt-4" onClick={build} loading={busy && !c} disabled={text.trim().length < 40 || (consent.needed && !agree)}>
            {c ? "Fall neu erstellen" : "Übungsfall erstellen"}
          </Button>
        </Panel>

        <Panel className="h-fit">
          {c ? (
            <>
              <div className="mb-3 flex flex-wrap gap-2">
                <Pill>Eigener Fall</Pill>
                <Pill>{categoryLabel(c.category)}</Pill>
              </div>
              <h2 className="text-[22px] font-semibold leading-snug tracking-[-0.015em]">{c.title}</h2>
              <div className="mt-4"><CaseBriefing c={c} compact /></div>
              {c.focus.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {c.focus.map((f) => (
                    <Pill key={f} tone="lavender">
                      {competenceLabel(f)}
                    </Pill>
                  ))}
                </div>
              )}
              <div className="mt-6 space-y-6">
                <EmployeeCard employee={c.employee} persona={persona} onPersona={setPersona} />
                <Segmented label="Modus" value={mode} onChange={setMode} options={[{ id: "lernen" as Mode, label: "Lernmodus" }, { id: "training" as Mode, label: "Trainingsmodus" }]} />
                <LevelPicker level={level} onChange={setLevel} />
                <div className="border-t border-line pt-6">
                  <PrepFields value={prep} onChange={setPrep} />
                </div>
                <StartButton onStart={start} busy={busy} disabled={!prepReady(prep)} />
              </div>
            </>
          ) : (
            <>
              <H2>So entsteht dein Fall</H2>
              <ol className="space-y-3 text-[14px] leading-relaxed text-text-2">
                <li>1. LEAD formt aus deiner Beschreibung eine Übungssituation mit einem virtuellen Gesprächspartner.</li>
                <li>2. Du wählst Persönlichkeit, Schwierigkeit und Modus.</li>
                <li>3. Nach dem Gespräch bekommst du dieselbe Analyse wie bei Katalogfällen.</li>
              </ol>
            </>
          )}
        </Panel>
      </div>
    </div>
  );
}
