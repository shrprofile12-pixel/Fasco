import React from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { KpiCards, type KpiMetric } from "@/components/admin/overview/kpi-cards";
import {
  ProductsTable,
  type AdminProductItem,
} from "@/components/admin/products/products-table";

const dealKpis: KpiMetric[] = [
  {
    id: "active-deals",
    label: "Active Deals",
    value: "8",
    change: "+2",
    trend: "up",
    subtitle: "Running this month",
    icon: "products",
  },
  {
    id: "deal-revenue",
    label: "Deal Sales",
    value: "$6,650",
    change: "+19.4%",
    trend: "up",
    subtitle: "Discounted storefront items",
    icon: "revenue",
  },
  {
    id: "avg-discount",
    label: "Avg. Markdown",
    value: "22%",
    change: "+3%",
    trend: "up",
    subtitle: "Across promotional SKUs",
    icon: "orders",
  },
  {
    id: "deal-views",
    label: "Deal Conversions",
    value: "312",
    change: "+9.8%",
    trend: "up",
    subtitle: "From Deals of the Month",
    icon: "customers",
  },
];

const monthlyDealsProducts: AdminProductItem[] = [
  {
    id: "deal-1",
    title: "Structured Linen Blazer",
    slug: "structured-linen-blazer",
    category: "Women",
    price: 185,
    salePrice: 148,
    stock: 28,
    stockStatus: "In Stock",
    isFeatured: true,
    isDealOfMonth: true,
    imageUrl: null,
  },
  {
    id: "deal-2",
    title: "Minimalist Leather Belt",
    slug: "minimalist-leather-belt",
    category: "Accessories",
    price: 64,
    salePrice: 49,
    stock: 0,
    stockStatus: "Out of Stock",
    isFeatured: false,
    isDealOfMonth: true,
    imageUrl: null,
  },
  {
    id: "deal-3",
    title: "Tailored Merino Cardigan",
    slug: "tailored-merino-cardigan",
    category: "Men",
    price: 160,
    salePrice: 124,
    stock: 9,
    stockStatus: "Low Stock",
    isFeatured: false,
    isDealOfMonth: true,
    imageUrl: null,
  },
];

export default function AdminDealsPage() {
  return (
    <div className="space-y-8 text-base">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Deals of the Month
          </h1>
          <p className="text-sm text-neutral-400 sm:text-base">
            Manage discounted items, promotional pricing, and monthly storefront deals.
          </p>
        </div>

        <Button
          type="button"
          size="lg"
          className="h-10 w-fit gap-2 bg-white px-4 text-sm font-semibold text-black hover:bg-neutral-200"
          render={
            <Link
              href="/admin/products/new"
              className="flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              <span>Add Deal Product</span>
            </Link>
          }
        />
      </div>

      <section aria-labelledby="deals-metrics-heading" className="space-y-3">
        <h2
          id="deals-metrics-heading"
          className="text-xl font-semibold tracking-tight text-white"
        >
          Promotional Performance
        </h2>
        <KpiCards metrics={dealKpis} />
      </section>

      <section aria-labelledby="deals-catalog-heading" className="space-y-3">
        <h2
          id="deals-catalog-heading"
          className="text-xl font-semibold tracking-tight text-white"
        >
          Discounted Catalog Items
        </h2>
        <ProductsTable products={monthlyDealsProducts} />
      </section>
    </div>
  );
}