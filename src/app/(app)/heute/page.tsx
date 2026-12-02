"use client";
import { ArrowRight, CalendarClock, Clock, Flame, PenLine, Play } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { AiStatusLine } from "@/components/ai-status";
import { CaseRow, categoryLabel, nr } from "@/components/case-cards";
import { useData } from "@/components/data";
import { DemoReel } from "@/components/demo-reel";
import { Spur } from "@/components/spur";
import { AvatarStack, ErrorNote, H2, LevelPill, Panel, Pill, ScoreValue, Skeleton } from "@/components/ui";
import { CASES, caseById, type Case } from "@/lib/cases";
import { competenceLabel, scoreBand } from "@/lib/model";
import { bestScore, caseState, completed, learningFields, recommendations, weekStats } from "@/lib/progress";

function greeting() {
  const h = new Date().getHours();
  return h < 11 ? "Guten Morgen" : h < 18 ? "Hallo" : "Guten Abend";
}

export default function Heute() {
  const { ready, profile, trainings, error } = useData();
  const [now] = useState(() => Date.now());
  if (!ready) return <HeuteSkeleton />;

  const recs = recommendations(trainings, profile, 3);
  const next = recs[0];
  const done = completed(trainings);
  const trainedCases = new Set(done.map((t) => t.caseId).filter((id) => caseById(id))).size;
  const week = weekStats(trainings);
  const fields = learningFields(trainings, profile);
  const last = done[0];
  const lastCase = last ? (last.customCase ?? caseById(last.caseId)) : null;
  const open = trainings.filter((t) => t.status === "laufend").slice(0, 2);
  const daysToAssessment = profile.assessmentDate ? Math.ceil((new Date(profile.assessmentDate).getTime() - now) / 86_400_000) : null;
  const motivation = motivate({ done: done.length, sessions: week.sessions, goal: profile.weeklyGoal, streak: week.streak, lastScore: last?.overall ?? null, days: daysToAssessment, name: profile.name });

  return (
    <div className="rise">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-3 md:mb-8">
        <div>
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-[-0.025em] md:text-[34px]">
            {greeting()}
            {profile.name ? `, ${profile.name}` : ""}
          </h1>
          <div className="mt-2">
            <AiStatusLine />
          </div>
        </div>
        {daysToAssessment !== null && daysToAssessment >= 0 && (
          <Pill tone="butter" className="h-8">
            <CalendarClock size={15} /> Assessment in <span className="num">{daysToAssessment}</span> {daysToAssessment === 1 ? "Tag" : "Tagen"}
          </Pill>
        )}
      </header>
      {error && <div className="mb-6"><ErrorNote>{error}</ErrorNote></div>}

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5 [&>*]:min-w-0">
        {next && <NextCard c={next.case} reason={next.reason} level={next.level} motivation={motivation} />}
        {done.length === 0 ? (
          <DemoReel className="col-span-2 lg:row-span-2" />
        ) : (
          <>

        <Link href="/katalog" className="flex min-h-[150px] flex-col rounded-[var(--radius-xl)] bg-lavender p-4 text-lavender-ink transition-[filter] hover:brightness-105 sm:min-h-[176px] sm:p-5">
          <AvatarStack ids={CASES.slice(0, 3).map((c) => c.employee)} size={28} />
          <div className="mt-auto">
            <div className="text-[44px] font-semibold leading-none tracking-[-0.04em] num sm:text-[52px]">
              {trainedCases}
              <span className="text-[22px] font-medium opacity-60 sm:text-[26px]">/{CASES.length}</span>
            </div>
            <div className="mt-2 text-[14px] font-medium opacity-80">Fälle trainiert</div>
            <div className="text-[12px] opacity-70 num">{new Set(done.map((t) => caseById(t.caseId)?.category).filter(Boolean)).size} von 6 Bereichen</div>
          </div>
        </Link>
        <Link href="/fortschritt" className="flex min-h-[150px] flex-col rounded-[var(--radius-xl)] bg-butter p-4 text-butter-ink transition-[filter] hover:brightness-105 sm:min-h-[176px] sm:p-5">
          <div className="flex gap-1" aria-label={`${week.sessions} von ${profile.weeklyGoal} Trainings diese Woche`}>
            {Array.from({ length: Math.max(profile.weeklyGoal, week.sessions) }).map((_, i) => (
              <span key={i} className="h-2 flex-1 rounded-full" style={{ background: i < week.sessions ? "var(--butter-ink)" : "rgba(58,42,0,0.18)" }} />
            ))}
          </div>
          <div className="mt-auto">
            <div className="text-[44px] font-semibold leading-none tracking-[-0.04em] num sm:text-[52px]">
              {week.sessions}
              <span className="text-[22px] font-medium opacity-60 sm:text-[26px]">/{profile.weeklyGoal}</span>
            </div>
            <div className="mt-2 truncate text-[14px] font-medium opacity-80">Diese Woche</div>
            <div className="text-[12px] opacity-70 num">{week.seconds === 0 ? "noch keine Zeit" : week.seconds < 60 ? "unter 1 Min. trainiert" : `${Math.round(week.seconds / 60)} Min. trainiert`}</div>
          </div>
        </Link>


        <Panel className="col-span-2 p-5 lg:col-span-1">
          <H2>Lernfelder</H2>
          <div className="flex flex-wrap gap-2">
            {fields.map((f) => (
              <Link key={f} href={`/katalog?lernfeld=${f}`} className="inline-flex h-9 items-center rounded-full border border-line-strong bg-white/[0.04] px-3.5 text-[14px] transition-colors hover:bg-white/[0.09]">
                {competenceLabel(f)}
              </Link>
            ))}
          </div>
          <p className="mt-3 text-[13px] text-text-3">{done.length < 2 ? "Aus deinen Angaben. Nach den ersten Gesprächen aus deinen Analysen." : "Aus deinen bisherigen Gesprächsanalysen."}</p>
        </Panel>

        <Link href="/fortschritt" className="glass col-span-2 flex min-h-[120px] flex-col rounded-[var(--radius-xl)] p-5 transition-colors hover:bg-white/[0.06] lg:col-span-1 lg:min-h-[176px]">
          <Flame size={20} className={week.streak ? "text-butter" : "text-text-3"} />
          <div className="mt-auto">
            <div className="text-[40px] font-semibold leading-none tracking-[-0.04em] num">{week.streak}</div>
            <div className="mt-2 text-[14px] font-medium">{week.streak === 1 ? "Tag in Folge" : "Tage in Folge"}</div>
            <div className="text-[12px] text-text-3">{done.length ? <>Bestleistung <ScoreValue value={bestScore(trainings)} /> / 10</> : "Starte heute deine Serie"}</div>
          </div>
        </Link>

          </>
        )}

        <Panel className="col-span-2 p-5 lg:col-span-4">
          <H2 action={last ? <Link href={`/debrief/${last.id}`} className="text-sm text-text-2 hover:text-text">Debrief öffnen</Link> : null}>Letztes Gespräch</H2>
          {last && last.analysis && lastCase ? (
            <Link href={`/debrief/${last.id}`} className="block">
              <div className="mb-3 flex items-baseline justify-between gap-3">
                <p className="min-w-0 truncate text-[15px]">
                  {lastCase.nr ? <span className="num text-text-3">{nr(lastCase.nr)} · </span> : null}
                  {lastCase.title}
                </p>
                <span className="shrink-0 text-[22px] font-semibold num">
                  <ScoreValue value={last.overall} />
                  <span className="text-sm font-normal text-text-3">/10</span>
                </span>
              </div>
              <Spur track={last.analysis.track} compact />
              <p className="mt-3 text-[13px] text-text-3">{scoreBand(Math.round(last.overall ?? 0))}</p>
            </Link>
          ) : (
            <p className="text-[14px] leading-relaxed text-text-2">Nach deinem ersten Gespräch erscheint hier deine Gesprächsspur: jede deiner Aussagen, eingeordnet in die fünf Gesprächsschritte.</p>
          )}
        </Panel>
      </div>

      {open.length > 0 && (
        <section className="mt-10">
          <H2>Begonnene Gespräche</H2>
          <div className="grid grid-cols-1 gap-3 [&>*]:min-w-0 md:grid-cols-2">
            {open.map((t) => {
              const c = t.customCase ?? caseById(t.caseId);
              if (!c) return null;
              return (
                <Link key={t.id} href={`/gespraech/${t.id}`} className="solid flex items-center gap-4 rounded-[var(--radius-lg)] p-4 hover:bg-panel-2">
                  <span className="grid size-10 place-items-center rounded-full bg-butter text-butter-ink">
                    <Play size={16} fill="currentColor" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{c.title}</span>
                    <span className="text-[13px] text-text-3 num">{t.messages.filter((m) => m.role === "leader").length} Aussagen · fortsetzen</span>
                  </span>
                  <ArrowRight size={18} className="text-text-3" />
                </Link>
              );
            })}
          </div>
        </section>
      )}

      <section className="mt-10">
        <H2 action={<Link href="/katalog" className="text-sm text-text-2 hover:text-text">Alle {CASES.length} Fälle</Link>}>Ebenfalls passend</H2>
        <div className="grid grid-cols-1 gap-3 [&>*]:min-w-0 md:grid-cols-2 xl:grid-cols-3">
          {recs.slice(1).map((r) => (
            <CaseRow key={r.case.id} c={r.case} state={caseState(r.case.id, trainings)} reason={r.reason} href={`/fall/${r.case.id}`} />
          ))}
          <Link href="/frei" className="solid flex items-center gap-4 rounded-[var(--radius-lg)] p-4 transition-colors hover:bg-panel-2">
            <span className="grid size-[84px] shrink-0 place-items-center rounded-[14px] bg-white/[0.05] text-text-2 sm:size-[96px]">
              <PenLine size={26} strokeWidth={1.6} />
            </span>
            <span className="min-w-0">
              <span className="block font-semibold">Eigene Situation trainieren</span>
              <span className="mt-1 block text-[13px] leading-snug text-text-2">Bereite ein echtes Gespräch vor – anonymisiert beschrieben.</span>
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}

type Motivation = { title: string; text: string };

function motivate(m: { done: number; sessions: number; goal: number; streak: number; lastScore: number | null; days: number | null; name: string }): Motivation {
  if (m.done === 0) return { title: "Dein erstes Gespräch wartet.", text: "Rund 10 Minuten Vorbereitung, 15 Minuten Gespräch – danach weißt du, wo du stehst." };
  let text = "Ein Gespräch dauert etwa 25 Minuten. Jedes macht dich sicherer.";
  if (m.lastScore !== null && m.lastScore < 6) text = `Dein letztes Gespräch lag bei ${m.lastScore.toLocaleString("de-DE")}. Heute holst du mehr raus.`;
  else if (m.streak >= 2) text = `${m.streak} Tage in Folge – bleib dran, das ist der Unterschied.`;
  if (m.days !== null && m.days >= 0 && m.days <= 30) text = `Noch ${m.days} ${m.days === 1 ? "Tag" : "Tage"} bis zu deinem Assessment – jedes Gespräch zählt.`;
  const left = m.goal - m.sessions;
  if (left > 0) return { title: left === 1 ? "Noch ein Training bis zu deinem Wochenziel." : `Noch ${left} Trainings bis zu deinem Wochenziel.`, text };
  return { title: "Wochenziel erreicht. Stark.", text: "Ein zusätzliches Training festigt, was du gelernt hast." };
}

function NextCard({ c, reason, level, motivation }: { c: Case; reason: string; level: number; motivation: Motivation }) {
  return (
    <section className="glass relative isolate col-span-2 flex flex-col overflow-hidden rounded-[var(--radius-xl)] p-5 [clip-path:inset(0_round_var(--radius-xl))] sm:p-6 lg:row-span-2">
      <div className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-butter/[0.12] blur-3xl" aria-hidden />
      <h2 className="max-w-[22ch] text-[24px] font-semibold leading-[1.15] tracking-[-0.02em] text-balance sm:text-[28px]">{motivation.title}</h2>
      <p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-text-2">{motivation.text}</p>
      <Link href={`/fall/${c.id}`} className="mt-5 flex items-start gap-4 rounded-[var(--radius-lg)] border border-line bg-white/[0.03] p-4 transition-colors hover:bg-white/[0.06]">
        <span className="text-[40px] font-semibold leading-none tracking-[-0.04em] text-butter num">{String(c.nr).padStart(2, "0")}</span>
        <span className="min-w-0">
          <span className="block text-[17px] font-semibold leading-snug tracking-[-0.01em] text-balance">{c.title}</span>
          <span className="mt-1 block text-[13px] leading-snug text-text-2">{reason}</span>
          <span className="mt-2 flex flex-wrap items-center gap-2">
            <Pill>{categoryLabel(c.category)}</Pill>
            <LevelPill level={level} />
            <Pill>
              <Clock size={13} /> ca. 25 Min.
            </Pill>
          </span>
        </span>
      </Link>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Link
          href={`/fall/${c.id}`}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-butter px-6 font-medium text-butter-ink shadow-[0_10px_24px_-12px_rgba(255,215,110,0.7)] transition-[filter,transform] duration-150 hover:brightness-105 active:scale-[0.985]"
        >
          Vorbereiten und starten <ArrowRight size={18} />
        </Link>
        <Link href="/katalog" className="inline-flex h-12 items-center rounded-full px-4 text-[15px] font-medium text-text-2 hover:bg-white/[0.06] hover:text-text">
          Anderen Fall wählen
        </Link>
      </div>
    </section>
  );
}

function HeuteSkeleton() {
  return (
    <div>
      <Skeleton className="mb-3 h-9 w-64" />
      <Skeleton className="mb-8 h-5 w-80" />
      <div className="grid gap-4 lg:grid-cols-[1.35fr_1fr]">
        <Skeleton className="h-[480px] rounded-[var(--radius-xl)]" />
        <div className="grid gap-4">
          <div className="grid grid-cols-2 gap-4">
            <Skeleton className="h-[176px]" />
            <Skeleton className="h-[176px]" />
          </div>
          <Skeleton className="h-[140px]" />
          <Skeleton className="h-[150px]" />
        </div>
      </div>
    </div>
  );
}
