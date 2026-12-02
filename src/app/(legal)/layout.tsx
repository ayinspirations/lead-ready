import Link from "next/link";
import { Logo } from "@/components/shell";

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-[760px] px-4 pb-20 pt-8 sm:px-6">
      <Link href="/" className="mb-10 inline-flex items-center gap-3" aria-label="LEAD – Startseite">
        <Logo size={36} />
        <span className="text-[15px] font-semibold tracking-[0.04em]">LEAD</span>
      </Link>
      <article className="legal space-y-4 text-[16px] leading-relaxed text-text-2 [&_a]:text-text [&_a]:underline [&_h1]:mb-8 [&_h1]:text-[32px] [&_h1]:font-semibold [&_h1]:leading-tight [&_h1]:tracking-[-0.025em] [&_h1]:text-text [&_h2]:pt-6 [&_h2]:text-[19px] [&_h2]:font-semibold [&_h2]:text-text [&_h3]:pt-2 [&_h3]:font-semibold [&_h3]:text-text [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-text">
        {children}
      </article>
      <nav className="mt-14 flex gap-5 border-t border-line pt-6 text-[14px] text-text-3">
        <Link href="/impressum" className="hover:text-text">Impressum</Link>
        <Link href="/datenschutz" className="hover:text-text">Datenschutz</Link>
        <Link href="/" className="hover:text-text">Zur App</Link>
      </nav>
    </main>
  );
}
