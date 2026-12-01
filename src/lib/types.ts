import type { Case } from "./cases";
import type { CompetenceId, Level, Mode, StepId } from "./model";

export type Message = { role: "leader" | "employee"; text: string; at: string };

export type Quality = "stark" | "ok" | "schwach";

export type TrackPoint = {
  turn: number; // index of the leader message within the leader-only sequence (0-based)
  step: StepId | 0; // 0 = none of the five steps
  quality: Quality;
  openness: number; // employee openness after this turn, 0–10
};

export type Moment = {
  turn: number;
  employeeSaid?: string;
  quote: string;
  quality: Quality;
  positive?: string;
  improve?: string;
  better?: string;
  learning?: string;
};

export type CompetenceScore = {
  id: CompetenceId;
  score: number | null; // null = nicht beobachtbar
  reason: string;
};

export type Analysis = {
  overall: number;
  summary: string;
  outcome: string;
  competences: CompetenceScore[];
  strengths: string[];
  improvements: string[];
  moments: Moment[];
  track: TrackPoint[];
  learningFields: CompetenceId[];
  next: string;
  demo?: boolean;
};

export type TrainingStatus = "laufend" | "abgeschlossen" | "abgebrochen";

export type Training = {
  id: string;
  caseId: string;
  customCase?: Case | null;
  mode: Mode;
  persona: string;
  level: Level;
  status: TrainingStatus;
  messages: Message[];
  analysis?: Analysis | null;
  overall?: number | null;
  startedAt: string;
  completedAt?: string | null;
  durationSec?: number | null;
  seenAt?: string | null; // when the debrief was first opened
  notes?: string; // preparation notes
  deadline?: string | null; // exam mode: conversation must end by
};

export type Experience = "keine" | "wenig" | "erfahren";

export type Profile = {
  name: string;
  targetRole: string;
  experience: Experience;
  assessmentDate?: string | null;
  focus: CompetenceId[];
  weeklyGoal: number;
  onboarded: boolean;
  seenCompetences?: Partial<Record<CompetenceId, number>>; // last acknowledged values (for highlight-until-seen)
};

export const EMPTY_PROFILE: Profile = {
  name: "",
  targetRole: "",
  experience: "wenig",
  assessmentDate: null,
  focus: [],
  weeklyGoal: 3,
  onboarded: false,
};
