export function Hero() {
  return (
    <section className="space-y-8 py-6">
      <div className="max-w-3xl space-y-4 mp-fade-up">
        <p className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-200 mp-pulse">
          Live price tracking, alerts &amp; market intelligence
        </p>
        <h1 className="text-balance text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl md:text-5xl">
          See every price move across{" "}
          <span className="gradient-waterfall relative">
            all your retailers
            <span className="absolute inset-0 gradient-waterfall-sheen" />
          </span>
          .
        </h1>
        <p className="max-w-2xl text-sm text-zinc-400 sm:text-base">
          MarketPulse ingests product data from multiple retailers, normalizes
          it into a unified catalog, and turns raw price points into trends,
          alerts, and forecasting dashboards.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center mp-fade-up-delayed">
        <div className="flex flex-1 flex-col gap-2 rounded-xl border border-zinc-800 bg-zinc-950/60 p-3 sm:p-4">
          <label
            htmlFor="hero-search"
            className="text-xs font-medium text-zinc-400"
          >
            Quick search
          </label>
          <div className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-black/40 px-3 py-2">
            <input
              id="hero-search"
              placeholder="Search products, GTIN/EAN, or retailers"
              className="flex-1 bg-transparent text-xs text-zinc-100 outline-none placeholder:text-zinc-500"
            />
            <span className="rounded-md border border-zinc-700 px-2 py-0.5 text-[10px] text-zinc-400">
              Ctrl + K
            </span>
          </div>
          <p className="text-[11px] text-zinc-500">
            This search is UI-only for now. We&apos;ll wire it to your search
            service next.
          </p>
        </div>

        <div className="grid flex-1 grid-cols-2 gap-2 text-xs text-zinc-300 sm:gap-3">
          <div className="h-full rounded-xl border border-zinc-800 bg-gradient-to-br from-zinc-900 to-zinc-950 p-3 mp-fade-up-delayed">
            <p className="text-[11px] font-medium text-zinc-400">
              Acquisition
            </p>
            <p className="mt-1 text-[11px] text-zinc-300">
              Scrape jobs, workers, proxies &amp; parsing health in one place.
            </p>
          </div>
          <div className="h-full rounded-xl border border-zinc-800 bg-gradient-to-br from-zinc-900 to-zinc-950 p-3 mp-fade-up-slow">
            <p className="text-[11px] font-medium text-zinc-400">
              Analytics &amp; alerts
            </p>
            <p className="mt-1 text-[11px] text-zinc-300">
              Price history, trends, and alert rules over your product catalog.
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-3 text-xs text-zinc-400 sm:grid-cols-3 mp-fade-up-slow">
        <div className="rounded-lg border border-zinc-800 bg-black/50 p-3 transition-transform duration-200 hover:-translate-y-0.5 hover:border-emerald-500/70">
          <p className="text-[11px] font-semibold text-zinc-200">
            Marketplace layer
          </p>
          <p className="mt-1">
            Unified product catalog, retailer mapping, and search-ready indices.
          </p>
        </div>
        <div className="rounded-lg border border-zinc-800 bg-black/50 p-3 transition-transform duration-200 hover:-translate-y-0.5 hover:border-emerald-500/70">
          <p className="text-[11px] font-semibold text-zinc-200">
            User workspaces
          </p>
          <p className="mt-1">
            Saved views, alert bundles and collaborative dashboards per
            workspace.
          </p>
        </div>
        <div className="rounded-lg border border-zinc-800 bg-black/50 p-3 transition-transform duration-200 hover:-translate-y-0.5 hover:border-emerald-500/70">
          <p className="text-[11px] font-semibold text-zinc-200">
            Time-series insights
          </p>
          <p className="mt-1">
            Daily/weekly/monthly aggregations, volatility and forecast signals.
          </p>
        </div>
      </div>
    </section>
  );
}

