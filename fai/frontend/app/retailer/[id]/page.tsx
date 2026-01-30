type RetailerPageProps = {
  params: { id: string };
};

export default function RetailerPage({ params }: RetailerPageProps) {
  return (
    <div className="space-y-4 mp-fade-up">
      <header className="space-y-1">
        <p className="text-[11px] uppercase tracking-wide text-emerald-400">
          Retailer overview
        </p>
        <h1 className="text-xl font-semibold text-zinc-50">
          Retailer #{params.id}
        </h1>
        <p className="text-xs text-zinc-400">
          Health, coverage and competitiveness of one retailer across regions,
          categories and time.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-zinc-800 bg-black/60 p-4 text-xs text-zinc-300 md:col-span-2 mp-fade-up-delayed mp-skeleton">
          <p className="font-medium text-zinc-200">Coverage & health</p>
          <p className="mt-1 text-zinc-400">
            Use this area for a retailer health dashboard: scrape success
            rates, error logs, latency, and region availability using your
            `retailer_monitor`, `retailer_health` and `data_quality_issue`
            entities.
          </p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-black/60 p-4 text-xs text-zinc-300 mp-fade-up-slow transition-transform duration-200 hover:-translate-y-0.5 hover:border-emerald-500/70">
          <p className="font-medium text-zinc-200">Competitiveness</p>
          <p className="mt-1 text-zinc-400">
            Snapshot of how often this retailer is cheapest, median position,
            and margin to the next-best offer.
          </p>
        </div>
      </div>
    </div>
  );
}

