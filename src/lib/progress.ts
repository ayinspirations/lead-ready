// Personalization: learning states, competence profile, recommendations, readiness.
import { CASES, type Case } from "./cases";
import { CATEGORIES, COMPETENCE_IDS, competenceLabel, type CompetenceId, type LearningState, type Level } from "./model";
import type { Profile, Training } from "./types";

const DAY = 86_400_000;

export const completed = (ts: Training[]) => ts.filter((t) => t.status === "abgeschlossen" && t.analysis);

export function caseState(caseId: string, ts: Training[], now = Date.now()): LearningState {
  const mine = ts.filter((t) => t.caseId === caseId);
  if (mine.length === 0) return "neu";
  const done = completed(mine).sort((a, b) => (b.completedAt ?? "").localeCompare(a.completedAt ?? ""));
  if (done.length === 0) return "begonnen";
  const last = done[0].overall ?? 0;
  const age = (now - new Date(done[0].completedAt ?? done[0].startedAt).getTime()) / DAY;
  if (last < 5) return "bedarf";
  if (last < 7) return "wiederholen";
  const strong = done.filter((t) => (t.overall ?? 0) >= 7);
  const variety = new Set(strong.map((t) => `${t.persona}-${t.level}`)).size;
  if (strong.length >= 2 && variety >= 2 && (done[1]?.overall ?? 0) >= 7) return age > 45 ? "wiederholen" : "gefestigt";
  return age > 21 ? "wiederholen" : "gut";
}

export type CompetenceStat = { id: CompetenceId; value: number | null; previous: number | null; samples: number };

/** Recency-weighted average per competence; previous = same without the latest training. */
export function competenceProfile(ts: Training[]): CompetenceStat[] {
  const done = completed(ts).sort((a, b) => (a.completedAt ?? "").localeCompare(b.completedAt ?? ""));
  const calc = (list: Training[], id: CompetenceId) => {
    let sum = 0, w = 0, n = 0;
    list.forEach((t, i) => {
      const s = t.analysis?.competences.find((c) => c.id === id)?.score;
      if (typeof s !== "number") return;
      const weight = Math.pow(1.35, i);
      sum += s * weight;
      w += weight;
      n++;
    });
    return { value: w ? Math.round((sum / w) * 10) / 10 : null, n };
  };
  return COMPETENCE_IDS.map((id) => {
    const cur = calc(done, id);
    const prev = calc(done.slice(0, -1), id);
    return { id, value: cur.value, previous: prev.value, samples: cur.n };
  });
}

export function learningFields(ts: Training[], profile: Profile): CompetenceId[] {
  const stats = competenceProfile(ts).filter((s) => s.value !== null);
  if (stats.length < 4) return profile.focus.length ? profile.focus.slice(0, 3) : ["erwartung", "verbindlichkeit", "zuhoeren"];
  return stats.sort((a, b) => (a.value ?? 0) - (b.value ?? 0)).slice(0, 3).map((s) => s.id);
}

export function strengths(ts: Training[]): CompetenceId[] {
  return competenceProfile(ts)
    .filter((s) => (s.value ?? 0) >= 7)
    .sort((a, b) => (b.value ?? 0) - (a.value ?? 0))
    .slice(0, 3)
    .map((s) => s.id);
}

export function userLevel(ts: Training[], profile: Profile): Level {
  const done = completed(ts);
  const base: Level = profile.experience === "erfahren" ? 2 : 1;
  const good = done.filter((t) => (t.overall ?? 0) >= 7);
  const maxGood = good.reduce((m, t) => Math.max(m, t.level), 0);
  return Math.min(4, Math.max(base, maxGood + (good.length >= 2 ? 1 : 0), done.length >= 2 ? 2 : 1)) as Level;
}

export type Recommendation = { case: Case; reason: string; state: LearningState; level: Level };

