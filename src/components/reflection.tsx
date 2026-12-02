"use client";
// Reflection phase after the conversation, as in an assessment: fixed questions plus two
// follow-up questions about concrete moments of this conversation. One question at a time.
import { ArrowLeft, ArrowRight, Mic, Square } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Case } from "@/lib/cases";
import { castById } from "@/lib/people";
import type { Training } from "@/lib/types";
import { post, trainingPayload } from "./api";
import { Logo } from "./shell";
import { useDictation } from "./speech";
import { Button, Portrait, cx } from "./ui";

export type QA = { q: string; a: string };

const BEFORE = ["Wie hast du dich während des Gesprächs gefühlt?", "Welches Ziel hast du im Gespräch verfolgt – und warum gerade dieses?", "Was ist dir aus deiner Sicht gut gelungen?"];
const AFTER = ["Was würdest du beim nächsten Mal anders machen?"];

export function ReflectionScreen({ t, c, onSave, onDone }: { t: Training; c: Case; onSave: (qa: QA[]) => void; onDone: (qa: QA[]) => void }) {
  const e = castById(c.employee);
  const [specific, setSpecific] = useState<string[] | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>(() => Object.fromEntries((t.reflectionQA ?? []).map((x) => [x.q, x.a])));
  const [i, setI] = useState(0);
  const area = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    let alive = true;
    post<{ questions: string[] }>("/api/reflect", trainingPayload(t, c)).then((r) => alive && setSpecific(r.ok ? r.data.questions : []));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const questions = [...BEFORE, ...(specific ?? []), ...AFTER];
  const loadingSpecific = specific === null && i >= BEFORE.length;
  const q = questions[i];
  const last = i === questions.length - 1 && specific !== null;
  const value = answers[q] ?? "";
  const qa = (): QA[] => questions.map((x) => ({ q: x, a: (answers[x] ?? "").trim() })).filter((x) => x.a);

  const dictation = useDictation((text) => setAnswers((a) => ({ ...a, [q]: text })));

  useEffect(() => {
    area.current?.focus();
  }, [i]);

  function next() {
    dictation.stop();
    onSave(qa());
    if (last) onDone(qa());
    else setI((x) => Math.min(x + 1, questions.length - 1));
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[640px] flex-col px-4 pb-[max(20px,env(safe-area-inset-bottom))] pt-[max(20px,env(safe-area-inset-top))] sm:px-6">
      <header className="flex items-center gap-3">
        <Logo size={32} />
        <div className="min-w-0 flex-1">
          <div className="text-[15px] font-semibold">Reflexion</div>
          <div className="truncate text-[12px] text-text-3">Wie im Assessment – bevor du die Auswertung siehst</div>
        </div>
        <Portrait person={e} size={32} />
      </header>

      <div className="mt-6 flex gap-1.5" aria-label={`Frage ${i + 1} von ${questions.length}`}>
        {questions.map((_, k) => (
          <span key={k} className={cx("h-1 flex-1 rounded-full transition-colors duration-300", k < i ? "bg-butter" : k === i ? "bg-butter/60" : "bg-white/[0.08]")} />
        ))}
        {specific === null && <span className="h-1 flex-1 animate-pulse rounded-full bg-white/[0.08]" />}
      </div>

      <section key={i} className="rise mt-10 flex flex-1 flex-col">
        <p className="text-[13px] text-text-3 num">
          Frage {i + 1} von {specific === null ? `${questions.length + 1}` : questions.length}
          {i >= BEFORE.length && i < BEFORE.length + (specific?.length ?? 0) ? " · zu deinem Gespräch" : ""}
        </p>
        {loadingSpecific ? (
          <p className="mt-3 text-[22px] font-semibold leading-snug text-text-2">Einen Moment – die Beobachtung wird ausgewertet …</p>
        ) : (
          <>
            <h1 className="mt-3 text-[24px] font-semibold leading-[1.25] tracking-[-0.015em] text-balance sm:text-[28px]">{q}</h1>
            <label htmlFor="answer" className="sr-only">
              Deine Antwort
            </label>
            <div className="mt-6 rounded-[var(--radius-lg)] border border-line-strong bg-white/[0.04] focus-within:border-butter/50">
              <textarea
                id="answer"
                ref={area}
                value={value}
                onChange={(ev) => setAnswers((a) => ({ ...a, [q]: ev.target.value }))}
                rows={5}
                maxLength={1200}
                placeholder={dictation.listening ? "Ich höre zu …" : "Deine Antwort – schreiben oder sprechen"}
                className="block w-full resize-none bg-transparent p-4 text-[16px] leading-relaxed placeholder:text-text-3 focus:outline-none"
              />
              {dictation.supported && (
                <div className="flex justify-end border-t border-line p-2">
                  <button
                    type="button"
                    onClick={() => (dictation.listening ? dictation.stop() : dictation.start())}
                    aria-pressed={dictation.listening}
                    aria-label={dictation.listening ? "Spracheingabe beenden" : "Antwort sprechen"}
                    className={cx("grid size-10 place-items-center rounded-full transition-colors", dictation.listening ? "bg-danger text-ground" : "text-text-2 hover:bg-white/[0.07]")}
                  >
                    {dictation.listening ? <Square size={14} fill="currentColor" /> : <Mic size={18} />}
                  </button>
                </div>
              )}
            </div>
            <p className="mt-3 text-[13px] text-text-3">Es gibt keine richtige Antwort. Deine Reflexion fließt in die Auswertung ein.</p>
          </>
        )}

        <div className="mt-auto flex items-center gap-2 pt-8">
          <Button variant="ghost" onClick={() => setI((x) => Math.max(0, x - 1))} disabled={i === 0} aria-label="Vorherige Frage">
            <ArrowLeft size={18} />
          </Button>
          <div className="flex-1" />
          {!last && !loadingSpecific && (
            <Button variant="ghost" onClick={next}>
              Überspringen
            </Button>
          )}
          <Button onClick={next} disabled={loadingSpecific}>
            {last ? "Zur Auswertung" : "Weiter"} <ArrowRight size={18} />
          </Button>
        </div>
      </section>
    </main>
  );
}

export const qaText = (qa: QA[]) => qa.map((x) => `Frage: ${x.q}\nAntwort: ${x.a}`).join("\n\n");
