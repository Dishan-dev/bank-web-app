"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/src/components/ui/skeleton";

export function ChartPlaceholder() {
  return <Skeleton className="h-full min-h-40 w-full rounded-xl" />;
}

/**
 * Chart.js charts that load on demand: the page renders first and the chart
 * library (about 65 KB gzipped) arrives in the background.
 */
export const LazyBarChart = dynamic(() => import("./chartjs-charts").then((mod) => mod.BarChart), {
  ssr: false,
  loading: ChartPlaceholder,
});

export const LazyLineChart = dynamic(() => import("./chartjs-charts").then((mod) => mod.LineChart), {
  ssr: false,
  loading: ChartPlaceholder,
});

export const LazyDoughnutChart = dynamic(() => import("./chartjs-charts").then((mod) => mod.DoughnutChart), {
  ssr: false,
  loading: ChartPlaceholder,
});
