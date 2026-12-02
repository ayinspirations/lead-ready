// Demo mode without a DeepSeek key: simple rule-based stand-ins, clearly labelled as demo.
import type { Case } from "../cases";
import { COMPETENCE_IDS, type CompetenceId, type StepId } from "../model";
import type { Analysis, Coverage, Message, Preparation, Quality, TrackPoint } from "../types";

const RX: Record<StepId, RegExp> = {
  1: /(aufgefallen|beobachtet|bemerkt|gesehen|wahrgenommen|zuletzt|in den letzten)/i,
  2: /(\?|erzähl|wie siehst|was ist|woran liegt|warum|was brauchst|hilf mir zu verstehen)/i,
  3: /(verstehe|nachvollzieh|kann ich gut|danke|ich höre|das klingt|tut mir leid)/i,
  4: /(erwarte|wichtig ist mir|ich möchte, dass|ich brauche|klar ist|entschieden|bitte)/i,
  5: /(vereinbar|bis (zum|nächste|montag|freitag|ende)|nächste[rn]? schritt|termin|treffen uns|follow|wer macht|konkret)/i,
};

const BETTER: Record<number, { better: string; learning: string }> = {
  1: { better: "Mir ist in den letzten Wochen aufgefallen, dass sich etwas verändert hat. Ich möchte verstehen, wie du die Situation erlebst.", learning: "Beobachtung sachlich benennen und direkt eine offene Frage anschließen." },
  2: { better: "Was genau steckt aus deiner Sicht dahinter? Erzähl mal, was in den letzten Wochen passiert ist.", learning: "Offen nachfragen, bevor du bewertest oder Lösungen anbietest." },
  3: { better: "Ich kann nachvollziehen, dass dich das ärgert. Danke, dass du das so offen sagst.", learning: "Gefühle anerkennen, ohne dabei der Sache zuzustimmen." },
  4: { better: "Mir ist wichtig, dass wir hier eine klare Linie haben. Konkret erwarte ich von dir, dass …", learning: "Erwartungen konkret und überprüfbar formulieren." },
  5: { better: "Lass uns festhalten: Du kümmerst dich bis Freitag um …, ich kläre …, und wir sprechen am Montag noch einmal.", learning: "Mit Verantwortlichen, Termin und Nachverfolgung abschließen." },
};

export function classify(text: string): StepId | 0 {
  const order: StepId[] = [5, 4, 1, 3, 2];
  for (const s of order) if (RX[s].test(text)) return s;
  return 0;
}

export function demoEmployeeReply(c: Case, messages: Message[]): string {
  const leader = messages.filter((m) => m.role === "leader");
  const last = leader[leader.length - 1]?.text ?? "";
  const s = classify(last);
  const opened = leader.filter((m) => RX[2].test(m.text) || RX[3].test(m.text)).length;
  if (/tschüss|danke für das gespräch|bis dann|schönen tag/i.test(last)) return "Okay. Danke, dass du dir die Zeit genommen hast.";
  if (opened >= 2 && !messages.some((m) => m.role === "employee" && m.text.includes("ehrlich gesagt"))) {
    return `Wenn ich ehrlich gesagt bin … ${c.hidden.replace(/^[^ ]+ /, "Ich ")}`;
  }
  const pool: Record<number, string[]> = {
    0: ["Und was heißt das jetzt konkret?", "Ich weiß nicht, worauf du hinauswillst.", "Hm. Das hilft mir gerade nicht weiter."],
    1: ["Ja, das stimmt schon. Aber das hat Gründe.", "Kann sein. Aber du siehst nur einen Teil."],
    2: ["Na ja … es ist kompliziert. Es gibt da ein paar Dinge, die mich schon länger stören.", "Ehrlich? Ich habe das Gefühl, dass es niemanden interessiert."],
    3: ["Danke. Das tut tatsächlich gut zu hören.", "Okay … das hätte ich jetzt nicht erwartet."],
    4: ["Das ist ziemlich deutlich. Ich finde es trotzdem nicht fair.", "Verstehe. Aber wie soll ich das schaffen?"],
    5: ["Okay, das kann ich mir vorstellen. Lass uns das so festhalten.", "Gut, ich versuche es. Aber dann brauche ich auch Unterstützung."],
  };
  const options = pool[s];
  return options[leader.length % options.length];
}

