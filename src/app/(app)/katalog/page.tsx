"use client";
import { Target, X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import { CaseRow } from "@/components/case-cards";
import { useData } from "@/components/data";
import { PageHeader } from "@/components/shell";
import { Skeleton, cx } from "@/components/ui";
import { CASES } from "@/lib/cases";
import { CATEGORIES, COMPETENCES, LEARNING_STATES, competenceLabel, type CompetenceId, type LearningState } from "@/lib/model";
import { caseState } from "@/lib/progress";

export default function KatalogPage() {
  return (
    <Suspense fallback={<Skeleton className="h-96" />}>
      <Katalog />
    </Suspense>
  );
}

const STATE_FILTERS: (LearningState | "alle")[] = ["alle", "neu", "bedarf", "wiederholen", "gut", "gefestigt"];

function Katalog() {
  const { ready, trainings } = useData();
  const router = useRouter();
  const sp = useSearchParams();
  const cat = sp.get("kategorie") ?? "alle";
  const state = (sp.get("stand") ?? "alle") as LearningState | "alle";
  const fields = (sp.get("lernfeld")?.split(",").filter(Boolean) ?? []) as CompetenceId[];

  const set = (k: string, v: string | null) => {
    const q = new URLSearchParams(sp.toString());
    if (v === null || v === "alle" || v === "") q.delete(k);
    else q.set(k, v);
    router.replace(`/katalog${q.size ? `?${q}` : ""}`, { scroll: false });
  };
  const toggleField = (id: CompetenceId) => {
    const next = fields.includes(id) ? fields.filter((f) => f !== id) : [...fields, id];
    set("lernfeld", next.join(","));
  };

  const states = useMemo(() => Object.fromEntries(CASES.map((c) => [c.id, caseState(c.id, trainings)])), [trainings]);
  const counts = (catId: string) => {
    const list = CASES.filter((c) => c.category === catId);
    return { total: list.length, trained: list.filter((c) => !["neu", "begonnen"].includes(states[c.id])).length };
  };

  const list = CASES.filter(
    (c) =>
      (cat === "alle" || c.category === cat) &&
      (state === "alle" || states[c.id] === state) &&
      (fields.length === 0 || c.focus.some((f) => fields.includes(f))),
  ).sort((a, b) => (fields.length ? b.focus.filter((f) => fields.includes(f)).length - a.focus.filter((f) => fields.includes(f)).length || a.nr - b.nr : a.nr - b.nr));

  const trainedTotal = Object.values(states).filter((s) => !["neu", "begonnen"].includes(s)).length;

  return (
    <div className="rise">
      <PageHeader
        title="Fallkatalog"
        sub={
          <>
            <span className="num">{CASES.length}</span> Führungssituationen in sechs Bereichen, <span className="num">{ready ? trainedTotal : "–"}</span> davon trainiert. Ein eigener Praxiskatalog von LEAD, kein offizieller Fragenkatalog.
          </>
        }
      />

      <div className="-mx-4 mb-5 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <div className="grid min-w-[720px] grid-cols-6 gap-2 sm:min-w-0">
          {CATEGORIES.map((k) => {
            const n = counts(k.id);
            const on = cat === k.id;
            return (
              <button
                key={k.id}
                type="button"
                onClick={() => set("kategorie", on ? null : k.id)}
                aria-pressed={on}
                className={cx("rounded-[var(--radius-md)] border p-3 text-left transition-colors duration-150", on ? "border-butter/70 bg-butter/[0.08]" : "border-line bg-white/[0.03] hover:border-line-strong")}
              >
                <span className="block text-[13px] font-medium leading-tight [hyphens:auto] [overflow-wrap:anywhere]" lang="de">{k.label}</span>
                <span className="mt-2 flex h-1.5 gap-[2px]" aria-hidden>
                  {Array.from({ length: n.total }).map((_, i) => (
                    <span key={i} className="flex-1 rounded-full" style={{ background: i < n.trained ? "var(--butter)" : "var(--panel-3)" }} />
                  ))}
                </span>
                <span className="mt-1.5 block text-[12px] text-text-3 num">
                  {n.trained}/{n.total} trainiert
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-2">
        {STATE_FILTERS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => set("stand", s)}
            aria-pressed={state === s}
            className={cx("h-9 rounded-full border px-3.5 text-[14px] transition-colors", state === s ? "border-transparent bg-text text-ground" : "border-line bg-white/[0.03] text-text-2 hover:text-text")}
          >
            {s === "alle" ? "Alle" : LEARNING_STATES[s].label}
          </button>
        ))}
        <form
          className="ml-auto flex items-center gap-2"
          onSubmit={(ev) => {
            ev.preventDefault();
            const v = Number(new FormData(ev.currentTarget).get("nr"));
            if (v >= 1 && v <= CASES.length) router.push(`/fall/${String(v).padStart(2, "0")}`);
          }}
        >
          <label htmlFor="nr" className="text-[14px] text-text-2">
            Zu Nr.
          </label>
          <input id="nr" name="nr" type="number" inputMode="numeric" min={1} max={CASES.length} placeholder="01–50" className="h-9 w-[88px] rounded-full border border-line-strong bg-white/[0.04] px-3 text-[14px] num placeholder:text-text-3 focus:border-butter/60 focus:outline-none" />
        </form>
      </div>

      <section className={cx("mb-6 rounded-[var(--radius-lg)] border p-4", fields.length ? "border-lavender/40 bg-lavender/[0.07]" : "border-line bg-white/[0.02]")}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <Target size={18} className="text-lavender" />
          <h2 className="font-medium">Verbesserungsmodus</h2>
          <p className="text-[14px] text-text-2">{fields.length ? `Nur Fälle, die ${fields.map(competenceLabel).join(", ")} trainieren.` : "Wähle Lernfelder, um nur passende Fälle zu sehen."}</p>
          {fields.length > 0 && (
            <button type="button" onClick={() => set("lernfeld", null)} className="ml-auto inline-flex items-center gap-1 text-[13px] text-text-2 hover:text-text">
              <X size={14} /> Zurücksetzen
            </button>
          )}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {COMPETENCES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => toggleField(c.id)}
              aria-pressed={fields.includes(c.id)}
              className={cx("h-8 rounded-full px-3 text-[13px] transition-colors", fields.includes(c.id) ? "bg-lavender font-medium text-lavender-ink" : "bg-white/[0.06] text-text-2 hover:text-text")}
            >
              {c.label}
            </button>
          ))}
        </div>
      </section>

      {!ready ? (
        <div className="grid grid-cols-1 gap-3 [&>*]:min-w-0 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-[120px]" />
          ))}
        </div>
      ) : list.length === 0 ? (
        <div className="rounded-[var(--radius-lg)] border border-dashed border-line-strong p-8 text-center">
          <p className="font-medium">Keine Fälle mit diesen Filtern.</p>
          <p className="mt-1 text-sm text-text-2">Ändere den Lernstand oder den Bereich – oder setze die Filter zurück.</p>
          <button type="button" onClick={() => router.replace("/katalog")} className="mt-4 text-sm text-butter underline">
            Alle Filter zurücksetzen
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 [&>*]:min-w-0 md:grid-cols-2 xl:grid-cols-3">
          {list.map((c) => (
            <CaseRow key={c.id} c={c} state={states[c.id]} href={`/fall/${c.id}${fields.length ? "?modus=fokus" : ""}`} />
          ))}
        </div>
      )}
    </div>
  );
}
