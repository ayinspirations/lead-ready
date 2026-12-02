"use client";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/shell";
import { AuthForm } from "@/components/auth-form";
import { DemoReel } from "@/components/demo-reel";
import { Button } from "@/components/ui";
import { supabase, supabaseEnabled } from "@/lib/supabase";

export default function Welcome() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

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

      <div className="rise" style={{ animationDelay: "120ms" }}>
        <DemoReel />
      </div>
    </main>
  );
}
