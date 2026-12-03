import React from "react";
import Link from "next/link";
import type { Product } from "@prisma/client";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const hasDiscount =
    product.salePrice !== null &&
    product.salePrice !== undefined &&
    product.salePrice < product.price;

  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.salePrice!) / product.price) * 100)
    : 0;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-neutral-400">
            No Image
          </div>
        )}

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {hasDiscount && (
            <span className="rounded-full bg-black px-2.5 py-1 text-xs font-semibold text-white">
              -{discountPercent}%
            </span>
          )}
          {product.isDealOfMonth && (
            <span className="rounded-full bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white">
              Deal of Month
            </span>
          )}
          {product.stock === 0 && (
            <span className="rounded-full bg-rose-600 px-2.5 py-1 text-xs font-semibold text-white">
              Sold Out
            </span>
          )}
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
            {product.category}
          </p>
          <h3 className="line-clamp-1 text-base font-semibold text-neutral-900 group-hover:underline">
            {product.title}
          </h3>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold text-neutral-900">
              ${(product.salePrice ?? product.price).toFixed(2)}
            </span>
            {hasDiscount && (
              <span className="text-xs text-neutral-400 line-through">
                ${product.price.toFixed(2)}
              </span>
            )}
          </div>

          {product.sizes.length > 0 && (
            <span className="text-xs text-neutral-500">
              {product.sizes.slice(0, 3).join(", ")}
              {product.sizes.length > 3 ? "+" : ""}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}