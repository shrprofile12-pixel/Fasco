import React from "react";
import { KpiCards, type KpiMetric } from "@/components/admin/overview/kpi-cards";
import {
  RecentOrdersTable,
  type RecentOrderItem,
} from "@/components/admin/overview/recent-orders-table";

const orderMetrics: KpiMetric[] = [
  {
    id: "pending-orders",
    label: "Pending Orders",
    value: "24",
    change: "+4",
    trend: "up",
    subtitle: "Awaiting fulfillment",
    icon: "orders",
  },
  {
    id: "paid-orders",
    label: "Paid Revenue",
    value: "$14,820",
    change: "+12.5%",
    trend: "up",
    subtitle: "Confirmed payments",
    icon: "revenue",
  },
  {
    id: "shipped-orders",
    label: "Shipped",
    value: "86",
    change: "+7.1%",
    trend: "up",
    subtitle: "Dispatched to couriers",
    icon: "products",
  },
  {
    id: "cancelled-orders",
    label: "Cancelled",
    value: "5",
    change: "-1.8%",
    trend: "down",
    subtitle: "Refunds processed",
    icon: "customers",
  },
];

const ordersData: RecentOrderItem[] = [
  {
    id: "ord-1048",
    orderNumber: "#FSC-1048",
    customerName: "Ayesha Khan",
    customerEmail: "ayesha.k@example.com",
    itemsSummary: "Structured Linen Blazer, Silk Scarf",
    itemCount: 2,
    total: 245,
    status: "Paid",
    createdAt: "2 hrs ago",
  },
  {
    id: "ord-1047",
    orderNumber: "#FSC-1047",
    customerName: "Zainab Tariq",
    customerEmail: "zainab.t@example.com",
    itemsSummary: "Relaxed Pleated Trousers",
    itemCount: 1,
    total: 118,
    status: "Processing",
    createdAt: "5 hrs ago",
  },
  {
    id: "ord-1046",
    orderNumber: "#FSC-1046",
    customerName: "Bilal Ahmed",
    customerEmail: "bilal.a@example.com",
    itemsSummary: "Heavyweight Overshirt, Leather Belt",
    itemCount: 2,
    total: 189,
    status: "Shipped",
    createdAt: "Yesterday",
  },
  {
    id: "ord-1045",
    orderNumber: "#FSC-1045",
    customerName: "Hina Siddiqui",
    customerEmail: "hina.s@example.com",
    itemsSummary: "Minimalist Trench Coat",
    itemCount: 1,
    total: 310,
    status: "Paid",
    createdAt: "Yesterday",
  },
  {
    id: "ord-1044",
    orderNumber: "#FSC-1044",
    customerName: "Usman Farooq",
    customerEmail: "usman.f@example.com",
    itemsSummary: "Cotton Poplin Shirt",
    itemCount: 1,
    total: 74,
    status: "Cancelled",
    createdAt: "2 days ago",
  },
];

export default function AdminOrdersPage() {
  return (
    <div className="space-y-8 text-base">
      <div className="space-y-1.5">
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Orders
        </h1>
        <p className="text-sm text-neutral-400 sm:text-base">
          Track customer orders, payment statuses, and fulfillment progress.
        </p>
      </div>

      <section aria-labelledby="orders-summary-heading" className="space-y-3">
        <h2
          id="orders-summary-heading"
          className="text-xl font-semibold tracking-tight text-white"
        >
          Order Metrics
        </h2>
        <KpiCards metrics={orderMetrics} />
      </section>

      <section aria-labelledby="orders-list-heading" className="space-y-3">
        <h2
          id="orders-list-heading"
          className="text-xl font-semibold tracking-tight text-white"
        >
          Recent Customer Orders
        </h2>
        <RecentOrdersTable orders={ordersData} />
      </section>
    </div>
  );
}