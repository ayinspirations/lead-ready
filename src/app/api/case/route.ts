import { NextResponse } from "next/server";
import { CAST } from "@/lib/people";
import { deepseek, parseJson } from "@/lib/server/deepseek";
import { clip, guardAi } from "@/lib/server/guard";
import { readCase, scrub } from "@/lib/server/input";
import { freeCaseSystemPrompt } from "@/lib/server/prompts";

export async function POST(req: Request) {
  const { error, demo } = await guardAi();
  if (error) return error;
  const body = await req.json().catch(() => ({}));
  const description = scrub(clip(body.description, 2500));
  if (description.length < 40) return NextResponse.json({ error: "Beschreibe die Situation in ein paar Sätzen (mindestens 40 Zeichen)." }, { status: 400 });
  const id = `frei-${crypto.randomUUID().slice(0, 8)}`;
  if (demo) {
    return NextResponse.json(
      readCase({
        customCase: {
          id, title: "Eigene Situation", teaser: "Deine eigene Situation", category: "A", employee: "jonas", persona: "kooperativ", level: 2,
          focus: ["zuhoeren", "erwartung", "verbindlichkeit"],
          occasion: "Ein Gespräch, das du angesetzt hast.",
          background: [description.slice(0, 900)],
          topics: [{ title: "Deine Situation", text: "So, wie du sie beschrieben hast." }],
          expected: "Die Situation klären und eine verbindliche Vereinbarung treffen.",
          hidden: "Es gibt einen Grund, den die Person noch nicht offen angesprochen hat.", opener: "Du wolltest mich sprechen?",
        },
      }),
    );
  }
  try {
    const cast = CAST.map((c) => `${c.id} (${c.role}, ${c.pronoun})`).join(", ");
    const out = await deepseek(
      [
        { role: "system", content: freeCaseSystemPrompt(cast) },
        { role: "user", content: description },
      ],
      { json: true, temperature: 0.5, maxTokens: 1400 },
    );
    return NextResponse.json(readCase({ customCase: { ...parseJson(out), id } }));
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Der Fall konnte nicht erstellt werden." }, { status: 502 });
  }
}
