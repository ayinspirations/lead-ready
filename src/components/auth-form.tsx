"use client";
// Email + password: register once, then sign in. Sessions persist on the device.
import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Button, ErrorNote, cx } from "./ui";

type View = "login" | "register" | "forgot" | "check-mail" | "reset-sent";

const field =
  "h-12 w-full rounded-[var(--radius-md)] border border-line-strong bg-white/[0.05] px-4 text-[16px] placeholder:text-text-3 focus:border-butter/60 focus:outline-none";

function message(err: { message: string; code?: string }): string {
  const m = err.message.toLowerCase();
  if (err.code === "invalid_credentials" || m.includes("invalid login")) return "E-Mail oder Passwort stimmt nicht.";
  if (err.code === "email_not_confirmed" || m.includes("not confirmed")) return "Bitte bestätige zuerst deine E-Mail-Adresse. Den Link haben wir dir bei der Registrierung geschickt.";
  if (err.code === "user_already_exists" || m.includes("already registered")) return "Mit dieser E-Mail gibt es schon ein Konto. Melde dich an oder setze dein Passwort zurück.";
  if (err.code === "weak_password" || m.includes("password should")) return "Das Passwort ist zu schwach. Nimm mindestens 8 Zeichen.";
  if (m.includes("rate") || m.includes("seconds")) return "Zu viele Versuche in kurzer Zeit. Warte einen Moment und versuche es erneut.";
  if (m.includes("sending") || m.includes("email") && m.includes("send")) return "Die Bestätigungs-E-Mail konnte nicht verschickt werden. Bitte melde dich mit Google an oder versuche es später erneut.";
  return "Das hat nicht geklappt. Bitte versuche es erneut.";
}

/** Rejects when Supabase does not answer in time (e.g. a confirmation e-mail that cannot be sent). */
function withTimeout<T>(p: Promise<T>, ms = 15000): Promise<T> {
  return Promise.race([p, new Promise<T>((_, reject) => setTimeout(() => reject(new Error("timeout")), ms))]);
}

const TIMEOUT_MSG =
  "Der Server antwortet nicht. Meist liegt das am E-Mail-Versand bei der Registrierung. Bitte versuche es später erneut oder melde dich mit Google an.";

