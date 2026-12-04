"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import type { Product, ProductCategory } from "@prisma/client";
import FilterProducts, { CategoryType } from "./FilterProducts";
import { Button } from "./ui/button";

const INITIAL_VISIBLE_COUNT = 6;

const CATEGORY_MAP: Record<CategoryType, ProductCategory> = {
  "Women's Fashion": "Women",
  "Men's Fashion": "Men",
  "Women Accessories": "Accessories",
  "Men Accessories": "Accessories",
  "Discount Deals": "Deals",
};

function normalizeImageSrc(src: string | null | undefined): string | null {
  if (!src) return null;
  const trimmed = src.trim();
  if (!trimmed) return null;
  if (
    trimmed.startsWith("data:image/") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("/")
  ) {
    return trimmed;
  }
  return `/${trimmed}`;
}

interface NewArrivalsProps {
  products?: Product[];
}

const NewArrivals = ({ products = [] }: NewArrivalsProps) => {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryType>("Women's Fashion");

  const safeProducts = Array.isArray(products) ? products : [];

  const featuredProducts = useMemo(() => {
    const dbCategory = CATEGORY_MAP[selectedCategory];
    return safeProducts
      .filter(
        (product) =>
          product.isFeatured &&
          (!dbCategory || product.category === dbCategory)
      )
      .slice(0, INITIAL_VISIBLE_COUNT);
  }, [safeProducts, selectedCategory]);

  return (
    <section className="w-full bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        {/* Centered Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-4xl font-normal tracking-tight text-neutral-800 sm:text-5xl">
            New Arrivals
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-neutral-500 sm:text-base">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores
            provident praesentium voluptatem nulla at aspernatur quasi quas
            expedita minus perferendis.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8">
          <FilterProducts
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>

        {/* Product Cards Row Grid */}
        {featuredProducts.length === 0 ? (
          <p className="mt-12 text-center text-sm text-neutral-500">
            No featured products found in {selectedCategory}.
          </p>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => {
              const effectivePrice = product.salePrice ?? product.price;
              const hasDiscount =
                product.salePrice !== null &&
                product.salePrice !== undefined &&
                product.salePrice < product.price;
              const imageSrc = normalizeImageSrc(product.imageUrl);

              return (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  className="block rounded-xl bg-white p-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition hover:shadow-[0_12px_36px_rgb(0,0,0,0.08)]"
                >
                  <div className="relative h-64 w-full overflow-hidden rounded-lg bg-neutral-100">
                    {imageSrc ? (
                      <img
                        src={imageSrc}
                        alt={product.title}
                        className="h-full w-full object-cover transition duration-300 hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-sm text-neutral-400">
                        No Image
                      </div>
                    )}
                  </div>

                  <div className="mt-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-medium text-neutral-800">
                          {product.title}
                        </h3>
                        <p className="text-xs text-neutral-400">Featured</p>
                      </div>

                      <div
                        className="flex items-center gap-0.5 text-sm text-amber-400"
                        aria-label="5 out of 5 stars"
                      >
                        <span>★</span>
                        <span>★</span>
                        <span>★</span>
                        <span>★</span>
                        <span>★</span>
                      </div>
                    </div>

                    <p className="mt-3 text-xs text-neutral-500">
                      {product.stock > 0
                        ? `${product.stock} in stock`
                        : "Out of stock"}
                    </p>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-medium text-neutral-800">
                          ${effectivePrice.toFixed(2)}
                        </span>
                        {hasDiscount && (
                          <span className="text-xs text-neutral-400 line-through">
                            ${product.price.toFixed(2)}
                          </span>
                        )}
                      </div>

                      {product.stock > 0 && product.stock <= 10 ? (
                        <span className="text-xs font-medium text-rose-500">
                          Almost Sold Out
                        </span>
                      ) : product.stock === 0 ? (
                        <span className="text-xs font-medium text-neutral-400">
                          Sold Out
                        </span>
                      ) : null}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* View All Button -> Opens Shop Page (/Shop) */}
        <div className="mt-12 flex items-center justify-center">
          <Button
            className="rounded-md bg-black px-8 py-5 text-sm font-medium text-white shadow-md hover:bg-neutral-800"
            render={<Link href="/Shop">View All</Link>}
          />
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;