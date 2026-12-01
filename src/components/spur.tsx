"use client";
// Gesprächsspur: the recording of a conversation. Five lanes (one per step of the model),
// every leader turn a mark on the lane it served, quality as mark weight,
// the employee's openness as a lavender line above. Marks are buttons that jump to the moment.
import { STEPS } from "@/lib/model";
import type { TrackPoint } from "@/lib/types";
import { cx } from "./ui";

const QUALITY_LABEL = { stark: "wirksam", ok: "teilweise wirksam", schwach: "wenig wirksam" } as const;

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
  const laneH = compact ? 14 : 30;
  const bandH = compact ? 26 : 56;
  const rows = lanes.length + 1;
  const gridH = rows * laneH;
  const x = (i: number) => (n === 1 ? 50 : 4 + (i / (n - 1)) * 92); // percent
  const yForStep = (step: number) => (step === 0 ? rows - 1 : lanes.findIndex((l) => l.id === step)) * laneH + laneH / 2;
  const points = track.map((t, i) => `${x(i)},${bandH - (t.openness / 10) * (bandH - 6) - 3}`).join(" ");

  return (
    <figure className={cx("w-full", className)} aria-label="Gesprächsspur">
      <div className={cx("flex", compact ? "gap-2" : "gap-3")}>
        {!compact && (
          <div className="w-[92px] shrink-0 pt-[56px] sm:w-[112px]" aria-hidden>
            {lanes.map((l) => (
              <div key={l.id} className="flex items-center gap-2 text-[12px] text-text-2" style={{ height: laneH }}>
                <span className="size-2 rounded-full" style={{ background: `var(--step-${l.id})` }} />
                {l.short}
              </div>
            ))}
            <div className="flex items-center gap-2 text-[12px] text-text-3" style={{ height: laneH }}>
              <span className="size-2 rounded-full border border-text-3" />
              ohne Schritt
            </div>
          </div>
        )}
        <div className="relative min-w-0 flex-1">
          {/* openness band */}
          <svg className="block w-full overflow-visible" height={bandH} viewBox={`0 0 100 ${bandH}`} preserveAspectRatio="none" aria-hidden>
            {track.length > 1 && (
              <>
                <polyline points={`${x(0)},${bandH} ${points} ${x(n - 1)},${bandH}`} fill="color-mix(in srgb, var(--lavender) 14%, transparent)" stroke="none" />
                <polyline points={points} fill="none" stroke="var(--lavender)" strokeWidth={compact ? 1.4 : 1.8} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
              </>
            )}
          </svg>
          {!compact && <span className="absolute left-0 top-0 text-[11px] text-lavender">Offenheit</span>}
          {/* lanes */}
          <div className="relative" style={{ height: gridH }}>
            {Array.from({ length: rows }).map((_, r) => (
              <div
                key={r}
                className="absolute inset-x-0 border-t"
                style={{ top: r * laneH + laneH / 2, borderColor: r === rows - 1 ? "var(--line)" : "color-mix(in srgb, var(--text) 9%, transparent)", borderStyle: r === rows - 1 ? "dashed" : "solid" }}
                aria-hidden
              />
            ))}
            {track.map((t, i) => {
              const color = t.step ? `var(--step-${t.step})` : "var(--text-3)";
              const size = compact ? (t.quality === "stark" ? 9 : 7) : t.quality === "stark" ? 16 : 12;
              const isSel = selected === t.turn;
              const style: React.CSSProperties = {
                left: `calc(${x(i)}% - ${size / 2}px)`,
                top: yForStep(t.step) - size / 2,
                width: size,
                height: size,
                background: t.quality === "schwach" ? "var(--panel-solid)" : color,
                border: t.quality === "schwach" ? `2px solid ${t.step ? color : "var(--danger)"}` : t.quality === "ok" ? `2px solid color-mix(in srgb, ${color} 55%, var(--panel-solid))` : "none",
                boxShadow: isSel ? `0 0 0 4px color-mix(in srgb, ${color} 35%, transparent)` : undefined,
              };
              const label = `Aussage ${i + 1}: ${t.step ? STEPS[t.step - 1].label : "ohne Gesprächsschritt"}, ${QUALITY_LABEL[t.quality]}`;
              return onSelect ? (
                <button key={i} type="button" title={label} aria-label={label} aria-pressed={isSel} onClick={() => onSelect(t.turn)} className="absolute rounded-full transition-transform duration-150 hover:scale-125" style={style} />
              ) : (
                <span key={i} title={label} className="absolute rounded-full" style={style} />
              );
            })}
          </div>
          {!compact && (
            <div className="mt-2 flex justify-between text-[11px] text-text-3 num" aria-hidden>
              <span>Beginn</span>
              <span>{track.length} Aussagen</span>
              <span>Abschluss</span>
            </div>
          )}
        </div>
      </div>
      {!compact && (
        <figcaption className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[12px] text-text-3">
          <span className="flex items-center gap-1.5">
            <span className="size-3 rounded-full bg-text-2" /> wirksam
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full border-2 border-text-3 bg-text-2/60" /> teilweise
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full border-2 border-text-2" /> wenig wirksam
          </span>
          {onSelect ? <span>Tippe auf eine Markierung, um zur Stelle zu springen.</span> : null}
        </figcaption>
      )}
    </figure>
  );
}
