"use client";
import { ArrowRight, Mail } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/shell";
import { Spur } from "@/components/spur";
import { Button, ErrorNote, Pill, Portrait } from "@/components/ui";
import { caseById } from "@/lib/cases";
import { castById } from "@/lib/people";
import { supabase, supabaseEnabled } from "@/lib/supabase";
import type { TrackPoint } from "@/lib/types";

// Illustrative recording shown on the welcome screen (example data, labelled as such).
const EXAMPLE: TrackPoint[] = [
  { turn: 0, step: 1, quality: "ok", openness: 2 },
  { turn: 1, step: 2, quality: "stark", openness: 4 },
  { turn: 2, step: 0, quality: "schwach", openness: 3 },
  { turn: 3, step: 3, quality: "stark", openness: 6 },
  { turn: 4, step: 2, quality: "stark", openness: 7 },
  { turn: 5, step: 4, quality: "ok", openness: 6 },
  { turn: 6, step: 5, quality: "stark", openness: 8 },
];

export default function Welcome() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const c = caseById("05")!;
  const e = castById(c.employee);

  useEffect(() => {
    // a failed or expired email link lands here with error parameters (query or hash)
    const params = new URLSearchParams(location.search + "&" + location.hash.replace(/^#/, ""));
    const code = params.get("error_code") ?? params.get("error");
    if (code) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- show the result of the email link once
      setError(
        code === "otp_expired" || code === "access_denied" || code === "link"
          ? "Der Anmeldelink war abgelaufen oder wurde schon verwendet. Fordere unten einen neuen an – oder gib den Code aus der E-Mail ein."
          : "Die Anmeldung hat nicht geklappt. Bitte versuche es erneut.",
      );
      history.replaceState(null, "", "/");
    }
    if (!supabaseEnabled) return;
    supabase()
      .auth.getUser()
      .then(({ data }) => data.user && router.replace("/heute"));
  }, [router]);

  async function signIn(ev?: React.FormEvent | React.MouseEvent) {
    ev?.preventDefault();
    setBusy(true);
    setError(null);
    const { error } = await supabase().auth.signInWithOtp({ email, options: { emailRedirectTo: `${location.origin}/auth/callback` } });
    setBusy(false);
    if (error) setError(/rate|seconds/i.test(error.message) ? "Es wurde gerade erst eine E-Mail gesendet. Warte kurz und versuche es dann erneut." : "Die E-Mail konnte nicht gesendet werden. Prüfe die Adresse und versuche es erneut.");
    else setSent(true);
  }

  async function verifyCode(ev: React.FormEvent) {
    ev.preventDefault();
    setBusy(true);
    setError(null);
    const { error } = await supabase().auth.verifyOtp({ email, token: code.trim(), type: "email" });
    setBusy(false);
    if (error) setError("Der Code stimmt nicht oder ist abgelaufen. Prüfe ihn oder fordere eine neue E-Mail an.");
    else router.replace("/heute");
  }

  return (
    <main className="mx-auto grid min-h-dvh w-full max-w-[1180px] items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-10">
      <div className="rise">
        <div className="mb-10 flex items-center gap-3">
          <Logo size={40} />
          <div className="leading-tight">
            <div className="text-[17px] font-semibold tracking-[0.04em]">LEAD</div>
            <div className="text-[13px] text-text-3">AI Leadership Academy</div>
          </div>
        </div>
        <h1 className="text-[40px] font-semibold leading-[1.04] tracking-[-0.035em] text-balance sm:text-[54px]">Führung trainieren, bevor es ernst wird.</h1>
        <p className="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-text-2">
          Führe schwierige Mitarbeitergespräche mit realistischen virtuellen Mitarbeitern. Danach siehst du, was gewirkt hat, wie eine stärkere Antwort klingt und was du als Nächstes trainieren solltest.
        </p>

        <div className="mt-9 max-w-[440px]">
          {supabaseEnabled ? (
            sent ? (
              <div className="solid rounded-[var(--radius-lg)] p-5" role="status">
                <p className="font-medium">Prüfe dein Postfach.</p>
                <p className="mt-1 text-sm text-text-2">
                  Wir haben dir eine E-Mail an {email} geschickt. Tippe auf den Link – am besten auf diesem Gerät – oder gib den Code aus der E-Mail hier ein.
                </p>
                <form onSubmit={verifyCode} className="mt-4 flex gap-2">
                  <label htmlFor="otp" className="sr-only">
                    Code aus der E-Mail
                  </label>
                  <input
                    id="otp"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    value={code}
                    onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    placeholder="Code"
                    className="h-11 w-full min-w-0 flex-1 rounded-full border border-line-strong bg-white/[0.05] px-4 text-[17px] tracking-[0.2em] num placeholder:tracking-normal placeholder:text-text-3 focus:border-butter/60 focus:outline-none"
                  />
                  <Button type="submit" loading={busy} disabled={code.length < 6}>
                    Anmelden
                  </Button>
                </form>
                {error && <div className="mt-3"><ErrorNote>{error}</ErrorNote></div>}
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[13px]">
                  <button type="button" className="text-text-2 underline hover:text-text" onClick={signIn}>
                    Neue E-Mail senden
                  </button>
                  <button type="button" className="text-text-2 underline hover:text-text" onClick={() => { setSent(false); setCode(""); setError(null); }}>
                    Andere E-Mail-Adresse
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={signIn} className="flex flex-col gap-3">
                <label htmlFor="email" className="text-sm text-text-2">
                  Mit deiner E-Mail anmelden oder registrieren
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <div className="relative flex-1">
                    <Mail size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-text-3" />
                    <input
                      id="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@beispiel.de"
                      className="h-12 w-full rounded-full border border-line-strong bg-white/[0.05] pl-11 pr-4 text-[15px] placeholder:text-text-3 focus:border-butter/60 focus:outline-none"
                    />
                  </div>
                  <Button type="submit" size="lg" className="h-12" loading={busy}>
                    Anmelden
                  </Button>
                </div>
                {error && <ErrorNote>{error}</ErrorNote>}
              </form>
            )
          ) : (
            <div className="flex flex-col gap-3">
              <Button size="lg" className="h-13 w-full sm:w-auto" onClick={() => router.push("/heute")}>
                Training starten <ArrowRight size={18} />
              </Button>
              <p className="text-[13px] text-text-3">Lokaler Modus: Dein Fortschritt wird nur in diesem Browser gespeichert.</p>
            </div>
          )}
        </div>
        <p className="mt-10 max-w-[56ch] text-[13px] leading-relaxed text-text-3">
          LEAD ist ein Lern- und Trainingswerkzeug. Die Auswertungen sind Lernfeedback, keine Eignungsdiagnostik und keine Garantie für ein Assessment.
        </p>
      </div>

      <div className="rise relative" style={{ animationDelay: "120ms" }} aria-label="Beispiel eines Trainings">
        <div className="glass overflow-hidden rounded-[var(--radius-xl)]">
          <div className="relative h-[240px] sm:h-[300px]">
            <Image src={e.photo} alt="" fill priority sizes="(min-width: 1024px) 520px, 100vw" className="object-cover object-[50%_30%]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#151311] via-[#151311]/40 to-transparent" />
            <div className="absolute left-4 top-4 flex gap-2">
              <Pill overlay>Nr. {String(c.nr).padStart(2, "0")}</Pill>
              <Pill overlay>Beispiel</Pill>
            </div>
            <div className="absolute inset-x-5 bottom-4">
              <div className="flex items-center gap-3">
                <Portrait person={e} size={36} />
                <div className="text-sm">
                  <div className="font-medium">{e.name}</div>
                  <div className="text-text-2">{e.role}</div>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-5 p-5 sm:p-6">
            <p className="rounded-[18px] rounded-tl-md border border-[var(--violet-line)] bg-violet px-4 py-3 text-[15px] leading-relaxed">„{c.opener}“</p>
            <div>
              <div className="mb-3 flex items-center justify-between text-sm">
                <span className="font-medium">Gesprächsspur</span>
                <span className="text-text-3">Beispiel</span>
              </div>
              <Spur track={EXAMPLE} />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
