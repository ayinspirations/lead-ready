"use client";
import { BookOpen, ClipboardCheck, Home, PenLine, TrendingUp, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cx } from "./ui";

const NAV = [
  { href: "/heute", label: "Heute", icon: Home },
  { href: "/katalog", label: "Katalog", icon: BookOpen },
  { href: "/pruefung", label: "Prüfung", icon: ClipboardCheck },
  { href: "/fortschritt", label: "Fortschritt", icon: TrendingUp },
  { href: "/frei", label: "Freies Training", icon: PenLine, desktopOnly: true },
  { href: "/profil", label: "Profil", icon: UserRound },
];

export function Logo({ size = 36 }: { size?: number }) {
  // mark: three lanes of a conversation recording, one leader mark on each
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" aria-label="LEAD" role="img">
      <rect x="1" y="1" width="34" height="34" rx="11" fill="var(--butter)" />
      <path d="M8 12.5h20M8 18h20M8 23.5h20" stroke="var(--butter-ink)" strokeOpacity=".28" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M10.5 23.5 17 18l4.5 2.2 5-7.7" fill="none" stroke="var(--butter-ink)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="26.5" cy="12.5" r="2.6" fill="var(--butter-ink)" />
    </svg>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const active = (href: string) => path === href || path.startsWith(href + "/") || (href === "/katalog" && path.startsWith("/fall"));
  return (
    <div className="min-h-dvh md:pl-[88px]">
      <nav
        aria-label="Hauptnavigation"
        className="group/nav glass fixed inset-y-3 left-3 z-30 hidden w-[68px] flex-col gap-2 overflow-hidden rounded-[24px] px-3 py-4 transition-[width,box-shadow] duration-200 ease-[var(--ease-out)] hover:w-[232px] hover:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] focus-within:w-[232px] md:flex"
      >
        <Link href="/heute" className="mb-4 flex h-11 items-center gap-3 px-1" aria-label="LEAD – Heute">
          <span className="shrink-0"><Logo /></span>
          <span className="whitespace-nowrap text-[15px] font-semibold tracking-[0.04em] opacity-0 transition-opacity duration-150 group-hover/nav:opacity-100 group-focus-within/nav:opacity-100">LEAD</span>
        </Link>
        {NAV.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={active(href) ? "page" : undefined}
            className={cx(
              "flex h-11 items-center gap-3 rounded-2xl px-3 transition-colors duration-150",
              active(href) ? "bg-white/[0.1] text-text" : "text-text-3 hover:bg-white/[0.06] hover:text-text",
            )}
          >
            <Icon size={20} strokeWidth={1.8} className="shrink-0" />
            <span className="whitespace-nowrap text-[14px] font-medium opacity-0 transition-opacity duration-150 group-hover/nav:opacity-100 group-focus-within/nav:opacity-100">{label}</span>
          </Link>
        ))}
      </nav>

      <main className="mx-auto w-full max-w-[1180px] px-4 pb-[calc(84px+env(safe-area-inset-bottom))] pt-5 sm:px-6 md:pb-14 md:pt-8 lg:px-10">{children}</main>

      <nav aria-label="Hauptnavigation" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-line bg-[color-mix(in_srgb,var(--ground)_72%,transparent)] px-2 pb-[max(4px,env(safe-area-inset-bottom))] backdrop-blur-xl backdrop-saturate-150 md:hidden">
        {NAV.filter((n) => !n.desktopOnly).map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={active(href) ? "page" : undefined}
            className={cx(
              "relative flex flex-col items-center gap-0.5 pb-1 pt-2 text-[11px] font-medium transition-colors",
              active(href) ? "text-text" : "text-text-3",
            )}
          >
            <span className={cx("absolute top-0 h-[2px] w-6 rounded-full transition-colors", active(href) ? "bg-butter" : "bg-transparent")} aria-hidden />
            <Icon size={20} strokeWidth={active(href) ? 2.1 : 1.8} />
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}

export function PageHeader({ title, sub, action }: { title: ReactNode; sub?: ReactNode; action?: ReactNode }) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-4 md:mb-8">
      <div className="min-w-0">
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-[-0.025em] text-balance md:text-[34px]">{title}</h1>
        {sub ? <div className="mt-2 max-w-[62ch] text-[15px] text-text-2">{sub}</div> : null}
      </div>
      {action}
    </header>
  );
}
