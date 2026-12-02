import { NextResponse } from "next/server";
import { briefingText } from "@/lib/cases";
import { castById } from "@/lib/people";
import { deepseek, parseJson } from "@/lib/server/deepseek";
import { guardAi } from "@/lib/server/guard";
import { readCase, readMessages, readPrep } from "@/lib/server/input";
import { transcriptText } from "@/lib/server/prompts";

// Two assessor-style follow-up questions about concrete moments of this conversation.
export async function POST(req: Request) {
  const { error, demo } = await guardAi();
  if (error) return error;
  const body = await req.json().catch(() => ({}));
  const c = readCase(body);
  if (!c) return NextResponse.json({ error: "Unbekannter Fall." }, { status: 400 });
  const messages = readMessages(body.messages);
  const prep = readPrep(body.prep);
  const leader = messages.filter((m) => m.role === "leader").map((m) => m.text);
  if (demo || leader.length === 0) {
    const quote = [...leader].sort((a, b) => b.length - a.length)[0] ?? "";
    const short = quote.length > 90 ? quote.slice(0, 87).trimEnd() + " …" : quote;
    return NextResponse.json({
      questions: [
        short ? `Du hast an einer Stelle gesagt: „${short}“ – was wolltest du damit erreichen?` : "An welcher Stelle hast du gemerkt, dass sich das Gespräch verändert?",
        "Wie schätzt du die Situation deines Gesprächspartners jetzt ein – was beschäftigt ihn wirklich?",
      ],
      demo,
    });
  }
  try {
    const out = await deepseek(
      [
        {
          role: "system",
          content: [
            "Du bist Beobachterin oder Beobachter in einem Leadership-Assessment und führst die Reflexionsphase direkt nach einem Mitarbeitergespräch.",
            "Formuliere genau zwei offene Rückfragen an die Führungskraft, die sich auf konkrete Stellen dieses Gesprächs beziehen: z. B. warum sie an einer Stelle so reagiert hat, was sie mit einer Aussage bezweckt hat, wie sie einen Einwand eingeordnet hat oder was sie bewusst nicht angesprochen hat.",
            "Zitiere dabei höchstens kurze Ausschnitte. Keine Bewertung, keine Hinweise auf die richtige Lösung, keine Suggestivfragen. Sprich die Person mit „du“ an.",
            'Antworte ausschließlich mit JSON: {"questions": ["Frage 1", "Frage 2"]}',
          ].join("\n"),
        },
        {
          role: "user",
          content: `Fall: ${c.title}\n${briefingText(c)}\n${prep ? `Vorbereitung – Themen: ${prep.themes}\nZiel: ${prep.goal}\n` : ""}\nGespräch:\n${transcriptText(messages, castById(c.employee).name.split(" ")[0])}`,
        },
      ],
      { json: true, temperature: 0.5, maxTokens: 400 },
    );
    const q = parseJson<{ questions?: unknown }>(out).questions;
    const questions = Array.isArray(q) ? q.map(String).filter(Boolean).slice(0, 2) : [];
    return NextResponse.json({ questions });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ questions: [] });
  }
}
