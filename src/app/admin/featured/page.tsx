import React from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { KpiCards, type KpiMetric } from "@/components/admin/overview/kpi-cards";
import {
  ProductsTable,
  type AdminProductItem,
} from "@/components/admin/products/products-table";

const featuredKpis: KpiMetric[] = [
  {
    id: "featured-items",
    label: "Featured Items",
    value: "14",
    change: "+3",
    trend: "up",
    subtitle: "Highlighted on homepage",
    icon: "products",
  },
  {
    id: "new-arrivals",
    label: "New Arrivals",
    value: "22",
    change: "+8",
    trend: "up",
    subtitle: "Added this season",
    icon: "orders",
  },
  {
    id: "featured-revenue",
    label: "Showcase Revenue",
    value: "$21,490",
    change: "+16.1%",
    trend: "up",
    subtitle: "From featured cards",
    icon: "revenue",
  },
  {
    id: "click-through",
    label: "Collection CTR",
    value: "6.8%",
    change: "+1.1%",
    trend: "up",
    subtitle: "New Arrivals banner",
    icon: "customers",
  },
];

const featuredProducts: AdminProductItem[] = [
  {
    id: "feat-1",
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
    id: "feat-2",
    title: "Heavyweight Overshirt",
    slug: "heavyweight-overshirt",
    category: "Men",
    price: 142,
    salePrice: null,
    stock: 6,
    stockStatus: "Low Stock",
    isFeatured: true,
    isDealOfMonth: false,
    imageUrl: null,
  },
  {
    id: "feat-3",
    title: "Minimalist Trench Coat",
    slug: "minimalist-trench-coat",
    category: "Women",
    price: 310,
    salePrice: null,
    stock: 15,
    stockStatus: "In Stock",
    isFeatured: true,
    isDealOfMonth: false,
    imageUrl: null,
  },
];

export default function AdminFeaturedPage() {
  return (
    <div className="space-y-8 text-base">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            New Arrivals &amp; Featured
          </h1>
          <p className="text-sm text-neutral-400 sm:text-base">
            Curate homepage showcase items, seasonal drops, and featured collections.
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
              <span>Feature New Product</span>
            </Link>
          }
        />
      </div>

      <section aria-labelledby="featured-kpis-heading" className="space-y-3">
        <h2
          id="featured-kpis-heading"
          className="text-xl font-semibold tracking-tight text-white"
        >
          Showcase Metrics
        </h2>
        <KpiCards metrics={featuredKpis} />
      </section>

      <section aria-labelledby="featured-table-heading" className="space-y-3">
        <h2
          id="featured-table-heading"
          className="text-xl font-semibold tracking-tight text-white"
        >
          Featured Catalog
        </h2>
        <ProductsTable products={featuredProducts} />
      </section>
    </div>
  );
}