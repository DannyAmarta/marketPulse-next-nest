"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { MOCK_PRODUCTS } from "../lib/mockProducts";

export function SearchCommand() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const isK =
        event.key.toLowerCase() === "k" &&
        (event.metaKey || event.ctrlKey) &&
        !event.shiftKey &&
        !event.altKey;

      if (isK) {
        event.preventDefault();
        setOpen((current) => !current);
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (!open) {
    return null;
  }

  const results = MOCK_PRODUCTS.filter((p) => {
    const t = q.trim().toLowerCase();
    if (!t) return false;
    return (
      p.title.toLowerCase().includes(t) ||
      p.brand.toLowerCase().includes(t) ||
      p.category.toLowerCase().includes(t) ||
      p.id.toLowerCase().includes(t)
    );
  }).slice(0, 8);

  return (
    <div className="fixed inset-0 z-40 flex items-start justify-center bg-black/60 backdrop-blur-sm mp-fade-in">
      <div className="mt-24 w-full max-w-xl rounded-2xl border border-zinc-800 bg-zinc-950/95 shadow-2xl shadow-emerald-500/10 mp-fade-up">
        <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2">
          <p className="text-[11px] font-medium uppercase tracking-wide text-zinc-400">
            Command palette
          </p>
          <span className="rounded-md border border-zinc-700 px-1.5 py-0.5 text-[10px] text-zinc-500">
            Esc
          </span>
        </div>

        <div className="px-4 py-3 text-xs text-zinc-300">
          <div className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-black/60 px-3 py-2">
            <span className="text-[11px] text-zinc-500">Search</span>
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Products, retailers, GTIN/EAN, or actions"
              className="flex-1 bg-transparent text-xs text-zinc-100 outline-none placeholder:text-zinc-600"
            />
          </div>

          {q ? (
            <div className="mt-3 divide-y divide-zinc-800 rounded-md border border-zinc-800 bg-black/40">
              {results.length === 0 ? (
                <div className="p-3 text-[13px] text-zinc-400">No results</div>
              ) : (
                results.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => {
                      setOpen(false);
                      router.push(`/product/${r.id}`);
                    }}
                    className="flex w-full items-center gap-3 px-3 py-2 text-left text-sm text-zinc-200 hover:bg-white/5"
                  >
                    <div className="h-8 w-8 flex-shrink-0 overflow-hidden rounded-md bg-zinc-800/40">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={r.image} alt={r.title} className="h-full w-full object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-medium">{r.title}</div>
                      <div className="truncate text-[12px] text-zinc-400">
                        {r.brand} • {r.category}
                      </div>
                    </div>
                    <div className="text-right text-[12px] text-emerald-200">
                      ${r.lowestPrice.toFixed(2)}
                    </div>
                  </button>
                ))
              )}
            </div>
          ) : null}
          <p className="mt-2 text-[11px] text-zinc-500">
            This is a visual shell for now. Your Search &amp; Discovery and
            Catalog services can later power typeahead results here.
          </p>

          <div className="mt-3 grid gap-2 text-[11px] text-zinc-400 md:grid-cols-2">
            <div className="rounded-lg border border-zinc-800 bg-zinc-950/80 p-2">
              <p className="font-semibold text-zinc-200">Jump to views</p>
              <p className="mt-1">
                e.g. &quot;Browse laptops&quot;, &quot;Retailer health&quot;,
                &quot;My alerts&quot;.
              </p>
            </div>
            <div className="rounded-lg border border-zinc-800 bg-zinc-950/80 p-2">
              <p className="font-semibold text-zinc-200">Create actions</p>
              <p className="mt-1">
                e.g. &quot;Create price alert&quot;, &quot;Pin to workspace&quot;,
                &quot;Open in dashboard&quot;.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

