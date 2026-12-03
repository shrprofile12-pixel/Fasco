"use client";

import React, { useMemo } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

export interface CategorySlice {
  name: string;
  value: number; // revenue in USD
  color: string;
}

interface CategoryBreakdownProps {
  data?: CategorySlice[];
}

const defaultCategories: CategorySlice[] = [
  { name: "Women's Wear", value: 19400, color: "#f59e0b" },
  { name: "Men's Wear", value: 14250, color: "#3b82f6" },
  { name: "Accessories", value: 8620, color: "#a855f7" },
  { name: "Deals & Sale", value: 6650, color: "#10b981" },
];

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    payload: CategorySlice;
  }>;
}

function CustomCategoryTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0].payload;

  return (
    <div className="rounded-lg border border-neutral-800 bg-[#121215] px-3 py-2 text-xs text-neutral-100 shadow-xl">
      <div className="flex items-center gap-2">
        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: item.color }}
        />
        <span className="font-medium text-white">{item.name}</span>
      </div>
      <p className="mt-1 font-mono text-xs text-neutral-300">
        ${item.value.toLocaleString()}
      </p>
    </div>
  );
}

export function CategoryBreakdown({
  data = defaultCategories,
}: CategoryBreakdownProps) {
  const total = useMemo(
    () => data.reduce((sum, item) => sum + item.value, 0),
    [data]
  );

  return (
    <div className="flex flex-col justify-between rounded-xl border border-neutral-800/90 bg-[#18181d] p-5 text-neutral-100">
      {/* Header */}
      <div>
        <h2 className="text-sm font-medium text-neutral-100">
          Sales by Category
        </h2>
        <p className="mt-0.5 text-xs text-neutral-400">
          Revenue distribution across store collections
        </p>
      </div>

      {/* Donut Chart + Center Total */}
      <div className="relative my-3 h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip content={<CustomCategoryTooltip />} />
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={54}
              outerRadius={76}
              paddingAngle={3}
              stroke="none"
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Center Metric */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-[11px] text-neutral-400">Total</span>
          <span className="text-base font-semibold tracking-tight text-white">
            ${(total / 1000).toFixed(1)}k
          </span>
        </div>
      </div>

      {/* Category Legend */}
      <div className="space-y-2 border-t border-neutral-800/70 pt-3">
        {data.map((item) => {
          const share = total > 0 ? Math.round((item.value / total) * 100) : 0;
          return (
            <div
              key={item.name}
              className="flex items-center justify-between gap-2 text-xs"
            >
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="truncate text-neutral-300">{item.name}</span>
              </div>
              <div className="flex shrink-0 items-center gap-3 font-mono text-neutral-400">
                <span>{share}%</span>
                <span className="font-medium text-neutral-200">
                  ${item.value.toLocaleString()}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}