---
name: LEAD – AI Leadership Academy
description: Simulator training for leaders, in an evening cockpit of warm graphite, glass slate and pastel step colours.
colors:
  ground: "#151311"
  ground-glow: "rgba(156, 92, 46, 0.34)"
  ground-glow-2: "rgba(120, 96, 200, 0.16)"
  panel: "rgba(39, 35, 32, 0.74)"
  panel-solid: "#1f1c1a"
  panel-2: "#2b2724"
  panel-3: "#38332f"
  line: "rgba(255, 244, 230, 0.09)"
  line-strong: "rgba(255, 244, 230, 0.16)"
  text: "#f3efe9"
  text-2: "#bdb6ae"
  text-3: "#918a83"
  butter: "#ffd76e"
  butter-ink: "#3a2a00"
  lavender: "#c9baff"
  lavender-ink: "#261b55"
  violet: "#3b3070"
  violet-line: "rgba(201, 186, 255, 0.22)"
  sky: "#9ccbff"
  rose: "#ffb4c2"
  mint: "#9fe6c3"
  good: "#5fdca0"
  mid: "#f2a65a"
  bad: "#ff7b72"
  danger: "#ff8f84"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "64px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.04em"
    fontFeature: "\"tnum\""
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "34px"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.625
    fontFeature: "\"ss01\", \"cv11\""
  body-sm:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.4
  caption:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  sm: "12px"
  md: "16px"
  bubble: "18px"
  lg: "22px"
  chrome: "24px"
  xl: "28px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "20px"
  xl: "24px"
  section: "40px"
components:
  button-primary:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.butter-ink}"
    rounded: "{rounded.full}"
    padding: "0 20px"
    height: "44px"
  button-secondary:
    backgroundColor: "rgba(255, 255, 255, 0.07)"
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    padding: "0 20px"
    height: "44px"
  button-ghost:
    textColor: "{colors.text-2}"
    rounded: "{rounded.full}"
    padding: "0 20px"
    height: "44px"
  button-lavender:
    backgroundColor: "{colors.lavender}"
    textColor: "{colors.lavender-ink}"
    rounded: "{rounded.full}"
    padding: "0 20px"
    height: "44px"
  pill:
    backgroundColor: "rgba(255, 255, 255, 0.08)"
    textColor: "{colors.text-2}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "0 12px"
    height: "28px"
  panel:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.xl}"
    padding: "24px"
  case-row:
    backgroundColor: "{colors.panel-solid}"
    rounded: "{rounded.lg}"
    padding: "12px 16px 12px 12px"
  stat-tile-lavender:
    backgroundColor: "{colors.lavender}"
    textColor: "{colors.lavender-ink}"
    rounded: "{rounded.xl}"
    padding: "20px"
  stat-tile-butter:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.butter-ink}"
    rounded: "{rounded.xl}"
    padding: "20px"
  input-field:
    backgroundColor: "rgba(255, 255, 255, 0.04)"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "44px"
  bubble-employee:
    backgroundColor: "{colors.violet}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
    rounded: "{rounded.bubble}"
    padding: "12px 16px"
  bubble-leader:
    backgroundColor: "rgba(255, 215, 110, 0.09)"
    textColor: "{colors.text}"
    typography: "{typography.body}"
    rounded: "{rounded.bubble}"
    padding: "12px 16px"
---

# Design System: LEAD – AI Leadership Academy

## Overview

**Creative North Star: "The Evening Cockpit"**

LEAD is a flight simulator for difficult conversations, used after hours. The ground is warm graphite lit by a faint amber-brown glow from the top left and a cooler violet glow from the top right, as if a desk lamp and a screen were the only light in the room. On it sit translucent slate panels with soft, deep shadows. Colour is assigned by who is speaking, not by decoration: lavender belongs to the virtual employee, butter yellow to the leader (their own words, their next action, their focus ring), and five pastels belong to the five steps of the conversation model.

The product's centre is the recording. The Gesprächsspur (five lanes, one mark per leader turn coloured by quality, the employee's openness as a lavender line above) appears on Heute, in the debrief, and in the loading state of the conversation, so the system is built around one chart rather than a dashboard of rings. Cases are catalog entries addressed by number (Nr. 01–50), and big tabular numerals carry identity on case cards and stat tiles.

