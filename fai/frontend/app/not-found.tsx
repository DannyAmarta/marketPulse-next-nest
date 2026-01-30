import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-12 mp-fade-up">
      <div className="max-w-xl space-y-3">
        <p className="text-[11px] uppercase tracking-wide text-emerald-400">
          404
        </p>
        <h1 className="text-2xl font-semibold text-zinc-50">
          This page doesn&apos;t exist
        </h1>
        <p className="text-sm text-zinc-400">
          If you were expecting a product, make sure the ID is correct. If you
          got here from navigation, we can fix the route.
        </p>

        <div className="flex items-center gap-2 pt-2">
          <Link
            href="/"
            className="rounded-lg border border-zinc-800 bg-black/40 px-3 py-2 text-xs text-zinc-200 hover:border-emerald-500/60 transition-colors"
          >
            Go home
          </Link>
          <Link
            href="/browse"
            className="rounded-lg border border-zinc-800 bg-black/40 px-3 py-2 text-xs text-zinc-200 hover:border-emerald-500/60 transition-colors"
          >
            Browse catalog
          </Link>
        </div>
      </div>
    </div>
  );
}

