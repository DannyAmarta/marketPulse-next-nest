export default function ChartsPage() {
  return (
    <div className="space-y-4 mp-fade-up">
      <header className="space-y-1">
        <p className="text-[11px] uppercase tracking-wide text-emerald-400">
          Charts
        </p>
        <h1 className="text-xl font-semibold text-zinc-50">
          Price history visualizations
        </h1>
        <p className="text-xs text-zinc-400">
          This route is where we’ll centralize chart components (line, area,
          candles, heatmaps) before wiring them to your analytics services.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-3 text-xs text-zinc-300 mp-fade-up-slow">
        <div className="rounded-xl border border-zinc-800 bg-black/60 p-4 overflow-hidden">
          <p className="font-medium text-zinc-200">Line / area mock</p>
          <div className="mt-3 h-28 rounded-lg border border-zinc-800 bg-zinc-950/60 mp-skeleton" />
          <p className="mt-2 text-zinc-400 text-[11px]">
            Placeholder for price_point time-series.
          </p>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-black/60 p-4 overflow-hidden">
          <p className="font-medium text-zinc-200">Heatmap mock</p>
          <div className="mt-3 grid grid-cols-8 gap-1">
            {Array.from({ length: 40 }).map((_, i) => (
              <div
                key={i}
                className={[
                  "h-3 rounded-sm border border-zinc-900",
                  i % 7 === 0
                    ? "bg-emerald-500/40"
                    : i % 5 === 0
                      ? "bg-emerald-500/20"
                      : "bg-zinc-800/40",
                ].join(" ")}
              />
            ))}
          </div>
          <p className="mt-2 text-zinc-400 text-[11px]">
            Great for category × time competitiveness.
          </p>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-black/60 p-4 overflow-hidden">
          <p className="font-medium text-zinc-200">Forecast band mock</p>
          <div className="mt-3 h-28 rounded-lg border border-zinc-800 bg-zinc-950/60 mp-skeleton" />
          <p className="mt-2 text-zinc-400 text-[11px]">
            Placeholder for `forecast` output bands.
          </p>
        </div>
      </div>
    </div>
  );
}

