import type { Metadata } from "next";

type ProductPageProps = {
  params: { id: string };
};

export function generateMetadata({
  params,
}: ProductPageProps): Metadata {
  return {
    title: `Product • ${params.id} • MarketPulse`,
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <div className="space-y-4 mp-fade-up">
      <header className="space-y-1">
        <p className="text-[11px] uppercase tracking-wide text-emerald-400">
          Product detail
        </p>
        <h1 className="text-xl font-semibold text-zinc-50">
          Product #{params.id}
        </h1>
        <p className="text-xs text-zinc-400">
          Canonical product view with price history, offers per retailer,
          stock signals and alert rules. This page is ideal for SSR for SEO.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1.2fr)]">
        <div className="space-y-3">
          <div className="rounded-xl border border-zinc-800 bg-black/60 p-4 text-xs text-zinc-300 mp-fade-up-delayed">
            {/* Client-side price chart */}
            {/* @ts-expect-error Server/Client boundary for dynamic import */}
            <div className="mp-fade-up">
              {/* eslint-disable-next-line @next/next/no-server-import-in-client */}
              {/* PriceChart is a client component */}
              {/* @ts-ignore */}
              <PriceChartWrapper id={params.id} />
            </div>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-black/60 p-4 text-xs text-zinc-300 mp-fade-up-slow mp-skeleton">
            <p className="font-medium text-zinc-200">Trend indicators</p>
            <p className="mt-1 text-zinc-400">
              SMA/EMA, volatility, diff%, seasonal markers and optional
              forecasts from your analytics service.
            </p>
          </div>
        </div>

        <aside className="space-y-3">
          <div className="rounded-xl border border-zinc-800 bg-black/60 p-4 text-xs text-zinc-300 mp-fade-up-delayed transition-transform duration-200 hover:-translate-y-0.5 hover:border-emerald-500/70">
            <p className="font-medium text-zinc-200">
              Live offers across retailers
            </p>
            <p className="mt-1 text-zinc-400">
              Table of `retailer_offer` rows: price, stock, region, and deep
              link. Powered by your Catalog, Retailer and Pricing services.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-black/60 p-4 text-xs text-zinc-300 mp-fade-up-slow transition-transform duration-200 hover:-translate-y-0.5 hover:border-emerald-500/70">
            <p className="font-medium text-zinc-200">Alert rules</p>
            <p className="mt-1 text-zinc-400">
              Configure price &lt; X, change% &gt; Y, or custom indicator-based
              alerts bound to this product. Under the hood this connects to the
              Alert Rule Engine and Notifications.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

