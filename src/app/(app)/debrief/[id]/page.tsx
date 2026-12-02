"use client";
import { ArrowLeft, Check, MessageSquareText, RotateCcw, Sparkles, TriangleAlert } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { CaseRow, categoryLabel, nr } from "@/components/case-cards";
import { useData } from "@/components/data";
import { Spur } from "@/components/spur";
import { ButtonLink, ErrorNote, H2, Panel, Pill, Portrait, ScoreValue, Skeleton, cx } from "@/components/ui";
import { caseById } from "@/lib/cases";
import { COMPETENCES, MODES, STEPS, competenceLabel, scoreBand } from "@/lib/model";
import { castById, firstName, personaById } from "@/lib/people";
import { caseState, recommendations } from "@/lib/progress";
import type { Coverage, Message, Moment, Training } from "@/lib/types";

const Q = { stark: { label: "wirksam", tone: "good" }, ok: { label: "teilweise wirksam", tone: "mid" }, schwach: { label: "wenig wirksam", tone: "bad" } } as const;

export default function Debrief() {
  const { id } = useParams<{ id: string }>();
  const { ready, trainings, profile, putTraining } = useData();
  const t = trainings.find((x) => x.id === id);
  const [sel, setSel] = useState<number | null>(null);

  useEffect(() => {
    if (t && t.status === "abgeschlossen" && !t.seenAt) putTraining({ ...t, seenAt: new Date().toISOString() });
  }, [t, putTraining]);

  const c = t ? (t.customCase ?? caseById(t.caseId)) : undefined;
  const a = t?.analysis;
  const [transcript, setTranscript] = useState<Message[]>([]);
  useEffect(() => {
    if (!t) return;
    let m: Message[] = t.messages ?? [];
    if (!m.length) {
      try {
        m = JSON.parse(sessionStorage.getItem(`lead:transcript:${t.id}`) ?? "[]");
      } catch {}
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the transcript lives only in this tab
    setTranscript(m);
  }, [t]);
  const leaderMsgs = useMemo(() => {
    if (!t) return [];
    const out: { idx: number; turn: number }[] = [];
    let k = 0;
    transcript.forEach((m, i) => m.role === "leader" && out.push({ idx: i, turn: k++ }));
    return out;
  }, [t, transcript]);

  if (!ready) return <Skeleton className="h-[70vh]" />;
  if (!t || !c) return <ErrorNote action={<Link href="/heute" className="underline">Zu Heute</Link>}>Diese Analyse wurde nicht gefunden.</ErrorNote>;
  if (!a)
    return (
      <ErrorNote action={<Link href={`/gespraech/${t.id}`} className="underline">Zum Gespräch</Link>}>
        Für dieses Gespräch gibt es noch keine Analyse. Öffne das Gespräch und beende es, um sie zu erstellen.
      </ErrorNote>
    );

  const e = castById(c.employee);
  const select = (turn: number) => {
    setSel(turn);
    const target = document.getElementById(`moment-${turn}`) ?? document.getElementById(`turn-${turn}`);
    if (target) {
      if (!document.getElementById(`moment-${turn}`)) (document.getElementById("transcript") as HTMLDetailsElement | null)?.setAttribute("open", "");
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };
  const recs = recommendations(trainings, profile, 2, a.learningFields).filter((r) => r.case.id !== c.id);
  const observed = a.competences.filter((x) => x.score !== null);
  const notObserved = a.competences.filter((x) => x.score === null);

  return (
    <div className="rise">
      <Link href="/heute" className="mb-5 inline-flex items-center gap-2 text-sm text-text-2 hover:text-text">
        <ArrowLeft size={16} /> Heute
      </Link>

      {a.demo && (
        <div className="mb-5 rounded-[var(--radius-md)] border border-lavender/30 bg-lavender/[0.08] px-4 py-3 text-[14px]">
          Demo-Auswertung ohne echte KI: Aufbau und Gesprächsspur sind echt, die Bewertung ist nur grob.
        </div>
      )}

      {/* verdict */}
      <section className="glass mb-5 grid gap-6 rounded-[var(--radius-xl)] p-5 sm:p-7 lg:grid-cols-[1fr_auto]">
        <div className="min-w-0">
          <div className="mb-3 flex flex-wrap gap-2">
            {c.nr ? <Pill>{nr(c.nr)}</Pill> : <Pill>Eigener Fall</Pill>}
            {c.nr ? <Pill>{categoryLabel(c.category)}</Pill> : null}
            <Pill tone={t.mode === "pruefung" ? "butter" : "lavender"}>{MODES[t.mode].label}</Pill>
            <Pill>Stufe {t.level}</Pill>
          </div>
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-[-0.025em] text-balance sm:text-[34px]">{c.title}</h1>
          <div className="mt-4 flex items-center gap-3 text-[14px] text-text-2">
            <Portrait person={e} size={32} />
            <span>
              mit {e.name} · {personaById(t.persona).label} ·{" "}
              {new Date(t.completedAt ?? t.startedAt).toLocaleDateString("de-DE", { day: "numeric", month: "long" })}
              {t.durationSec ? ` · ${Math.max(1, Math.round(t.durationSec / 60))} Min.` : ""}
            </span>
          </div>
          <p className="mt-5 max-w-[68ch] text-[17px] leading-relaxed">{a.summary}</p>
          {a.outcome && <p className="mt-2 max-w-[68ch] text-[15px] text-text-2">{a.outcome}</p>}
        </div>
        <div className="flex min-w-[180px] flex-col justify-between rounded-[var(--radius-lg)] bg-lavender p-5 text-lavender-ink">
          <div className="text-[14px] font-medium opacity-80">Gesamt</div>
          <div className="mt-6 text-[64px] font-semibold leading-none tracking-[-0.04em]">
            <ScoreValue value={a.overall} />
            <span className="text-[24px] font-medium opacity-55">/10</span>
          </div>
          <div className="mt-3 text-[14px] font-medium">{scoreBand(Math.round(a.overall))}</div>
        </div>
      </section>

      <PrepReview t={t} />

      {/* signature: the recording */}
      <Panel className="mb-5">
        <H2 action={<span className="text-[13px] text-text-3">{a.track.length} Aussagen</span>}>Gesprächsspur</H2>
        <Spur track={a.track} selected={sel} onSelect={select} />
        <StepCoverage track={a.track} />
      </Panel>

      <div className="mb-5 grid grid-cols-1 gap-5 [&>*]:min-w-0 lg:grid-cols-[1.15fr_1fr]">
        {/* moments */}
        <Panel>
          <H2>Schlüsselmomente</H2>
          <div className="space-y-4">
            {a.moments.length === 0 && <p className="text-text-2">Keine besonderen Momente markiert.</p>}
            {a.moments.map((m, i) => (
              <MomentCard key={i} m={m} employee={c.employee} active={sel === m.turn} />
            ))}
          </div>
        </Panel>

        {/* competences */}
        <Panel>
          <H2>Zehn Kompetenzen</H2>
          <ul className="space-y-4">
            {COMPETENCES.map((def) => {
              const s = a.competences.find((x) => x.id === def.id);
              if (!s || s.score === null) return null;
              return <CompetenceRow key={def.id} label={def.label} score={s.score} reason={s.reason} focus={a.learningFields.includes(def.id)} />;
            })}
          </ul>
          {notObserved.length > 0 && (
            <div className="mt-5 border-t border-line pt-4">
              <div className="mb-2 text-[13px] font-medium text-text-3">Nicht beobachtbar in diesem Gespräch</div>
              <ul className="space-y-1.5 text-[14px] text-text-2">
                {notObserved.map((x) => (
                  <li key={x.id}>
                    <span className="text-text">{competenceLabel(x.id)}</span> – {x.reason || "kam im Gespräch nicht vor."}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <p className="mt-4 text-[12px] text-text-3">
            {observed.length} von 10 bewertet · Skala 1–10. Lernfeedback, keine Eignungsdiagnostik.
          </p>
        </Panel>
      </div>

      <div className="mb-5 grid gap-5 md:grid-cols-2">
        <Panel>
          <H2>Was du gut gemacht hast</H2>
          <ul className="space-y-3">
            {a.strengths.map((s, i) => (
              <li key={i} className="flex gap-3 text-[15px] leading-relaxed">
                <Check size={18} className="mt-0.5 shrink-0 text-good" />
                {s}
              </li>
            ))}
          </ul>
        </Panel>
        <Panel>
          <H2>Woran du arbeiten kannst</H2>
          <ul className="space-y-3">
            {a.improvements.map((s, i) => (
              <li key={i} className="flex gap-3 text-[15px] leading-relaxed">
                <TriangleAlert size={18} className="mt-0.5 shrink-0 text-mid" />
                {s}
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      {transcript.length === 0 ? (
        <p className="mb-5 rounded-[var(--radius-lg)] border border-line px-5 py-4 text-[14px] text-text-2">
          Der Gesprächsverlauf wird aus Datenschutzgründen nicht gespeichert. Er war nur direkt nach dem Gespräch sichtbar; die Analyse bleibt erhalten.
        </p>
      ) : (
      <details id="transcript" className="glass group mb-5 rounded-[var(--radius-xl)] p-5 sm:p-6">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-[19px] font-semibold">
            <MessageSquareText size={20} className="text-text-3" /> Gesprächsverlauf
          </span>
          <span className="text-sm text-text-2 group-open:hidden">Anzeigen</span>
          <span className="hidden text-sm text-text-2 group-open:inline">Ausblenden</span>
        </summary>
        <ol className="mt-5 space-y-3">
          {transcript.map((m, i) => {
            const lm = leaderMsgs.find((x) => x.idx === i);
            const tp = lm ? a.track[lm.turn] : null;
            return (
              <li
                key={i}
                id={lm ? `turn-${lm.turn}` : undefined}
                className={cx("flex gap-3 rounded-[var(--radius-md)] p-2 transition-colors", lm && sel === lm.turn && "bg-white/[0.05]")}
              >
                <span className="w-[86px] shrink-0 pt-0.5 text-[12px] text-text-3">
                  {m.role === "leader" ? (
                    <span className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full" style={{ background: tp?.step ? `var(--step-${tp.step})` : "var(--text-3)" }} />
                      Du
                    </span>
                  ) : (
                    firstName(e)
                  )}
                </span>
                <p className={cx("text-[15px] leading-relaxed", m.role === "employee" && "text-text-2")}>{m.text}</p>
              </li>
            );
          })}
        </ol>
        <p className="mt-4 text-[12px] text-text-3">Der Verlauf wird nicht gespeichert und verschwindet, wenn du diese Seite verlässt.</p>
      </details>
      )}

      <Panel>
        <H2>Was du als Nächstes trainieren solltest</H2>
        {a.next && <p className="mb-4 max-w-[68ch] text-[16px] leading-relaxed">{a.next}</p>}
        <div className="mb-5 flex flex-wrap gap-2">
          {a.learningFields.map((f) => (
            <Link key={f} href={`/katalog?lernfeld=${f}`} className="inline-flex h-9 items-center gap-1.5 rounded-full bg-lavender/15 px-3.5 text-[14px] text-lavender hover:bg-lavender/25">
              <Sparkles size={14} /> {competenceLabel(f)}
            </Link>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-3 [&>*]:min-w-0 md:grid-cols-2">
          {recs.map((r) => (
            <CaseRow key={r.case.id} c={r.case} state={caseState(r.case.id, trainings)} reason={r.reason} href={`/fall/${r.case.id}`} />
          ))}
        </div>
        {c.nr ? (
          <div className="mt-5 flex flex-wrap gap-3">
            <ButtonLink href={`/fall/${c.id}`} variant="secondary">
              <RotateCcw size={16} /> Diesen Fall erneut trainieren
            </ButtonLink>
          </div>
        ) : null}
      </Panel>
    </div>
  );
}

function StepCoverage({ track }: { track: { step: number }[] }) {
  return (
    <div className="mt-6 grid grid-cols-5 gap-2 border-t border-line pt-5">
      {STEPS.map((s) => {
        const n = track.filter((t) => t.step === s.id).length;
        return (
          <div key={s.id} className="min-w-0">
            <div className="h-1.5 rounded-full" style={{ background: n ? `var(--step-${s.id})` : "var(--panel-3)" }} />
            <div className="mt-2 truncate text-[12px] font-medium sm:text-[13px]">{s.short}</div>
            <div className="text-[12px] text-text-3 num">{n ? `${n}×` : "fehlte"}</div>
          </div>
        );
      })}
    </div>
  );
}

function CompetenceRow({ label, score, reason, focus }: { label: string; score: number; reason: string; focus: boolean }) {
  const color = score >= 7 ? "var(--good)" : score >= 5 ? "var(--mid)" : "var(--bad)";
  return (
    <li>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[15px] font-medium">
          {label}
          {focus && <span className="ml-2 text-[12px] font-normal text-lavender">Lernfeld</span>}
        </span>
        <span className="text-[15px] font-semibold num">{score}</span>
      </div>
      <div className="mt-1.5 flex gap-[3px]" aria-hidden>
        {Array.from({ length: 10 }).map((_, i) => (
          <span key={i} className="h-1.5 flex-1 rounded-full" style={{ background: i < score ? color : "var(--panel-3)" }} />
        ))}
      </div>
      <p className="mt-1.5 text-[13px] leading-relaxed text-text-2">{reason}</p>
    </li>
  );
}

function MomentCard({ m, employee, active }: { m: Moment; employee: string; active: boolean }) {
  const q = Q[m.quality] ?? Q.ok;
  return (
    <article id={`moment-${m.turn}`} className={cx("scroll-mt-24 rounded-[var(--radius-lg)] border p-4 transition-colors", active ? "border-butter/50 bg-white/[0.04]" : "border-line bg-white/[0.02]")}>
      {m.employeeSaid && (
        <div className="mb-3 flex items-start gap-2.5">
          <Portrait person={employee} size={24} />
          <p className="rounded-[14px] rounded-tl-md border border-[var(--violet-line)] bg-violet px-3 py-2 text-[14px] leading-relaxed">{m.employeeSaid}</p>
        </div>
      )}
      <div className="mb-3 flex justify-end">
        <p className="max-w-[92%] rounded-[14px] rounded-tr-md border border-butter/25 bg-butter/[0.09] px-3 py-2 text-[14px] leading-relaxed">{m.quote}</p>
      </div>
      <Pill tone={q.tone} className="mb-3">
        Deine Antwort: {q.label}
      </Pill>
      {m.positive && (
        <p className="text-[14px] leading-relaxed">
          <span className="font-medium text-good">Gut: </span>
          {m.positive}
        </p>
      )}
      {m.improve && (
        <p className="mt-1.5 text-[14px] leading-relaxed">
          <span className="font-medium text-mid">Fehlte: </span>
          {m.improve}
        </p>
      )}
      {m.better && (
        <div className="mt-3 rounded-[var(--radius-sm)] border border-good/25 bg-good/[0.07] p-3">
          <div className="mb-1 text-[12px] font-medium text-good">Mögliche stärkere Antwort</div>
          <p className="text-[14px] leading-relaxed">„{m.better.replace(/^[„"]|[“"]$/g, "")}“</p>
        </div>
      )}
      {m.learning && <p className="mt-3 text-[13px] text-text-2">Lernfeld: {m.learning}</p>}
    </article>
  );
}

const COV: Record<Coverage, { label: string; tone: string }> = {
  ja: { label: "angesprochen", tone: "good" },
  teilweise: { label: "teilweise", tone: "mid" },
  nein: { label: "fehlte", tone: "bad" },
};
const GOAL: Record<Coverage, { label: string; tone: string }> = {
  ja: { label: "Ziel erreicht", tone: "good" },
  teilweise: { label: "Ziel teilweise erreicht", tone: "mid" },
  nein: { label: "Ziel nicht erreicht", tone: "bad" },
};

function PrepReview({ t }: { t: Training }) {
  const pr = t.analysis?.preparation;
  const qa = t.reflectionQA ?? [];
  if (!t.prep && !pr && !t.reflection && qa.length === 0) return null;
  return (
    <Panel className="mb-5">
      <H2>Vorbereitung und Zielerreichung</H2>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 [&>*]:min-w-0">
        <div>
          <div className="mb-2 text-[13px] font-medium text-text-3">Dein Ziel für den Termin</div>
          {t.prep?.goal ? <p className="whitespace-pre-wrap rounded-[var(--radius-md)] bg-butter/[0.07] p-3 text-[15px] leading-relaxed">{t.prep.goal}</p> : <p className="text-[14px] text-text-2">Kein Ziel notiert.</p>}
          {pr?.goal && (
            <div className="mt-3">
              <Pill tone={GOAL[pr.goal.status].tone}>{GOAL[pr.goal.status].label}</Pill>
              {pr.goal.note && <p className="mt-2 text-[14px] leading-relaxed text-text-2">{pr.goal.note}</p>}
            </div>
          )}
          {pr?.quality && (
            <>
              <div className="mb-1 mt-5 text-[13px] font-medium text-text-3">Qualität deiner Vorbereitung</div>
              <p className="text-[14px] leading-relaxed">{pr.quality}</p>
            </>
          )}
        </div>
        <div>
          {pr && pr.themes.length > 0 && (
            <>
              <div className="mb-2 text-[13px] font-medium text-text-3">Deine geplanten Themen</div>
              <ul className="space-y-2.5">
                {pr.themes.map((x, i) => (
                  <li key={i} className="text-[14px]">
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-medium">{x.theme}</span>
                      <Pill tone={COV[x.status].tone} className="h-6 shrink-0 text-[12px]">{COV[x.status].label}</Pill>
                    </div>
                    {x.note && <p className="mt-0.5 text-text-2">{x.note}</p>}
                  </li>
                ))}
              </ul>
            </>
          )}
          {pr && pr.caseTopics.length > 0 && (
            <>
              <div className="mb-2 mt-5 text-[13px] font-medium text-text-3">Themenfelder aus der Unterlage</div>
              <ul className="space-y-2.5">
                {pr.caseTopics.map((x, i) => (
                  <li key={i} className="text-[14px]">
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-medium">{x.title}</span>
                      <Pill tone={COV[x.status].tone} className="h-6 shrink-0 text-[12px]">{COV[x.status].label}</Pill>
                    </div>
                    {x.note && <p className="mt-0.5 text-text-2">{x.note}</p>}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
      {(qa.length > 0 || t.reflection) && (
        <div className="mt-6 border-t border-line pt-5">
          <div className="mb-3 text-[13px] font-medium text-text-3">Deine Reflexion</div>
          {qa.length > 0 ? (
            <dl className="space-y-3">
              {qa.map((x, i) => (
                <div key={i}>
                  <dt className="text-[13px] text-text-3">{x.q}</dt>
                  <dd className="mt-0.5 whitespace-pre-wrap text-[14px] leading-relaxed">{x.a}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="whitespace-pre-wrap text-[14px] leading-relaxed">{t.reflection}</p>
          )}
          {t.analysis?.reflection && (
            <div className="mt-4 rounded-[var(--radius-md)] border border-lavender/25 bg-lavender/[0.07] p-4">
              <div className="mb-1 text-[13px] font-medium text-lavender">Rückmeldung zu deiner Reflexion</div>
              <p className="text-[14px] leading-relaxed">{t.analysis.reflection}</p>
            </div>
          )}
        </div>
      )}
    </Panel>
  );
}
