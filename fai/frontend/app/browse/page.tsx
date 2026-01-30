"use client";
import { useMemo, useState } from "react";
import { MOCK_PRODUCTS } from "../lib/mockProducts";
import { ProductCard } from "../components/product-card";

export default function BrowsePage() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 9;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MOCK_PRODUCTS;
    return MOCK_PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q)
    );
  }, [query]);

  const total = filtered.length;
  const pages = Math.max(1, Math.ceil(total / perPage));
  const slice = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="space-y-4 mp-fade-up">
      <header className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-zinc-50">Browse catalog</h1>
          <p className="text-xs text-zinc-400">
            Explore products across retailers. This demo uses local mock data —
            we can swap to real APIs next.
          </p>
        </div>

        <div className="min-w-[240px]">
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search products, brand, category or id"
            className="w-full rounded-lg border border-zinc-800 bg-black/40 px-3 py-2 text-sm text-zinc-100 outline-none placeholder:text-zinc-500"
          />
        </div>
      </header>

      <section className="grid gap-3 md:grid-cols-3">
        {slice.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </section>

      <div className="flex items-center justify-between pt-3 text-sm text-zinc-400">
        <div>
          Showing {slice.length} of {total} products
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage((s) => Math.max(1, s - 1))}
            disabled={page === 1}
            className="rounded border border-zinc-800 bg-black/40 px-3 py-1 text-xs text-zinc-300 disabled:opacity-40"
          >
            Prev
          </button>
          <span className="px-2">
            {page} / {pages}
          </span>
          <button
            onClick={() => setPage((s) => Math.min(pages, s + 1))}
            disabled={page === pages}
            className="rounded border border-zinc-800 bg-black/40 px-3 py-1 text-xs text-zinc-300 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

