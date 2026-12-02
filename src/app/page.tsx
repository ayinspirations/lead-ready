"use client";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/shell";
import { Spur } from "@/components/spur";
import { AuthForm } from "@/components/auth-form";
import { Button, Pill, Portrait } from "@/components/ui";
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
  const [error, setError] = useState<string | null>(null);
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
          ? "Der Link war abgelaufen oder wurde schon verwendet. Melde dich mit E-Mail und Passwort an – oder fordere unter „Passwort vergessen?“ einen neuen Link an."
          : "Die Anmeldung hat nicht geklappt. Bitte versuche es erneut.",
      );
      history.replaceState(null, "", "/");
    }
    if (!supabaseEnabled) return;
    supabase()
      .auth.getUser()
      .then(({ data }) => data.user && router.replace("/heute"));
  }, [router]);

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
            <AuthForm initialError={error} key={error ?? "auth"} />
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
        <nav className="mt-4 flex gap-5 text-[13px] text-text-3">
          <a href="/impressum" className="hover:text-text">Impressum</a>
          <a href="/datenschutz" className="hover:text-text">Datenschutz</a>
        </nav>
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
