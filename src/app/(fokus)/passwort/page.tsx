"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/shell";
import { Button, ErrorNote } from "@/components/ui";
import { supabase } from "@/lib/supabase";

// Set a new password (after the reset link, or from the profile).
export default function Passwort() {
  const router = useRouter();
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const field = "h-12 w-full rounded-[var(--radius-md)] border border-line-strong bg-white/[0.05] px-4 text-[16px] placeholder:text-text-3 focus:border-butter/60 focus:outline-none";

  async function save(ev: React.FormEvent) {
    ev.preventDefault();
    if (pw !== pw2) return setError("Die beiden Passwörter stimmen nicht überein.");
    setBusy(true);
    setError(null);
    const { error } = await supabase().auth.updateUser({ password: pw });
    setBusy(false);
    if (error) setError(/same|different/i.test(error.message) ? "Das neue Passwort muss sich vom alten unterscheiden." : "Das Passwort konnte nicht gespeichert werden. Öffne den Link aus der E-Mail erneut oder fordere einen neuen an.");
    else setDone(true);
  }

  return (
    <main className="mx-auto grid min-h-dvh w-full max-w-[420px] content-center px-4 py-10">
      <Logo size={40} />
      <h1 className="mt-8 text-[28px] font-semibold tracking-[-0.025em]">Neues Passwort</h1>
      {done ? (
        <div className="mt-6" role="status">
          <p className="text-text-2">Dein Passwort ist gespeichert. Ab jetzt meldest du dich damit an.</p>
          <Button size="lg" className="mt-6 w-full" onClick={() => router.replace("/heute")}>Weiter</Button>
        </div>
      ) : (
        <form onSubmit={save} className="mt-6 flex flex-col gap-3">
          <label htmlFor="pw" className="sr-only">Neues Passwort</label>
          <input id="pw" type="password" autoComplete="new-password" minLength={8} required value={pw} onChange={(e) => setPw(e.target.value)} placeholder="Neues Passwort (mind. 8 Zeichen)" className={field} />
          <label htmlFor="pw2" className="sr-only">Passwort wiederholen</label>
          <input id="pw2" type="password" autoComplete="new-password" minLength={8} required value={pw2} onChange={(e) => setPw2(e.target.value)} placeholder="Passwort wiederholen" className={field} />
          {error && <ErrorNote>{error}</ErrorNote>}
          <Button type="submit" size="lg" className="h-12" loading={busy} disabled={pw.length < 8 || pw2.length < 8}>Passwort speichern</Button>
        </form>
      )}
    </main>
  );
}
