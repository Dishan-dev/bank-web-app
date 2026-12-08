"use client";

import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Title,
  Tooltip,
} from "chart.js";
import { Bar, Doughnut, Line } from "react-chartjs-2";
import type { ChartProps } from "react-chartjs-2";

// Registered once, inside the lazily loaded chunk, so Chart.js is not part of the page's first download.
ChartJS.register(
  ArcElement,
  BarElement,
  CategoryScale,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Title,
  Tooltip,
);

type Props<T extends "bar" | "line" | "doughnut"> = Omit<ChartProps<T>, "type">;

export function BarChart(props: Props<"bar">) {
  return <Bar {...props} />;
}

export function LineChart(props: Props<"line">) {
  return <Line {...props} />;
}

export function DoughnutChart(props: Props<"doughnut">) {
  return <Doughnut {...props} />;
}
