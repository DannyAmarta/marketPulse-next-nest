"use client";

import dynamic from "next/dynamic";
import { PriceChart } from "../../components/price-chart";

export default function PriceChartWrapper({ id }: { id: string }) {
  // direct client import
  return <PriceChart seed={id} />;
}

