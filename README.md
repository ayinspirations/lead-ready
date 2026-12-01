# LEAD – AI Leadership Academy

Führung trainieren, bevor es ernst wird. LEAD ist ein personalisierter Führungskräfte-Trainer: 50 Führungssituationen, realistische Gespräche mit virtuellen Mitarbeitern, eine nachvollziehbare Kompetenzanalyse nach jedem Gespräch und ein persönlicher Lernpfad.

Produktgrundlagen: [`PRODUCT.md`](PRODUCT.md).

## Was die erste Version kann

- **Einrichtung**: Ziel, Erfahrung, Assessment-Termin, eigene Schwerpunkte, Wochenziel.
- **Heute**: das nächste sinnvolle Training mit Begründung, Fortschritt der Woche, Lernfelder, letzte Gesprächsspur.
- **Fallkatalog**: 50 Situationen in sechs Bereichen, Lernstände pro Fall, Filter, Verbesserungsmodus nach Lernfeldern.
- **Briefing**: Situation, bereits Entschiedenes, Ziel, Gesprächspartner, 15 Persönlichkeiten, 4 Schwierigkeitsstufen, Lern- oder Trainingsmodus, Vorbereitungsnotizen.
- **Gespräch**: schreiben oder sprechen (Spracheingabe des Browsers), Antworten vorlesen lassen; im Lernmodus Hinweise, Entwurfsprüfung und Zurücknehmen der letzten Antwort.
- **Debrief**: Gesamtbewertung, *Gesprächsspur* (jede Aussage den fünf Gesprächsschritten zugeordnet, mit Offenheit des Mitarbeiters), zehn Kompetenzen 1–10 mit Begründung bzw. „nicht beobachtbar“, Schlüsselmomente mit stärkerer Antwort, nächste Empfehlungen.
- **Fortschritt**: Kompetenzprofil mit Veränderungen, Lernstände, Verlauf, Assessment-Bereitschaft (als Orientierung).
- **Prüfung**: Assessment-Simulation mit unbekanntem Fall, Vorbereitungs- und Gesprächszeit, ohne Hilfen.
- **Freies Training**: eigene, anonymisierte Situation als Übungsfall.
- **Profil**: Ziele ändern, KI-Zeiten, Daten herunterladen oder löschen.

## Technik

Next.js 16 (App Router, TypeScript, Tailwind CSS 4) · Supabase (Login per E-Mail-Link, Postgres mit Row Level Security) · DeepSeek (nur serverseitig).

- KI-Aufrufe laufen ausschließlich über `/api/*` auf dem Server; der Schlüssel erreicht nie den Browser.
- **KI nur außerhalb der Spitzenzeiten**: `src/lib/ai-window.ts`. Außerhalb der freigegebenen Zeiten lehnt der Server jeden KI-Aufruf ab (HTTP 423). Die App zeigt die Verfügbarkeit überall an; Katalog, Analysen und Fortschritt bleiben immer nutzbar.
- **Demo-Modus** ohne `DEEPSEEK_API_KEY`: regelbasierte Platzhalter, deutlich als Demo gekennzeichnet.
- **Lokaler Modus** ohne Supabase-Variablen: Daten liegen nur im Browser.

Wichtige Dateien: `src/lib/cases.ts` (Fallkatalog), `src/lib/people.ts` (Persönlichkeiten und Besetzung), `src/lib/model.ts` (Kompetenzen, Schritte, Stufen), `src/lib/progress.ts` (Lernstände, Empfehlungen, Bereitschaft), `src/lib/server/prompts.ts` (KI-Anweisungen).

## Einrichten

1. **Supabase**: Projekt anlegen, im SQL-Editor `supabase/schema.sql` ausführen. Unter *Authentication → URL Configuration* die Site-URL (z. B. `https://dein-projekt.vercel.app`) und `…/auth/callback` als Redirect-URL eintragen.
2. **Umgebungsvariablen**: siehe `.env.example`. Die Spitzenzeiten anhand der aktuell gültigen DeepSeek-Preisseite setzen.
3. **Vercel**: Repository importieren, Variablen setzen, deployen.

Lokal:

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Bildnachweise

Porträts: Unsplash-Lizenz, Details in `public/people/CREDITS.md`. Alle Namen sind erfunden.
