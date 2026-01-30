export default function AlertsPage() {
  return (
    <div className="space-y-4 mp-fade-up">
      <header className="space-y-1">
        <p className="text-[11px] uppercase tracking-wide text-emerald-400">
          Alert rules & events
        </p>
        <h1 className="text-xl font-semibold text-zinc-50">
          Price alerts & rule engine
        </h1>
        <p className="text-xs text-zinc-400">
          Define rules on price thresholds, percentage moves, and trend signals.
          Under the hood this talks to your Alert Rule Engine and Notifications
          services.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1.2fr)]">
        <section className="space-y-3">
          <div className="rounded-xl border border-zinc-800 bg-black/60 p-4 text-xs text-zinc-300 mp-fade-up-delayed transition-transform duration-200 hover:-translate-y-0.5 hover:border-emerald-500/70">
            <p className="font-medium text-zinc-200">Alert rules table</p>
            <p className="mt-1 text-zinc-400">
              Eventually this will render `alert_rule` rows: product, condition
              (price &lt; X, change% &gt; Y, indicator), scope (retailer/region),
              channel and status.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-4 text-xs text-zinc-300 mp-fade-up-slow">
            <p className="font-semibold text-[11px] text-zinc-200">
              Rule builder (draft UI)
            </p>
            <p className="mt-1 text-zinc-400">
              Use a visual builder for &quot;WHEN [indicator] [operator] [value]
              FOR [product / segment]&quot;. For now this is just copy, so you
              can iterate on backend semantics independently.
            </p>
          </div>
        </section>

        <aside className="space-y-3 mp-fade-up-slow">
          <div className="rounded-xl border border-zinc-800 bg-black/60 p-4 text-xs text-zinc-300">
            <p className="font-medium text-zinc-200">Recent alert events</p>
            <p className="mt-1 text-zinc-400">
              Stream of `alert_event` items and notification outcomes (email,
              webhook, push). Great place to later plug WebSockets for live
              updates.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-black/60 p-4 text-xs text-zinc-300">
            <p className="font-medium text-zinc-200">Channels & delivery</p>
            <p className="mt-1 text-zinc-400">
              Surface which channels are active per workspace: email, webhooks,
              Slack/Telegram, mobile push.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

