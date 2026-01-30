"use client";

import { useMemo } from "react";
import type { Point } from "../lib/mockTimeseries";
import { generateMockSeries } from "../lib/mockTimeseries";

function formatPrice(p: number) {
  return `$${p.toFixed(2)}`;
}

export function PriceChart({ seed }: { seed: string }) {
  const data: Point[] = useMemo(() => generateMockSeries(seed, 90), [seed]);

  const width = 700;
  const height = 160;
  const padding = 12;

  const prices = data.map((d) => d.price);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const range = Math.max(1, max - min);

  const points = data.map((d, i) => {
    const x = padding + (i / (data.length - 1)) * (width - padding * 2);
    const y = padding + ((max - d.price) / range) * (height - padding * 2);
    return { x, y, price: d.price };
  });

  const path = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const areaPath =
    `M ${points[0].x} ${height - padding} ` +
    points.map((p) => `L ${p.x} ${p.y}`).join(" ") +
    ` L ${points[points.length - 1].x} ${height - padding} Z`;

  const latest = prices[prices.length - 1];
  const change = ((latest - prices[0]) / prices[0]) * 100;

  return (
    <div className="space-y-2">
      <div className="flex items-end justify-between">
        <div>
          <div className="text-sm font-medium text-zinc-200">Price history</div>
          <div className="text-xs text-zinc-400">Last {data.length} days</div>
        </div>
        <div className="text-right">
          <div className="text-lg font-semibold text-emerald-200">{formatPrice(latest)}</div>
          <div className={`text-xs ${change >= 0 ? "text-emerald-300" : "text-rose-400"}`}>
            {change >= 0 ? "+" : ""}
            {change.toFixed(2)}%
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950/60 p-3">
        <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height} preserveAspectRatio="none" className="block">
          <defs>
            <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="rgba(34,197,94,0.22)" />
              <stop offset="100%" stopColor="rgba(34,197,94,0)" />
            </linearGradient>
            <linearGradient id="g2" x1="0" x2="1">
              <stop offset="0%" stopColor="#22c55e" stopOpacity="1" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="1" />
            </linearGradient>
          </defs>
          <path d={areaPath} fill="url(#g1)" />
          <path d={path} fill="none" stroke="url(#g2)" strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
          {points.slice(-1).map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={3.5} fill="#10b981" stroke="#062f2c" strokeWidth={1} />
          ))}
        </svg>
      </div>
    </div>
  );
}

