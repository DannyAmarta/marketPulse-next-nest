export default function AdminPage() {
  return (
    <div className="space-y-4 mp-fade-up">
      <header className="space-y-1">
        <p className="text-[11px] uppercase tracking-wide text-emerald-400">
          Admin & observability
        </p>
        <h1 className="text-xl font-semibold text-zinc-50">
          Backoffice & data quality
        </h1>
        <p className="text-xs text-zinc-400">
          Internal view for monitoring scraping pipelines, data quality,
          retailer health and system events.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-3 text-xs text-zinc-300 mp-fade-up-slow">
        <section className="space-y-3 md:col-span-2">
          <div className="rounded-xl border border-zinc-800 bg-black/60 p-4">
            <p className="font-medium text-zinc-200">
              Pipelines & scrape jobs
            </p>
            <p className="mt-1 text-zinc-400">
              Placeholder for an overview of `scrape_job`, `scrape_task`,
              worker status, proxy pools and recent failures.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-black/60 p-4">
            <p className="font-medium text-zinc-200">Data quality issues</p>
            <p className="mt-1 text-zinc-400">
              Surface `data_quality_issue` records: missing mappings, large
              price gaps, parse errors and schema mismatches.
            </p>
          </div>
        </section>

        <aside className="space-y-3">
          <div className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-3">
            <p className="font-semibold text-[11px] text-zinc-200">
              Health & metrics
            </p>
            <p className="mt-1 text-zinc-400">
              High‑level metric stream placeholders: events per second, failed
              jobs, and retailer uptime.
            </p>
          </div>
          <div className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-3">
            <p className="font-semibold text-[11px] text-zinc-200">
              Access control
            </p>
            <p className="mt-1 text-zinc-400">
              Eventually gates access based on admin roles, backed by your user
              and subscription layer.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