export function AuthForm({ initialError }: { initialError?: string | null }) {
  const router = useRouter();
  const [view, setView] = useState<View>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(initialError ?? null);
  const [unconfirmed, setUnconfirmed] = useState(false);

  const callback = (next: string) => `${location.origin}/auth/callback?next=${encodeURIComponent(next)}`;

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    setBusy(true);
    setError(null);
    setUnconfirmed(false);
    try {
      await run();
    } catch {
      setBusy(false);
      setError(TIMEOUT_MSG);
    }
  }

  async function run() {
    const auth = supabase().auth;
    if (view === "login") {
      const { error } = await withTimeout(auth.signInWithPassword({ email, password }));
      setBusy(false);
      if (error) {
        setUnconfirmed(error.code === "email_not_confirmed" || /not confirmed/i.test(error.message));
        return setError(message(error));
      }
      router.replace("/heute");
    } else if (view === "register") {
      const { data, error } = await withTimeout(auth.signUp({ email, password, options: { emailRedirectTo: callback("/start") } }));
      setBusy(false);
      if (error) return setError(message(error));
      // Supabase returns a user without identities when the address is already registered
      if (data.user && data.user.identities?.length === 0) return setError(message({ message: "already registered" }));
      if (data.session) router.replace("/start");
      else setView("check-mail");
    } else if (view === "forgot") {
      const { error } = await withTimeout(auth.resetPasswordForEmail(email, { redirectTo: callback("/passwort") }));
      setBusy(false);
      if (error) return setError(message(error));
      setView("reset-sent");
    }
  }

  async function google() {
    setBusy(true);
    setError(null);
    const { error } = await supabase().auth.signInWithOAuth({ provider: "google", options: { redirectTo: callback("/heute") } });
    if (error) {
      setBusy(false);
      setError("Die Anmeldung mit Google ist gerade nicht möglich. Nutze E-Mail und Passwort oder versuche es später erneut.");
    }
  }

  async function resend() {
    setBusy(true);
    const { error } = await supabase().auth.resend({ type: "signup", email, options: { emailRedirectTo: callback("/start") } });
    setBusy(false);
    setError(error ? message(error) : null);
    if (!error) setView("check-mail");
  }

  if (view === "check-mail" || view === "reset-sent")
    return (
      <div className="solid rounded-[var(--radius-lg)] p-5" role="status">
        <p className="font-medium">Prüfe dein Postfach.</p>
        <p className="mt-1 text-sm leading-relaxed text-text-2">
          {view === "check-mail"
            ? `Wir haben dir eine E-Mail an ${email} geschickt. Bestätige darin einmalig deine Adresse – danach meldest du dich nur noch mit E-Mail und Passwort an.`
            : `Wir haben dir einen Link zum Zurücksetzen deines Passworts an ${email} geschickt.`}
        </p>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[13px]">
          {view === "check-mail" && (
            <button type="button" className="text-text-2 underline hover:text-text" onClick={resend} disabled={busy}>
              E-Mail erneut senden
            </button>
          )}
          <button type="button" className="text-text-2 underline hover:text-text" onClick={() => { setView("login"); setError(null); }}>
            Zur Anmeldung
          </button>
        </div>
        {error && <div className="mt-3"><ErrorNote>{error}</ErrorNote></div>}
      </div>
    );

  return (
    <form onSubmit={submit} className="flex flex-col gap-3" noValidate={false}>
      {view !== "forgot" && (
        <>
          <button
            type="button"
            onClick={google}
            disabled={busy}
            className="flex h-12 items-center justify-center gap-3 rounded-full bg-text font-medium text-ground transition-[filter] hover:brightness-95 disabled:opacity-50"
          >
            <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
              <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
              <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
              <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
              <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
            </svg>
            Mit Google fortfahren
          </button>
          <div className="my-1 flex items-center gap-3 text-[13px] text-text-3" aria-hidden>
            <span className="h-px flex-1 bg-line" /> oder mit E-Mail <span className="h-px flex-1 bg-line" />
          </div>
        </>
      )}
      {view !== "forgot" && (
        <div role="tablist" aria-label="Anmelden oder registrieren" className="mb-1 grid grid-cols-2 rounded-full border border-line bg-white/[0.03] p-1">
          {(["login", "register"] as const).map((v) => (
            <button
              key={v}
              type="button"
              role="tab"
              aria-selected={view === v}
              onClick={() => { setView(v); setError(null); }}
              className={cx("h-9 rounded-full text-[14px] font-medium transition-colors", view === v ? "bg-text text-ground" : "text-text-2 hover:text-text")}
            >
              {v === "login" ? "Anmelden" : "Registrieren"}
            </button>
          ))}
        </div>
      )}
      {view === "forgot" && <p className="text-sm text-text-2">Gib deine E-Mail-Adresse ein. Wir schicken dir einen Link, mit dem du ein neues Passwort festlegst.</p>}

      <label htmlFor="email" className="sr-only">E-Mail</label>
      <input id="email" type="email" required autoComplete="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="E-Mail" className={field} />

      {view !== "forgot" && (
        <div className="relative">
          <label htmlFor="password" className="sr-only">Passwort</label>
          <input
            id="password"
            type={show ? "text" : "password"}
            required
            minLength={8}
            autoComplete={view === "register" ? "new-password" : "current-password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={view === "register" ? "Passwort (mind. 8 Zeichen)" : "Passwort"}
            className={cx(field, "pr-12")}
          />
          <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Passwort verbergen" : "Passwort anzeigen"} className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full text-text-3 hover:text-text">
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      )}

      {error && (
        <ErrorNote action={unconfirmed ? <button type="button" className="text-sm underline" onClick={resend}>Erneut senden</button> : null}>{error}</ErrorNote>
      )}

      <Button type="submit" size="lg" className="h-12" loading={busy} disabled={!email || (view !== "forgot" && password.length < (view === "register" ? 8 : 1))}>
        {view === "login" ? "Anmelden" : view === "register" ? "Konto erstellen" : "Link senden"}
      </Button>

      <p className="text-[12px] leading-relaxed text-text-3">
        Hinweise zur Verarbeitung deiner Daten findest du in der{" "}
        <a href="/datenschutz" className="underline hover:text-text">Datenschutzerklärung</a>.
      </p>
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[13px]">
        {view === "login" && (
          <button type="button" className="text-text-2 underline hover:text-text" onClick={() => { setView("forgot"); setError(null); }}>
            Passwort vergessen?
          </button>
        )}
        {view === "forgot" && (
          <button type="button" className="text-text-2 underline hover:text-text" onClick={() => { setView("login"); setError(null); }}>
            Zurück zur Anmeldung
          </button>
        )}
      </div>
    </form>
  );
}
