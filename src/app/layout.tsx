import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "LEAD – AI Leadership Academy", template: "%s · LEAD" },
  description: "Führung trainieren, bevor es ernst wird: realistische Mitarbeitergespräche, nachvollziehbare Kompetenzanalyse und dein persönlicher Lernpfad.",
};

export const viewport: Viewport = {
  themeColor: "#131113",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
