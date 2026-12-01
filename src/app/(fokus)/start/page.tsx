"use client";
import { Check } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useData } from "@/components/data";
import { Logo } from "@/components/shell";
import { Button, cx } from "@/components/ui";
import { COMPETENCES, type CompetenceId } from "@/lib/model";
import type { Experience } from "@/lib/types";

const GOALS = ["Meine erste Führungsrolle", "Ein Leadership-Assessment bestehen", "Als Führungskraft besser werden", "Ein konkretes Gespräch vorbereiten"];
const EXP: { id: Experience; label: string; text: string }[] = [
  { id: "keine", label: "Noch keine", text: "Ich habe noch nicht geführt." },
  { id: "wenig", label: "Erste Erfahrung", text: "Projekte, Stellvertretung oder kurz in der Rolle." },
  { id: "erfahren", label: "Erfahren", text: "Ich führe seit mehr als einem Jahr." },
];

function Choice({ selected, onClick, children, className }: { selected: boolean; onClick: () => void; children: React.ReactNode; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cx(
        "flex items-center gap-3 rounded-[var(--radius-md)] border px-4 py-3 text-left text-[15px] transition-colors duration-150",
        selected ? "border-butter/70 bg-butter/[0.09] text-text" : "border-line bg-white/[0.03] text-text-2 hover:border-line-strong hover:text-text",
        className,
      )}
    >
      <span className={cx("grid size-5 shrink-0 place-items-center rounded-full border", selected ? "border-butter bg-butter text-butter-ink" : "border-line-strong")}>
        {selected && <Check size={13} strokeWidth={3} />}
      </span>
      <span className="min-w-0">{children}</span>
    </button>
  );
}

export default function Start() {
  const router = useRouter();
  const { profile, updateProfile, ready } = useData();
  const [name, setName] = useState(profile.name);
  const [goal, setGoal] = useState(profile.targetRole || GOALS[0]);
  const [exp, setExp] = useState<Experience>(profile.experience);
  const [date, setDate] = useState(profile.assessmentDate ?? "");
  const [focus, setFocus] = useState<CompetenceId[]>(profile.focus);
  const [weekly, setWeekly] = useState(profile.weeklyGoal || 3);
  const [busy, setBusy] = useState(false);

  const toggle = (id: CompetenceId) => setFocus((f) => (f.includes(id) ? f.filter((x) => x !== id) : f.length >= 3 ? f : [...f, id]));

  async function save() {
    setBusy(true);
    await updateProfile({ name: name.trim(), targetRole: goal, experience: exp, assessmentDate: date || null, focus, weeklyGoal: weekly, onboarded: true });
    router.replace("/heute");
  }

  if (!ready) return null;

  return (
    <main className="mx-auto w-full max-w-[720px] px-4 pb-24 pt-8 sm:px-6">
      <div className="mb-8 flex items-center gap-3">
        <Logo />
        <span className="text-sm text-text-3">Einrichtung · etwa eine Minute</span>
      </div>
      <h1 className="text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] text-balance">Wofür trainierst du?</h1>
      <p className="mt-3 max-w-[56ch] text-text-2">Damit LEAD dir passende Fälle empfiehlt. Du kannst alles später im Profil ändern.</p>

      <div className="mt-10 space-y-10">
        <section>
          <label htmlFor="name" className="mb-3 block font-medium">
            Wie sollen wir dich nennen? <span className="font-normal text-text-3">(optional)</span>
          </label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={40}
            placeholder="Vorname"
            className="h-12 w-full max-w-[320px] rounded-[var(--radius-md)] border border-line-strong bg-white/[0.04] px-4 placeholder:text-text-3 focus:border-butter/60 focus:outline-none"
          />
        </section>

        <section>
          <h2 className="mb-3 font-medium">Dein Ziel</h2>
          <div className="grid gap-2 sm:grid-cols-2">
            {GOALS.map((g) => (
              <Choice key={g} selected={goal === g} onClick={() => setGoal(g)}>
                {g}
              </Choice>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-3 font-medium">Deine Führungserfahrung</h2>
          <div className="grid gap-2 sm:grid-cols-3">
            {EXP.map((x) => (
              <Choice key={x.id} selected={exp === x.id} onClick={() => setExp(x.id)}>
                <span className="block text-text">{x.label}</span>
                <span className="block text-[13px] text-text-3">{x.text}</span>
              </Choice>
            ))}
          </div>
        </section>

        <section>
          <label htmlFor="date" className="mb-1 block font-medium">
            Steht ein Assessment an? <span className="font-normal text-text-3">(optional)</span>
          </label>
          <p className="mb-3 text-sm text-text-3">Dann richten wir Empfehlungen und Prüfungssimulationen auf den Termin aus.</p>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="h-12 rounded-[var(--radius-md)] border border-line-strong bg-white/[0.04] px-4 focus:border-butter/60 focus:outline-none"
          />
        </section>

        <section>
          <h2 className="mb-1 font-medium">Woran möchtest du besonders arbeiten?</h2>
          <p className="mb-3 text-sm text-text-3">Bis zu drei. Nach den ersten Trainings ergänzt LEAD deine Lernfelder aus deinen Gesprächen.</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {COMPETENCES.map((c) => (
              <Choice key={c.id} selected={focus.includes(c.id)} onClick={() => toggle(c.id)}>
                {c.label}
              </Choice>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-3 font-medium">Wie oft pro Woche willst du trainieren?</h2>
          <div className="flex gap-2">
            {[2, 3, 5].map((n) => (
              <Choice key={n} selected={weekly === n} onClick={() => setWeekly(n)}>
                <span className="num">{n}×</span>
              </Choice>
            ))}
          </div>
        </section>

        <p className="rounded-[var(--radius-md)] border border-line bg-white/[0.03] p-4 text-sm leading-relaxed text-text-2">
          Deine Trainings gehören dir und lassen sich jederzeit löschen. Gib bitte keine echten Namen oder vertraulichen Firmeninformationen ein. LEAD bewertet Gesprächsverhalten, nicht deine Persönlichkeit.
        </p>

        <Button size="lg" className="w-full sm:w-auto" onClick={save} loading={busy}>
          Zum ersten Training
        </Button>
      </div>
    </main>
  );
}
