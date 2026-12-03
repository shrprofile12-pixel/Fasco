import React from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { getAdminProducts } from "../products/action";
import { Button } from "@/components/ui/button";
import { ProductRowActions } from "@/components/admin/products/product-row-actions";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const products = await getAdminProducts();

  return (
    <div className="space-y-8 text-base">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Products Catalog
          </h1>
          <p className="text-sm text-neutral-400 sm:text-base">
            Manage store products, pricing, stock levels, and featured placements.
          </p>
        </div>

        <Button
          type="button"
          size="lg"
          className="h-10 w-fit gap-2 bg-white px-4 text-sm font-semibold text-black hover:bg-neutral-200"
          render={
            <Link href="/admin/products/new" className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              <span>Add Product</span>
            </Link>
          }
        />
      </div>

      <section aria-labelledby="products-list-heading" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2
            id="products-list-heading"
            className="text-xl font-semibold tracking-tight text-white"
          >
            All Products ({products.length})
          </h2>
        </div>

        {products.length === 0 ? (
          <div className="rounded-xl border border-neutral-800/90 bg-[#18181d] p-8 text-center">
            <p className="text-base font-medium text-white">
              Abhi koi product database mein save nahi hai.
            </p>
            <p className="mt-1 text-sm text-neutral-400">
              Pehla product add karne ke liye upar &ldquo;Add Product&rdquo; par click karein.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-neutral-800/90 bg-[#18181d]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-neutral-800 bg-[#121215] text-neutral-400">
                  <th className="px-4 py-3 font-medium">Product</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Price</th>
                  <th className="px-4 py-3 font-medium">Stock</th>
                  <th className="px-4 py-3 font-medium">Flags</th>
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800/80">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-neutral-900/50">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        {product.imageUrl ? (
                          <img
                            src={product.imageUrl}
                            alt={product.title}
                            className="h-11 w-11 rounded-lg border border-neutral-800 object-cover"
                          />
                        ) : (
                          <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-neutral-800 bg-[#121215] text-xs text-neutral-500">
                            No Img
                          </div>
                        )}
                        <div>
                          <p className="font-medium text-white">{product.title}</p>
                          <p className="text-xs text-neutral-400">/{product.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-neutral-300">
                      {product.category}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-white">
                      ${product.salePrice ?? product.price}
                      {product.salePrice != null && (
                        <span className="ml-2 text-xs text-neutral-500 line-through">
                          ${product.price}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-neutral-200">
                      {product.stock}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex flex-wrap gap-1.5">
                        {product.isFeatured && (
                          <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-xs text-amber-300">
                            Featured
                          </span>
                        )}
                        {product.isDealOfMonth && (
                          <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-xs text-emerald-300">
                            Deal of Month
                          </span>
                        )}
                        {!product.isFeatured && !product.isDealOfMonth && (
                          <span className="text-xs text-neutral-500">Standard</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <ProductRowActions
                        productId={product.id}
                        productTitle={product.title}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}