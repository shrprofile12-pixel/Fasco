"use client";

import React, { useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

export interface MonthlyRevenuePoint {
  month: string;
  revenue: number; // in USD
  orders: number;
}

interface RevenueChartProps {
  data?: MonthlyRevenuePoint[];
}

const defaultSixMonthData: MonthlyRevenuePoint[] = [
  { month: "Jul", revenue: 6400, orders: 168 },
  { month: "Aug", revenue: 8950, orders: 234 },
  { month: "Sep", revenue: 7620, orders: 196 },
  { month: "Oct", revenue: 11240, orders: 292 },
  { month: "Nov", revenue: 13890, orders: 364 },
  { month: "Dec", revenue: 15420, orders: 410 },
];

const defaultTwelveMonthData: MonthlyRevenuePoint[] = [
  { month: "Jan", revenue: 4820, orders: 120 },
  { month: "Feb", revenue: 5340, orders: 138 },
  { month: "Mar", revenue: 6180, orders: 154 },
  { month: "Apr", revenue: 5890, orders: 149 },
  { month: "May", revenue: 7420, orders: 188 },
  { month: "Jun", revenue: 6950, orders: 175 },
  ...defaultSixMonthData,
];

const chartConfig = {
  revenue: {
    label: "Revenue ($)",
    color: "#f59e0b",
  },
  orders: {
    label: "Orders",
    color: "#a3a3a3",
  },
} satisfies ChartConfig;

export function RevenueChart({ data }: RevenueChartProps) {
  const [range, setRange] = useState<"6M" | "1Y">("6M");

  const chartData = useMemo(() => {
    if (data && data.length > 0) return data;
    return range === "6M" ? defaultSixMonthData : defaultTwelveMonthData;
  }, [data, range]);

  const totalRevenue = useMemo(
    () => chartData.reduce((acc, item) => acc + item.revenue, 0),
    [chartData]
  );

  const totalOrders = useMemo(
    () => chartData.reduce((acc, item) => acc + item.orders, 0),
    [chartData]
  );

  return (
    <div className="flex flex-col justify-between rounded-xl border border-neutral-800/90 bg-[#18181d] p-5 text-neutral-100">
      {/* Header + Range Toggle */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-sm font-medium text-neutral-100">
            Total Revenue
          </h2>
          <p className="mt-0.5 text-xs text-neutral-400">
            Monthly gross store sales &amp; order volume
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-neutral-800 bg-[#121215] p-1">
          {(["6M", "1Y"] as const).map((option) => {
            const active = range === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setRange(option)}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition ${
                  active
                    ? "bg-neutral-800 text-white"
                    : "text-neutral-400 hover:text-neutral-200"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      {/* Summary Strip */}
      <div className="mt-4 flex flex-wrap items-center gap-6 border-y border-neutral-800/70 py-3">
        <div>
          <span className="text-[11px] text-neutral-400">Period Revenue</span>
          <p className="text-lg font-semibold tracking-tight text-white">
            ${totalRevenue.toLocaleString()}
          </p>
        </div>
        <div>
          <span className="text-[11px] text-neutral-400">Total Orders</span>
          <p className="text-lg font-semibold tracking-tight text-white">
            {totalOrders.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Shadcn UI Chart */}
      <div className="mt-4">
        <ChartContainer config={chartConfig} className="h-56 w-full">
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{ top: 10, right: 8, left: -12, bottom: 0 }}
          >
            <CartesianGrid
              vertical={false}
              stroke="#262626"
              strokeDasharray="3 3"
            />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tick={{ fill: "#a3a3a3", fontSize: 11 }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={6}
              tick={{ fill: "#737373", fontSize: 11 }}
              tickFormatter={(value: number) =>
                value === 0 ? "$0" : `$${Math.round(value / 1000)}k`
              }
            />
            <ChartTooltip
              cursor={{ fill: "rgba(255, 255, 255, 0.04)" }}
              content={
                <ChartTooltipContent
                  className="border-neutral-800 bg-[#121215] text-neutral-100"
                  formatter={(value, name) => (
                    <div className="flex w-full items-center justify-between gap-4">
                      <span className="text-neutral-400">
                        {name === "revenue" ? "Revenue" : "Orders"}
                      </span>
                      <span className="font-mono font-medium text-white">
                        {name === "revenue"
                          ? `$${Number(value).toLocaleString()}`
                          : Number(value).toLocaleString()}
                      </span>
                    </div>
                  )}
                />
              }
            />
            <Bar
              dataKey="revenue"
              fill="var(--color-revenue)"
              radius={[6, 6, 0, 0]}
              maxBarSize={36}
            />
          </BarChart>
        </ChartContainer>
      </div>
    </div>
  );
}