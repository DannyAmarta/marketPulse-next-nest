"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type NavItem = { href: string; label: string };

const NAV: NavItem[] = [
  { href: "/browse", label: "Browse" },
  { href: "/trends", label: "Trends" },
  { href: "/alerts", label: "Alerts" },
  { href: "/compare", label: "Compare" },
  { href: "/charts", label: "Charts" },
  { href: "/workspace", label: "Workspace" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/admin", label: "Admin" },
];

export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <button
        type="button"
        aria-label="Open navigation menu"
        onClick={() => setOpen(true)}
        className="md:hidden inline-flex items-center justify-center rounded-lg border border-zinc-800 bg-black/40 px-3 py-2 text-xs text-zinc-200 hover:border-emerald-500/60 transition-colors"
      >
        Menu
      </button>

      {open ? (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm mp-fade-in"
          />

          <div className="absolute left-0 top-0 h-full w-[84%] max-w-sm border-r border-zinc-800 bg-zinc-950/95 shadow-2xl shadow-emerald-500/10 mp-fade-up">
            <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-4">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-md bg-emerald-500/10 ring-1 ring-emerald-500/60 flex items-center justify-center text-xs font-semibold text-emerald-300">
                  MP
                </div>
                <div className="flex flex-col leading-tight">
                  <span className="text-sm font-semibold text-zinc-50">
                    MarketPulse
                  </span>
                  <span className="text-[11px] text-zinc-400">
                    Insights console
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg border border-zinc-800 bg-black/40 px-2 py-1 text-[11px] text-zinc-200 hover:border-emerald-500/60 transition-colors"
              >
                Close
              </button>
            </div>

            <nav className="p-2">
              {NAV.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={[
                      "flex items-center justify-between rounded-lg px-3 py-2 text-sm",
                      "transition-colors",
                      active
                        ? "bg-emerald-500/10 text-emerald-200 border border-emerald-500/30"
                        : "text-zinc-200 hover:bg-white/5 border border-transparent",
                    ].join(" ")}
                  >
                    <span>{item.label}</span>
                    {active ? (
                      <span className="text-[10px] text-emerald-300">Active</span>
                    ) : null}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto border-t border-zinc-800 p-4 text-[11px] text-zinc-500">
              Tip: press <span className="text-zinc-300">Ctrl + K</span> for
              quick search.
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