Density is calm and phone-first: one hero portrait card per screen, generous 20–28px panel radii, pill chips everywhere a value or category is named. Professional, never playful: no mascots, no confetti, gamification limited to the weekly-goal tile.

**Key Characteristics:**
- Dark-only (`color-scheme: dark`), warm graphite ground with two fixed radial glows.
- Glass slate panels for primary containers, solid slate for list rows.
- Speaker-coded colour: lavender = employee, butter = leader and next action.
- Five pastel step colours for the five-step model; a separate green/amber/red quality ramp for scoring.
- Geist throughout, tabular numerals for every count and score.
- Pill shapes for all buttons and chips; large rounded panels.

## Colors

A warm-dark neutral field with two speaker accents and a pastel step palette, each with one job.

### Primary
- **Butter Lamp** (butter): the leader's colour. Primary buttons, the leader's chat bubble tint (9% fill, 25% border), the weekly-goal stat tile, focus outline, text caret, selection, the logo tile, "changed" highlights. Text on it is always **Butter Ink** (butter-ink).

### Secondary
- **Employee Lavender** (lavender): the virtual employee's colour. The openness line and fill in the Gesprächsspur, typing dots, the "cases trained" tile, the overall-score tile in the debrief, coach-hint boxes (8% fill, 30% border), voice-on toggle. Text on it is **Lavender Ink** (lavender-ink).
- **Night Violet** (violet) with **Violet Line** (violet-line) border: the solid fill of employee chat bubbles.

### Tertiary: the step palette
- **Step 1 Sky** (sky), **Step 2 Lavender** (lavender), **Step 3 Rose** (rose), **Step 4 Butter** (butter), **Step 5 Mint** (mint): exposed as `--step-1` … `--step-5`. Used only for the five conversation steps: lane badges, step bars under the Spur, step-coloured coach headings, the loading bars.

### Quality ramp
- **Effective Green** (good), **Partial Amber** (mid), **Weak Coral** (bad): the quality of a leader turn and competence bars. Never used for steps or speakers.
- **Alarm Coral** (danger): errors, the running-out timer, active dictation, destructive buttons (15% fill, 30% border).

### Neutral
- **Graphite Ground** (ground): page background and theme colour.
- **Glass Slate** (panel): translucent panel fill, always with blur.
- **Solid Slate** (panel-solid), **Raised Slate** (panel-2, hover of solid rows), **Ridge Slate** (panel-3, scrollbar, empty level bars, avatar overflow).
- **Hairline** (line) and **Strong Hairline** (line-strong): warm-white borders at 9% and 16%.
- **Paper White** (text), **Ash** (text-2, secondary copy), **Smoke** (text-3, captions, inactive nav).

### Named Rules
**The Who-Speaks Rule.** Lavender means the employee, butter means the leader. A new surface that shows a conversation, a score or an action assigns these by speaker, never for variety.

**The Separate Ramps Rule.** Step colours, quality colours and speaker colours are three different vocabularies. A quality mark is green/amber/coral even when it sits on the butter step lane.

## Typography

**Display Font:** Geist (with ui-sans-serif, system-ui)
**Body Font:** Geist, with stylistic sets `ss01` and `cv11` on body
**Label/Mono Font:** Geist Mono is loaded but not used in the shipped screens; numerals use Geist with `tabular-nums` (the `.num` utility).

**Character:** One neutral grotesk in two weights (500 and 600), tightened at large sizes. Hierarchy comes from size and tracking, not from a second family.

### Hierarchy
- **Display** (600, 44–64px, line-height 1, -0.04em, tabular): big numerals only: stat tiles (44px, 52px from sm), the overall score (64px). The denominator follows at about half size, 500 weight, 55–60% opacity (`2/50`, `6,9/10`).
- **Headline** (600, 28px → 34px at md, line-height 1.1, -0.025em): page titles and the debrief title. Hero case title runs 30px → 38–40px at line-height 1.08; the sign-in hero runs 40px → 54px at -0.035em.
- **Title** (600, 19px, -0.01em): panel headings (`H2`). Card titles use 16px semibold.
- **Body** (400, 15px, relaxed): primary reading text, chat bubbles, reasons on cards. Debrief summary steps up to 17px. Max measure 54–68ch.
- **Body small** (400, 14px): dense secondary text, sidebars, inputs.
- **Label** (500, 13px): pills, field labels, small headings inside panels.
- **Caption** (400, 11–12px, text-3): Spur axis numbers, legends, nav labels (11px, 500), hints.

