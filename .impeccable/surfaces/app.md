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

FIRST VIEWPORT: Heute on a phone: AI-hours status line on top; the next-training portrait card (employee photo or monogram, Nr. and case title, category and level pills, the reason it was picked, "Gespräch starten" butter button that starts in one tap, briefing as secondary link) owning the upper half; below two tiles (cases trained x/50 in lavender, this week's trainings against the user's weekly goal in butter, minutes as subline — the goal set in onboarding is counted in trainings) and the last conversation's Gesprächsspur. Desktop adds the left rail; the catalog sidebar was dropped because the rail's catalog entry plus the 'Ebenfalls passend' row cover it without splitting the hero.

FORM: Simulator-Debrief, grounded candidate 5 of 7, seed:ca496d2d900450b8. Signature move: the Gesprächsspur, a five-lane conversation recording where every leader turn sits on its step lane, coloured by quality, with the employee's openness drawn as a line above; tapping a mark jumps to that moment in the debrief. Raise from the catalog-sleeve challenger: every case is a numbered catalog entry, navigation by number. Raise from the gate-board challenger: a changed competence value holds its highlight until seen.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
