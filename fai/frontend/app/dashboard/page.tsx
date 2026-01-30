export default function DashboardPage() {
  return (
    <div className="space-y-4 mp-fade-up">
      <header className="space-y-1">
        <p className="text-[11px] uppercase tracking-wide text-emerald-400">
          Pro / Enterprise dashboard
        </p>
        <h1 className="text-xl font-semibold text-zinc-50">
          MarketPulse control center
        </h1>
        <p className="text-xs text-zinc-400">
          High‑level view over key KPIs: price changes, retailer coverage,
          alert activity and forecasted risk areas.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-3 text-xs text-zinc-300 mp-fade-up-slow">
        <section className="space-y-3 md:col-span-2">
          <div className="rounded-xl border border-zinc-800 bg-black/60 p-4">
            <p className="font-medium text-zinc-200">
              Price & alert timeline (placeholder)
            </p>
            <p className="mt-1 text-zinc-400">
              A combined chart of average price vs. volume of alerts over time,
              useful for spotting instability at a glance.
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <div className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-3">
              <p className="font-semibold text-[11px] text-zinc-200">
                Active alerts
              </p>
              <p className="mt-1 text-zinc-400">
                Count of enabled rules and how many fired in the last 24h.
              </p>
            </div>
            <div className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-3">
              <p className="font-semibold text-[11px] text-zinc-200">
                Retailer health
              </p>
              <p className="mt-1 text-zinc-400">
                Summary of scrape success, latency and error rates.
              </p>
            </div>
            <div className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-3">
              <p className="font-semibold text-[11px] text-zinc-200">
                Coverage
              </p>
              <p className="mt-1 text-zinc-400">
                How many products have at least one offer live right now.
              </p>
            </div>
          </div>
        </section>

        <aside className="space-y-3">
          <div className="rounded-xl border border-zinc-800 bg-black/60 p-4">
            <p className="font-medium text-zinc-200">Segments & watchlists</p>
            <p className="mt-1 text-zinc-400">
              Cards for key product segments your team cares about, each with a
              small indicator of current risk or opportunity.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-black/60 p-4">
            <p className="font-medium text-zinc-200">Notifications</p>
            <p className="mt-1 text-zinc-400">
              Soon this can be wired to your notification log so users can see
              the latest alerts at a glance.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