export function demoAnalysis(c: Case, messages: Message[], prep: Preparation | null = null, reflection = ""): Analysis {
  const leader = messages.filter((m) => m.role === "leader");
  let openness = 3;
  const track: TrackPoint[] = leader.map((m, i) => {
    const step = classify(m.text);
    const long = m.text.length > 60;
    const quality: Quality = step === 0 ? "schwach" : long ? "stark" : "ok";
    openness = Math.max(0, Math.min(10, openness + (quality === "stark" ? 2 : quality === "ok" ? 1 : -1)));
    return { turn: i, step, quality, openness };
  });
  const has = (s: StepId) => track.some((t) => t.step === s);
  const base = Math.min(8, 3 + leader.length * 0.6);
  const sc = (ok: boolean, bonus = 0) => Math.round(Math.max(1, Math.min(10, (ok ? base + 1 : base - 2) + bonus)));
  const map: Record<CompetenceId, number | null> = {
    empathie: sc(has(3)),
    zuhoeren: sc(has(2)),
    struktur: sc(has(1) && has(5)),
    erwartung: sc(has(4)),
    entscheidung: c.decided ? sc(has(4)) : null,
    konflikt: sc(has(3) && has(4)),
    loesung: sc(has(5)),
    verantwortung: leader.length >= 3 ? sc(has(4) || has(5), -1) : null,
    souveraenitaet: sc(true),
    verbindlichkeit: sc(has(5)),
  };
  const scored = Object.values(map).filter((v): v is number => v !== null);
  const overall = Math.round((scored.reduce((a, b) => a + b, 0) / Math.max(1, scored.length)) * 10) / 10;
  const weakest = COMPETENCE_IDS.filter((id) => map[id] !== null)
    .sort((a, b) => (map[a] ?? 10) - (map[b] ?? 10))
    .slice(0, 2);
  const moments = leader.slice(0, 3).map((m, i) => ({
    turn: i,
    quote: m.text,
    employeeSaid: messages[messages.indexOf(m) - 1]?.text,
    quality: track[i].quality,
    positive: track[i].step ? "Die Aussage dient klar einem Gesprächsschritt." : undefined,
    improve: track[i].step ? undefined : "Die Aussage hatte keine erkennbare Funktion im Gesprächsverlauf.",
    ...BETTER[track[i].step || 1],
  }));
  return {
    overall,
    summary: "Demo-Auswertung ohne echte KI. Sie zeigt den Aufbau der Analyse, bewertet dein Gespräch aber nur grob anhand einfacher Merkmale.",
    outcome: openness >= 6 ? "Der Mitarbeiter hat sich im Verlauf etwas geöffnet." : "Der Mitarbeiter blieb weitgehend verschlossen.",
    competences: COMPETENCE_IDS.map((id) => ({
      id,
      score: map[id],
      reason: map[id] === null ? "Im Gespräch nicht beobachtbar." : "Demo-Begründung: grobe Einschätzung anhand der Gesprächsschritte.",
    })),
    strengths: has(2) ? ["Du hast offene Fragen gestellt."] : ["Du hast das Gespräch geführt und bis zum Ende gehalten."],
    improvements: [has(4) ? "Prüfe, ob deine Erwartung konkret genug war." : "Formuliere klar, was du erwartest.", has(5) ? "Lege Termine und Zuständigkeiten fest." : "Schließe mit einer konkreten Vereinbarung ab."],
    moments,
    track,
    learningFields: weakest,
    next: "Trainiere als Nächstes einen Fall, der deine schwächste Kompetenz fordert.",
    preparation: demoPrep(c, leader.map((m) => m.text).join(" "), prep, has(5)),
    reflection: reflection ? "Demo: Deine Selbsteinschätzung wurde erfasst. Mit echter KI erhältst du hier einen Abgleich mit dem beobachteten Verlauf." : null,
    demo: true,
  };
}

function covered(words: string[], said: string): Coverage {
  const hits = words.filter((w) => w.length > 4 && said.includes(w)).length;
  return hits >= 2 ? "ja" : hits === 1 ? "teilweise" : "nein";
}
const keywords = (s: string) => s.toLowerCase().split(/[^a-zäöüß]+/).filter((w) => w.length > 4);

function demoPrep(c: Case, saidRaw: string, prep: Preparation | null, agreed: boolean): Analysis["preparation"] {
  const said = saidRaw.toLowerCase();
  const themes = (prep?.themes ?? "").split(/\n|;|•|- /).map((t) => t.trim()).filter((t) => t.length > 2).slice(0, 6);
  return {
    themes: themes.map((t) => ({ theme: t, status: covered(keywords(t), said), note: "Demo: grob anhand gemeinsamer Wörter geprüft." })),
    goal: { status: agreed ? "teilweise" : "nein", note: agreed ? "Demo: Es wurde etwas vereinbart; ob das dein Ziel trifft, prüft erst die echte KI." : "Demo: Es wurde keine Vereinbarung erkennbar." },
    caseTopics: c.topics.map((t) => ({ title: t.title, status: covered(keywords(t.title + " " + t.text), said), note: "Demo: grob geprüft." })),
    quality: prep ? "Demo: Vorbereitung erfasst." : "Es wurde keine Vorbereitung erfasst.",
  };
}
