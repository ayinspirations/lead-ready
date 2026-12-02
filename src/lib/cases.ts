// LEAD's own practice catalog of leadership situations. Not an official catalog of any company.
// Every case is a briefing document: occasion, background on the employee, topic fields with
// observed facts, fixed conditions. There is no model solution: the user sets their own goal.
import type { CategoryId, CompetenceId, Level } from "./model";
import { CASES_A } from "./cases-a";
import { CASES_B } from "./cases-b";
import { CASES_C } from "./cases-c";
import { CASES_D } from "./cases-d";
import { CASES_E } from "./cases-e";
import { CASES_F } from "./cases-f";
import { CASES_PILOT } from "./cases-pilot";
import { EXTRA_1, type CaseExtra } from "./cases-more-1";
import { EXTRA_2 } from "./cases-more-2";

export type Topic = {
  title: string;
  text: string; // what the leader has noticed, in context (paragraphs separated by a blank line)
  facts?: string[]; // concrete observations
  after?: string; // paragraphs after the observations (blank-line separated)
};

export type Case = {
  id: string; // "01".."50" or "frei-…"
  nr: number;
  category: CategoryId;
  title: string;
  teaser: string; // one sentence for lists
  employee: string; // cast id
  persona: string; // default persona id
  level: Level;
  focus: CompetenceId[];
  occasion: string; // kind of conversation, how it came about, what the employee knows
  background: string[]; // paragraphs about the employee
  topics: Topic[]; // topic fields that should come up
  decided?: string; // already decided, not negotiable
  expected: string; // evaluator only: what a strong conversation achieves (never shown before the talk)
  hidden: string; // employee only: what is behind it, revealed when trust is built
  opener: string; // employee's first line
  prepMinutes?: number;
  talkMinutes?: number;
};

export type CaseInput = Omit<Case, "id">;

const EXTRA: Record<number, CaseExtra> = { ...EXTRA_1, ...EXTRA_2 };

/** Merge the additional context into a case: more background, more observations, a closing paragraph. */
function withExtra(c: CaseInput): CaseInput {
  const x = EXTRA[c.nr];
  if (!x) return c;
  const topics = c.topics.map((t, i) => ({
    ...t,
    facts: i === 0 && x.facts ? [...(t.facts ?? []), ...x.facts] : t.facts,
    after: i === c.topics.length - 1 && x.after ? [t.after, x.after].filter(Boolean).join("\n\n") : t.after,
  }));
  return { ...c, background: [...c.background, ...(x.background ?? [])], topics };
}

export const CASES: Case[] = [...CASES_A, ...CASES_B, ...CASES_C, ...CASES_D, ...CASES_E, ...CASES_F, ...CASES_PILOT]
  .map(withExtra)
  .sort((a, b) => a.nr - b.nr)
  .map((c) => ({ ...c, id: String(c.nr).padStart(2, "0") }));

export const caseById = (id: string) => CASES.find((c) => c.id === id);
export const caseNr = (c: Pick<Case, "nr">) => `Nr. ${String(c.nr).padStart(2, "0")}`;

/** Plain-text briefing, used in prompts. */
export function briefingText(c: Case): string {
  return [
    `Anlass: ${c.occasion}`,
    `Hintergrund: ${c.background.join(" ")}`,
    ...c.topics.map((t, i) => `Themenfeld ${i + 1} – ${t.title}: ${t.text}${t.facts?.length ? ` Beobachtungen: ${t.facts.map((f) => `(${f})`).join(" ")}` : ""}${t.after ? ` ${t.after}` : ""}`),
    c.decided ? `Bereits entschieden: ${c.decided}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}
