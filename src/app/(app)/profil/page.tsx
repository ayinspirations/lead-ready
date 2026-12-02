"use client";
import { Download, KeyRound, LogOut, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAiStatus } from "@/components/ai-status";
import { useData } from "@/components/data";
import { PageHeader } from "@/components/shell";
import { Button, H2, Panel, cx } from "@/components/ui";
import { COMPETENCES, type CompetenceId } from "@/lib/model";
import { currentEmail, deleteAllData, signOut, storageMode } from "@/lib/store";
import type { Experience } from "@/lib/types";

const DAYS = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];

function localRange(start: string, end: string) {
  const toLocal = (hm: string) => {
    const [h, m] = hm.split(":").map(Number);
    const d = new Date();
    d.setUTCHours(h, m, 0, 0);
    return d.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });
  };
  return `${toLocal(start)}–${toLocal(end)}`;
}

export default function Profil() {
  const router = useRouter();
  const { ready, profile, trainings, updateProfile } = useData();
  const status = useAiStatus();
  const [email, setEmail] = useState<string | null>(null);
  const [confirm, setConfirm] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    currentEmail().then(setEmail);
  }, []);

  if (!ready) return null;

  const save = async (patch: Parameters<typeof updateProfile>[0]) => {
    await updateProfile(patch);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };
  const toggleFocus = (id: CompetenceId) => {
    const f = profile.focus.includes(id) ? profile.focus.filter((x) => x !== id) : profile.focus.length >= 3 ? profile.focus : [...profile.focus, id];
    save({ focus: f });
  };

  function exportData() {
    const blob = new Blob([JSON.stringify({ profile, trainings }, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `lead-daten-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  async function wipe() {
    await deleteAllData();
    router.replace("/");
  }

  const field = "block h-11 w-full min-w-0 appearance-none rounded-[var(--radius-md)] border border-line-strong bg-white/[0.04] px-4 text-left focus:border-butter/60 focus:outline-none [&::-webkit-date-and-time-value]:text-left";

  return (
    <div className="rise">
      <PageHeader title="Profil" sub={email ? `Angemeldet als ${email}` : storageMode === "lokal" ? "Lokaler Modus: Daten liegen nur in diesem Browser." : undefined} action={saved ? <span className="text-sm text-mint" role="status">Gespeichert</span> : null} />
      <div className="grid grid-cols-1 gap-5 [&>*]:min-w-0 lg:grid-cols-2">
        <Panel>
          <H2>Trainingsziel</H2>
          <div className="grid gap-4">
            <label className="block">
              <span className="mb-1.5 block text-[14px] text-text-2">Name</span>
              <input defaultValue={profile.name} onBlur={(e) => save({ name: e.target.value.trim() })} className={field} maxLength={40} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[14px] text-text-2">Ziel</span>
              <input defaultValue={profile.targetRole} onBlur={(e) => save({ targetRole: e.target.value })} className={field} maxLength={80} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[14px] text-text-2">Führungserfahrung</span>
              <select value={profile.experience} onChange={(e) => save({ experience: e.target.value as Experience })} className={field}>
                <option value="keine" className="bg-panel-solid">Noch keine</option>
                <option value="wenig" className="bg-panel-solid">Erste Erfahrung</option>
                <option value="erfahren" className="bg-panel-solid">Erfahren</option>
              </select>
            </label>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 [&>*]:min-w-0">
              <label className="block">
                <span className="mb-1.5 block text-[14px] text-text-2">Assessment-Termin</span>
                <input type="date" value={profile.assessmentDate ?? ""} onChange={(e) => save({ assessmentDate: e.target.value || null })} className={field} />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[14px] text-text-2">Trainings pro Woche</span>
                <input type="number" min={1} max={14} value={profile.weeklyGoal} onChange={(e) => save({ weeklyGoal: Math.max(1, Math.min(14, Number(e.target.value) || 1)) })} className={cx(field, "num")} />
              </label>
            </div>
            <div>
              <span className="mb-2 block text-[14px] text-text-2">Selbst gewählte Schwerpunkte (bis zu drei)</span>
              <div className="flex flex-wrap gap-2">
                {COMPETENCES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => toggleFocus(c.id)}
                    aria-pressed={profile.focus.includes(c.id)}
                    className={cx("h-8 rounded-full px-3 text-[13px] transition-colors", profile.focus.includes(c.id) ? "bg-lavender font-medium text-lavender-ink" : "bg-white/[0.06] text-text-2 hover:text-text")}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Panel>

        <div className="grid content-start gap-5">
          <Panel>
            <H2>KI-Verfügbarkeit</H2>
            <p className="text-[14px] leading-relaxed text-text-2">
              LEAD nutzt DeepSeek als KI-Anbieter, und zwar nur außerhalb der Spitzenzeiten des Anbieters. So bleiben die Kosten niedrig. Katalog, Analysen und Fortschritt sind jederzeit verfügbar.
            </p>
            {status && !status.demo && status.mode === "offpeak" && (
              <div className="mt-4 rounded-[var(--radius-md)] bg-white/[0.04] p-4 text-[14px]">
                <div className="mb-1 font-medium">KI-Pause (deine Ortszeit)</div>
                <div className="text-text-2">
                  {status.peakDays.map((d) => DAYS[d - 1]).join(", ")}: {status.peaks.map((p) => localRange(p.start, p.end)).join(" und ")}
                </div>
                <div className="mt-1 text-text-3">Sonst ist die KI verfügbar, am Wochenende ganztägig.</div>
              </div>
            )}
            {status?.demo && <p className="mt-3 text-[14px] text-lavender">Demo-Modus: Es ist noch kein KI-Schlüssel hinterlegt.</p>}
            {profile.aiConsent && (
              <div className="mt-4 flex flex-wrap items-center gap-3 text-[13px] text-text-2">
                <span>Einwilligung zur KI-Übermittlung erteilt am {new Date(profile.aiConsent).toLocaleDateString("de-DE")}.</span>
                <button type="button" className="underline hover:text-text" onClick={() => save({ aiConsent: null })}>
                  Widerrufen
                </button>
              </div>
            )}
            <p className="mt-4 text-[13px] leading-relaxed text-text-3">
              An die KI gehen nur der Fall und dein Gesprächstext, ohne Name, E-Mail oder Konto-Kennung. Der Gesprächsverlauf wird nach der Auswertung gelöscht. Bei Spracheingabe wird ausschließlich der erkannte Text verwendet; Stimme und Tonfall werden nicht ausgewertet.
            </p>
          </Panel>

          <Panel>
            <H2>Deine Daten</H2>
            <p className="mb-4 text-[14px] leading-relaxed text-text-2">Deine Trainings und Analysen gehören dir. Du kannst sie herunterladen oder vollständig löschen.</p>
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" onClick={exportData}>
                <Download size={15} /> Daten herunterladen
              </Button>
              {storageMode === "supabase" && (
                <Button variant="secondary" size="sm" onClick={() => router.push("/passwort")}>
                  <KeyRound size={15} /> Passwort ändern
                </Button>
              )}
              {storageMode === "supabase" && (
                <Button variant="secondary" size="sm" onClick={async () => { await signOut(); router.replace("/"); }}>
                  <LogOut size={15} /> Abmelden
                </Button>
              )}
              <Button variant="danger" size="sm" onClick={() => setConfirm(true)}>
                <Trash2 size={15} /> Alle Daten löschen
              </Button>
            </div>
            <p className="mt-4 flex gap-4 text-[13px] text-text-3">
              <a href="/datenschutz" className="underline hover:text-text">Datenschutzerklärung</a>
              <a href="/impressum" className="underline hover:text-text">Impressum</a>
            </p>
            {confirm && (
              <div className="mt-4 rounded-[var(--radius-md)] border border-danger/30 bg-danger/10 p-4" role="alert">
                <p className="text-[14px]">Alle {trainings.length} Trainings, Analysen und dein Profil werden endgültig gelöscht.</p>
                <div className="mt-3 flex gap-2">
                  <Button variant="secondary" size="sm" onClick={() => setConfirm(false)}>
                    Abbrechen
                  </Button>
                  <Button variant="danger" size="sm" onClick={wipe}>
                    Endgültig löschen
                  </Button>
                </div>
              </div>
            )}
          </Panel>
        </div>
      </div>
    </div>
  );
}
