import type { StockStatus } from "@/components/admin/products/products-table";
import type { OrderStatus } from "@/components/admin/overview/recent-orders-table";

export interface FormatCurrencyOptions {
  currency?: string;
  locale?: string;
  compact?: boolean;
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
}

/**
 * Formats a numeric amount into a localized currency string (defaults to USD).
 */
export function formatCurrency(
  amount: number,
  options: FormatCurrencyOptions = {}
): string {
  const {
    currency = "USD",
    locale = "en-US",
    compact = false,
    minimumFractionDigits,
    maximumFractionDigits,
  } = options;

  const safeAmount = Number.isFinite(amount) ? amount : 0;

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    notation: compact ? "compact" : "standard",
    minimumFractionDigits: minimumFractionDigits ?? (compact ? 1 : 0),
    maximumFractionDigits: maximumFractionDigits ?? (compact ? 1 : 2),
  }).format(safeAmount);
}

/**
 * Formats large counts cleanly (e.g. 1284 -> "1,284" or compact "1.3K").
 */
export function formatNumber(
  value: number,
  options: { compact?: boolean; locale?: string } = {}
): string {
  const { compact = false, locale = "en-US" } = options;
  const safeValue = Number.isFinite(value) ? value : 0;

  return new Intl.NumberFormat(locale, {
    notation: compact ? "compact" : "standard",
    maximumFractionDigits: compact ? 1 : 0,
  }).format(safeValue);
}

/**
 * Converts a product title or label into a clean URL-safe slug.
 */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/['’"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Derives inventory stock status from stock quantity and low-stock threshold.
 */
export function getStockStatus(
  stock: number,
  lowStockThreshold = 10
): StockStatus {
  const safeStock = Math.max(0, Math.floor(Number.isFinite(stock) ? stock : 0));
  if (safeStock === 0) return "Out of Stock";
  if (safeStock <= lowStockThreshold) return "Low Stock";
  return "In Stock";
}

/**
 * Calculates discount percentage between regular price and sale price.
 */
export function calculateDiscountPercent(
  price: number,
  salePrice?: number | null
): number | null {
  if (
    salePrice == null ||
    !Number.isFinite(price) ||
    !Number.isFinite(salePrice) ||
    price <= 0 ||
    salePrice >= price
  ) {
    return null;
  }

  return Math.round(((price - salePrice) / price) * 100);
}

/**
 * Returns Tailwind classes for order fulfillment status badges.
 */
export function getOrderStatusBadgeClass(status: OrderStatus): string {
  const styles: Record<OrderStatus, string> = {
    Paid: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    Processing: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    Shipped: "bg-sky-500/10 text-sky-400 border-sky-500/20",
    Cancelled: "bg-rose-500/10 text-rose-400 border-rose-500/20",
  };

  return styles[status];
}

/**
 * Returns Tailwind classes for product stock status badges.
 */
export function getStockStatusBadgeClass(status: StockStatus): string {
  const styles: Record<StockStatus, string> = {
    "In Stock": "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    "Low Stock": "bg-amber-500/10 text-amber-400 border-amber-500/20",
    "Out of Stock": "bg-rose-500/10 text-rose-400 border-rose-500/20",
  };

  return styles[status];
}

/**
 * Computes percentage share safely for charts and category breakdowns.
 */
export function calculateSharePercent(part: number, total: number): number {
  if (!Number.isFinite(part) || !Number.isFinite(total) || total <= 0) {
    return 0;
  }
  return Math.round((part / total) * 100);
}

/**
 * Matches an active dashboard route cleanly without partial prefix collisions.
 */
export function isActiveAdminRoute(pathname: string, href: string): boolean {
  if (href === "/admin") return pathname === "/admin";
  return pathname === href || pathname.startsWith(`${href}/`);
}