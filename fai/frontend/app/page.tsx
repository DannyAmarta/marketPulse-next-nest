import { Hero } from "./components/hero";
import { ThreeBackground } from "./components/three-background";

export default function Home() {
  return (
    <div className="relative space-y-10">
      {/* Three.js animated background */}
      <ThreeBackground />
      <Hero />

      {/* Restored: Live price intelligence (green telemetry) */}
      <section className="mt-8 mp-fade-up">
        <div className="rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 via-emerald-500/5 to-transparent p-5 text-xs text-zinc-200">
          <div className="flex items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="text-[11px] font-medium uppercase tracking-wide text-emerald-300">
                Live price intelligence (demo)
              </p>
              <p className="text-sm text-zinc-300">
                Imagine this pulling straight from your acquisition, catalog and
                analytics microservices in real time.
              </p>
            </div>
            <div className="hidden items-center gap-2 text-[11px] text-emerald-200 md:flex">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <span>Streaming events</span>
            </div>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <div className="rounded-xl border border-emerald-500/30 bg-black/40 p-3">
              <p className="text-[11px] text-zinc-400">Tracked products</p>
              <p className="mt-1 text-lg font-semibold text-emerald-200">
                128,472
              </p>
              <p className="mt-1 text-[11px] text-emerald-300">
                +1,204 in the last 24h
              </p>
            </div>
            <div className="rounded-xl border border-emerald-500/20 bg-black/40 p-3">
              <p className="text-[11px] text-zinc-400">Daily price points</p>
              <p className="mt-1 text-lg font-semibold text-emerald-200">
                3.9M
              </p>
              <p className="mt-1 text-[11px] text-emerald-300">
                Aggregated into time‑series for trends &amp; alerts.
              </p>
            </div>
            <div className="rounded-xl border border-emerald-500/20 bg-black/40 p-3">
              <p className="text-[11px] text-zinc-400">Active alerts</p>
              <p className="mt-1 text-lg font-semibold text-emerald-200">
                642
              </p>
              <p className="mt-1 text-[11px] text-emerald-300">
                73 fired in the last hour across retailers.
              </p>
            </div>
          </div>

          <div className="mt-4 h-16 rounded-xl border border-emerald-500/20 bg-[radial-gradient(circle_at_10%_50%,rgba(52,211,153,0.18)_0,transparent_40%),linear-gradient(to_right,#021018,#020617)] relative overflow-hidden">
            <div className="relative flex h-full items-center justify-between px-4 text-[11px] text-emerald-100">
              <span>Acquisition → Normalization → Mapping → Analytics</span>
              <span className="hidden md:inline text-emerald-300/80">
                Mini‑timeline (demo)
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
