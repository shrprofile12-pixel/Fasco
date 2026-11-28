"use client";

import React, { useState } from "react";

export const CATEGORIES = [
  "Men's Fashion",
  "Women's Fashion",
  "Women Accessories",
  "Men Accessories",
  "Discount Deals",
] as const;

export type CategoryType = (typeof CATEGORIES)[number];

interface FilterProductsProps {
  selectedCategory?: CategoryType;
  onSelectCategory?: (category: CategoryType) => void;
}

const FilterProducts = ({
  selectedCategory,
  onSelectCategory,
}: FilterProductsProps) => {
  const [internalCategory, setInternalCategory] =
    useState<CategoryType>("Women's Fashion");

  const activeCategory = selectedCategory ?? internalCategory;

  const handleSelect = (category: CategoryType) => {
    setInternalCategory(category);
    onSelectCategory?.(category);
  };

  return (
    <section className="w-full py-4">
      <ul
        role="tablist"
        aria-label="Product categories"
        className="flex flex-wrap items-center justify-center gap-3 sm:gap-5"
      >
        {CATEGORIES.map((category) => {
          const isActive = category === activeCategory;

          return (
            <li key={category} role="presentation">
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelect(category)}
                className={`rounded-lg px-6 py-3 text-sm transition-all duration-200 sm:px-7 sm:text-base ${
                  isActive
                    ? "bg-black font-normal text-white shadow-lg"
                    : "bg-transparent font-normal text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
                }`}
              >
                {category}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default FilterProducts;