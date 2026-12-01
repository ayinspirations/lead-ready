import { NextResponse } from "next/server";
import { castById } from "@/lib/people";
import { deepseek } from "@/lib/server/deepseek";
import { demoEmployeeReply } from "@/lib/server/demo";
import { guardAi } from "@/lib/server/guard";
import { readCase, readMessages } from "@/lib/server/input";
import { employeeSystemPrompt } from "@/lib/server/prompts";

export async function POST(req: Request) {
  const { error, demo } = await guardAi();
  if (error) return error;
  const body = await req.json().catch(() => ({}));
  const c = readCase(body);
  if (!c) return NextResponse.json({ error: "Unbekannter Fall." }, { status: 400 });
  const messages = readMessages(body.messages);
  const persona = typeof body.persona === "string" ? body.persona : c.persona;
  const level = Number(body.level) || c.level;
  if (demo) return NextResponse.json({ reply: demoEmployeeReply(c, messages), demo: true });
  try {
    const first = castById(c.employee).name.split(" ")[0];
    const reply = await deepseek(
      [
        { role: "system", content: employeeSystemPrompt(c, persona, level) },
        ...messages.map((m) => ({ role: m.role === "leader" ? ("user" as const) : ("assistant" as const), content: m.text })),
      ],
      { temperature: 0.9, maxTokens: 300 },
    );
    return NextResponse.json({ reply: reply.replace(new RegExp(`^${first}:\\s*`), "") });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Die Antwort konnte nicht erzeugt werden. Versuche es noch einmal." }, { status: 502 });
  }
}
