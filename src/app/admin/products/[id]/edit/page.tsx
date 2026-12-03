import React from "react";
import { notFound } from "next/navigation";
import { getProductById } from "../../action";
import { EditProductClient } from "./edit-product-client";

export const dynamic = "force-dynamic";

interface EditProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditProductPage({
  params,
}: EditProductPageProps) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="space-y-8 text-base">
      <div className="space-y-1.5">
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Edit Product
        </h1>
        <p className="text-sm text-neutral-400 sm:text-base">
          Update product details, pricing, inventory, variants, and image.
        </p>
      </div>

      <section aria-labelledby="edit-product-form-heading" className="space-y-3">
        <h2
          id="edit-product-form-heading"
          className="text-xl font-semibold tracking-tight text-white"
        >
          Editing: {product.title}
        </h2>

        <EditProductClient product={product} />
      </section>
    </div>
  );
}