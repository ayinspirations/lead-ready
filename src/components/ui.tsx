"use client";
import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { LEARNING_STATES, LEVELS, type LearningState } from "@/lib/model";
import { castById, type CastMember } from "@/lib/people";

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

const BTN = {
  primary: "bg-butter text-butter-ink hover:brightness-105 active:brightness-95 shadow-[0_10px_24px_-12px_rgba(255,215,110,0.7)]",
  secondary: "bg-white/[0.07] text-text border border-line-strong hover:bg-white/[0.11] active:bg-white/[0.05]",
  ghost: "text-text-2 hover:text-text hover:bg-white/[0.06]",
  lavender: "bg-lavender text-lavender-ink hover:brightness-105 active:brightness-95",
  danger: "bg-danger/15 text-danger border border-danger/30 hover:bg-danger/20",
};
const SIZE = { md: "h-11 px-5 text-[15px]", lg: "h-13 px-6 text-base", sm: "h-9 px-3.5 text-sm" };

type BtnProps = { variant?: keyof typeof BTN; size?: keyof typeof SIZE; loading?: boolean };

export function Button({ variant = "primary", size = "md", loading, className, children, disabled, ...rest }: ComponentProps<"button"> & BtnProps) {
  return (
    <button
      {...rest}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cx(
        "inline-flex select-none items-center justify-center gap-2 rounded-full font-medium transition-[filter,background-color,color,transform] duration-150 active:scale-[0.985] disabled:pointer-events-none disabled:opacity-45",
        BTN[variant],
        SIZE[size],
        className,
      )}
    >
      {loading ? <Spinner /> : null}
      {children}
    </button>
  );
}

export function ButtonLink({ variant = "primary", size = "md", className, children, ...rest }: ComponentProps<typeof Link> & BtnProps) {
  return (
    <Link
      {...rest}
      className={cx(
        "inline-flex select-none items-center justify-center gap-2 rounded-full font-medium transition-[filter,background-color,color,transform] duration-150 active:scale-[0.985]",
        BTN[variant],
        SIZE[size],
        className,
      )}
    >
      {children}
    </Link>
  );
}

export function Spinner() {
  return <span className="inline-block size-4 animate-spin rounded-full border-2 border-current border-r-transparent" aria-hidden />;
}

export function Pill({ children, className, tone, overlay }: { children: ReactNode; className?: string; tone?: string; overlay?: boolean }) {
  return (
    <span
      className={cx(
        "inline-flex h-7 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[13px] font-medium",
        tone ? "" : overlay ? "bg-black/55 text-text backdrop-blur-md" : "bg-white/[0.08] text-text-2",
        className,
      )}
      style={tone ? { background: `color-mix(in srgb, var(--${tone}) 16%, transparent)`, color: `var(--${tone})` } : undefined}
    >
      {children}
    </span>
  );
}

export function StateChip({ state }: { state: LearningState }) {
  const s = LEARNING_STATES[state];
  if (s.tone === "muted") return <Pill>{s.label}</Pill>;
  return (
    <Pill tone={s.tone}>
      <span className="size-1.5 rounded-full" style={{ background: `var(--${s.tone})` }} />
      {s.label}
    </Pill>
  );
}

export function LevelPill({ level }: { level: number }) {
  const l = LEVELS.find((x) => x.id === level) ?? LEVELS[0];
  return (
    <Pill>
      <span className="flex gap-[3px]" aria-hidden>
        {[1, 2, 3, 4].map((i) => (
          <span key={i} className="h-2.5 w-[3px] rounded-full" style={{ background: i <= l.id ? "var(--text)" : "var(--panel-3)" }} />
        ))}
      </span>
      Stufe {l.id} · {l.label}
    </Pill>
  );
}

export function Portrait({ person, size = 48, className, ring }: { person: CastMember | string; size?: number; className?: string; ring?: boolean }) {
  const p = typeof person === "string" ? castById(person) : person;
  return (
    <Image
      src={p.photo}
      alt={p.name}
      width={size}
      height={size}
      className={cx("shrink-0 rounded-full object-cover", ring && "ring-2 ring-ground", className)}
      style={{ width: size, height: size }}
    />
  );
}

export function AvatarStack({ ids, size = 28, more }: { ids: string[]; size?: number; more?: number }) {
  return (
    <span className="flex items-center">
      {ids.map((id, i) => (
        <Portrait key={id + i} person={id} size={size} ring className={i ? "-ml-2" : ""} />
      ))}
      {more ? (
        <span className="-ml-2 grid place-items-center rounded-full bg-panel-3 text-[11px] font-medium text-text-2 ring-2 ring-ground num" style={{ width: size, height: size }}>
          +{more}
        </span>
      ) : null}
    </span>
  );
}

export function Panel({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={cx("glass rounded-[var(--radius-xl)] p-5 sm:p-6", className)}>
      {children}
    </section>
  );
}

export function H2({ children, action, className }: { children: ReactNode; action?: ReactNode; className?: string }) {
  return (
    <div className={cx("mb-4 flex items-baseline justify-between gap-4", className)}>
      <h2 className="text-[19px] font-semibold tracking-[-0.01em] text-balance">{children}</h2>
      {action}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cx("animate-pulse rounded-[var(--radius-lg)] bg-white/[0.05]", className)} />;
}

export function ScoreValue({ value, className }: { value: number | null | undefined; className?: string }) {
  if (value === null || value === undefined) return <span className={cx("text-text-3", className)}>–</span>;
  return <span className={cx("num", className)}>{value.toLocaleString("de-DE", { maximumFractionDigits: 1, minimumFractionDigits: Number.isInteger(value) ? 0 : 1 })}</span>;
}

export function ErrorNote({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div role="alert" className="flex flex-wrap items-center gap-3 rounded-[var(--radius-md)] border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-text">
      <span className="flex-1">{children}</span>
      {action}
    </div>
  );
}
