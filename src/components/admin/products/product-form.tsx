"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type Resolver, type SubmitHandler } from "react-hook-form";
import { AlertCircle, ArrowLeft, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { slugify } from "@/lib/admin-utils";
import {
  getProductDefaultValues,
  normalizeProductPayload,
  productFormSchema,
  toggleArrayValue,
  type ProductFormValues,
} from "@/lib/product-form-utils";
import { ProductBasicFields } from "./product-basic-fields";
import { ProductPricingVariants } from "./product-pricing-variants";
import { ProductSidebarPanel } from "./product-sidebar-panel";

interface ProductFormProps {
  initialValues?: Partial<ProductFormValues>;
  submitLabel?: string;
  isSubmitting?: boolean;
  onSubmitProduct?: (values: ProductFormValues) => Promise<void> | void;
}

export function ProductForm({
  initialValues,
  submitLabel = "Save Product",
  isSubmitting: externalSubmitting = false,
  onSubmitProduct,
}: ProductFormProps) {
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(
    Boolean(initialValues?.slug)
  );
  const [feedback, setFeedback] = useState<{
    type: "idle" | "success" | "error";
    message?: string;
  }>({ type: "idle" });

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema) as unknown as Resolver<ProductFormValues>,
    defaultValues: getProductDefaultValues(initialValues),
  });

  const busy = isSubmitting || externalSubmitting;

  const titleValue = watch("title");
  const priceValue = Number(watch("price")) || 0;
  const rawSalePrice = watch("salePrice");
  const numericSalePrice =
    rawSalePrice === "" || rawSalePrice === null || rawSalePrice === undefined
      ? null
      : Number(rawSalePrice);
  const stockValue = Number(watch("stock")) || 0;
  const selectedSizes = watch("sizes") || [];
  const selectedColors = watch("colors") || [];
  const imageUrlValue = watch("imageUrl") || "";
  const isFeatured = watch("isFeatured");
  const isDealOfMonth = watch("isDealOfMonth");

  useEffect(() => {
    if (!slugManuallyEdited) {
      setValue("slug", slugify(titleValue || ""), { shouldValidate: true });
    }
  }, [titleValue, slugManuallyEdited, setValue]);

  const onValidSubmit: SubmitHandler<ProductFormValues> = async (values) => {
    setFeedback({ type: "idle" });
    try {
      const payload = normalizeProductPayload(values) as ProductFormValues;

      if (!onSubmitProduct) {
        throw new Error("Submit handler connect nahi hai.");
      }

      await onSubmitProduct(payload);

      setFeedback({
        type: "success",
        message: `"${payload.title}" saved successfully.`,
      });
    } catch (err) {
      setFeedback({
        type: "error",
        message:
          err instanceof Error ? err.message : "Could not save product.",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onValidSubmit)} className="space-y-6 text-base">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-9 gap-2 px-3 text-sm text-neutral-300 hover:bg-neutral-800 hover:text-white"
          render={
            <Link href="/admin/products" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Products</span>
            </Link>
          }
        />

        <Button
          type="submit"
          size="sm"
          disabled={busy}
          className="h-9 gap-2 bg-white px-4 text-sm font-semibold text-black hover:bg-neutral-200 disabled:opacity-50"
        >
          {busy && <Loader2 className="h-4 w-4 animate-spin" />}
          <span>{busy ? "Saving..." : submitLabel}</span>
        </Button>
      </div>

      {feedback.type !== "idle" && (
        <div
          className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm ${
            feedback.type === "success"
              ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-300"
              : "border-rose-500/25 bg-rose-500/10 text-rose-300"
          }`}
        >
          {feedback.type === "success" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <ProductBasicFields
            register={register}
            errors={errors}
            slugManuallyEdited={slugManuallyEdited}
            onSlugManualChange={() => setSlugManuallyEdited(true)}
            onResetSlugSync={() => {
              setSlugManuallyEdited(false);
              setValue("slug", slugify(titleValue || ""), {
                shouldValidate: true,
              });
            }}
          />

          <ProductPricingVariants
            register={register}
            errors={errors}
            priceValue={priceValue}
            numericSalePrice={numericSalePrice}
            stockValue={stockValue}
            selectedSizes={selectedSizes}
            selectedColors={selectedColors}
            onToggleSize={(size) =>
              setValue("sizes", toggleArrayValue(selectedSizes, size), {
                shouldValidate: true,
              })
            }
            onToggleColor={(colorName) =>
              setValue("colors", toggleArrayValue(selectedColors, colorName), {
                shouldValidate: true,
              })
            }
          />
        </div>

        <div className="lg:col-span-4">
          <ProductSidebarPanel
            register={register}
            errors={errors}
            imageUrl={imageUrlValue}
            onImageChange={(nextImage) =>
              setValue("imageUrl", nextImage, { shouldValidate: true })
            }
            priceValue={priceValue}
            numericSalePrice={numericSalePrice}
            stockValue={stockValue}
            isFeatured={isFeatured}
            isDealOfMonth={isDealOfMonth}
          />
        </div>
      </div>
    </form>
  );
}