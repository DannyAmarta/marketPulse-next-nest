"use client";

import Link from "next/link";
import type { MockProduct } from "../lib/mockProducts";

export function ProductCard({ product }: { product: MockProduct }) {
  return (
    <article className="group relative rounded-xl border border-zinc-800 bg-zinc-950/60 p-4 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-start gap-3">
        <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-md bg-zinc-800/40">
          {product.image ? (
            // simple decorative image
            // eslint-disable-next-line @next/next/no-img-element
            <img src={product.image} alt={product.title} className="h-full w-full object-cover" />
          ) : null}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold text-zinc-100">
            <Link href={`/product/${product.id}`} className="inline-block">
              {product.title}
            </Link>
          </h3>
          <p className="mt-1 truncate text-[12px] text-zinc-400">
            {product.brand} • {product.category}
          </p>
        </div>

        <div className="ml-3 text-right">
          <div className="text-sm font-semibold text-emerald-200">
            ${product.lowestPrice.toFixed(2)}
          </div>
          <div className="mt-1 text-[11px] text-zinc-400">
            {product.retailerCount} retailers
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between text-[11px] text-zinc-400">
        <span>Current: ${product.price.toFixed(2)}</span>
        <Link
          href={`/product/${product.id}`}
          className="rounded-md border border-zinc-800 bg-black/40 px-2 py-1 text-[11px] text-zinc-200 hover:border-emerald-500/60 transition-colors"
        >
          View
        </Link>
      </div>
    </article>
  );
}

