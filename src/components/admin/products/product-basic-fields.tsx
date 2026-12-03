"use client";

import React from "react";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { ProductFormValues } from "@/lib/product-form-utils";

interface ProductBasicFieldsProps {
  register: UseFormRegister<ProductFormValues>;
  errors: FieldErrors<ProductFormValues>;
  slugManuallyEdited: boolean;
  onSlugManualChange: () => void;
  onResetSlugSync: () => void;
}

export function ProductBasicFields({
  register,
  errors,
  slugManuallyEdited,
  onSlugManualChange,
  onResetSlugSync,
}: ProductBasicFieldsProps) {
  return (
    <div className="space-y-4 rounded-xl border border-neutral-800/90 bg-[#18181d] p-5">
      <div>
        <h2 className="text-sm font-medium text-white">Product Information</h2>
        <p className="mt-0.5 text-xs text-neutral-400">
          Title automatically generates a URL slug via{" "}
          <code className="font-mono text-neutral-300">slugify()</code>.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-neutral-300">
            Product Title *
          </label>
          <input
            type="text"
            {...register("title")}
            placeholder="e.g. Structured Linen Blazer"
            className="h-9 w-full rounded-lg border border-neutral-800 bg-[#121215] px-3 text-xs text-white placeholder:text-neutral-500 focus:border-neutral-600 focus:outline-none"
          />
          {errors.title && (
            <p className="text-[11px] text-rose-400">{errors.title.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-neutral-300">
              URL Slug *
            </label>
            {slugManuallyEdited && (
              <button
                type="button"
                onClick={onResetSlugSync}
                className="cursor-pointer text-[11px] text-amber-400 hover:underline"
              >
                Auto-sync
              </button>
            )}
          </div>
          <input
            type="text"
            {...register("slug", { onChange: onSlugManualChange })}
            placeholder="structured-linen-blazer"
            className="h-9 w-full rounded-lg border border-neutral-800 bg-[#121215] px-3 font-mono text-xs text-neutral-200 placeholder:text-neutral-500 focus:border-neutral-600 focus:outline-none"
          />
          {errors.slug && (
            <p className="text-[11px] text-rose-400">{errors.slug.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-medium text-neutral-300">
          Description *
        </label>
        <textarea
          rows={4}
          {...register("description")}
          placeholder="Fabric details, fit notes, tailoring, and care instructions..."
          className="w-full rounded-lg border border-neutral-800 bg-[#121215] p-3 text-xs text-white placeholder:text-neutral-500 focus:border-neutral-600 focus:outline-none"
        />
        {errors.description && (
          <p className="text-[11px] text-rose-400">
            {errors.description.message}
          </p>
        )}
      </div>
    </div>
  );
}