import React from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { ProductCategory } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import {
  CategoryBreakdown,
  type CategorySlice,
} from "@/components/admin/overview/category-breakdown";
import { KpiCards, type KpiMetric } from "@/components/admin/overview/kpi-cards";
import {
  RecentOrdersTable,
  type RecentOrderItem,
} from "@/components/admin/overview/recent-orders-table";
import {
  RevenueChart,
  type MonthlyRevenuePoint,
} from "@/components/admin/overview/revenue-chart";

export const dynamic = "force-dynamic";

function formatCurrency(amount: number, currency = "USD") {
  const symbol =
    currency === "EUR"
      ? "€"
      : currency === "GBP"
        ? "£"
        : currency === "PKR"
          ? "₨"
          : "$";

  return `${symbol}${amount.toLocaleString("en-US", {
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  })}`;
}

function formatRelativeDate(date: Date) {
  const diffMs = Date.now() - new Date(date).getTime();
  const diffMins = Math.max(1, Math.floor(diffMs / 60_000));

  if (diffMins < 60) return `${diffMins} min ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours} hrs ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return "Yesterday";
  return `${diffDays} days ago`;
}

function getLastSixMonthBuckets() {
  const now = new Date();
  const buckets: {
    key: string;
    label: string;
    year: number;
    month: number;
    revenue: number;
    orders: number;
  }[] = [];

  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const label = d.toLocaleString("en-US", { month: "short" });
    buckets.push({
      key: `${d.getFullYear()}-${d.getMonth()}`,
      label,
      year: d.getFullYear(),
      month: d.getMonth(),
      revenue: 0,
      orders: 0,
    });
  }

  return buckets;
}

export default async function AdminOverviewPage() {
  const [products, orders, customerCount, settings] = await Promise.all([
    prisma.product.findMany({
      select: {
        id: true,
        price: true,
        salePrice: true,
        stock: true,
        category: true,
      },
    }),
    prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        items: {
          include: {
            product: {
              select: {
                title: true,
                category: true,
              },
            },
          },
        },
      },
    }),
    prisma.user.count({
      where: { role: "CUSTOMER" },
    }),
    prisma.storeSettings.findUnique({
      where: { id: "default" },
    }),
  ]);

  const currency = settings?.currency ?? "USD";
  const lowStockThreshold = settings?.lowStockThreshold ?? 10;

  const nonCancelledOrders = orders.filter(
    (order) => order.status.toUpperCase() !== "CANCELLED"
  );

  const totalRevenue = nonCancelledOrders.reduce(
    (sum, order) => sum + order.total,
    0
  );

  const pendingOrdersCount = orders.filter((order) =>
    ["PENDING_PAYMENT", "PROCESSING", "PENDING"].includes(
      order.status.toUpperCase()
    )
  ).length;

  const lowStockCount = products.filter(
    (product) => product.stock > 0 && product.stock <= lowStockThreshold
  ).length;

  const overviewMetrics: KpiMetric[] = [
    {
      id: "revenue",
      label: "Total Revenue",
      value: formatCurrency(totalRevenue, currency),
      change: totalRevenue > 0 ? "+100%" : "0%",
      trend: "up",
      subtitle: `${nonCancelledOrders.length} active orders`,
      icon: "revenue",
    },
    {
      id: "orders",
      label: "Total Orders",
      value: orders.length.toLocaleString("en-US"),
      change: `${pendingOrdersCount} pending`,
      trend: pendingOrdersCount > 0 ? "up" : "down",
      subtitle: "Live order count",
      icon: "orders",
    },
    {
      id: "products",
      label: "Active Products",
      value: products.length.toLocaleString("en-US"),
      change: `${lowStockCount} low`,
      trend: lowStockCount > 0 ? "down" : "up",
      subtitle: `Threshold ≤ ${lowStockThreshold} units`,
      icon: "products",
    },
    {
      id: "customers",
      label: "Total Customers",
      value: customerCount.toLocaleString("en-US"),
      change: "Live",
      trend: "up",
      subtitle: "Registered customer accounts",
      icon: "customers",
    },
  ];

  // Last 6 months revenue & order volume from real orders
  const buckets = getLastSixMonthBuckets();
  const bucketMap = new Map(buckets.map((b) => [b.key, b]));

  for (const order of nonCancelledOrders) {
    const created = new Date(order.createdAt);
    const key = `${created.getFullYear()}-${created.getMonth()}`;
    const bucket = bucketMap.get(key);
    if (bucket) {
      bucket.revenue += order.total;
      bucket.orders += 1;
    }
  }

  const monthlyRevenueData: MonthlyRevenuePoint[] = buckets.map(
    ({ label, revenue, orders: count }) => ({
      month: label,
      revenue,
      orders: count,
    })
  );

  // Category revenue from order items, fallback to catalog value if no orders yet
  const categoryTotals: Record<ProductCategory, number> = {
    Women: 0,
    Men: 0,
    Accessories: 0,
    Deals: 0,
  };

  let hasOrderItems = false;
  for (const order of nonCancelledOrders) {
    for (const item of order.items) {
      const cat = item.product?.category;
      if (cat && cat in categoryTotals) {
        categoryTotals[cat] += item.unitPrice * item.quantity;
        hasOrderItems = true;
      }
    }
  }

  if (!hasOrderItems) {
    for (const product of products) {
      const unit = product.salePrice ?? product.price;
      categoryTotals[product.category] += unit * Math.max(1, product.stock);
    }
  }

  const categorySlices: CategorySlice[] = [
    {
      name: "Women's Wear",
      value: categoryTotals.Women,
      color: "#f59e0b",
    },
    {
      name: "Men's Wear",
      value: categoryTotals.Men,
      color: "#3b82f6",
    },
    {
      name: "Accessories",
      value: categoryTotals.Accessories,
      color: "#a855f7",
    },
    {
      name: "Deals & Sale",
      value: categoryTotals.Deals,
      color: "#10b981",
    },
  ];

  const recentOrdersData: RecentOrderItem[] = orders.slice(0, 5).map((order) => {
    const titles = order.items
      .map((item) => item.product?.title ?? item.title)
      .filter((title): title is string => Boolean(title));

    const itemCount = order.items.reduce(
      (sum, item) => sum + item.quantity,
      0
    );

    const customerName = `${order.firstName} ${order.lastName}`.trim();

    return {
      id: order.id,
      orderNumber: order.orderNumber,
      customerName: customerName || order.email,
      customerEmail: order.email,
      itemsSummary:
        titles.length > 0 ? titles.join(", ") : "Storefront Order",
      itemCount: itemCount > 0 ? itemCount : 1,
      total: order.total,
      status: order.status as RecentOrderItem["status"],
      createdAt: formatRelativeDate(order.createdAt),
    };
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-semibold tracking-tight text-white">
            Store Overview
          </h2>
          <p className="text-xs text-neutral-400">
            Track FASCO revenue, order volume, and category performance.
          </p>
        </div>

        <Button
          type="button"
          size="sm"
          className="h-8 w-fit gap-1.5 bg-white px-3 text-xs font-medium text-black hover:bg-neutral-200"
          render={
            <Link
              href="/admin/products/new"
              className="flex items-center gap-1.5"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Product</span>
            </Link>
          }
        />
      </div>

      {/* Top KPI Cards Row */}
      <KpiCards metrics={overviewMetrics} />

      {/* Charts Row: Revenue Chart (8 cols) + Category Breakdown (4 cols) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <RevenueChart data={monthlyRevenueData} />
        </div>
        <div className="min-w-0 lg:col-span-4">
          <CategoryBreakdown data={categorySlices} />
        </div>
      </div>

      {/* Recent Orders Table */}
      <RecentOrdersTable orders={recentOrdersData} />
    </div>
  );
}