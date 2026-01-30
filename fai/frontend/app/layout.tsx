import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { SearchCommand } from "./components/search-command";
import { PageTransition } from "./components/page-transition";
import { MobileNav } from "./components/mobile-nav";
import CanvasBeamMount from "./components/CanvasBeamMount";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MarketPulse Insights",
  description:
    "MarketPulse Insights – multi-retailer price tracking, analytics, alerts, and forecasting.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <div className="global-beam" aria-hidden="true">
          <div className="base" />
          <div className="core" />
          <div className="rgb" />
          <div className="dust" />
          <div className="core-accents" />
          <div className="horizon-glow" />
          <CanvasBeamMount />
        </div>

        <div className="min-h-screen flex flex-col z-10">
          <header className="border-b border-zinc-800 bg-gradient-to-r from-zinc-950 via-black to-zinc-900">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
              <Link href="/" className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-md bg-emerald-500/10 ring-1 ring-emerald-500/60 flex items-center justify-center text-xs font-semibold text-emerald-300">
                  MP
                </div>
                <div className="flex flex-col leading-tight">
                  <span className="text-sm font-semibold tracking-tight text-zinc-50">
                    MarketPulse Insights
                  </span>
                  <span className="text-[11px] text-zinc-400">
                    Price intelligence & monitoring
                  </span>
                </div>
              </Link>
              <nav className="hidden items-center gap-4 text-sm text-zinc-300 md:flex">
                <Link href="/browse" className="hover:text-emerald-300">
                  Browse
                </Link>
                <Link href="/trends" className="hover:text-emerald-300">
                  Trends
                </Link>
                <Link href="/alerts" className="hover:text-emerald-300">
                  Alerts
                </Link>
                <Link href="/compare" className="hover:text-emerald-300">
                  Compare
                </Link>
                <Link href="/workspace" className="hover:text-emerald-300">
                  Workspace
                </Link>
                <Link href="/dashboard" className="hover:text-emerald-300">
                  Dashboard
                </Link>
                <Link href="/admin" className="text-xs rounded-full border border-zinc-700 px-2.5 py-1 hover:border-emerald-400 hover:text-emerald-200">
                  Admin
                </Link>
              </nav>
              <div className="md:hidden">
                <MobileNav />
              </div>
            </div>
          </header>

          <main className="flex-1 bg-gradient-to-b from-zinc-950 via-black to-zinc-950">
            <div className="mx-auto max-w-6xl px-4 py-6">
              <PageTransition>{children}</PageTransition>
            </div>
          </main>

          <footer className="border-t border-zinc-900 bg-black/80">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 text-xs text-zinc-500">
              <span>© {new Date().getFullYear()} MarketPulse Insights</span>
              <span className="hidden gap-3 md:flex">
                <span>Latency-aware scraping clusters</span>
                <span>•</span>
                <span>Multi-retailer coverage</span>
                <span>•</span>
                <span>Alerts & forecasting</span>
              </span>
            </div>
          </footer>
        </div>
        <SearchCommand />
      </body>
    </html>
  );
}
