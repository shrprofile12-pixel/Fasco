"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import FilterProducts, { CategoryType } from "./FilterProducts";
import { DUMMY_PRODUCTS } from "@/data/product";
import { Button } from "./ui/button";

const INITIAL_VISIBLE_COUNT = 6;

const NewArrivals = () => {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryType>("Women's Fashion");
  const [showAll, setShowAll] = useState(false);

  const filteredProducts = useMemo(() => {
    return DUMMY_PRODUCTS.filter(
      (product) => product.category === selectedCategory
    );
  }, [selectedCategory]);

  const visibleProducts = useMemo(() => {
    return showAll
      ? filteredProducts
      : filteredProducts.slice(0, INITIAL_VISIBLE_COUNT);
  }, [filteredProducts, showAll]);

  const handleCategoryChange = (category: CategoryType) => {
    setSelectedCategory(category);
    setShowAll(false);
  };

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
            onSelectCategory={handleCategoryChange}
          />
        </div>

        {/* Product Cards Row Grid */}
        {filteredProducts.length === 0 ? (
          <p className="mt-12 text-center text-sm text-neutral-500">
            No products found in {selectedCategory}.
          </p>
        ) : (
          <>
            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {visibleProducts.map((product) => (
                <div
                  key={product.id}
                  className="rounded-xl bg-white p-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition hover:shadow-[0_12px_36px_rgb(0,0,0,0.08)]"
                >
                  <div className="relative h-64 w-full overflow-hidden rounded-lg bg-neutral-100">
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      className="object-cover transition duration-300 hover:scale-105"
                    />
                  </div>

                  <div className="mt-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-medium text-neutral-800">
                          {product.title}
                        </h3>
                        <p className="text-xs text-neutral-400">
                          {product.badge || "Al Karam"}
                        </p>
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
                      (4.1k) Customer Reviews
                    </p>

                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-xl font-medium text-neutral-800">
                        ${product.price.toFixed(2)}
                      </span>
                      <span className="text-xs font-medium text-rose-500">
                        Almost Sold Out
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Centered View More Button */}
            {filteredProducts.length > INITIAL_VISIBLE_COUNT && (
              <div className="mt-12 flex justify-center">
                <Button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="rounded-md bg-black px-8 py-5 text-sm font-normal text-white shadow-md hover:bg-neutral-800"
                >
                  {showAll ? "Show Less" : "View More"}
                </Button>
              </div>
            )}
          </>
        )}
      </div>
      <div className="flex items-center justify-center p-8 ">
          <Button className="p-6 text-xl">View More</Button>
      </div>
    
    </section>
  );
};

export default NewArrivals;