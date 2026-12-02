"use client";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { categoryLabel, nr } from "@/components/case-cards";
import { useData } from "@/components/data";
import { CaseBriefing, EmployeeCard, FiveSteps, LevelPicker, PrepFields, Segmented, StartButton, prepReady } from "@/components/setup";
import type { Preparation } from "@/lib/types";
import { makeTraining } from "@/components/start-training";
import { ErrorNote, H2, Panel, Pill, ScoreValue, Skeleton, StateChip } from "@/components/ui";
import { caseById } from "@/lib/cases";
import { MODES, competenceLabel, type Level, type Mode } from "@/lib/model";
import { castById } from "@/lib/people";
import { caseState, completed, userLevel } from "@/lib/progress";

export default function FallPage() {
  return (
    <Suspense fallback={<Skeleton className="h-96" />}>
      <Fall />
    </Suspense>
  );
}

function Fall() {
  const { id } = useParams<{ id: string }>();
  const sp = useSearchParams();
  const router = useRouter();
  const { ready, trainings, profile, putTraining } = useData();
  const c = caseById(id);
  const [mode, setMode] = useState<Mode>(sp.get("modus") === "fokus" ? "fokus" : "training");
  const [persona, setPersona] = useState<string | null>(null);
  const [level, setLevel] = useState<Level | null>(null);
  const [prep, setPrep] = useState<Preparation>({ themes: "", goal: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!c) return <ErrorNote>Diesen Fall gibt es nicht. <Link href="/katalog" className="underline">Zum Katalog</Link></ErrorNote>;
  if (!ready) return <Skeleton className="h-[600px]" />;

  const e = castById(c.employee);
  const lvl: Level = level ?? (Math.max(c.level, Math.min(userLevel(trainings, profile), 4)) as Level);
  const per = persona ?? c.persona;
  const history = completed(trainings).filter((t) => t.caseId === c.id);

  async function start() {
    setBusy(true);
    setError(null);
    try {
      const t = makeTraining(c!, { mode, persona: per, level: lvl, prep });
      await putTraining(t);
      router.push(`/gespraech/${t.id}`);
    } catch {
      setError("Das Training konnte nicht gespeichert werden. Prüfe deine Verbindung.");
      setBusy(false);
    }
  }

  return (
    <div className="rise">
      <Link href="/katalog" className="mb-5 inline-flex items-center gap-2 text-sm text-text-2 hover:text-text">
        <ArrowLeft size={16} /> Katalog
      </Link>

      <div className="glass relative isolate mb-5 overflow-hidden rounded-[var(--radius-xl)]">
        <div className="absolute inset-y-0 right-0 -z-10 w-full sm:w-[58%]"><Image src={e.photo} alt="" fill priority sizes="(min-width: 640px) 60vw, 100vw" className="object-cover object-[50%_20%]" /></div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ground via-ground/80 to-ground/20 sm:bg-gradient-to-r sm:from-ground sm:via-ground/90 sm:to-transparent" />
        <div className="flex min-h-[280px] flex-col justify-end p-5 sm:min-h-[300px] sm:max-w-[62%] sm:p-8">
          <div className="mb-4 flex flex-wrap gap-2">
            <Pill overlay>{nr(c.nr)}</Pill>
            <Pill overlay>{categoryLabel(c.category)}</Pill>
            <StateChip state={caseState(c.id, trainings)} />
          </div>
          <h1 className="text-[30px] font-semibold leading-[1.08] tracking-[-0.025em] text-balance sm:text-[40px]">{c.title}</h1>
          <p className="mt-3 text-text-2">
            Gespräch mit {e.name}, {e.role}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 [&>*]:min-w-0 lg:grid-cols-[1.25fr_1fr]">
        <div className="grid content-start gap-5">
          <Panel>
            <H2>Deine Unterlage</H2>
            <CaseBriefing c={c} />
            <h3 className="mb-2 mt-7 text-[13px] font-medium text-text-3">Dieser Fall trainiert</h3>
            <div className="flex flex-wrap gap-2">
              {c.focus.map((f) => (
                <Pill key={f} tone="lavender">
                  {competenceLabel(f)}
                </Pill>
              ))}
            </div>
          </Panel>

          <Panel id="vorbereitung">
            <H2>Deine Vorbereitung</H2>
            <PrepFields value={prep} onChange={setPrep} />
            <div className="mt-5">
              <FiveSteps />
            </div>
          </Panel>

          {history.length > 0 && (
            <Panel>
              <H2>Deine bisherigen Versuche</H2>
              <ul className="divide-y divide-line">
                {history.map((t) => (
                  <li key={t.id}>
                    <Link href={`/debrief/${t.id}`} className="flex items-center justify-between gap-3 py-3 hover:text-text">
                      <span className="text-[14px] text-text-2">
                        {new Date(t.completedAt ?? t.startedAt).toLocaleDateString("de-DE", { day: "numeric", month: "long" })} · {MODES[t.mode].label} · Stufe {t.level}
                      </span>
                      <span className="font-semibold num">
                        <ScoreValue value={t.overall} />
                        <span className="text-[13px] font-normal text-text-3">/10</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Panel>
          )}
        </div>

        <Panel className="h-fit lg:sticky lg:top-8">
          <H2>Gespräch einrichten</H2>
          <div className="space-y-6">
            <EmployeeCard employee={c.employee} persona={per} onPersona={setPersona} />
            <div>
              <div className="mb-2 text-[14px] font-medium">Modus</div>
              <Segmented
                label="Modus"
                value={mode === "fokus" ? "training" : mode}
                onChange={(m) => setMode(m)}
                options={[
                  { id: "lernen" as Mode, label: "Lernmodus" },
                  { id: "training" as Mode, label: "Trainingsmodus" },
                ]}
              />
              <p className="mt-2 text-[13px] text-text-3">{mode === "fokus" ? `${MODES.fokus.label}: ${MODES.training.text}` : MODES[mode].text}</p>
            </div>
            <div>
              <div className="mb-2 text-[14px] font-medium">Schwierigkeit</div>
              <LevelPicker level={lvl} onChange={setLevel} />
            </div>
            {error && <ErrorNote>{error}</ErrorNote>}
            <StartButton onStart={start} busy={busy} disabled={!prepReady(prep)} />
            {!prepReady(prep) && <p className="text-[13px] text-butter">Schreib zuerst deine Themen und dein Ziel auf (je ein paar Worte).</p>}
            <p className="text-[13px] text-text-3">Etwa 10 Minuten Vorbereitung, 15 Minuten Gespräch. Du kannst schreiben oder sprechen.</p>
          </div>
        </Panel>
      </div>
    </div>
  );
}
