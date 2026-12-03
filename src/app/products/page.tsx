import React from "react";
import Link from "next/link";
import { getStorefrontProducts } from "@/lib/storefront-queries";
import { ProductCard } from "@/components/storefront/product-card";

export const dynamic = "force-dynamic";

interface ProductsPageProps {
  searchParams: Promise<{ category?: string }>;
}

const CATEGORIES = ["All", "Women", "Men", "Accessories", "Deals"] as const;

export default async function StorefrontProductsPage({
  searchParams,
}: ProductsPageProps) {
  const { category } = await searchParams;
  const activeCategory =
    CATEGORIES.find((c) => c.toLowerCase() === category?.toLowerCase()) ??
    "All";

  const products = await getStorefrontProducts(
    activeCategory === "All" ? undefined : activeCategory
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-neutral-200 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            Shop Collection
          </h1>
          <p className="mt-2 text-sm text-neutral-600 sm:text-base">
            Explore our latest arrivals, featured styles, and exclusive deals.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <nav aria-label="Product categories" className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            const href =
              cat === "All" ? "/products" : `/products?category=${cat}`;

            return (
              <Link
                key={cat}
                href={href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-black text-white"
                    : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                }`}
              >
                {cat}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Product Grid */}
      {products.length === 0 ? (
        <div className="my-16 rounded-2xl border border-dashed border-neutral-300 p-12 text-center">
          <h2 className="text-lg font-semibold text-neutral-900">
            No products found in {activeCategory}
          </h2>
          <p className="mt-1 text-sm text-neutral-500">
            Admin dashboard se products add karein ya doosri category check karein.
          </p>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}