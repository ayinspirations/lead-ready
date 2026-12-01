// Leadership model: competences, five-step conversation model, levels, modes, learning states.

export const COMPETENCES = [
  { id: "empathie", label: "Empathie", question: "Nimmst du die Perspektive des Mitarbeiters ein und gehst angemessen darauf ein?" },
  { id: "zuhoeren", label: "Aktives Zuhören", question: "Stellst du passende Fragen und nutzt du, was du hörst?" },
  { id: "struktur", label: "Gesprächsstruktur", question: "Führst du das Gespräch zielgerichtet und nachvollziehbar?" },
  { id: "erwartung", label: "Erwartungskommunikation", question: "Sagst du klar, was du erwartest?" },
  { id: "entscheidung", label: "Entscheidungsstärke", question: "Triffst du angemessene Entscheidungen und vertrittst du sie?" },
  { id: "konflikt", label: "Konfliktfähigkeit", question: "Bewältigst du Widerstand und schwierige Aussagen professionell?" },
  { id: "loesung", label: "Lösungsorientierung", question: "Entwickelst du realistische, passende Lösungen?" },
  { id: "verantwortung", label: "Verantwortungsübernahme", question: "Übernimmst du Verantwortung für Entscheidungen und Ergebnisse?" },
  { id: "souveraenitaet", label: "Souveränität", question: "Bleibt deine Kommunikation professionell, respektvoll und verständlich?" },
  { id: "verbindlichkeit", label: "Verbindlichkeit", question: "Vereinbarst du konkrete nächste Schritte, Zuständigkeiten und Termine?" },
] as const;

export type CompetenceId = (typeof COMPETENCES)[number]["id"];
export const COMPETENCE_IDS = COMPETENCES.map((c) => c.id) as CompetenceId[];
export const competenceLabel = (id: string) => COMPETENCES.find((c) => c.id === id)?.label ?? id;

export const STEPS = [
  { id: 1, short: "Wahrnehmen", label: "Wahrnehmung spiegeln", text: "Beobachtungen sachlich und konkret beschreiben, ohne Vorwurf." },
  { id: 2, short: "Verstehen", label: "Perspektive verstehen", text: "Offene Fragen stellen und die eigentlichen Ursachen erkunden." },
  { id: 3, short: "Anerkennen", label: "Verständnis zeigen", text: "Emotionen und Anliegen anerkennen. Verständnis heißt nicht Zustimmung." },
  { id: 4, short: "Erwarten", label: "Erwartung formulieren", text: "Klar sagen, welches Verhalten oder Ergebnis erwartet wird." },
  { id: 5, short: "Vereinbaren", label: "Lösung definieren", text: "Nächste Schritte, Verantwortliche, Termine und Nachverfolgung vereinbaren." },
] as const;
export type StepId = 1 | 2 | 3 | 4 | 5;

export const LEVELS = [
  { id: 1, label: "Grundlagen", text: "Kooperative Gesprächspartner, klar erkennbare Probleme." },
  { id: 2, label: "Emotionen", text: "Enttäuschte, verunsicherte oder frustrierte Gesprächspartner." },
  { id: 3, label: "Konflikte", text: "Aktiver Widerspruch, Druck, verweigerte Verantwortung." },
  { id: 4, label: "Komplex", text: "Mehrere Probleme, Zeitdruck, versteckte Ursachen." },
] as const;
export type Level = 1 | 2 | 3 | 4;

export const MODES = {
  lernen: { label: "Lernmodus", text: "Mit Hinweisen, besseren Formulierungen und Wiederholung einzelner Antworten." },
  training: { label: "Trainingsmodus", text: "Realistisches Gespräch ohne Hilfen. Die Analyse folgt danach." },
  pruefung: { label: "Prüfungsmodus", text: "Assessment-Simulation: unbekannter Fall, Vorbereitungszeit, Zeitdruck, keine Hilfen." },
  fokus: { label: "Verbesserungsmodus", text: "Fälle, die gezielt deine gewählten Lernfelder trainieren." },
  frei: { label: "Freies Training", text: "Deine eigene, anonymisierte Situation als Gespräch." },
} as const;
export type Mode = keyof typeof MODES;

export const CATEGORIES = [
  { id: "A", label: "Mitarbeiterführung", short: "Mitarbeiter", en: "People Leadership" },
  { id: "B", label: "Konfliktmanagement", short: "Konflikte", en: "Conflict Leadership" },
  { id: "C", label: "Leistungsmanagement", short: "Leistung", en: "Performance Leadership" },
  { id: "D", label: "Veränderungsmanagement", short: "Veränderung", en: "Change Leadership" },
  { id: "E", label: "Selbstverständnis", short: "Mindset", en: "Leadership Mindset" },
  { id: "F", label: "Führung unter Druck", short: "Unter Druck", en: "Leadership under Pressure" },
] as const;
export type CategoryId = (typeof CATEGORIES)[number]["id"];

export const LEARNING_STATES = {
  neu: { label: "Noch nicht trainiert", tone: "muted" },
  begonnen: { label: "Begonnen", tone: "sky" },
  bedarf: { label: "Entwicklungsbedarf", tone: "bad" },
  wiederholen: { label: "Wiederholung empfohlen", tone: "mid" },
  gut: { label: "Gut beherrscht", tone: "good" },
  gefestigt: { label: "Nachhaltig gefestigt", tone: "lavender" },
} as const;
export type LearningState = keyof typeof LEARNING_STATES;

export function scoreBand(score: number) {
  if (score <= 2) return "Deutlicher Entwicklungsbedarf";
  if (score <= 4) return "Erheblicher Entwicklungsbedarf";
  if (score <= 6) return "Grundkompetenz vorhanden";
  if (score <= 8) return "Gute Kompetenz";
  return "Sehr starke Kompetenz";
}
