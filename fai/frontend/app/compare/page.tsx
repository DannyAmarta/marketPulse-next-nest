export default function ComparePage() {
  return (
    <div className="space-y-4 mp-fade-up">
      <header className="space-y-1">
        <p className="text-[11px] uppercase tracking-wide text-emerald-400">
          Product comparison
        </p>
        <h1 className="text-xl font-semibold text-zinc-50">
          Compare products & retailers
        </h1>
        <p className="text-xs text-zinc-400">
          Build side‑by‑side comparisons of products or retailers to understand
          price gaps, stock behavior and competitive position.
        </p>
      </header>

      <section className="space-y-3">
        <div className="rounded-xl border border-zinc-800 bg-black/60 p-4 text-xs text-zinc-300 mp-fade-up-delayed">
          <p className="font-medium text-zinc-200">
            Comparison matrix placeholder
          </p>
          <p className="mt-1 text-zinc-400">
            Later this can render a matrix of products × retailers with price,
            stock and change% cells, ideal for merchandising and pricing teams.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-3 mp-fade-up-slow text-xs text-zinc-300">
          <div className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-3 transition-transform duration-200 hover:-translate-y-0.5 hover:border-emerald-500/60">
            <p className="font-semibold text-[11px] text-zinc-200">
              Basket compare
            </p>
            <p className="mt-1 text-zinc-400">
              Compare baskets (lists of SKUs) across retailers to find the
              cheapest combination.
            </p>
          </div>
          <div className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-3 transition-transform duration-200 hover:-translate-y-0.5 hover:border-emerald-500/60">
            <p className="font-semibold text-[11px] text-zinc-200">
              Region deltas
            </p>
            <p className="mt-1 text-zinc-400">
              Highlight arbitrage opportunities between regions and currencies.
            </p>
          </div>
          <div className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-3 transition-transform duration-200 hover:-translate-y-0.5 hover:border-emerald-500/60">
            <p className="font-semibold text-[11px] text-zinc-200">
              Alert from compare
            </p>
            <p className="mt-1 text-zinc-400">
              A future UX: define alert rules directly from a comparison row.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

