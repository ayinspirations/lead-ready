"use client";
import { ArrowRight, CalendarClock, PenLine, Play } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AiStatusLine, useAiStatus } from "@/components/ai-status";
import { makeTraining } from "@/components/start-training";
import { CaseRow, HeroCase, nr } from "@/components/case-cards";
import { useData } from "@/components/data";
import { Spur } from "@/components/spur";
import { AvatarStack, Button, ErrorNote, H2, Panel, Pill, ScoreValue, Skeleton } from "@/components/ui";
import { CASES, caseById } from "@/lib/cases";
import { competenceLabel, scoreBand } from "@/lib/model";
import { caseState, completed, learningFields, recommendations, weekStats } from "@/lib/progress";

function greeting() {
  const h = new Date().getHours();
  return h < 11 ? "Guten Morgen" : h < 18 ? "Hallo" : "Guten Abend";
}

export default function Heute() {
  const { ready, profile, trainings, error, putTraining } = useData();
  const [now] = useState(() => Date.now());
  const [starting, setStarting] = useState(false);
  const router = useRouter();
  const ai = useAiStatus();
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

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.35fr_1fr] lg:gap-5 [&>*]:min-w-0">
        {next && (
          <HeroCase
            c={next.case}
            reason={next.reason}
            state={next.state}
            level={next.level}
            action={
              <>
                <Button
                  size="lg"
                  className="h-12 px-5"
                  loading={starting}
                  disabled={!ai || (!ai.demo && !ai.available)}
                  onClick={async () => {
                    setStarting(true);
                    const t = makeTraining(next.case, { mode: "training", persona: next.case.persona, level: next.level });
                    await putTraining(t);
                    router.push(`/gespraech/${t.id}`);
                  }}
                >
                  Gespräch starten <ArrowRight size={18} />
                </Button>
                <Link href={`/fall/${next.case.id}`} className="inline-flex h-12 items-center whitespace-nowrap rounded-full px-3 text-[15px] font-medium text-text hover:bg-white/[0.08]">
                  Briefing
                </Link>
              </>
            }
          />
        )}

        <div className="grid min-w-0 grid-cols-1 content-start gap-4 lg:gap-5">
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <Link href="/katalog" className="flex min-h-[140px] flex-col rounded-[var(--radius-xl)] bg-lavender sm:min-h-[176px] p-4 text-lavender-ink transition-[filter] hover:brightness-105 sm:p-5">
              <AvatarStack ids={CASES.slice(0, 3).map((c) => c.employee)} size={30} />
              <div className="mt-auto">
                <div className="text-[44px] font-semibold leading-none tracking-[-0.04em] num sm:text-[52px]">
                  {trainedCases}
                  <span className="text-[22px] font-medium opacity-60 sm:text-[26px]">/{CASES.length}</span>
                </div>
                <div className="mt-2 text-[14px] font-medium opacity-80">Fälle trainiert</div>
                <div className="text-[12px] opacity-70 num">{new Set(done.map((t) => caseById(t.caseId)?.category).filter(Boolean)).size} von 6 Bereichen</div>
              </div>
            </Link>
            <Link href="/fortschritt" className="flex min-h-[140px] flex-col rounded-[var(--radius-xl)] bg-butter sm:min-h-[176px] p-4 text-butter-ink transition-[filter] hover:brightness-105 sm:p-5">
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
                <div className="mt-2 truncate text-[14px] font-medium opacity-80">Trainings diese Woche</div>
                <div className="text-[12px] opacity-70 num">{week.seconds === 0 ? "noch keine Zeit" : week.seconds < 60 ? "unter 1 Min. trainiert" : `${Math.round(week.seconds / 60)} Min. trainiert`}</div>
              </div>
            </Link>
          </div>


          <Panel className="p-5">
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

          <Panel className="p-5">
            <H2 action={<Link href={`/katalog?lernfeld=${fields[0]}`} className="text-sm text-text-2 hover:text-text">Gezielt trainieren</Link>}>Deine Lernfelder</H2>
            <div className="flex flex-wrap gap-2">
              {fields.map((f) => (
                <Link key={f} href={`/katalog?lernfeld=${f}`} className="inline-flex h-9 items-center rounded-full border border-line-strong bg-white/[0.04] px-3.5 text-[14px] transition-colors hover:bg-white/[0.09]">
                  {competenceLabel(f)}
                </Link>
              ))}
            </div>
            <p className="mt-3 text-[13px] text-text-3">{done.length < 2 ? "Aus deinen Angaben. Nach den ersten Gesprächen aus deinen Analysen." : "Aus deinen bisherigen Gesprächsanalysen."}</p>
          </Panel>
        </div>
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
