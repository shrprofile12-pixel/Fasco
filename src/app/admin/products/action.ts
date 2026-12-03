"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { ProductCategory } from "@prisma/client";
import { prisma } from "@/lib/prisma";

const productMutationSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(2, "Product title kam az kam 2 characters ka hona chahiye.")
      .max(160),
    slug: z.string().trim().max(180).optional().default(""),
    description: z
      .string()
      .trim()
      .min(5, "Description kam az kam 5 characters ki honi chahiye.")
      .max(2000),
    category: z.nativeEnum(ProductCategory).default(ProductCategory.Women),
    price: z.coerce.number().finite().positive("Price 0 se zyada hona chahiye."),
    salePrice: z
      .union([z.coerce.number().finite().nonnegative(), z.null(), z.undefined()])
      .optional()
      .transform((val) =>
        val === undefined || Number.isNaN(val) ? null : val
      ),
    stock: z.coerce
      .number()
      .finite()
      .int()
      .min(0, "Stock negative nahi ho sakta.")
      .default(0),
    sizes: z.array(z.string().trim().min(1)).default([]),
    colors: z.array(z.string().trim().min(1)).default([]),
    imageUrl: z
      .string()
      .trim()
      .max(5_000_000, "Image size bohot bara hai.")
      .nullable()
      .optional()
      .transform((val) => (val && val.length > 0 ? val : null)),
    isFeatured: z.boolean().optional().default(false),
    isDealOfMonth: z.boolean().optional().default(false),
  })
  .refine(
    (data) => data.salePrice === null || data.salePrice <= data.price,
    {
      message: "Sale price regular price se zyada nahi ho sakti.",
      path: ["salePrice"],
    }
  );

export type CreateProductInput = z.input<typeof productMutationSchema>;
export type UpdateProductInput = CreateProductInput;

function slugifyTitle(input: string): string {
  return (
    input
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || `product-${Date.now()}`
  );
}

function revalidateProductRoutes(productId?: string) {
  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/admin");
  revalidatePath("/admin/products");
  revalidatePath("/admin/deals");
  revalidatePath("/admin/featured");
  revalidatePath("/admin/search");
  if (productId) {
    revalidatePath(`/admin/products/${productId}/edit`);
  }
}

export async function createProduct(rawInput: CreateProductInput) {
  try {
    const parsed = productMutationSchema.safeParse(rawInput);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return {
        ok: false as const,
        error: firstIssue?.message || "Invalid product data.",
      };
    }

    const data = parsed.data;
    const baseSlug = slugifyTitle(data.slug || data.title);

    const existing = await prisma.product.findUnique({
      where: { slug: baseSlug },
      select: { id: true },
    });

    const uniqueSlug = existing
      ? `${baseSlug}-${Date.now().toString().slice(-4)}`
      : baseSlug;

    const product = await prisma.product.create({
      data: {
        title: data.title,
        slug: uniqueSlug,
        description: data.description,
        category: data.category,
        price: data.price,
        salePrice: data.salePrice,
        stock: data.stock,
        sizes: data.sizes,
        colors: data.colors,
        imageUrl: data.imageUrl,
        isFeatured: data.isFeatured,
        isDealOfMonth: data.isDealOfMonth,
      },
    });

    revalidateProductRoutes(product.id);

    return {
      ok: true as const,
      product,
    };
  } catch (error) {
    console.error("createProduct error:", error);
    return {
      ok: false as const,
      error: "Database mein product save karne mein masla aaya.",
    };
  }
}

export async function getAdminProducts() {
  return prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export async function getProductById(productId: string) {
  if (!productId || typeof productId !== "string") {
    return null;
  }

  return prisma.product.findUnique({
    where: { id: productId },
  });
}

export async function getStorefrontProducts(options?: {
  category?: ProductCategory;
  featuredOnly?: boolean;
}) {
  return prisma.product.findMany({
    where: {
      ...(options?.category ? { category: options.category } : {}),
      ...(options?.featuredOnly ? { isFeatured: true } : {}),
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function updateProduct(
  productId: string,
  rawInput: UpdateProductInput
) {
  try {
    if (!productId || typeof productId !== "string") {
      return {
        ok: false as const,
        error: "Valid product ID required hai.",
      };
    }

    const current = await prisma.product.findUnique({
      where: { id: productId },
      select: { id: true, slug: true },
    });

    if (!current) {
      return {
        ok: false as const,
        error: "Product nahi mila.",
      };
    }

    const parsed = productMutationSchema.safeParse(rawInput);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return {
        ok: false as const,
        error: firstIssue?.message || "Invalid product data.",
      };
    }

    const data = parsed.data;
    const requestedSlug = slugifyTitle(data.slug || data.title);

    let finalSlug = requestedSlug;
    if (requestedSlug !== current.slug) {
      const slugConflict = await prisma.product.findUnique({
        where: { slug: requestedSlug },
        select: { id: true },
      });

      if (slugConflict && slugConflict.id !== productId) {
        finalSlug = `${requestedSlug}-${Date.now().toString().slice(-4)}`;
      }
    }

    const product = await prisma.product.update({
      where: { id: productId },
      data: {
        title: data.title,
        slug: finalSlug,
        description: data.description,
        category: data.category,
        price: data.price,
        salePrice: data.salePrice,
        stock: data.stock,
        sizes: data.sizes,
        colors: data.colors,
        imageUrl: data.imageUrl,
        isFeatured: data.isFeatured,
        isDealOfMonth: data.isDealOfMonth,
      },
    });

    revalidateProductRoutes(product.id);

    return {
      ok: true as const,
      product,
    };
  } catch (error) {
    console.error("updateProduct error:", error);
    return {
      ok: false as const,
      error: "Product update karne mein masla aaya.",
    };
  }
}

export async function deleteProduct(productId: string) {
  try {
    if (!productId || typeof productId !== "string") {
      return {
        ok: false as const,
        error: "Valid product ID required hai.",
      };
    }

    await prisma.product.delete({
      where: { id: productId },
    });

    revalidateProductRoutes(productId);

    return { ok: true as const };
  } catch (error) {
    console.error("deleteProduct error:", error);
    return {
      ok: false as const,
      error:
        "Product delete nahi ho saka. Agar yeh kisi order item se linked hai to pehle order items check karein.",
    };
  }
}