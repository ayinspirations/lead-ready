import { NextResponse } from "next/server";
import { castById } from "@/lib/people";
import { deepseek, parseJson } from "@/lib/server/deepseek";
import { classify } from "@/lib/server/demo";
import { clip, guardAi } from "@/lib/server/guard";
import { readCase, readMessages, readPrep, scrub } from "@/lib/server/input";
import { briefingText } from "@/lib/cases";
import { coachSystemPrompt, transcriptText } from "@/lib/server/prompts";

type Coach = { step: number; hint: string; feedback?: string; example?: string };

export async function POST(req: Request) {
  const { error, demo } = await guardAi();
  if (error) return error;
  const body = await req.json().catch(() => ({}));
  const c = readCase(body);
  if (!c) return NextResponse.json({ error: "Unbekannter Fall." }, { status: 400 });
  const messages = readMessages(body.messages);
  const draft = scrub(clip(body.draft, 2000));
  const prep = readPrep(body.prep);
  if (demo) {
    const done = new Set(messages.filter((m) => m.role === "leader").map((m) => classify(m.text)));
    const step = [1, 2, 3, 4, 5].find((s) => !done.has(s as 1)) ?? 5;
    const hints: Record<number, Coach> = {
      1: { step: 1, hint: "Beschreibe zuerst sachlich, was du beobachtet hast – ohne Bewertung.", example: "Mir ist in den letzten Wochen aufgefallen, dass …" },
      2: { step: 2, hint: "Stell eine offene Frage, um die Ursache zu verstehen.", example: "Wie siehst du die Situation? Was steckt aus deiner Sicht dahinter?" },
      3: { step: 3, hint: "Zeig, dass du die Sicht verstanden hast. Verständnis heißt nicht Zustimmung.", example: "Ich kann nachvollziehen, dass dich das ärgert." },
      4: { step: 4, hint: "Sag klar, was du erwartest.", example: "Mir ist wichtig, dass …" },
      5: { step: 5, hint: "Vereinbare konkrete nächste Schritte mit Termin.", example: "Lass uns festhalten: Du … bis Freitag, und wir sprechen am Montag noch einmal." },
    };
    const out = hints[step];
    return NextResponse.json({ ...out, feedback: draft ? `Demo: Dein Entwurf dient ${classify(draft) ? `Schritt ${classify(draft)}` : "keinem erkennbaren Schritt"}.` : "", demo: true });
  }
  try {
    const name = castById(c.employee).name.split(" ")[0];
    const out = await deepseek(
      [
        { role: "system", content: coachSystemPrompt() },
        {
          role: "user",
          content: `Fall: ${c.title}\n${briefingText(c)}\n${prep ? `Vorbereitung der Führungskraft – Themen: ${prep.themes}\nZiel: ${prep.goal}\n` : ""}\nBisheriges Gespräch:\n${transcriptText(messages, name)}\n\n${draft ? `Entwurf der nächsten Aussage der Führungskraft: "${draft}"` : "Die Führungskraft bittet um einen Hinweis für die nächste Aussage."}`,
        },
      ],
      { json: true, temperature: 0.4, maxTokens: 400 },
    );
    return NextResponse.json(parseJson<Coach>(out));
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Der Hinweis konnte nicht erzeugt werden." }, { status: 502 });
  }
}
