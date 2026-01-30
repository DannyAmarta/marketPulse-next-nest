export function Hero() {
  return (
    <section className="space-y-12 py-12 sm:py-16">
      <div className="max-w-3xl space-y-6 mp-fade-up">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] text-emerald-200 mp-pulse">
              Live price tracking, alerts &amp; market intelligence
          </p>

          <h1 className="text-balance text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl md:text-6xl">
              See every price move across{" "}
              <span className="gradient-waterfall relative">
              all your retailers
              <span className="absolute inset-0 gradient-waterfall-sheen" />
              </span>
              .
          </h1>

          <p className="max-w-2xl text-base text-zinc-400">
              MarketPulse ingests product data from multiple retailers, normalizes
              it into a unified catalog, and turns raw price points into trends,
              alerts, and forecasting dashboards.
          </p>
      </div>
    </section>

  );
}
