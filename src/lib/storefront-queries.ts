import { ProductCategory } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export async function getStorefrontProducts(category?: string) {
  const validCategories: ProductCategory[] = [
    ProductCategory.Women,
    ProductCategory.Men,
    ProductCategory.Accessories,
    ProductCategory.Deals,
  ];

  const matchedCategory = validCategories.find(
    (c) => c.toLowerCase() === category?.toLowerCase()
  );

  return prisma.product.findMany({
    where: matchedCategory ? { category: matchedCategory } : undefined,
    orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
  });
}

export async function getFeaturedProducts(limit = 8) {
  return prisma.product.findMany({
    where: { isFeatured: true },
    orderBy: { createdAt: "desc" },
    take: limit,
  });
}

export async function getDealOfMonthProducts(limit = 4) {
  return prisma.product.findMany({
    where: { isDealOfMonth: true },
    orderBy: { createdAt: "desc" },
    take: limit,
  });
}

export async function getProductBySlug(slug: string) {
  return prisma.product.findUnique({
    where: { slug },
  });
}