export function recommendations(ts: Training[], profile: Profile, limit = 3, onlyFocus?: CompetenceId[]): Recommendation[] {
  const fields = onlyFocus?.length ? onlyFocus : learningFields(ts, profile);
  const lvl = userLevel(ts, profile);
  const recentIds = new Set(completed(ts).slice(0, 3).map((t) => t.caseId));
  const scored = CASES.map((c) => {
    const state = caseState(c.id, ts);
    const hits = c.focus.filter((f) => fields.includes(f));
    let score = hits.length * 3 + (c.focus[0] && fields.includes(c.focus[0]) ? 1 : 0);
    if (state === "neu") score += 2;
    if (state === "bedarf" || state === "wiederholen") score += 3;
    if (state === "begonnen") score += 2;
    if (state === "gefestigt") score -= 4;
    if (state === "gut") score -= 2;
    score -= Math.abs(c.level - lvl) * 1.5;
    if (recentIds.has(c.id)) score -= 5;
    if (onlyFocus?.length && hits.length === 0) score -= 100;
    let reason: string;
    if (state === "wiederholen") reason = `Wiederholung: prüft, ob deine Verbesserung bei ${competenceLabel(hits[0] ?? c.focus[0])} hält.`;
    else if (state === "bedarf") reason = `Letztes Mal Entwicklungsbedarf – trainiert ${competenceLabel(hits[0] ?? c.focus[0])}.`;
    else if (state === "begonnen") reason = "Begonnen, aber noch nicht abgeschlossen.";
    else if (hits.length) reason = `Trainiert ${hits.map(competenceLabel).join(" und ")} – ${hits.length > 1 ? "deine aktuellen Lernfelder" : "eines deiner Lernfelder"}.`;
    else reason = `Neue Situation aus ${CATEGORIES.find((k) => k.id === c.category)?.label}.`;
    return { case: c, reason, state, level: Math.max(c.level, Math.min(lvl, 4)) as Level, score };
  });
  return scored.sort((a, b) => b.score - a.score || a.case.nr - b.case.nr).slice(0, limit);
}

export type Readiness = {
  score: number; // 0–100 orientation value
  coverage: number; // categories trained / 6
  avg: number | null;
  consistency: number | null; // 0–1
  maxLevel: number;
  exams: number;
  examAvg: number | null;
  ready: CompetenceId[];
  open: CompetenceId[];
};

export function readiness(ts: Training[]): Readiness {
  const done = completed(ts);
  const cats = new Set(done.map((t) => CASES.find((c) => c.id === t.caseId)?.category).filter(Boolean));
  const scores = done.map((t) => t.overall ?? 0);
  const avg = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : null;
  const sd = scores.length > 1 && avg !== null ? Math.sqrt(scores.reduce((a, b) => a + (b - avg) ** 2, 0) / scores.length) : null;
  const consistency = sd === null ? null : Math.max(0, 1 - sd / 3);
  const exams = done.filter((t) => t.mode === "pruefung");
  const examAvg = exams.length ? exams.reduce((a, t) => a + (t.overall ?? 0), 0) / exams.length : null;
  const maxLevel = done.reduce((m, t) => Math.max(m, t.level), 0);
  const prof = competenceProfile(ts);
  const coverage = cats.size / CATEGORIES.length;
  const score = Math.round(
    100 *
      (0.25 * coverage +
        0.3 * ((avg ?? 0) / 10) +
        0.1 * (consistency ?? 0) +
        0.15 * (maxLevel / 4) +
        0.2 * ((examAvg ?? 0) / 10)),
  );
  return {
    score,
    coverage,
    avg,
    consistency,
    maxLevel,
    exams: exams.length,
    examAvg,
    ready: prof.filter((p) => (p.value ?? 0) >= 7).map((p) => p.id),
    open: prof.filter((p) => p.value !== null && p.value < 6).map((p) => p.id),
  };
}

export function weekStats(ts: Training[], now = new Date()) {
  const start = new Date(now);
  const day = (start.getDay() + 6) % 7;
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - day);
  const week = completed(ts).filter((t) => new Date(t.completedAt ?? t.startedAt) >= start);
  const seconds = week.reduce((a, t) => a + (t.durationSec ?? 0), 0);
  const minutes = Math.round(seconds / 60);
  // streak: consecutive days (ending today or yesterday) with a completed training
  const days = new Set(completed(ts).map((t) => new Date(t.completedAt ?? t.startedAt).toDateString()));
  let streak = 0;
  const d = new Date(now);
  if (!days.has(d.toDateString())) d.setDate(d.getDate() - 1);
  while (days.has(d.toDateString())) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return { sessions: week.length, minutes, seconds, streak };
}

export function bestScore(ts: Training[]) {
  return completed(ts).reduce((m, t) => Math.max(m, t.overall ?? 0), 0);
}
