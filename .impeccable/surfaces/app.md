---
version: 1
slug: "app"
primary_target: "app"
related_targets: []
---

# LEAD web app (all authenticated screens + sign-in)

Scope: the whole training app — Heute, Katalog, Fall-Briefing, Gespräch, Debrief, Fortschritt, Prüfung, Freies Training, Einstellungen, Anmeldung. Visitor mode: Operate.

Audience/job: future and current leaders training difficult employee conversations in 10–20 minute sessions, mostly evenings, phone first, laptop second. Task: start the next meaningful training fast, hold the conversation, understand the debrief, see progress.

Constraints: German UI; professional, not childish; no invented claims or statistics; AI availability (DeepSeek off-peak windows) always visible; past content usable outside AI hours.

## Direction contract

THESIS: Simulator training for leaders: rehearse before it is real, then debrief from the recording. Refuses the category's grey course dashboard with progress rings; the conversation itself, recorded and replayed, is the centre of the product.

OWN-WORLD: Evening cockpit after hours. Warm graphite ground with a faint amber-brown glow, translucent raised slate panels, lavender as the virtual employee's colour, butter yellow as the leader's own voice and next action, five pastel step colours (sky, lavender, rose, butter, mint) for the five-step model, rounded 20–28px panels, pill chips, portrait cards with avatar stacks. Geist, tabular numerals, case numbers Nr. 01–50 as catalog identity.

STORY: The user sees the one training recommended next and why, starts it in one tap, leads the conversation, then reads the debrief: where they stand, what worked, the stronger answer, what to train next.

FIRST VIEWPORT: Heute (user decision: no large portrait): motivation card (headline from weekly goal, streak or assessment date; next case with large butter Nr. numeral, reason, category and level pills, butter "Vorbereiten und starten") spanning two rows; beside it lavender tile (cases x/50), butter tile (this week vs. weekly goal), Lernfelder, streak; below, the last conversation's Gesprächsspur full width. Desktop rail expands on hover to show labels.

FORM: Simulator-Debrief, grounded candidate 5 of 7, seed:ca496d2d900450b8. Signature move: the Gesprächsspur, a five-lane conversation recording where every leader turn sits on its step lane, coloured by quality, with the employee's openness drawn as a line above; tapping a mark jumps to that moment in the debrief. Raise from the catalog-sleeve challenger: every case is a numbered catalog entry, navigation by number. Raise from the gate-board challenger: a changed competence value holds its highlight until seen.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
