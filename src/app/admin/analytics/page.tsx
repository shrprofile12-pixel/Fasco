import React from "react";
import {
  CategoryBreakdown,
  type CategorySlice,
} from "@/components/admin/overview/category-breakdown";
import { KpiCards, type KpiMetric } from "@/components/admin/overview/kpi-cards";
import {
  RevenueChart,
  type MonthlyRevenuePoint,
} from "@/components/admin/overview/revenue-chart";

const analyticsKpis: KpiMetric[] = [
  {
    id: "gross-revenue",
    label: "6-Month Revenue",
    value: "$63,520",
    change: "+18.4%",
    trend: "up",
    subtitle: "Jul – Dec performance",
    icon: "revenue",
  },
  {
    id: "order-volume",
    label: "Total Orders",
    value: "1,664",
    change: "+11.2%",
    trend: "up",
    subtitle: "Completed & active",
    icon: "orders",
  },
  {
    id: "avg-order-value",
    label: "Avg. Order Value",
    value: "$148",
    change: "+5.7%",
    trend: "up",
    subtitle: "Across all collections",
    icon: "products",
  },
  {
    id: "repeat-buyers",
    label: "Repeat Buyers",
    value: "38.4%",
    change: "-1.2%",
    trend: "down",
    subtitle: "Returning customer share",
    icon: "customers",
  },
];

const monthlyRevenueSeries: MonthlyRevenuePoint[] = [
  { month: "Jul", revenue: 6400, orders: 168 },
  { month: "Aug", revenue: 8950, orders: 234 },
  { month: "Sep", revenue: 7620, orders: 196 },
  { month: "Oct", revenue: 11240, orders: 292 },
  { month: "Nov", revenue: 13890, orders: 364 },
  { month: "Dec", revenue: 15420, orders: 410 },
];

const categoryRevenueSlices: CategorySlice[] = [
  { name: "Women's Wear", value: 19400, color: "#f59e0b" },
  { name: "Men's Wear", value: 14250, color: "#3b82f6" },
  { name: "Accessories", value: 8620, color: "#a855f7" },
  { name: "Deals & Sale", value: 6650, color: "#10b981" },
];

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-8 text-base">
      <div className="space-y-1.5">
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Store Analytics
        </h1>
        <p className="text-sm text-neutral-400 sm:text-base">
          Monitor revenue growth, order trends, and category distribution across FASCO.
        </p>
      </div>

      <section aria-labelledby="analytics-kpis-heading" className="space-y-3">
        <h2
          id="analytics-kpis-heading"
          className="text-xl font-semibold tracking-tight text-white"
        >
          Performance Highlights
        </h2>
        <KpiCards metrics={analyticsKpis} />
      </section>

      <section aria-labelledby="analytics-charts-heading" className="space-y-3">
        <h2
          id="analytics-charts-heading"
          className="text-xl font-semibold tracking-tight text-white"
        >
          Revenue &amp; Category Breakdown
        </h2>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <RevenueChart data={monthlyRevenueSeries} />
          </div>
          <div className="min-w-0 lg:col-span-4">
            <CategoryBreakdown data={categoryRevenueSlices} />
          </div>
        </div>
      </section>
    </div>
  );
}