import React from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  DollarSign,
  Package,
  ShoppingBag,
  Users,
} from "lucide-react";

export interface KpiMetric {
  id: string;
  label: string;
  value: string;
  change: string;
  trend: "up" | "down";
  subtitle: string;
  icon: "revenue" | "orders" | "products" | "customers";
}

interface KpiCardsProps {
  metrics?: KpiMetric[];
}

const defaultMetrics: KpiMetric[] = [
  {
    id: "revenue",
    label: "Total Revenue",
    value: "$48,920",
    change: "+14.2%",
    trend: "up",
    subtitle: "vs. last 30 days",
    icon: "revenue",
  },
  {
    id: "orders",
    label: "Total Orders",
    value: "1,284",
    change: "+8.6%",
    trend: "up",
    subtitle: "24 pending fulfillment",
    icon: "orders",
  },
  {
    id: "products",
    label: "Active Products",
    value: "156",
    change: "+12",
    trend: "up",
    subtitle: "9 low-stock items",
    icon: "products",
  },
  {
    id: "customers",
    label: "Total Customers",
    value: "3,418",
    change: "-2.1%",
    trend: "down",
    subtitle: "Returning rate 38.4%",
    icon: "customers",
  },
];

const iconMap = {
  revenue: DollarSign,
  orders: ShoppingBag,
  products: Package,
  customers: Users,
};

export function KpiCards({ metrics = defaultMetrics }: KpiCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => {
        const Icon = iconMap[metric.icon];
        const isPositive = metric.trend === "up";

        return (
          <div
            key={metric.id}
            className="flex flex-col justify-between rounded-xl border border-neutral-800/90 bg-[#18181d] p-5 text-neutral-100 transition hover:border-neutral-700"
          >
            {/* Top Row: Label + Icon */}
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-medium tracking-wide text-neutral-400">
                {metric.label}
              </span>
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-neutral-800 bg-[#121215] text-neutral-300">
                <Icon className="h-4 w-4" />
              </div>
            </div>

            {/* Middle Row: Main Value */}
            <div className="mt-3">
              <p className="text-2xl font-semibold tracking-tight text-white">
                {metric.value}
              </p>
            </div>

            {/* Bottom Row: Trend Badge + Subtitle */}
            <div className="mt-3 flex items-center justify-between gap-2 border-t border-neutral-800/70 pt-3 text-xs">
              <span
                className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-medium ${
                  isPositive
                    ? "bg-emerald-500/10 text-emerald-400"
                    : "bg-rose-500/10 text-rose-400"
                }`}
              >
                {isPositive ? (
                  <ArrowUpRight className="h-3.5 w-3.5" />
                ) : (
                  <ArrowDownRight className="h-3.5 w-3.5" />
                )}
                {metric.change}
              </span>
              <span className="truncate text-neutral-400">
                {metric.subtitle}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}