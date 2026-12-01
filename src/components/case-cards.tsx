"use client";
import Image from "next/image";
import Link from "next/link";
import type { Case } from "@/lib/cases";
import { CATEGORIES, type LearningState } from "@/lib/model";
import { castById, personaById } from "@/lib/people";
import { LevelPill, Pill, StateChip, cx } from "./ui";

export const nr = (n: number) => `Nr. ${String(n).padStart(2, "0")}`;
export const categoryLabel = (id: string) => CATEGORIES.find((c) => c.id === id)?.label ?? "";

/** The big portrait card: the next training. */
export function HeroCase({ c, reason, state, level, action }: { c: Case; reason: string; state: LearningState; level: number; action: React.ReactNode }) {
  const e = castById(c.employee);
  const p = personaById(c.persona);
  return (
    <article className="glass relative isolate flex min-h-[360px] flex-col overflow-hidden rounded-[var(--radius-xl)] sm:min-h-[480px]">
      <Image src={e.photo} alt="" fill priority sizes="(min-width: 1024px) 640px, 100vw" className="-z-10 object-cover object-[50%_22%]" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ground via-ground/75 to-ground/10" />
      <div className="flex items-start justify-between gap-3 p-4 sm:p-5">
        <div className="flex flex-wrap gap-2">
          <Pill overlay>{nr(c.nr)}</Pill>
          <Pill overlay>{categoryLabel(c.category)}</Pill>
        </div>
        <span className="rounded-full bg-black/50 backdrop-blur-md">
          <StateChip state={state} />
        </span>
      </div>
      <div className="mt-auto p-4 sm:p-7">
        <h2 className="text-[26px] font-semibold leading-[1.08] tracking-[-0.025em] text-balance sm:text-[38px]">{c.title}</h2>
        <p className="mt-3 max-w-[54ch] text-[15px] leading-relaxed text-text-2">
          {e.name}, {e.role} · {p.label}
        </p>
        <p className="mt-1 max-w-[54ch] text-[15px] leading-relaxed text-text">{reason}</p>
        <div className="mt-4 flex flex-col items-start gap-3 sm:mt-5 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="flex items-center gap-1">{action}</div>
          <LevelPill level={level} />
        </div>
      </div>
    </article>
  );
}

/** Compact catalog row card. */
export function CaseRow({ c, state, href, reason, className }: { c: Case; state: LearningState; href: string; reason?: string; className?: string }) {
  const e = castById(c.employee);
  return (
    <Link href={href} className={cx("solid group flex gap-4 rounded-[var(--radius-lg)] p-3 pr-4 transition-colors duration-150 hover:border-line-strong hover:bg-panel-2", className)}>
      <div className="relative shrink-0">
        <Image src={e.photo} alt="" width={96} height={96} className="size-[84px] rounded-[14px] object-cover object-[50%_25%] sm:size-[96px]" />
        <span className="absolute -bottom-1 -left-1 rounded-[10px] bg-ground px-1.5 py-0.5 text-[22px] font-semibold leading-none tracking-[-0.03em] text-text num" aria-label={nr(c.nr)}>
          {String(c.nr).padStart(2, "0")}
        </span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="truncate text-[12px] text-text-3">{categoryLabel(c.category)}</div>
        <h3 className="mt-1 text-[16px] font-semibold leading-snug tracking-[-0.01em] text-balance">{c.title}</h3>
        {reason ? <p className="mt-1 line-clamp-2 text-[13px] text-text-2">{reason}</p> : <p className="mt-1 truncate text-[13px] text-text-3">{e.name} · {e.role}</p>}
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
          <StateChip state={state} />
        </div>
      </div>
    </Link>
  );
}
