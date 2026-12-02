"use client";
import { ArrowLeft, ArrowUp, FileText, Lightbulb, Mic, MicOff, RotateCcw, Square, Timer, Volume2, VolumeX, Wand2 } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AiStatusLine, clock } from "@/components/ai-status";
import { post, trainingPayload } from "@/components/api";
import { nr } from "@/components/case-cards";
import { useData } from "@/components/data";
import { CaseBriefing, FiveSteps, PrepView } from "@/components/setup";
import { type QA, ReflectionScreen, qaText } from "@/components/reflection";
import { speak, stopSpeaking, useDictation } from "@/components/speech";
import { Button, ErrorNote, Pill, Portrait, Skeleton, cx } from "@/components/ui";
import { caseById, type Case } from "@/lib/cases";
import { MODES, STEPS } from "@/lib/model";
import { castById, firstName, personaById } from "@/lib/people";
import { getTraining } from "@/lib/store";
import type { Analysis, Message, Training } from "@/lib/types";

type Coach = { step: number; hint: string; feedback?: string; example?: string };

export default function Gespraech() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { ready, putTraining } = useData();
  const [t, setT] = useState<Training | null>(null);
  const [missing, setMissing] = useState(false);
  const [draft, setDraft] = useState("");
  const [waiting, setWaiting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [voice, setVoice] = useState(false);
  const [coach, setCoach] = useState<Coach | null>(null);
  const [coachBusy, setCoachBusy] = useState(false);
  const [confirmEnd, setConfirmEnd] = useState(false);
  const [showBrief, setShowBrief] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const toBottom = (smooth = false) => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: smooth ? "smooth" : "auto" });
  };
  const [vv, setVv] = useState<{ h: number; top: number } | null>(null);

  // Fit the conversation exactly into the visible area, also while the on-screen keyboard is open (iOS).
  useEffect(() => {
    const v = window.visualViewport;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    if (!v) return () => void (html.style.overflow = prev);
    const on = () => setVv({ h: Math.round(v.height), top: Math.round(v.offsetTop) });
    on();
    v.addEventListener("resize", on);
    v.addEventListener("scroll", on);
    return () => {
      v.removeEventListener("resize", on);
      v.removeEventListener("scroll", on);
      html.style.overflow = prev;
    };
  }, []);
  const autoEnded = useRef(false);

  const dictation = useDictation((text) => setDraft(text));

  useEffect(() => {
    if (!ready) return;
    getTraining(id).then((x) => {
      if (!x) setMissing(true);
      else if (x.status === "abgeschlossen") router.replace(`/debrief/${x.id}`);
      else setT(x);
    });
  }, [ready, id, router]);

  useEffect(() => {
    // grow the input with its content, up to max-h-40
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [draft]);

  useEffect(() => {
    toBottom(true);
  }, [t?.messages.length, waiting]);

  useEffect(() => {
    // when the on-screen keyboard opens or closes, keep the latest message visible
    toBottom();
  }, [vv?.h]);

  useEffect(() => {
    if (!t?.deadline) return;
    const iv = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(iv);
  }, [t?.deadline]);

  const c: Case | undefined = t ? (t.customCase ?? caseById(t.caseId)) : undefined;
  const remaining = t?.deadline ? Math.max(0, Math.round((new Date(t.deadline).getTime() - now) / 1000)) : null;

  useEffect(() => {
    if (remaining === 0 && !autoEnded.current && t && !analyzing) {
      autoEnded.current = true;
      finish();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining]);

  if (missing)
    return (
      <main className="mx-auto max-w-lg p-6">
        <ErrorNote action={<Link href="/heute" className="underline">Zu Heute</Link>}>Dieses Gespräch wurde nicht gefunden.</ErrorNote>
      </main>
    );
  if (!t || !c)
    return (
      <main className="mx-auto max-w-3xl p-6">
        <Skeleton className="h-[70dvh]" />
      </main>
    );

  const e = castById(c.employee);
  const p = personaById(t.persona);
  const learn = t.mode === "lernen";
  const leaderTurns = t.messages.filter((m) => m.role === "leader").length;

  async function save(next: Training) {
    setT(next);
    await putTraining(next).catch(() => setError("Speichern fehlgeschlagen. Das Gespräch bleibt in diesem Fenster erhalten."));
  }

  async function send(text?: string) {
    const content = (text ?? draft).trim();
    if (!content || waiting || !t) return;
    dictation.stop();
    stopSpeaking();
    setError(null);
    setCoach(null);
    const msg: Message = { role: "leader", text: content, at: new Date().toISOString() };
    const withLeader = { ...t, messages: [...t.messages, msg] };
    setDraft("");
    await save(withLeader);
    setWaiting(true);
    const r = await post<{ reply: string }>("/api/chat", trainingPayload(withLeader, c!));
    setWaiting(false);
    if (!r.ok) {
      setError(r.status === 423 ? `Die KI-Zeit ist vorbei. Dein Gespräch ist gespeichert; weiter geht es ab ${clock(r.changesAt ?? null)}.` : r.error);
      return;
    }
    const reply: Message = { role: "employee", text: r.data.reply, at: new Date().toISOString() };
    await save({ ...withLeader, messages: [...withLeader.messages, reply] });
    if (voice) speak(r.data.reply, e.pronoun);
    inputRef.current?.focus();
  }

  async function retryReply() {
    // last message is the leader's (reply failed): ask again
    if (!t) return;
    const last = t.messages[t.messages.length - 1];
    if (last?.role !== "leader") return;
    const base = { ...t, messages: t.messages.slice(0, -1) };
    setT(base);
    await send(last.text);
  }

  async function undoLast() {
    // Lernmodus: take back the last answer and the reaction to it
    if (!t) return;
    const idx = t.messages.map((m) => m.role).lastIndexOf("leader");
    if (idx < 0) return;
    setDraft(t.messages[idx].text);
    await save({ ...t, messages: t.messages.slice(0, idx) });
    inputRef.current?.focus();
  }

  async function askCoach(withDraft: boolean) {
    if (!t) return;
    setCoachBusy(true);
    setError(null);
    const r = await post<Coach>("/api/coach", { ...trainingPayload(t, c!), draft: withDraft ? draft : "" });
    setCoachBusy(false);
    if (r.ok) setCoach(r.data);
    else setError(r.error);
  }

  async function finish() {
    if (!t) return;
    dictation.stop();
    stopSpeaking();
    if (leaderTurns === 0) {
      await save({ ...t, status: "abgebrochen", completedAt: new Date().toISOString() });
      router.replace("/heute");
      return;
    }
    setConfirmEnd(false);
    setError(null);
    // like an assessment: reflection questions first, then the analysis
    await save({ ...t, phase: "reflexion" });
  }

  async function analyze(qa: QA[]) {
    if (!t) return;
    setAnalyzing(true);
    setError(null);
    const r = await post<Analysis>("/api/analyze", { ...trainingPayload(t, c!), reflection: qaText(qa) });
    if (!r.ok) {
      setAnalyzing(false);
      setError(r.status === 423 ? `Die KI-Zeit ist vorbei. Gespräch und Reflexion sind gespeichert; die Analyse kannst du ab ${clock(r.changesAt ?? null)} erstellen.` : r.error);
      return;
    }
    // The transcript is not stored: it stays only in this browser tab for the debrief and is then gone.
    try {
      sessionStorage.setItem(`lead:transcript:${t.id}`, JSON.stringify(t.messages));
    } catch {}
    const done: Training = {
      ...t,
      messages: [],
      status: "abgeschlossen",
      reflectionQA: qa,
      reflection: null,
      phase: null,
      analysis: r.data,
      overall: r.data.overall,
      completedAt: new Date().toISOString(),
      durationSec: Math.round((Date.now() - new Date(t.startedAt).getTime()) / 1000),
    };
    await save(done);
    router.replace(`/debrief/${t.id}`);
  }

  const lastIsLeader = t.messages[t.messages.length - 1]?.role === "leader";
  const mmss = remaining !== null ? `${String(Math.floor(remaining / 60)).padStart(2, "0")}:${String(remaining % 60).padStart(2, "0")}` : null;

  if (analyzing) return <AnalyzingScreen name={firstName(e)} turns={leaderTurns} />;
  if (t.phase === "reflexion")
    return (
      <>
        <ReflectionScreen t={t} c={c} onSave={(qa) => save({ ...t, reflectionQA: qa })} onDone={analyze} />
        {error && (
          <div className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-[640px]">
            <ErrorNote action={<Button size="sm" variant="secondary" onClick={() => analyze(t.reflectionQA ?? [])}>Erneut versuchen</Button>}>{error}</ErrorNote>
          </div>
        )}
      </>
    );

  return (
    <div className="fixed inset-x-0 top-0 flex gap-3 overflow-hidden p-0 md:p-3" style={{ height: vv ? vv.h : "100dvh", transform: vv?.top ? `translateY(${vv.top}px)` : undefined }}>
      {/* side panel: who, what, preparation */}
      <aside className="glass hidden w-[320px] shrink-0 flex-col gap-5 overflow-y-auto rounded-[24px] p-5 lg:flex">
        <Link href={c.nr ? `/fall/${c.id}` : "/heute"} className="inline-flex items-center gap-2 text-sm text-text-2 hover:text-text">
          <ArrowLeft size={16} /> {c.nr ? "Briefing" : "Heute"}
        </Link>
        <div>
          <div className="mb-2 flex flex-wrap gap-2">
            {c.nr ? <Pill>{nr(c.nr)}</Pill> : <Pill>Eigener Fall</Pill>}
            <Pill tone={t.mode === "pruefung" ? "butter" : "lavender"}>{MODES[t.mode].label}</Pill>
          </div>
          <h1 className="text-[19px] font-semibold leading-snug tracking-[-0.01em]">{c.title}</h1>
        </div>
        <div className="flex items-center gap-3">
          <Portrait person={e} size={52} />
          <div className="min-w-0 text-sm">
            <div className="font-medium">{e.name}</div>
            <div className="text-text-2">{e.role}</div>
            <div className="text-text-3">{p.label}</div>
          </div>
        </div>
        {t.prep ? <PrepView prep={t.prep} /> : null}
        <details className="group">
          <summary className="cursor-pointer list-none text-[13px] font-medium text-text-3 hover:text-text">Unterlage <span className="group-open:hidden">anzeigen</span><span className="hidden group-open:inline">ausblenden</span></summary>
          <div className="mt-3">
            <CaseBriefing c={c} compact />
          </div>
        </details>
        {t.notes ? (
          <div>
            <div className="mb-1.5 text-[13px] font-medium text-text-3">Deine Notizen</div>
            <p className="whitespace-pre-wrap rounded-[var(--radius-md)] bg-white/[0.04] p-3 text-[14px] leading-relaxed">{t.notes}</p>
          </div>
        ) : null}
        {learn && <FiveSteps defaultOpen />}
      </aside>

      {/* conversation */}
      <section className="glass flex min-w-0 flex-1 flex-col overflow-hidden md:rounded-[24px]" aria-label="Gespräch">
        <header className="flex items-center gap-1.5 border-b border-line px-3 pb-2.5 pt-[max(10px,env(safe-area-inset-top))] sm:gap-3 sm:px-5 sm:py-3">
          <Link href={c.nr ? `/fall/${c.id}` : "/heute"} aria-label="Zurück" className="grid size-8 shrink-0 place-items-center rounded-full text-text-2 hover:bg-white/[0.06] sm:size-9 lg:hidden">
            <ArrowLeft size={18} />
          </Link>
          <Portrait person={e} size={34} className="lg:hidden" />
          <div className="min-w-[60px] flex-1">
            <div className="truncate text-[15px] font-medium">
              <span className="lg:hidden">{firstName(e)}</span>
              <span className="hidden lg:inline">Gespräch mit {e.name}</span>
            </div>
            <div className="hidden truncate text-[12px] text-text-3 lg:block">
              <span className="num">{leaderTurns}</span> {leaderTurns === 1 ? "Aussage" : "Aussagen"} von dir
            </div>
            <div className="mt-0.5 [&_p]:text-[12px]">
              <span className="lg:hidden"><AiStatusLine short /></span>
              <span className="hidden lg:block"><AiStatusLine compact /></span>
            </div>
          </div>
          {mmss && (
            <span className={cx("inline-flex h-8 shrink-0 items-center gap-1 rounded-full px-2.5 text-[13px] font-medium num sm:h-9 sm:gap-1.5 sm:px-3 sm:text-[14px]", (remaining ?? 0) < 120 ? "bg-danger/15 text-danger" : "bg-white/[0.07]")} aria-label="Verbleibende Zeit">
              <Timer size={14} /> {mmss}
            </span>
          )}
          <button
            type="button"
            onClick={() => {
              setVoice((v) => !v);
              stopSpeaking();
            }}
            aria-pressed={voice}
            aria-label={voice ? "Vorlesen ausschalten" : "Antworten vorlesen"}
            title={voice ? "Vorlesen ausschalten" : "Antworten vorlesen"}
            className={cx("hidden size-9 shrink-0 place-items-center rounded-full transition-colors sm:grid", voice ? "bg-lavender text-lavender-ink" : "text-text-2 hover:bg-white/[0.06]")}
          >
            {voice ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
          <button
            type="button"
            onClick={() => setShowBrief(true)}
            aria-label="Unterlage und Vorbereitung"
            title="Unterlage und Vorbereitung"
            className="grid size-9 place-items-center rounded-full text-text-2 hover:bg-white/[0.06] lg:hidden"
          >
            <FileText size={18} />
          </button>
          <Button variant="secondary" size="sm" className="h-8 shrink-0 px-3 text-[13px] sm:h-9 sm:px-3.5 sm:text-sm" onClick={() => setConfirmEnd(true)}>
            Beenden
          </Button>
        </header>

        <div ref={listRef} className="flex-1 overflow-y-auto overscroll-contain px-4 py-6 sm:px-6" aria-live="polite">
          <div className="mx-auto flex max-w-[720px] flex-col gap-5">
            <p className="text-center text-[12px] text-text-3">
              Du bist die Führungskraft. {firstName(e)} beginnt.
            </p>
            {t.messages.map((m, i) => (
              <Bubble key={i} m={m} employee={c.employee} />
            ))}
            {waiting && (
              <div className="flex items-end gap-3">
                <Portrait person={e} size={32} />
                <div className="typing flex gap-1 rounded-[18px] rounded-bl-md border border-[var(--violet-line)] bg-violet px-4 py-3.5" aria-label={`${firstName(e)} antwortet`}>
                  <span className="size-1.5 rounded-full bg-lavender" />
                  <span className="size-1.5 rounded-full bg-lavender" />
                  <span className="size-1.5 rounded-full bg-lavender" />
                </div>
              </div>
            )}
            {error && (
              <ErrorNote
                action={
                  lastIsLeader && !waiting ? (
                    <Button size="sm" variant="secondary" onClick={retryReply}>
                      Erneut versuchen
                    </Button>
                  ) : null
                }
              >
                {error}
              </ErrorNote>
            )}
            <div ref={endRef} />
          </div>
        </div>

        {coach && (
          <div className="px-4 sm:px-6">
            <div className="mx-auto mb-2 max-w-[720px] rounded-[var(--radius-lg)] border border-lavender/30 bg-lavender/[0.08] p-4">
              <div className="mb-1 flex items-center gap-2 text-[13px] font-medium" style={{ color: `var(--step-${coach.step})` }}>
                <Lightbulb size={15} /> Jetzt sinnvoll: {STEPS[(coach.step || 1) - 1].label}
              </div>
              {coach.feedback ? <p className="text-[14px] leading-relaxed">{coach.feedback}</p> : null}
              <p className="text-[14px] leading-relaxed text-text-2">{coach.hint}</p>
              {coach.example && (
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <p className="flex-1 text-[14px] italic">„{coach.example}“</p>
                  <Button size="sm" onClick={() => { setDraft(coach.example!); setCoach(null); inputRef.current?.focus(); }}>
                    Übernehmen
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}

        <footer className="border-t border-line px-3 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 sm:px-5">
          <div className="mx-auto max-w-[720px]">
            {learn && (
              <div className="mb-2 flex flex-wrap gap-2">
                <Button size="sm" variant="ghost" onClick={() => askCoach(false)} loading={coachBusy && !draft} disabled={waiting}>
                  <Lightbulb size={15} /> Hinweis
                </Button>
                <Button size="sm" variant="ghost" onClick={() => askCoach(true)} disabled={!draft.trim() || waiting} loading={coachBusy && !!draft}>
                  <Wand2 size={15} /> Entwurf prüfen
                </Button>
                <Button size="sm" variant="ghost" onClick={undoLast} disabled={leaderTurns === 0 || waiting}>
                  <RotateCcw size={15} /> Letzte Antwort neu
                </Button>
              </div>
            )}
            <form
              onSubmit={(ev) => {
                ev.preventDefault();
                send();
              }}
              className="flex items-end gap-2 rounded-[22px] border border-line-strong bg-white/[0.04] p-1.5 pl-4 focus-within:border-butter/50"
            >
              <label htmlFor="msg" className="sr-only">
                Deine Antwort an {firstName(e)}
              </label>
              <textarea
                id="msg"
                ref={inputRef}
                value={draft}
                onChange={(ev) => setDraft(ev.target.value)}
                onFocus={() => {
                  toBottom();
                  setTimeout(() => toBottom(), 350);
                }}
                onKeyDown={(ev) => {
                  if (ev.key === "Enter" && !ev.shiftKey && !ev.nativeEvent.isComposing) {
                    ev.preventDefault();
                    send();
                  }
                }}
                rows={1}
                maxLength={2000}
                placeholder={dictation.listening ? "Ich höre zu …" : `Antwort an ${firstName(e)}`}
                className="max-h-40 min-h-[40px] w-0 min-w-0 flex-1 resize-none bg-transparent py-2 text-[16px] leading-relaxed placeholder:text-text-3 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  setVoice((v) => !v);
                  stopSpeaking();
                }}
                aria-pressed={voice}
                aria-label={voice ? "Vorlesen ausschalten" : "Antworten vorlesen"}
                className={cx("grid size-10 shrink-0 place-items-center rounded-full transition-colors sm:hidden", voice ? "bg-lavender text-lavender-ink" : "text-text-2")}
              >
                {voice ? <Volume2 size={18} /> : <VolumeX size={18} />}
              </button>
              {dictation.supported && (
                <button
                  type="button"
                  onClick={() => (dictation.listening ? dictation.stop() : dictation.start())}
                  aria-pressed={dictation.listening}
                  aria-label={dictation.listening ? "Spracheingabe beenden" : "Antwort sprechen"}
                  title={dictation.listening ? "Spracheingabe beenden" : "Antwort sprechen"}
                  className={cx("grid size-10 shrink-0 place-items-center rounded-full transition-colors", dictation.listening ? "bg-danger text-ground" : "text-text-2 hover:bg-white/[0.07]")}
                >
                  {dictation.listening ? <Square size={14} fill="currentColor" /> : <Mic size={18} />}
                </button>
              )}
              <button
                type="submit"
                disabled={!draft.trim() || waiting}
                aria-label="Senden"
                className="grid size-10 shrink-0 place-items-center rounded-full bg-butter text-butter-ink transition-[filter,opacity] hover:brightness-105 disabled:opacity-35"
              >
                <ArrowUp size={18} strokeWidth={2.4} />
              </button>
            </form>
            {dictation.error ? (
              <p className="mt-2 flex items-center gap-1.5 text-[12px] text-danger">
                <MicOff size={13} /> {dictation.error}
              </p>
            ) : (
              <p className="mt-2 hidden text-[12px] text-text-3 sm:block">Enter sendet, Umschalt + Enter für eine neue Zeile. Spracheingabe nutzt die Erkennung deines Browsers; es wird nur der Text ausgewertet.</p>
            )}
          </div>
        </footer>
      </section>

      {showBrief && (
        <div className="fixed inset-0 z-40 flex items-end bg-black/50 backdrop-blur-sm lg:hidden" role="dialog" aria-modal="true" aria-label="Unterlage und Vorbereitung" onClick={() => setShowBrief(false)}>
          <div className="glass max-h-[85dvh] w-full overflow-y-auto rounded-t-[var(--radius-xl)] p-5 pb-[max(20px,env(safe-area-inset-bottom))]" onClick={(ev) => ev.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-[18px] font-semibold">Unterlage</h2>
              <Button size="sm" variant="secondary" onClick={() => setShowBrief(false)}>
                Schließen
              </Button>
            </div>
            {t.prep ? (
              <div className="mb-6">
                <PrepView prep={t.prep} />
              </div>
            ) : null}
            <CaseBriefing c={c} compact />
          </div>
        </div>
      )}

      {confirmEnd && (
        <div className="fixed inset-0 z-40 grid place-items-end bg-black/50 p-3 backdrop-blur-sm sm:place-items-center" role="dialog" aria-modal="true" aria-labelledby="end-title" onClick={() => setConfirmEnd(false)}>
          <div className="glass max-h-[90dvh] w-full max-w-[480px] overflow-y-auto rounded-[var(--radius-xl)] p-6" onClick={(ev) => ev.stopPropagation()}>
            <h2 id="end-title" className="text-[20px] font-semibold">Gespräch beenden?</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-text-2">
              {leaderTurns === 0
                ? "Du hast noch nichts gesagt. Das Gespräch wird verworfen."
                : leaderTurns < 3
                  ? "Das Gespräch ist noch kurz. Die Analyse kann nur bewerten, was beobachtbar war."
                  : "Danach folgt eine kurze Reflexion wie im Assessment, anschließend deine Analyse mit Zielerreichung, Gesprächsspur, Kompetenzen und stärkeren Antworten."}
            </p>
            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button variant="secondary" onClick={() => setConfirmEnd(false)} autoFocus>
                Weiter sprechen
              </Button>
              <Button onClick={finish}>{leaderTurns === 0 ? "Verwerfen" : "Beenden und reflektieren"}</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Bubble({ m, employee }: { m: Message; employee: string }) {
  if (m.role === "employee")
    return (
      <div className="rise flex items-end gap-3">
        <Portrait person={employee} size={32} />
        <p className="max-w-[min(560px,80%)] whitespace-pre-wrap rounded-[18px] rounded-bl-md border border-[var(--violet-line)] bg-violet px-4 py-3 text-[15px] leading-relaxed">{m.text}</p>
      </div>
    );
  return (
    <div className="rise flex justify-end">
      <p className="max-w-[min(560px,85%)] whitespace-pre-wrap rounded-[18px] rounded-br-md border border-butter/25 bg-butter/[0.09] px-4 py-3 text-[15px] leading-relaxed">{m.text}</p>
    </div>
  );
}

function AnalyzingScreen({ name, turns }: { name: string; turns: number }) {
  const lines = ["Gesprächsverlauf wird gelesen", "Aussagen werden den fünf Schritten zugeordnet", "Zehn Kompetenzen werden eingeschätzt", "Stärkere Antworten werden formuliert"];
  const [i, setI] = useState(0);
  useEffect(() => {
    const iv = setInterval(() => setI((x) => Math.min(x + 1, lines.length - 1)), 2600);
    return () => clearInterval(iv);
  }, [lines.length]);
  return (
    <main className="grid min-h-dvh place-items-center p-6" role="status" aria-live="polite">
      <div className="w-full max-w-[420px] text-center">
        <div className="mx-auto mb-8 flex h-16 items-end justify-center gap-2" aria-hidden>
          {[1, 2, 3, 4, 5].map((s) => (
            <span key={s} className="w-3 animate-pulse rounded-full" style={{ height: 16 + ((s * 13) % 40), background: `var(--step-${s})`, animationDelay: `${s * 120}ms` }} />
          ))}
        </div>
        <h1 className="text-[22px] font-semibold">Debrief wird erstellt</h1>
        <p className="mt-2 text-text-2">
          Dein Gespräch mit {name}, <span className="num">{turns}</span> {turns === 1 ? "Aussage" : "Aussagen"}.
        </p>
        <ul className="mt-8 space-y-2 text-left text-[14px]">
          {lines.map((l, k) => (
            <li key={l} className={cx("flex items-center gap-3 transition-colors", k <= i ? "text-text" : "text-text-3")}>
              <span className={cx("size-2 rounded-full", k < i ? "bg-mint" : k === i ? "animate-pulse bg-butter" : "bg-panel-3")} />
              {l}
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
