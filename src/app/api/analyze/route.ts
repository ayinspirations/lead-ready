import { NextResponse } from "next/server";
import { COMPETENCE_IDS } from "@/lib/model";
import { deepseek, parseJson } from "@/lib/server/deepseek";
import { demoAnalysis } from "@/lib/server/demo";
import { guardAi } from "@/lib/server/guard";
import { readCase, readMessages } from "@/lib/server/input";
import { analysisSystemPrompt, analysisUserPrompt } from "@/lib/server/prompts";
import type { Analysis } from "@/lib/types";

export const maxDuration = 60;

function normalize(a: Analysis, leaderTurns: number): Analysis {
  const byId = new Map((a.competences ?? []).map((c) => [c.id, c]));
  const clampScore = (n: unknown) => (typeof n === "number" && isFinite(n) ? Math.max(1, Math.min(10, Math.round(n))) : null);
  const track = Array.from({ length: leaderTurns }, (_, i) => {
    const t = (a.track ?? []).find((x) => Number(x.turn) === i);
    return {
      turn: i,
      step: ([0, 1, 2, 3, 4, 5].includes(Number(t?.step)) ? Number(t?.step) : 0) as 0,
      quality: (["stark", "ok", "schwach"].includes(String(t?.quality)) ? t!.quality : "ok") as Analysis["track"][number]["quality"],
      openness: Math.max(0, Math.min(10, Number(t?.openness ?? 5))),
    };
  });
  return {
    overall: Math.max(1, Math.min(10, Math.round(Number(a.overall) * 10) / 10 || 5)),
    summary: String(a.summary ?? ""),
    outcome: String(a.outcome ?? ""),
    competences: COMPETENCE_IDS.map((id) => ({ id, score: clampScore(byId.get(id)?.score), reason: String(byId.get(id)?.reason ?? "") })),
    strengths: (a.strengths ?? []).map(String).slice(0, 5),
    improvements: (a.improvements ?? []).map(String).slice(0, 5),
    moments: (a.moments ?? []).slice(0, 5).map((m) => ({ ...m, turn: Math.max(0, Math.min(leaderTurns - 1, Number(m.turn) || 0)) })),
    track,
    learningFields: (a.learningFields ?? []).filter((x) => COMPETENCE_IDS.includes(x)).slice(0, 3),
    next: String(a.next ?? ""),
  };
}

export async function POST(req: Request) {
  const { error, demo } = await guardAi();
  if (error) return error;
  const body = await req.json().catch(() => ({}));
  const c = readCase(body);
  if (!c) return NextResponse.json({ error: "Unbekannter Fall." }, { status: 400 });
  const messages = readMessages(body.messages);
  const leaderTurns = messages.filter((m) => m.role === "leader").length;
  if (leaderTurns === 0) return NextResponse.json({ error: "Im Gespräch gibt es noch keine Aussage von dir." }, { status: 400 });
  const persona = typeof body.persona === "string" ? body.persona : c.persona;
  if (demo) return NextResponse.json(demoAnalysis(c, messages));
  try {
    const out = await deepseek(
      [
        { role: "system", content: analysisSystemPrompt() },
        { role: "user", content: analysisUserPrompt(c, persona, messages) },
      ],
      { json: true, temperature: 0.2, maxTokens: 3500 },
    );
    return NextResponse.json(normalize(parseJson<Analysis>(out), leaderTurns));
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Die Analyse konnte nicht erstellt werden. Dein Gespräch ist gespeichert; versuche es erneut." }, { status: 502 });
  }
}
