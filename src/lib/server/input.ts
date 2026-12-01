import "server-only";
import { caseById, type Case } from "../cases";
import { CAST } from "../people";
import type { Message } from "../types";
import { clip } from "./guard";

export function readCase(body: { caseId?: unknown; customCase?: Partial<Case> | null }): Case | null {
  if (typeof body.caseId === "string" && !body.caseId.startsWith("frei")) return caseById(body.caseId) ?? null;
  const c = body.customCase;
  if (!c || typeof c !== "object") return null;
  return {
    id: clip(c.id, 60) || "frei",
    nr: 0,
    category: (["A", "B", "C", "D", "E", "F"].includes(String(c.category)) ? c.category : "A") as Case["category"],
    title: clip(c.title, 120),
    employee: CAST.some((p) => p.id === c.employee) ? String(c.employee) : CAST[0].id,
    persona: clip(c.persona, 40) || "kooperativ",
    level: ([1, 2, 3, 4].includes(Number(c.level)) ? Number(c.level) : 2) as Case["level"],
    focus: Array.isArray(c.focus) ? (c.focus.slice(0, 3) as Case["focus"]) : [],
    situation: clip(c.situation, 800),
    goal: clip(c.goal, 400),
    hidden: clip(c.hidden, 600),
    opener: clip(c.opener, 400),
    decided: clip(c.decided, 300) || undefined,
  };
}

export function readMessages(m: unknown): Message[] {
  if (!Array.isArray(m)) return [];
  return m.slice(-60).map((x) => ({
    role: x?.role === "leader" ? "leader" : "employee",
    text: clip(x?.text, 2000),
    at: clip(x?.at, 40),
  }));
}
