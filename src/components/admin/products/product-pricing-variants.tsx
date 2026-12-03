"use client";

import React from "react";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import {
  calculateDiscountPercent,
  getStockStatus,
  getStockStatusBadgeClass,
} from "@/lib/admin-utils";
import {
  AVAILABLE_COLORS,
  AVAILABLE_SIZES,
  type ProductFormValues,
} from "@/lib/product-form-utils";

interface ProductPricingVariantsProps {
  register: UseFormRegister<ProductFormValues>;
  errors: FieldErrors<ProductFormValues>;
  priceValue: number;
  numericSalePrice: number | null;
  stockValue: number;
  selectedSizes: string[];
  selectedColors: string[];
  onToggleSize: (size: string) => void;
  onToggleColor: (colorName: string) => void;
}

export function ProductPricingVariants({
  register,
  errors,
  priceValue,
  numericSalePrice,
  stockValue,
  selectedSizes,
  selectedColors,
  onToggleSize,
  onToggleColor,
}: ProductPricingVariantsProps) {
  const stockStatus = getStockStatus(stockValue);
  const discountPercent = calculateDiscountPercent(priceValue, numericSalePrice);

  return (
    <>
      {/* Pricing & Inventory */}
      <div className="space-y-4 rounded-xl border border-neutral-800/90 bg-[#18181d] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-medium text-white">
              Pricing &amp; Inventory
            </h2>
            <p className="mt-0.5 text-xs text-neutral-400">
              Live status via{" "}
              <code className="font-mono text-neutral-300">
                getStockStatus()
              </code>{" "}
              and{" "}
              <code className="font-mono text-neutral-300">
                calculateDiscountPercent()
              </code>
              .
            </p>
          </div>
          <span
            className={`inline-flex items-center rounded-md border px-2.5 py-1 text-[11px] font-medium ${getStockStatusBadgeClass(
              stockStatus
            )}`}
          >
            {stockStatus}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-neutral-300">
              Regular Price (USD) *
            </label>
            <input
              type="number"
              step="0.01"
              {...register("price")}
              className="h-9 w-full rounded-lg border border-neutral-800 bg-[#121215] px-3 font-mono text-xs text-white focus:border-neutral-600 focus:outline-none"
            />
            {errors.price && (
              <p className="text-[11px] text-rose-400">{errors.price.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-neutral-300">
                Sale Price
              </label>
              {discountPercent !== null && (
                <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[10px] font-medium text-amber-300">
                  -{discountPercent}% OFF
                </span>
              )}
            </div>
            <input
              type="number"
              step="0.01"
              {...register("salePrice")}
              placeholder="Optional"
              className="h-9 w-full rounded-lg border border-neutral-800 bg-[#121215] px-3 font-mono text-xs text-white placeholder:text-neutral-500 focus:border-neutral-600 focus:outline-none"
            />
            {errors.salePrice && (
              <p className="text-[11px] text-rose-400">
                {errors.salePrice.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-neutral-300">
              Stock Quantity *
            </label>
            <input
              type="number"
              step="1"
              {...register("stock")}
              className="h-9 w-full rounded-lg border border-neutral-800 bg-[#121215] px-3 font-mono text-xs text-white focus:border-neutral-600 focus:outline-none"
            />
            {errors.stock && (
              <p className="text-[11px] text-rose-400">{errors.stock.message}</p>
            )}
          </div>
        </div>
      </div>

      {/* Sizes & Colors */}
      <div className="space-y-4 rounded-xl border border-neutral-800/90 bg-[#18181d] p-5">
        <h2 className="text-sm font-medium text-white">Variants</h2>

        <div className="space-y-2">
          <label className="text-xs font-medium text-neutral-300">
            Sizes *
          </label>
          <div className="flex flex-wrap gap-2">
            {AVAILABLE_SIZES.map((size) => {
              const active = selectedSizes.includes(size);
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => onToggleSize(size)}
                  className={`h-8 cursor-pointer rounded-lg border px-3 font-mono text-xs font-medium transition ${
                    active
                      ? "border-white bg-white text-black"
                      : "border-neutral-800 bg-[#121215] text-neutral-300 hover:border-neutral-700"
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
          {errors.sizes && (
            <p className="text-[11px] text-rose-400">{errors.sizes.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium text-neutral-300">
            Colors *
          </label>
          <div className="flex flex-wrap gap-2">
            {AVAILABLE_COLORS.map((color) => {
              const active = selectedColors.includes(color.name);
              return (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => onToggleColor(color.name)}
                  className={`inline-flex h-8 cursor-pointer items-center gap-2 rounded-lg border px-3 text-xs font-medium transition ${
                    active
                      ? "border-amber-400/70 bg-neutral-800 text-white"
                      : "border-neutral-800 bg-[#121215] text-neutral-300 hover:border-neutral-700"
                  }`}
                >
                  <span
                    className="h-3 w-3 rounded-full border border-white/20"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span>{color.name}</span>
                </button>
              );
            })}
          </div>
          {errors.colors && (
            <p className="text-[11px] text-rose-400">{errors.colors.message}</p>
          )}
        </div>
      </div>
    </>
  );
}