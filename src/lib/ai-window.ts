// AI availability: paid AI processing only runs outside DeepSeek's peak windows.
// Configure from DeepSeek's current official pricing terms:
//   AI_PEAK_WINDOWS_UTC = "01:00-04:00,06:00-10:00"   (peak = no AI)
//   AI_PEAK_DAYS        = "1-5"                         (ISO weekdays with peak; 1 = Monday)
//   AI_WINDOW_MODE      = "offpeak" | "always"          ("always" only for development)

type Range = { start: number; end: number }; // minutes since 00:00 UTC

export type WindowConfig = { mode: "offpeak" | "always"; peaks: Range[]; peakDays: number[] };

function parseTime(s: string): number {
  const [h, m] = s.trim().split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
}

export function readWindowConfig(env: Record<string, string | undefined> = process.env): WindowConfig {
  const mode = env.AI_WINDOW_MODE === "always" ? "always" : "offpeak";
  const peaks = (env.AI_PEAK_WINDOWS_UTC ?? "01:00-04:00,06:00-10:00")
    .split(",")
    .filter(Boolean)
    .map((r) => {
      const [a, b] = r.split("-");
      return { start: parseTime(a), end: parseTime(b) };
    });
  const daysRaw = env.AI_PEAK_DAYS ?? "1-5";
  const peakDays: number[] = [];
  for (const part of daysRaw.split(",")) {
    const [a, b] = part.split("-").map(Number);
    if (b) for (let d = a; d <= b; d++) peakDays.push(d);
    else if (a) peakDays.push(a);
  }
  return { mode, peaks, peakDays };
}

function isPeak(t: Date, cfg: WindowConfig): boolean {
  const isoDay = ((t.getUTCDay() + 6) % 7) + 1;
  if (!cfg.peakDays.includes(isoDay)) return false;
  const m = t.getUTCHours() * 60 + t.getUTCMinutes();
  return cfg.peaks.some((r) => (r.start <= r.end ? m >= r.start && m < r.end : m >= r.start || m < r.end));
}

export type Availability = {
  available: boolean;
  mode: "offpeak" | "always";
  changesAt: string | null; // next switch (ISO)
  peaks: { start: string; end: string }[];
  peakDays: number[];
};

export function availability(now = new Date(), cfg = readWindowConfig()): Availability {
  const fmt = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  const base = { mode: cfg.mode, peaks: cfg.peaks.map((p) => ({ start: fmt(p.start), end: fmt(p.end) })), peakDays: cfg.peakDays };
  if (cfg.mode === "always") return { available: true, changesAt: null, ...base };
  const available = !isPeak(now, cfg);
  // scan forward minute by minute (max 8 days) for the next switch
  const t = new Date(now);
  t.setUTCSeconds(0, 0);
  for (let i = 0; i < 8 * 24 * 60; i++) {
    t.setUTCMinutes(t.getUTCMinutes() + 1);
    if (!isPeak(t, cfg) !== available) return { available, changesAt: t.toISOString(), ...base };
  }
  return { available, changesAt: null, ...base };
}
