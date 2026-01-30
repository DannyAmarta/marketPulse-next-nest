export default function TrendsPage() {
  return (
    <div className="space-y-4 mp-fade-up">
      <header className="space-y-1">
        <p className="text-[11px] uppercase tracking-wide text-emerald-400">
          Price & market trends
        </p>
        <h1 className="text-xl font-semibold text-zinc-50">
          Trend indicators & forecasts
        </h1>
        <p className="text-xs text-zinc-400">
          Visualize historical aggregates, volatility, moving averages and
          optional forecasting models across products, categories and
          retailers.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1.3fr)]">
        <section className="space-y-3">
          <div className="rounded-xl border border-zinc-800 bg-black/60 p-4 text-xs text-zinc-300 mp-fade-up-delayed">
            <p className="font-medium text-zinc-200">
              Category trend heatmap
            </p>
            <p className="mt-1 text-zinc-400">
              Placeholder for a heatmap of categories vs. time, powered by
              `price_agg_daily` / weekly / monthly aggregates.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-black/60 p-4 text-xs text-zinc-300 mp-fade-up-slow">
            <p className="font-medium text-zinc-200">Forecast preview</p>
            <p className="mt-1 text-zinc-400">
              Area chart of expected price bands for a selected product or
              basket. Later you can hook your ARIMA/LSTM/Prophet or custom
              ClickHouse models here.
            </p>
          </div>
        </section>

        <aside className="space-y-3 mp-fade-up-slow">
          <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-4 text-xs text-zinc-300">
            <p className="font-semibold text-[11px] text-zinc-200">
              Volatility & competitiveness
            </p>
            <p className="mt-1 text-zinc-400">
              Cards for volatility buckets, number of active retailers, and
              &quot;race to the bottom&quot; segments per category.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-4 text-xs text-zinc-300">
            <p className="font-semibold text-[11px] text-zinc-200">
              Saved trend dashboards
            </p>
            <p className="mt-1 text-zinc-400">
              Workspace-level trend dashboards that pin specific indicators for
              key product sets.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

