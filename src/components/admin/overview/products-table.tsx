"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Flame,
  Package,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  calculateDiscountPercent,
  formatCurrency,
  getStockStatusBadgeClass,
} from "@/lib/admin-utils";

export type StockStatus = "In Stock" | "Low Stock" | "Out of Stock";

export interface AdminProductItem {
  id: string;
  title: string;
  slug: string;
  category: "Women" | "Men" | "Accessories" | "Deals";
  price: number;
  salePrice?: number | null;
  stock: number;
  stockStatus: StockStatus;
  isFeatured?: boolean;
  isDealOfMonth?: boolean;
  imageUrl?: string | null;
}

interface ProductsTableProps {
  products?: AdminProductItem[];
  onDeleteProduct?: (productId: string) => void;
}

const defaultProducts: AdminProductItem[] = [
  {
    id: "prod-1",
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
    id: "prod-2",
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
    id: "prod-3",
    title: "Relaxed Pleated Trousers",
    slug: "relaxed-pleated-trousers",
    category: "Women",
    price: 118,
    salePrice: null,
    stock: 34,
    stockStatus: "In Stock",
    isFeatured: false,
    isDealOfMonth: false,
    imageUrl: null,
  },
  {
    id: "prod-4",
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
    id: "prod-5",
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

const categoryFilters: Array<"All" | AdminProductItem["category"]> = [
  "All",
  "Women",
  "Men",
  "Accessories",
  "Deals",
];

export function ProductsTable({
  products = defaultProducts,
  onDeleteProduct,
}: ProductsTableProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | AdminProductItem["category"]
  >("All");

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return products.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;

      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [products, searchQuery, selectedCategory]);

  return (
    <div className="rounded-xl border border-neutral-800/90 bg-[#18181d] p-5 text-neutral-100">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-sm font-medium text-neutral-100">
            Products Catalog
          </h2>
          <p className="mt-0.5 text-xs text-neutral-400">
            Manage store items, inventory counts, pricing, and storefront tags
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative min-w-[210px] flex-1 sm:flex-initial">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-neutral-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="h-8 w-full rounded-lg border border-neutral-800 bg-[#121215] pr-3 pl-8 text-xs text-neutral-100 placeholder:text-neutral-500 focus:border-neutral-600 focus:outline-none"
            />
          </div>

          <Button
            type="button"
            size="sm"
            className="h-8 gap-1.5 bg-white px-3 text-xs font-medium text-black hover:bg-neutral-200"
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
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        {categoryFilters.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium transition ${
                active
                  ? "border-neutral-700 bg-neutral-800 text-white"
                  : "border-neutral-800/80 bg-[#121215] text-neutral-400 hover:text-neutral-200"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-neutral-800/80 text-[11px] font-medium text-neutral-400">
              <th className="py-2.5 pr-4">Product</th>
              <th className="px-4 py-2.5">Category</th>
              <th className="px-4 py-2.5">Price</th>
              <th className="px-4 py-2.5">Stock</th>
              <th className="px-4 py-2.5">Tags</th>
              <th className="py-2.5 pl-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-800/60">
            {filteredProducts.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="py-10 text-center text-xs text-neutral-400"
                >
                  No products found matching your search or filter.
                </td>
              </tr>
            ) : (
              filteredProducts.map((product) => {
                const discountPercent = calculateDiscountPercent(
                  product.price,
                  product.salePrice
                );

                return (
                  <tr
                    key={product.id}
                    className="transition hover:bg-neutral-800/35"
                  >
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-3">
                        {product.imageUrl ? (
                          <img
                            src={product.imageUrl}
                            alt={product.title}
                            className="h-10 w-10 shrink-0 rounded-lg border border-neutral-800 object-cover"
                          />
                        ) : (
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-neutral-800 bg-[#121215] text-neutral-400">
                            <Package className="h-4 w-4" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="truncate font-medium text-white">
                            {product.title}
                          </p>
                          <p className="truncate font-mono text-[11px] text-neutral-500">
                            /{product.slug}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-3 text-neutral-300">
                      {product.category}
                    </td>

                    {/* Using formatCurrency + calculateDiscountPercent from admin-utils */}
                    <td className="px-4 py-3 font-mono">
                      {product.salePrice != null ? (
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="font-semibold text-amber-400">
                            {formatCurrency(product.salePrice)}
                          </span>
                          <span className="text-[11px] text-neutral-500 line-through">
                            {formatCurrency(product.price)}
                          </span>
                          {discountPercent != null && (
                            <span className="rounded bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-medium text-amber-300">
                              -{discountPercent}%
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="font-medium text-white">
                          {formatCurrency(product.price)}
                        </span>
                      )}
                    </td>

                    {/* Using getStockStatusBadgeClass from admin-utils */}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium ${getStockStatusBadgeClass(
                            product.stockStatus
                          )}`}
                        >
                          {product.stockStatus}
                        </span>
                        <span className="font-mono text-[11px] text-neutral-400">
                          ({product.stock})
                        </span>
                      </div>
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {product.isFeatured && (
                          <span className="inline-flex items-center gap-1 rounded-md border border-neutral-700 bg-neutral-800/80 px-2 py-0.5 text-[11px] text-neutral-200">
                            <Sparkles className="h-3 w-3 text-amber-400" />
                            Featured
                          </span>
                        )}
                        {product.isDealOfMonth && (
                          <span className="inline-flex items-center gap-1 rounded-md border border-amber-500/20 bg-amber-500/10 px-2 py-0.5 text-[11px] text-amber-300">
                            <Flame className="h-3 w-3" />
                            Deal
                          </span>
                        )}
                        {!product.isFeatured && !product.isDealOfMonth && (
                          <span className="text-[11px] text-neutral-500">
                            Standard
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="py-3 pl-4 text-right">
                      <div className="inline-flex items-center justify-end gap-1">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="h-7 w-7 p-0 text-neutral-400 hover:bg-neutral-800 hover:text-white"
                          render={
                            <Link
                              href={`/admin/products/${product.id}/edit`}
                              title="Edit Product"
                              aria-label={`Edit ${product.title}`}
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </Link>
                          }
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => onDeleteProduct?.(product.id)}
                          title="Delete Product"
                          aria-label={`Delete ${product.title}`}
                          className="h-7 w-7 cursor-pointer p-0 text-neutral-400 hover:bg-rose-950/50 hover:text-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}