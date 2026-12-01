"use client";
import { ArrowDown, ArrowUp, Minus } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { categoryLabel, nr } from "@/components/case-cards";
import { useData } from "@/components/data";
import { PageHeader } from "@/components/shell";
import { ButtonLink, H2, Panel, Pill, ScoreValue, Skeleton, cx } from "@/components/ui";
import { CASES, caseById } from "@/lib/cases";
import { CATEGORIES, COMPETENCES, LEARNING_STATES, LEVELS, MODES, competenceLabel, type CompetenceId, type LearningState } from "@/lib/model";
import { bestScore, caseState, competenceProfile, completed, learningFields, readiness, strengths, weekStats } from "@/lib/progress";

export default function Fortschritt() {
  const { ready, trainings, profile, updateProfile } = useData();
  const prof = competenceProfile(trainings);
  const seen = profile.seenCompetences ?? {};
  const [changed, setChanged] = useState<Set<CompetenceId>>(new Set());

  useEffect(() => {
    if (!ready) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- snapshot which values changed since the last visit
    setChanged(new Set(prof.filter((p) => p.value !== null && seen[p.id] !== undefined && seen[p.id] !== p.value).map((p) => p.id)));
    const values = Object.fromEntries(prof.filter((p) => p.value !== null).map((p) => [p.id, p.value as number]));
    const differs = Object.entries(values).some(([k, v]) => seen[k as CompetenceId] !== v);
    if (!differs) return;
    const id = setTimeout(() => updateProfile({ seenCompetences: values }), 2500);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  if (!ready) return <Skeleton className="h-[70vh]" />;

  const done = completed(trainings);
  const r = readiness(trainings);
  const week = weekStats(trainings);
  const states = CASES.map((c) => caseState(c.id, trainings));
  const stateCounts = (Object.keys(LEARNING_STATES) as LearningState[]).map((s) => ({ s, n: states.filter((x) => x === s).length }));
  const strong = strengths(trainings);
  const fields = learningFields(trainings, profile);
  const history = [...done].reverse().slice(-14);

  return (
    <div className="rise">
      <PageHeader title="Fortschritt" sub="Wo du stehst, was sich entwickelt und was als Nächstes dran ist." />

      {done.length === 0 && (
        <div className="mb-6 flex flex-wrap items-center gap-4 rounded-[var(--radius-lg)] border border-dashed border-line-strong p-5">
          <p className="flex-1 text-[15px] text-text-2">Noch keine abgeschlossenen Trainings. Nach deinem ersten Gespräch füllt sich hier dein Kompetenzprofil.</p>
          <ButtonLink href="/heute">Zum ersten Training</ButtonLink>
        </div>
      )}

      <div className="mb-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <Tile tone="lavender" value={<><span className="num">{r.score}</span><span className="text-[24px] opacity-60">%</span></>} label="Assessment-Bereitschaft" note="Orientierungswert" />
        <Tile tone="butter" value={<span className="num">{states.filter((s) => !["neu", "begonnen"].includes(s)).length}<span className="text-[24px] opacity-60">/{CASES.length}</span></span>} label="Fälle trainiert" />
        <Tile value={<span className="num">{week.streak}</span>} label={week.streak === 1 ? "Tag in Folge" : "Tage in Folge"} note={`${week.sessions} von ${profile.weeklyGoal} Trainings diese Woche`} />
        <Tile value={<ScoreValue value={done.length ? bestScore(trainings) : null} />} label="Persönliche Bestleistung" note={done.length ? "beste Gesamtbewertung" : undefined} />
      </div>

      <div className="mb-5 grid grid-cols-1 gap-5 [&>*]:min-w-0 lg:grid-cols-[1.2fr_1fr]">
        <Panel>
          <H2 action={<span className="text-[13px] text-text-3">gewichtet nach Aktualität</span>}>Kompetenzprofil</H2>
          <ul className="space-y-3.5">
            {COMPETENCES.map((def) => {
              const p = prof.find((x) => x.id === def.id)!;
              const delta = p.value !== null && p.previous !== null ? Math.round((p.value - p.previous) * 10) / 10 : null;
              const isChanged = changed.has(def.id);
              return (
                <li key={def.id} className={cx("rounded-[var(--radius-sm)] p-2 -m-2", isChanged && "changed bg-butter/[0.06]")}>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[15px]">
                      {def.label}
                      {isChanged && <span className="ml-2 text-[12px] font-medium text-butter">verändert</span>}
                    </span>
                    <span className="flex items-center gap-2">
                      {delta !== null && delta !== 0 && (
                        <span className={cx("flex items-center text-[12px] num", delta > 0 ? "text-good" : "text-bad")}>
                          {delta > 0 ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                          {Math.abs(delta).toLocaleString("de-DE")}
                        </span>
                      )}
                      {delta === 0 && <Minus size={12} className="text-text-3" />}
                      <span className="w-8 text-right font-semibold">
                        <ScoreValue value={p.value} />
                      </span>
                    </span>
                  </div>
                  <div className="relative mt-1.5 h-2 rounded-full bg-panel-3">
                    {p.value !== null && (
                      <span
                        className="absolute inset-y-0 left-0 rounded-full transition-[width] duration-500"
                        style={{ width: `${p.value * 10}%`, background: p.value >= 7 ? "var(--good)" : p.value >= 5 ? "var(--mid)" : "var(--bad)" }}
                      />
                    )}
                    {p.previous !== null && <span className="absolute -top-0.5 h-3 w-0.5 rounded bg-text/60" style={{ left: `${p.previous * 10}%` }} title="vorher" />}
                  </div>
                  <div className="mt-1 text-[12px] text-text-3 num">{p.samples ? `${p.samples} ${p.samples === 1 ? "Bewertung" : "Bewertungen"}` : "noch nicht beobachtet"}</div>
                </li>
              );
            })}
          </ul>
        </Panel>

        <div className="grid content-start gap-5">
          <Panel>
            <H2>Stärken und Lernfelder</H2>
            <div className="mb-2 text-[13px] font-medium text-text-3">Stärken</div>
            <div className="mb-5 flex flex-wrap gap-2">
              {strong.length ? strong.map((s) => <Pill key={s} tone="good">{competenceLabel(s)}</Pill>) : <span className="text-[14px] text-text-2">Zeigen sich ab Werten von 7.</span>}
            </div>
            <div className="mb-2 text-[13px] font-medium text-text-3">Lernfelder</div>
            <div className="flex flex-wrap gap-2">
              {fields.map((s) => (
                <Link key={s} href={`/katalog?lernfeld=${s}`} className="inline-flex h-7 items-center rounded-full bg-lavender/15 px-3 text-[13px] font-medium text-lavender hover:bg-lavender/25">
                  {competenceLabel(s)}
                </Link>
              ))}
            </div>
          </Panel>

          <Panel>
            <H2>Assessment-Bereitschaft</H2>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-[14px]">
              <Fact k="Bereiche abgedeckt" v={`${Math.round(r.coverage * 6)} von 6`} />
              <Fact k="Durchschnitt" v={r.avg !== null ? `${r.avg.toLocaleString("de-DE", { maximumFractionDigits: 1 })} / 10` : "–"} />
              <Fact k="Konstanz" v={r.consistency !== null ? (r.consistency > 0.75 ? "hoch" : r.consistency > 0.5 ? "mittel" : "schwankend") : "–"} />
              <Fact k="Höchste Stufe" v={r.maxLevel ? `${r.maxLevel} · ${LEVELS[r.maxLevel - 1].label}` : "–"} />
              <Fact k="Simulationen" v={`${r.exams}${r.examAvg !== null ? ` · Ø ${r.examAvg.toLocaleString("de-DE", { maximumFractionDigits: 1 })}` : ""}`} />
              <Fact k="Offene Bereiche" v={r.open.length ? r.open.map(competenceLabel).join(", ") : "–"} />
            </dl>
            <p className="mt-4 text-[12px] leading-relaxed text-text-3">
              Eine Orientierung aus deinen Trainings – keine Garantie für ein reales Assessment und keine validierte Eignungsdiagnostik.
            </p>
            <ButtonLink href="/pruefung" variant="secondary" size="sm" className="mt-4">
              Assessment simulieren
            </ButtonLink>
          </Panel>
        </div>
      </div>

      <div className="mb-5 grid grid-cols-1 gap-5 [&>*]:min-w-0 lg:grid-cols-2">
        <Panel>
          <H2>Lernstände im Katalog</H2>
          <div className="flex h-3 overflow-hidden rounded-full" aria-hidden>
            {stateCounts.filter((x) => x.n).map(({ s, n }) => (
              <span key={s} style={{ width: `${(n / CASES.length) * 100}%`, background: LEARNING_STATES[s].tone === "muted" ? "var(--panel-3)" : `var(--${LEARNING_STATES[s].tone})` }} />
            ))}
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-[14px]">
            {stateCounts.map(({ s, n }) => (
              <li key={s}>
                <Link href={`/katalog?stand=${s}`} className="flex items-center justify-between gap-2 hover:text-text">
                  <span className="flex items-center gap-2 text-text-2">
                    <span className="size-2 rounded-full" style={{ background: LEARNING_STATES[s].tone === "muted" ? "var(--panel-3)" : `var(--${LEARNING_STATES[s].tone})` }} />
                    {LEARNING_STATES[s].label}
                  </span>
                  <span className="num">{n}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-5 space-y-2 border-t border-line pt-4">
            {CATEGORIES.map((k) => {
              const list = CASES.filter((c) => c.category === k.id);
              const trained = list.filter((c) => !["neu", "begonnen"].includes(caseState(c.id, trainings))).length;
              return (
                <div key={k.id} className="flex items-center gap-3 text-[13px]">
                  <span className="w-[150px] shrink-0 truncate text-text-2">{k.label}</span>
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-panel-3">
                    <span className="block h-full rounded-full bg-butter" style={{ width: `${(trained / list.length) * 100}%` }} />
                  </span>
                  <span className="w-10 text-right text-text-3 num">
                    {trained}/{list.length}
                  </span>
                </div>
              );
            })}
          </div>
        </Panel>

        <Panel>
          <H2>Verlauf</H2>
          {history.length === 0 ? (
            <p className="text-[14px] text-text-2">Deine Gesamtbewertungen erscheinen hier im Zeitverlauf.</p>
          ) : (
            <>
              <div className="flex h-[150px] items-end gap-1.5 border-b border-line pb-1" role="img" aria-label="Gesamtbewertungen der letzten Trainings">
                {history.map((t) => (
                  <Link key={t.id} href={`/debrief/${t.id}`} className="group flex h-full max-w-[48px] flex-1 flex-col items-center justify-end gap-1">
                    <span className="text-[11px] font-medium text-text-2 num">{(t.overall ?? 0).toLocaleString("de-DE", { maximumFractionDigits: 1 })}</span>
                    <span
                      className="block min-h-1 w-full rounded-t-[6px] transition-[filter] group-hover:brightness-110"
                      style={{ height: `${(t.overall ?? 0) * 10}%`, background: t.mode === "pruefung" ? "var(--butter)" : "var(--lavender)" }}
                    />
                  </Link>
                ))}
              </div>
              <div className="mt-1 flex gap-1.5" aria-hidden>
                {history.map((t) => (
                  <span key={t.id} className="max-w-[48px] flex-1 text-center text-[10px] text-text-3 num">
                    {new Date(t.completedAt ?? t.startedAt).toLocaleDateString("de-DE", { day: "numeric", month: "numeric" })}
                  </span>
                ))}
              </div>
              <div className="mt-2 flex gap-4 text-[12px] text-text-3">
                <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-lavender" /> Training</span>
                <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-butter" /> Prüfungssimulation</span>
              </div>
            </>
          )}
          <ul className="mt-4 divide-y divide-line">
            {done.slice(0, 6).map((t) => {
              const c = t.customCase ?? caseById(t.caseId);
              return (
                <li key={t.id}>
                  <Link href={`/debrief/${t.id}`} className="flex items-center justify-between gap-3 py-2.5">
                    <span className="min-w-0">
                      <span className="block truncate text-[14px]">
                        {c?.nr ? <span className="text-text-3 num">{nr(c.nr)} · </span> : null}
                        {c?.title ?? "Fall"}
                      </span>
                      <span className="text-[12px] text-text-3">
                        {new Date(t.completedAt ?? t.startedAt).toLocaleDateString("de-DE", { day: "numeric", month: "short" })} · {MODES[t.mode].label}
                        {c?.nr ? ` · ${categoryLabel(c.category)}` : ""}
                      </span>
                    </span>
                    <span className="font-semibold num">
                      <ScoreValue value={t.overall} />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Panel>
      </div>
    </div>
  );
}

function Tile({ value, label, note, tone }: { value: React.ReactNode; label: string; note?: string; tone?: "lavender" | "butter" }) {
  return (
    <div
      className={cx("flex min-h-[148px] flex-col justify-between rounded-[var(--radius-xl)] p-4 sm:p-5", !tone && "glass")}
      style={tone ? { background: `var(--${tone})`, color: `var(--${tone}-ink)` } : undefined}
    >
      <div className="text-[44px] font-semibold leading-none tracking-[-0.04em]">{value}</div>
      <div>
        <div className="mt-3 text-[14px] font-medium">{label}</div>
        {note && <div className={cx("text-[12px]", tone ? "opacity-70" : "text-text-3")}>{note}</div>}
      </div>
    </div>
  );
}

function Fact({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="text-[12px] text-text-3">{k}</dt>
      <dd className="mt-0.5">{v}</dd>
    </div>
  );
}
