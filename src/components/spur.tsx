"use client";
// Gesprächsspur: the recording of a conversation. Five lanes (one per step of the model),
// every leader turn a mark on the lane it served, its colour the quality of the turn,
// the employee's openness as a lavender line above. Marks are buttons that jump to the moment.
import { STEPS } from "@/lib/model";
import type { Quality, TrackPoint } from "@/lib/types";
import { cx } from "./ui";

export const QUALITY: Record<Quality, { label: string; color: string }> = {
  stark: { label: "wirksam", color: "var(--good)" },
  ok: { label: "teilweise wirksam", color: "var(--mid)" },
  schwach: { label: "wenig wirksam", color: "var(--bad)" },
};

export function Spur({
  track,
  compact = false,
  selected,
  onSelect,
  className,
}: {
  track: TrackPoint[];
  compact?: boolean;
  selected?: number | null;
  onSelect?: (turn: number) => void;
  className?: string;
}) {
  const n = Math.max(track.length, 1);
  const lanes = [...STEPS].reverse(); // step 5 at the top … step 1 at the bottom, "ohne Schritt" below
  const laneH = compact ? 20 : 30;
  const bandH = compact ? 30 : 56;
  const rows = lanes.length + 1;
  const gridH = rows * laneH;
  const x = (i: number) => (n === 1 ? 50 : 4 + (i / (n - 1)) * 92); // percent
  const yForStep = (step: number) => (step === 0 ? rows - 1 : lanes.findIndex((l) => l.id === step)) * laneH + laneH / 2;
  const points = track.map((t, i) => `${x(i)},${bandH - (t.openness / 10) * (bandH - 6) - 3}`).join(" ");

  return (
    <figure className={cx("w-full", className)} aria-label="Gesprächsspur">
      <div className={cx("flex", compact ? "gap-2" : "gap-3")}>
        <div className={cx("shrink-0", compact ? "w-[18px]" : "w-[92px] sm:w-[112px]")} style={{ paddingTop: bandH }} aria-hidden>
          {lanes.map((l) => (
            <div key={l.id} className="flex items-center gap-2 text-[12px] text-text-2" style={{ height: laneH }}>
              {compact ? (
                <span className="grid size-[16px] place-items-center rounded-full text-[10px] font-semibold text-ground num" style={{ background: `var(--step-${l.id})` }}>
                  {l.id}
                </span>
              ) : (
                <>
                  <span className="grid size-[18px] place-items-center rounded-full text-[10px] font-semibold text-ground num" style={{ background: `var(--step-${l.id})` }}>
                    {l.id}
                  </span>
                  {l.short}
                </>
              )}
            </div>
          ))}
          <div className="flex items-center gap-2 text-[12px] text-text-3" style={{ height: laneH }}>
            <span className={cx("grid place-items-center rounded-full border border-dashed border-text-3", compact ? "size-[16px]" : "size-[18px]")} />
            {!compact && "ohne Schritt"}
          </div>
        </div>
        <div className="relative min-w-0 flex-1">
          <svg className="block w-full overflow-visible" height={bandH} viewBox={`0 0 100 ${bandH}`} preserveAspectRatio="none" aria-hidden>
            {track.length > 1 && (
              <>
                <polyline points={`${x(0)},${bandH} ${points} ${x(n - 1)},${bandH}`} fill="color-mix(in srgb, var(--lavender) 16%, transparent)" stroke="none" />
                <polyline points={points} fill="none" stroke="var(--lavender)" strokeWidth={compact ? 1.6 : 1.8} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
              </>
            )}
          </svg>
          <span className="absolute left-0 top-0 text-[11px] text-lavender">Offenheit</span>
          <div className="relative" style={{ height: gridH }}>
            {Array.from({ length: rows }).map((_, r) => (
              <div
                key={r}
                className="absolute inset-x-0 border-t"
                style={{ top: r * laneH + laneH / 2, borderColor: "color-mix(in srgb, var(--text) 10%, transparent)", borderStyle: r === rows - 1 ? "dashed" : "solid" }}
                aria-hidden
              />
            ))}
            {track.map((t, i) => {
              const q = QUALITY[t.quality];
              const size = compact ? (t.quality === "stark" ? 12 : 10) : t.quality === "stark" ? 16 : 13;
              const isSel = selected === t.turn;
              const style: React.CSSProperties = {
                left: `calc(${x(i)}% - ${size / 2}px)`,
                top: yForStep(t.step) - size / 2,
                width: size,
                height: size,
                background: q.color,
                boxShadow: `0 0 0 2px var(--panel-solid)${isSel ? `, 0 0 0 6px color-mix(in srgb, ${q.color} 40%, transparent)` : ""}`,
              };
              const label = `Aussage ${i + 1}: ${t.step ? STEPS[t.step - 1].label : "ohne Gesprächsschritt"}, ${q.label}`;
              return onSelect ? (
                <button key={i} type="button" title={label} aria-label={label} aria-pressed={isSel} onClick={() => onSelect(t.turn)} className="absolute rounded-full transition-transform duration-150 hover:scale-125" style={style} />
              ) : (
                <span key={i} title={label} className="absolute rounded-full" style={style} />
              );
            })}
          </div>
          <div className="relative mt-1.5 h-4 text-[11px] text-text-3 num" aria-hidden>
            {track.map((t, i) =>
              !compact || n <= 8 || i === 0 || i === n - 1 ? (
                <span key={i} className="absolute -translate-x-1/2" style={{ left: `${x(i)}%` }}>
                  {i + 1}
                </span>
              ) : null,
            )}
          </div>
        </div>
      </div>
      <figcaption className={cx("flex flex-wrap gap-x-4 gap-y-1.5 text-[12px] text-text-3", compact ? "mt-2" : "mt-4")}>
        {(["stark", "ok", "schwach"] as Quality[]).map((k) => (
          <span key={k} className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full" style={{ background: QUALITY[k].color }} /> {QUALITY[k].label}
          </span>
        ))}
        {!compact && <span>Zahlen: deine Aussagen in Reihenfolge.</span>}
        {onSelect ? <span>Tippe auf eine Markierung, um zur Stelle zu springen.</span> : null}
      </figcaption>
    </figure>
  );
}
