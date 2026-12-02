"use client";
import type { Case } from "@/lib/cases";
import type { Level, Mode } from "@/lib/model";
import { newId } from "@/lib/store";
import type { Preparation, Training } from "@/lib/types";

export function makeTraining(c: Case, opts: { mode: Mode; persona: string; level: Level; prep?: Preparation | null; minutes?: number; custom?: boolean }): Training {
  const now = new Date();
  return {
    id: newId(),
    caseId: c.id,
    customCase: opts.custom ? c : null,
    mode: opts.mode,
    persona: opts.persona,
    level: opts.level,
    status: "laufend",
    messages: [{ role: "employee", text: c.opener, at: now.toISOString() }],
    startedAt: now.toISOString(),
    prep: opts.prep ?? null,
    deadline: opts.minutes ? new Date(now.getTime() + opts.minutes * 60_000).toISOString() : null,
  };
}
