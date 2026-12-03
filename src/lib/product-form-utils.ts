import { z } from "zod";
import { slugify } from "@/lib/admin-utils";

export const PRODUCT_CATEGORIES = [
  "Women",
  "Men",
  "Accessories",
  "Deals",
] as const;

export const AVAILABLE_SIZES = ["XS", "S", "M", "L", "XL"] as const;

export const AVAILABLE_COLORS = [
  { name: "Black", hex: "#111111" },
  { name: "Ivory", hex: "#f5f5f0" },
  { name: "Sand", hex: "#d6c3a5" },
  { name: "Navy", hex: "#1e293b" },
  { name: "Burgundy", hex: "#6b1d2f" },
] as const;

export const MAX_IMAGE_SIZE_MB = 5;
export const MAX_IMAGE_SIZE_BYTES = MAX_IMAGE_SIZE_MB * 1024 * 1024;
export const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
] as const;

const validImageValueSchema = z
  .string()
  .trim()
  .refine(
    (val) =>
      val === "" ||
      val.startsWith("data:image/") ||
      val.startsWith("blob:") ||
      val.startsWith("/") ||
      /^https?:\/\/.+/i.test(val),
    "Please select a valid image file from your device"
  );

export const productFormSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(2, "Product title must be at least 2 characters")
      .max(120, "Product title is too long"),
    slug: z
      .string()
      .trim()
      .min(2, "Slug is required")
      .max(140, "Slug is too long")
      .regex(
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        "Use lowercase letters, numbers, and hyphens only"
      ),
    description: z
      .string()
      .trim()
      .min(10, "Write at least a short 10-character product description")
      .max(2000, "Description is too long"),
    category: z.enum(PRODUCT_CATEGORIES),
    price: z.coerce.number().positive("Regular price must be greater than 0"),
    salePrice: z
      .union([z.coerce.number().nonnegative(), z.literal(""), z.null()])
      .optional(),
    stock: z.coerce
      .number()
      .int("Stock must be a whole number")
      .min(0, "Stock cannot be negative"),
    sizes: z.array(z.string()).min(1, "Select at least one size"),
    colors: z.array(z.string()).min(1, "Select at least one color"),
    imageUrl: validImageValueSchema,
    isFeatured: z.boolean().default(false),
    isDealOfMonth: z.boolean().default(false),
  })
  .refine(
    (data) => {
      if (
        data.salePrice === "" ||
        data.salePrice === null ||
        data.salePrice === undefined
      ) {
        return true;
      }
      return Number(data.salePrice) < data.price;
    },
    {
      message: "Sale price must be lower than the regular price",
      path: ["salePrice"],
    }
  );

export type ProductFormValues = z.infer<typeof productFormSchema>;

export function validateDesktopImageFile(file: File): string | null {
  if (
    !ACCEPTED_IMAGE_TYPES.includes(
      file.type as (typeof ACCEPTED_IMAGE_TYPES)[number]
    )
  ) {
    return "Only JPG, PNG, WebP, or AVIF images are allowed.";
  }

  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return `Image size must be ${MAX_IMAGE_SIZE_MB}MB or smaller.`;
  }

  return null;
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Could not read selected image."));
      }
    };
    reader.onerror = () => reject(new Error("Failed to read image file."));
    reader.readAsDataURL(file);
  });
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 KB";
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function getProductDefaultValues(
  initialValues?: Partial<ProductFormValues>
): ProductFormValues {
  return {
    title: initialValues?.title ?? "",
    slug: initialValues?.slug ?? "",
    description: initialValues?.description ?? "",
    category: initialValues?.category ?? "Women",
    price: initialValues?.price ?? 120,
    salePrice: initialValues?.salePrice ?? "",
    stock: initialValues?.stock ?? 20,
    sizes: initialValues?.sizes ?? ["S", "M", "L"],
    colors: initialValues?.colors ?? ["Black", "Sand"],
    imageUrl: initialValues?.imageUrl ?? "",
    isFeatured: initialValues?.isFeatured ?? false,
    isDealOfMonth: initialValues?.isDealOfMonth ?? false,
  };
}

export function normalizeProductPayload(
  values: ProductFormValues
): ProductFormValues {
  return {
    ...values,
    slug: slugify(values.slug || values.title),
    salePrice:
      values.salePrice === "" || values.salePrice === undefined
        ? null
        : values.salePrice,
  };
}

export function toggleArrayValue(
  currentList: string[],
  value: string
): string[] {
  return currentList.includes(value)
    ? currentList.filter((item) => item !== value)
    : [...currentList, value];
}