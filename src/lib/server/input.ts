import "server-only";
import { caseById, type Case, type Topic } from "../cases";
import { COMPETENCE_IDS } from "../model";
import { CAST, PERSONAS } from "../people";
import type { Message, Preparation } from "../types";
import { clip } from "./guard";

function readTopics(t: unknown): Topic[] {
  if (!Array.isArray(t)) return [];
  return t.slice(0, 3).map((x) => ({
    title: clip(x?.title, 120),
    text: clip(x?.text, 800),
    facts: Array.isArray(x?.facts) ? x.facts.slice(0, 6).map((f: unknown) => clip(f, 300)).filter(Boolean) : [],
  }));
}

export function readCase(body: { caseId?: unknown; customCase?: Partial<Case> | null }): Case | null {
  if (typeof body.caseId === "string" && !body.caseId.startsWith("frei")) return caseById(body.caseId) ?? null;
  const c = body.customCase;
  if (!c || typeof c !== "object") return null;
  const background = Array.isArray(c.background) ? c.background.slice(0, 4).map((p) => clip(p, 900)) : [clip(c.background, 900)];
  return {
    id: clip(c.id, 60) || "frei",
    nr: 0,
    category: (["A", "B", "C", "D", "E", "F"].includes(String(c.category)) ? c.category : "A") as Case["category"],
    title: clip(c.title, 120) || "Eigene Situation",
    teaser: clip(c.teaser, 200),
    employee: CAST.some((p) => p.id === c.employee) ? String(c.employee) : CAST[0].id,
    persona: PERSONAS.some((p) => p.id === c.persona) ? String(c.persona) : "kooperativ",
    level: ([1, 2, 3, 4].includes(Number(c.level)) ? Number(c.level) : 2) as Case["level"],
    focus: Array.isArray(c.focus) ? (c.focus.filter((f) => COMPETENCE_IDS.includes(f)).slice(0, 3) as Case["focus"]) : [],
    occasion: clip(c.occasion, 600),
    background: background.filter(Boolean),
    topics: readTopics(c.topics),
    decided: clip(c.decided, 300) || undefined,
    expected: clip(c.expected, 600),
    hidden: clip(c.hidden, 600),
    opener: clip(c.opener, 400) || "Du wolltest mich sprechen?",
  };
}

/** Removes contact data (e-mail, phone, IBAN, URLs) from free text before it reaches the AI provider. */
export function scrub(text: string): string {
  return text
    .replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, "[E-Mail]")
    .replace(/\b[A-Z]{2}\d{2}(?:\s?[A-Z0-9]{4}){3,7}(?:\s?[A-Z0-9]{1,3})?\b/g, "[IBAN]")
    .replace(/(?<![\w.,])(?:\+\d{1,3}|0)[\d\s/()-]{6,}\d(?![\d.,])/g, "[Telefon]")
    .replace(/https?:\/\/\S+/g, "[Link]");
}

export function readMessages(m: unknown): Message[] {
  if (!Array.isArray(m)) return [];
  return m.slice(-60).map((x) => ({
    role: x?.role === "leader" ? "leader" : "employee",
    text: scrub(clip(x?.text, 2000)),
    at: clip(x?.at, 40),
  }));
}

export function readPrep(p: unknown): Preparation | null {
  if (!p || typeof p !== "object") return null;
  const o = p as Record<string, unknown>;
  const themes = scrub(clip(o.themes, 2000));
  const goal = scrub(clip(o.goal, 1000));
  return themes || goal ? { themes, goal } : null;
}