### Named Rules
**The Tabular Rule.** Every count, score, timer and case number is set with tabular numerals.

**The No-Eyebrow Rule.** Labels are sentence case in Ash or Smoke. The system uses no uppercase tracked kickers; the only tracked word is the "LEAD" wordmark.

## Layout

Phone first. The app shell is a centred column of max 1180px with gutters of 16px (base), 24px (sm) and 40px (lg); bottom padding of 128px on phones clears the floating tab bar. From md (768px) the tab bar becomes a 68px floating left rail and content shifts right by 88px.

Screens stack panels with 16–20px gaps (`gap-4`, `gap-5` at lg) and separate major sections by 40px. Heute uses a two-column grid at lg (1.35fr hero, 1fr side); the debrief uses 1.15fr / 1fr for moments and competences. Card lists go 1 → 2 (md) → 3 (xl) columns. The conversation screen is a full-height focus layout outside the shell: a 320px glass case sidebar at lg and a glass conversation column with a 720px reading measure.

Breakpoints are Tailwind defaults: sm 640px, md 768px, lg 1024px, xl 1280px.

## Elevation & Depth

Depth is atmospheric: a lit ground, translucent glass above it, and solid slate below the glass. Glass panels carry `backdrop-filter: blur(22px) saturate(1.2)` plus one deep, soft shadow. Solid rows (`.solid`) are flat, with a hairline border, and lift only by tone on hover. Photo cards darken from the bottom with a ground-coloured gradient so text sits on the image.

### Shadow Vocabulary
- **Panel shadow** (`box-shadow: 0 18px 40px -18px rgba(0,0,0,0.7), 0 2px 6px rgba(0,0,0,0.25)`): every glass surface: panels, nav rail, tab bar, dialogs, conversation column.
- **Butter glow** (`box-shadow: 0 10px 24px -12px rgba(255,215,110,0.7)`): the primary button only.
- **Mark halo** (`0 0 0 2px var(--panel-solid)`, plus `0 0 0 6px` of the quality colour at 40% when selected): Spur marks.
- **Hold pulse** (`0 0 0 0 → 6px` of butter at 55% → 0, 1.6s ease-out, 3 times): a changed competence value, with a 6% butter tint that stays until seen.

### Named Rules
**The Glass-Over-Solid Rule.** Glass for containers and chrome, solid slate for repeated rows inside or beside them. Never glass on glass.

## Shapes

Everything interactive is a pill (fully rounded): buttons, chips, segmented controls, selects, the number search, icon buttons. Containers use large soft corners: 28px for panels, hero cards, stat tiles and dialogs; 24px for shell chrome (rail, tab bar, conversation column); 22px for list rows and the composer; 16px for inline notes, fields and error boxes; 12px for small highlighted rows. Chat bubbles are 18px (14px in the debrief) with the corner nearest the speaker cut to 6px (bottom corner in the live conversation, top corner in debrief excerpts). Portraits are circles in avatar stacks and 14px-rounded squares on case rows. Hairline borders are 1px warm white at 9% or 16%.

## Components

### Buttons
Soft, confident pills that press in slightly.
- **Shape:** pill (9999px); heights 36px (sm), 44px (md), 52px (lg); 500 weight; 15px at md.
- **Primary:** butter fill, butter-ink text, butter glow. One per screen region; it is the next action.
- **Hover / Active / Focus:** `brightness(1.05)` on hover, `brightness(0.95)` and `scale(0.985)` on press, 150ms. Focus is a 2px butter outline, 3px offset. Disabled at 45% opacity.
- **Secondary:** 7% white fill, strong hairline border, text white; hover 11%.
- **Ghost:** no fill, Ash text, 6% white on hover.
- **Lavender:** employee-side actions; same mechanics as primary, no glow.
- **Danger:** coral at 15% fill, 30% border.

### Chips
- **Pill:** 28px tall, 13px/500, 8% white fill with Ash text. **Toned** variant mixes the tone at 16% over transparent with the tone as text (state chips, assessment countdown). **Overlay** variant on photos: 55% black with blur.
- **State chip:** a 6px dot in the tone colour before the label.
- **Level pill:** four 3px bars, filled bars in Paper White, empty in Ridge Slate, then "Stufe n · Label".
- **Filter link chip:** 36px, strong hairline border, 4% fill.

