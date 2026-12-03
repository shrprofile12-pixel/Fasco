"use client";

import React, { useRef, useState } from "react";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { Flame, ImagePlus, Sparkles, Trash2, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatCurrency, getStockStatus } from "@/lib/admin-utils";
import {
  formatFileSize,
  MAX_IMAGE_SIZE_MB,
  PRODUCT_CATEGORIES,
  readFileAsDataUrl,
  validateDesktopImageFile,
  type ProductFormValues,
} from "@/lib/product-form-utils";

interface ProductSidebarPanelProps {
  register: UseFormRegister<ProductFormValues>;
  errors: FieldErrors<ProductFormValues>;
  imageUrl: string;
  onImageChange: (dataUrl: string) => void;
  priceValue: number;
  numericSalePrice: number | null;
  stockValue: number;
  isFeatured: boolean;
  isDealOfMonth: boolean;
}

export function ProductSidebarPanel({
  register,
  errors,
  imageUrl,
  onImageChange,
  priceValue,
  numericSalePrice,
  stockValue,
  isFeatured,
  isDealOfMonth,
}: ProductSidebarPanelProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [selectedFileMeta, setSelectedFileMeta] = useState<{
    name: string;
    sizeLabel: string;
  } | null>(null);

  const activePrice =
    numericSalePrice != null && numericSalePrice > 0
      ? numericSalePrice
      : priceValue;
  const stockStatus = getStockStatus(stockValue);
  const placementLabel =
    [isFeatured ? "Featured" : null, isDealOfMonth ? "Deal" : null]
      .filter(Boolean)
      .join(" • ") || "Catalog Only";

  const handleDesktopFileSelect = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setFileError(null);
    const validationError = validateDesktopImageFile(file);
    if (validationError) {
      setFileError(validationError);
      event.target.value = "";
      return;
    }

    try {
      const dataUrl = await readFileAsDataUrl(file);
      setSelectedFileMeta({
        name: file.name,
        sizeLabel: formatFileSize(file.size),
      });
      onImageChange(dataUrl);
    } catch {
      setFileError("Could not load image from your desktop.");
    }
  };

  const handleRemoveImage = () => {
    setFileError(null);
    setSelectedFileMeta(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    onImageChange("");
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4 rounded-xl border border-neutral-800/90 bg-[#18181d] p-5">
        <h2 className="text-lg font-semibold tracking-tight text-white">
          Organization &amp; Image
        </h2>

        <div className="space-y-1.5">
          <label className="text-sm font-medium text-neutral-300">
            Category *
          </label>
          <select
            {...register("category")}
            className="h-10 w-full rounded-lg border border-neutral-800 bg-[#121215] px-3 text-sm text-white focus:border-neutral-600 focus:outline-none"
          >
            {PRODUCT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Desktop Image Uploader */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-neutral-300">
              Product Image (Desktop)
            </label>
            {imageUrl && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleRemoveImage}
                className="h-7 cursor-pointer gap-1 px-2 text-xs text-rose-400 hover:bg-rose-950/40 hover:text-rose-300"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Remove</span>
              </Button>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            onChange={handleDesktopFileSelect}
            className="hidden"
          />

          {imageUrl ? (
            <div className="overflow-hidden rounded-xl border border-neutral-800 bg-[#121215]">
              <img
                src={imageUrl}
                alt={selectedFileMeta?.name || "Selected product preview"}
                className="h-48 w-full object-cover"
              />
              <div className="flex items-center justify-between gap-2 border-t border-neutral-800/80 px-3 py-2 text-xs">
                <span className="truncate font-medium text-neutral-200">
                  {selectedFileMeta?.name || "Uploaded Image"}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  {selectedFileMeta && (
                    <span className="font-mono text-neutral-400">
                      {selectedFileMeta.sizeLabel}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="cursor-pointer font-medium text-amber-400 hover:underline"
                  >
                    Change
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-neutral-700 bg-[#121215] px-4 py-7 text-center transition hover:border-neutral-500 hover:bg-neutral-900/70"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-800 bg-[#18181d] text-neutral-200">
                <ImagePlus className="h-5 w-5" />
              </div>
              <div className="space-y-0.5">
                <p className="text-sm font-medium text-white">
                  Choose image from desktop
                </p>
                <p className="text-xs text-neutral-400">
                  PNG, JPG, WebP, or AVIF up to {MAX_IMAGE_SIZE_MB}MB
                </p>
              </div>
              <span className="mt-1 inline-flex items-center gap-1.5 rounded-md border border-neutral-700 bg-neutral-800 px-3 py-1.5 text-xs font-medium text-neutral-100">
                <Upload className="h-3.5 w-3.5" />
                Browse Files
              </span>
            </button>
          )}

          {fileError && <p className="text-xs text-rose-400">{fileError}</p>}
          {errors.imageUrl && (
            <p className="text-xs text-rose-400">{errors.imageUrl.message}</p>
          )}
        </div>

        <div className="space-y-2.5 border-t border-neutral-800/80 pt-3">
          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-neutral-800/80 bg-[#121215] p-3">
            <span className="flex items-center gap-2 text-sm text-neutral-200">
              <Sparkles className="h-4 w-4 text-amber-400" />
              <span>Featured in New Arrivals</span>
            </span>
            <input
              type="checkbox"
              {...register("isFeatured")}
              className="h-4 w-4 accent-amber-400"
            />
          </label>

          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-neutral-800/80 bg-[#121215] p-3">
            <span className="flex items-center gap-2 text-sm text-neutral-200">
              <Flame className="h-4 w-4 text-amber-400" />
              <span>Deals of the Month</span>
            </span>
            <input
              type="checkbox"
              {...register("isDealOfMonth")}
              className="h-4 w-4 accent-amber-400"
            />
          </label>
        </div>
      </div>

      <div className="space-y-3 rounded-xl border border-neutral-800/90 bg-[#18181d] p-5 text-sm">
        <h3 className="text-sm font-semibold tracking-wide text-neutral-300 uppercase">
          Storefront Summary
        </h3>
        <div className="flex items-center justify-between">
          <span className="text-neutral-400">Active Price</span>
          <span className="font-mono font-semibold text-white">
            {formatCurrency(activePrice)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-neutral-400">Inventory</span>
          <span className="font-mono text-neutral-200">
            {stockValue} ({stockStatus})
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-neutral-400">Placement</span>
          <span className="text-neutral-200">{placementLabel}</span>
        </div>
      </div>
    </div>
  );
}