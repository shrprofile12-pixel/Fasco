"use client";

import React, { useTransition } from "react";
import { useRouter } from "next/navigation";
import { ProductForm } from "@/components/admin/products/product-form";
import { createProduct } from "../action";
import type { ProductFormValues } from "@/lib/product-form-utils";

export default function NewProductPage() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleCreateProduct = async (values: ProductFormValues) => {
    const result = await createProduct({
      title: values.title,
      slug: values.slug,
      description: values.description,
      category: values.category,
      price: Number(values.price),
      salePrice:
        values.salePrice === "" ||
        values.salePrice === null ||
        values.salePrice === undefined
          ? null
          : Number(values.salePrice),
      stock: Number(values.stock),
      sizes: values.sizes ?? [],
      colors: values.colors ?? [],
      imageUrl: values.imageUrl || null,
      isFeatured: Boolean(values.isFeatured),
      isDealOfMonth: Boolean(values.isDealOfMonth),
    });

    if (!result.ok) {
      throw new Error(result.error);
    }

    startTransition(() => {
      router.push("/admin/products");
      router.refresh();
    });
  };

  return (
    <div className="space-y-8 text-base">
      <div className="space-y-1.5">
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Add New Product
        </h1>
        <p className="text-sm text-neutral-400 sm:text-base">
          Add a product with automatic slug generation, live stock status, and variants.
        </p>
      </div>

      <section aria-labelledby="new-product-form-heading" className="space-y-3">
        <h2
          id="new-product-form-heading"
          className="text-xl font-semibold tracking-tight text-white"
        >
          Product Configuration
        </h2>
        <ProductForm
          submitLabel="Create Product"
          isSubmitting={isPending}
          onSubmitProduct={handleCreateProduct}
        />
      </section>
    </div>
  );
}