### Cards / Containers
- **Panel:** glass, 28px radius, 20px padding (24px from sm), `H2` title row with a text-link action on the right.
- **Hero case card:** glass, 28px, min-height 360px (480px sm), full-bleed employee photo focused at 22% from top, bottom gradient to ground; overlay pills top-left, state chip top-right; title, employee line, reason, then the butter start button and level pill.
- **Case row:** solid slate, 22px radius, 84–96px rounded portrait with the two-digit case number (22px semibold tabular) in a ground-coloured tab overlapping its bottom-left corner. Hover raises to Raised Slate and Strong Hairline.
- **Inset card:** inside a panel, a 22px-radius block with a hairline border and 2% white fill, 16px padding (debrief moments, the step-model disclosure at 16px radius); the active one takes a 50% butter border.
- **Stat tile:** a solid lavender or butter block, 28px radius, min-height 176px, big numeral at the bottom with a smaller translucent denominator and a 14px/500 caption at 80% opacity. Top carries an avatar stack (lavender) or segmented goal bars (butter).

### Inputs / Fields
- **Style:** 44px, 16px radius (selects and the number search are pills), strong hairline border, 4–5% white fill, 14–15px text, Smoke placeholder.
- **Focus:** border shifts to butter at 50–60%; the composer shows `focus-within` the same way. Caret is butter.
- **Composer:** 22px radius container holding an auto-growing textarea, mic and a 40px round butter send button.
- **Segmented control:** pill track with 3% fill; the selected option is Paper White fill with ground text.

### Navigation
- **Phone:** floating glass tab bar, inset 12px from the edges and above the safe area, 24px radius, five items with 20px line icons (1.8 stroke) and 11px/500 labels; active item gets a 10% white 18px-radius fill.
- **Desktop:** floating 68px glass rail, inset 12px, butter logo tile on top, 44px icon buttons (16px radius), title tooltips; active 10% white, inactive Smoke.

### Conversation bubbles
Employee bubbles sit left beside a portrait in Night Violet with a Violet Line border, cut corner bottom-left. Leader bubbles sit right in a 9% butter tint with a 25% butter border, cut corner bottom-right. Max width about 560px. New messages use the rise motion. Typing is three lavender dots pulsing in an employee bubble.

### Gesprächsspur (signature)
Five horizontal lanes, step 5 on top to step 1 at the bottom, with a dashed "ohne Schritt" lane beneath. Lane labels are numbered step-colour circles (18px; 16px compact) with short names. Each leader turn is a round mark (16px for effective, 13px otherwise; 12/10px compact) in its quality colour with a panel-coloured halo; marks are buttons that scale 1.25 on hover and jump to the moment. Above the lanes a lavender polyline (1.8px) with a 16% lavender fill shows the employee's openness, labelled "Offenheit" in lavender. A legend of the three quality dots sits below. Compact variant on Heute; full variant in the debrief with per-step bars.

### Motion
One authored entrance: **rise** (translateY 6px and opacity 0.4 → none, 360ms, `cubic-bezier(0.16, 1, 0.3, 1)`), on page roots and chat messages. State transitions are 150ms colour/filter/transform. Reduced motion collapses all animation.

## Do's and Don'ts

### Do:
- **Do** give the next action a butter primary pill and keep one per region.
- **Do** colour by speaker: lavender for anything the employee says or feels, butter for the leader's words and actions.
- **Do** use `--step-1` … `--step-5` only for the five conversation steps, and the good/mid/bad ramp only for quality.
- **Do** set every count, score and case number with tabular numerals, and show cases as "Nr. 01"–"Nr. 50" or a bare two-digit numeral.
- **Do** use glass (blur 22px, panel shadow) for panels and chrome, solid slate for list rows.
- **Do** keep panels at 28px radius and every button and chip a pill.
- **Do** reuse the Gesprächsspur wherever a conversation is summarised, instead of rings or generic charts.
- **Do** hold a changed value's butter highlight until the user has seen it.

### Don't:
- **Don't** use butter or lavender as decoration; each means a speaker.
- **Don't** add a light theme or white surfaces; the world is dark-only.
- **Don't** add progress rings or donut charts for competence or completion.
- **Don't** add uppercase tracked eyebrow labels above titles.
- **Don't** stack glass panels inside glass panels.
- **Don't** add a second typeface for display; scale Geist instead.
