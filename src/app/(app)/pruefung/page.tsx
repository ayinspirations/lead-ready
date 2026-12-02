"use client";
import { Clock, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { categoryLabel, nr } from "@/components/case-cards";
import { useData } from "@/components/data";
import { CaseBriefing, EmployeeCard, PrepFields, Segmented, StartButton } from "@/components/setup";
import type { Preparation } from "@/lib/types";
import { PageHeader } from "@/components/shell";
import { makeTraining } from "@/components/start-training";
import { Button, H2, Panel, Pill, ScoreValue, Skeleton } from "@/components/ui";
import { CASES, type Case } from "@/lib/cases";
import type { Level } from "@/lib/model";
import { caseState, completed, userLevel } from "@/lib/progress";

const HARD = ["dominant", "kritiker", "skeptiker", "defensiv", "experte", "enttaeuscht", "resistent", "gerecht"];

type Draw = { c: Case; persona: string; level: Level };

export default function Pruefung() {
  const router = useRouter();
  const { ready, trainings, profile, putTraining } = useData();
  const [prepMin, setPrepMin] = useState(10);
  const [talkMin, setTalkMin] = useState(15);
  const [draw, setDraw] = useState<Draw | null>(null);
  const [prepLeft, setPrepLeft] = useState(0);
  const [prep, setPrep] = useState<Preparation>({ themes: "", goal: "" });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!draw) return;
    const iv = setInterval(() => setPrepLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(iv);
  }, [draw]);

  useEffect(() => {
    if (draw && prepLeft === 0 && !busy) begin();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prepLeft]);

  if (!ready) return <Skeleton className="h-[60vh]" />;

  const exams = completed(trainings).filter((t) => t.mode === "pruefung");

  function drawCase() {
    const fresh = CASES.filter((c) => caseState(c.id, trainings) === "neu" && c.level >= 2);
    const pool = fresh.length ? fresh : CASES.filter((c) => c.level >= 2);
    const c = pool[Math.floor(Math.random() * pool.length)];
    const persona = HARD.includes(c.persona) ? c.persona : HARD[Math.floor(Math.random() * HARD.length)];
    const level = Math.max(3, Math.min(4, userLevel(trainings, profile) + 1)) as Level;
    setDraw({ c, persona, level });
    setPrepLeft(prepMin * 60);
  }

  async function begin() {
    if (!draw || busy) return;
    setBusy(true);
    const t = makeTraining(draw.c, { mode: "pruefung", persona: draw.persona, level: draw.level, prep, minutes: talkMin });
    await putTraining(t);
    router.push(`/gespraech/${t.id}`);
  }

  if (draw) {
    const mm = `${String(Math.floor(prepLeft / 60)).padStart(2, "0")}:${String(prepLeft % 60).padStart(2, "0")}`;
    return (
      <div className="rise">
        <PageHeader
          title="Vorbereitung"
          sub="Lies die Unterlage und schreib deine Themen und dein Ziel auf. Wenn die Zeit abläuft, beginnt das Gespräch automatisch."
          action={
            <span className="inline-flex h-12 items-center gap-2 rounded-full bg-butter px-5 text-[20px] font-semibold text-butter-ink num" aria-live="polite" aria-label="Verbleibende Vorbereitungszeit">
              <Clock size={20} /> {mm}
            </span>
          }
        />
        <div className="grid grid-cols-1 gap-5 [&>*]:min-w-0 lg:grid-cols-[1.25fr_1fr]">
          <Panel>
            <div className="mb-4 flex flex-wrap gap-2">
              <Pill>{nr(draw.c.nr)}</Pill>
              <Pill>{categoryLabel(draw.c.category)}</Pill>
              <Pill tone="butter">Stufe {draw.level}</Pill>
            </div>
            <h2 className="text-[26px] font-semibold leading-tight tracking-[-0.02em]">{draw.c.title}</h2>
            <div className="mt-6">
              <CaseBriefing c={draw.c} />
            </div>
            <div className="mt-8 border-t border-line pt-6">
              <h3 className="mb-4 text-[19px] font-semibold">Deine Vorbereitung</h3>
              <PrepFields value={prep} onChange={setPrep} />
            </div>
          </Panel>
          <Panel className="h-fit">
            <H2>Dein Gesprächspartner</H2>
            <EmployeeCard employee={draw.c.employee} persona={draw.persona} />
            <ul className="mt-6 space-y-2 text-[14px] text-text-2">
              <li>
                · Gesprächszeit: <span className="num text-text">{talkMin} Minuten</span>
              </li>
              <li>· Keine Hinweise während des Gesprächs</li>
              <li>· Ausführliche Analyse danach</li>
            </ul>
            <Button size="lg" className="mt-6 w-full" onClick={begin} loading={busy}>
              Jetzt beginnen
            </Button>
          </Panel>
        </div>
      </div>
    );
  }

  return (
    <div className="rise">
      <PageHeader title="Assessment-Simulation" sub="Ein unbekannter Fall, begrenzte Vorbereitung, Zeitdruck, ein anspruchsvoller Gesprächspartner und keine Hilfen – so nah wie möglich an einem echten Leadership-Assessment." />
      <div className="grid grid-cols-1 gap-5 [&>*]:min-w-0 lg:grid-cols-[1.25fr_1fr]">
        <Panel>
          <H2>Ablauf</H2>
          <ol className="space-y-4">
            {[
              ["Ziehung", "LEAD wählt eine Situation, die du noch nicht trainiert hast, mit einem schwierigen Gesprächspartner."],
              ["Vorbereitung", `${prepMin} Minuten: Unterlage lesen, Themen und Ziel für den Termin aufschreiben.`],
              ["Gespräch", `${talkMin} Minuten. Unerwartete Einwände sind Teil der Übung. Danach endet das Gespräch automatisch.`],
              ["Reflexion und Analyse", "Kurze Selbsteinschätzung, dann Gesamtbewertung, Zielerreichung, Gesprächsspur, zehn Kompetenzen und stärkere Antworten."],
            ].map(([k, v], i) => (
              <li key={k} className="flex gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/[0.07] text-[14px] font-semibold num">{i + 1}</span>
                <div>
                  <div className="font-medium">{k}</div>
                  <p className="text-[14px] leading-relaxed text-text-2">{v}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <div className="mb-2 text-[14px] font-medium">Vorbereitungszeit</div>
              <Segmented label="Vorbereitungszeit" value={prepMin} onChange={setPrepMin} options={[5, 10, 15].map((n) => ({ id: n, label: `${n} Min.` }))} />
            </div>
            <div>
              <div className="mb-2 text-[14px] font-medium">Gesprächszeit</div>
              <Segmented label="Gesprächszeit" value={talkMin} onChange={setTalkMin} options={[10, 15, 20].map((n) => ({ id: n, label: `${n} Min.` }))} />
            </div>
          </div>
          <div className="mt-6">
            <StartButton onStart={drawCase} label="Fall ziehen und Vorbereitung starten" minMinutes={prepMin + talkMin + 5} />
          </div>
          <p className="mt-4 flex gap-2 text-[12px] leading-relaxed text-text-3">
            <ShieldCheck size={16} className="shrink-0" />
            Die Simulation bildet kein Auswahlverfahren eines bestimmten Unternehmens ab. Ergebnisse sind Lernfeedback, keine Eignungsdiagnostik.
          </p>
        </Panel>
        <Panel className="h-fit">
          <H2>Deine Simulationen</H2>
          {exams.length === 0 ? (
            <p className="text-[14px] text-text-2">Noch keine Simulation absolviert.</p>
          ) : (
            <ul className="divide-y divide-line">
              {exams.map((t) => {
                const c = CASES.find((x) => x.id === t.caseId);
                return (
                  <li key={t.id}>
                    <Link href={`/debrief/${t.id}`} className="flex items-center justify-between gap-3 py-3">
                      <span className="min-w-0">
                        <span className="block truncate text-[14px]">{c?.title}</span>
                        <span className="text-[12px] text-text-3">{new Date(t.completedAt ?? t.startedAt).toLocaleDateString("de-DE", { day: "numeric", month: "long" })}</span>
                      </span>
                      <span className="text-[18px] font-semibold num">
                        <ScoreValue value={t.overall} />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </Panel>
      </div>
    </div>
  );
}
