"use client";

import React, { useTransition } from "react";
import { useRouter } from "next/navigation";
import type { Product } from "@prisma/client";
import { ProductForm } from "@/components/admin/products/product-form";
import { updateProduct } from "../../action";
import type { ProductFormValues } from "@/lib/product-form-utils";

interface EditProductClientProps {
  product: Product;
}

export function EditProductClient({ product }: EditProductClientProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleUpdate = async (values: ProductFormValues) => {
    const result = await updateProduct(product.id, {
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
    <ProductForm
      submitLabel="Update Product"
      isSubmitting={isPending}
      onSubmitProduct={handleUpdate}
      initialValues={{
        title: product.title,
        slug: product.slug,
        description: product.description,
        category: product.category,
        price: product.price,
        salePrice: product.salePrice ?? "",
        stock: product.stock,
        sizes: product.sizes,
        colors: product.colors,
        imageUrl: product.imageUrl ?? "",
        isFeatured: product.isFeatured,
        isDealOfMonth: product.isDealOfMonth,
      }}
    />
  );
}