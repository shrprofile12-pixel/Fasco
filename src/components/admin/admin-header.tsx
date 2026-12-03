"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";

const routeTitles: Record<string, { title: string; section: string }> = {
  "/admin": { title: "Dashboard", section: "Overview" },
  "/admin/orders": { title: "Orders", section: "Application" },
  "/admin/analytics": { title: "Analytics", section: "Application" },
  "/admin/search": { title: "Search Catalog", section: "Application" },
  "/admin/settings": { title: "Settings", section: "Application" },
  "/admin/products": { title: "Products", section: "Catalog" },
  "/admin/products/new": { title: "Add Product", section: "Catalog" },
  "/admin/deals": { title: "Deals of the Month", section: "Storefront" },
  "/admin/collections": { title: "New Arrivals & Featured", section: "Storefront" },
  "/admin/customers": { title: "Customers", section: "Audience" },
  "/admin/newsletter": { title: "Newsletter", section: "Audience" },
};

export function AdminHeader() {
  const pathname = usePathname();

  const currentMeta =
    routeTitles[pathname] ||
    Object.entries(routeTitles).find(
      ([route]) => route !== "/admin" && pathname.startsWith(`${route}/`)
    )?.[1] || {
      title: "Dashboard",
      section: "FASCO Admin",
    };

  return (
    <header className="sticky top-0 z-20 flex h-14 w-full items-center justify-between gap-4 border-b border-neutral-800/80 bg-[#121215]/95 px-4 text-neutral-100 backdrop-blur md:px-6">
      {/* Left: Sidebar Toggle + Dynamic Breadcrumb Title */}
      <div className="flex min-w-0 items-center gap-3">
        <SidebarTrigger className="h-8 w-8 shrink-0 cursor-pointer text-neutral-300 hover:bg-neutral-800 hover:text-white" />
        <div className="flex min-w-0 items-center gap-2 text-sm">
          <span className="hidden text-neutral-500 sm:inline">
            {currentMeta.section}
          </span>
          <span className="hidden text-neutral-600 sm:inline">/</span>
          <h1 className="truncate font-medium text-neutral-100">
            {currentMeta.title}
          </h1>
        </div>
      </div>

      {/* Right: Quick Actions using Shadcn Button */}
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="hidden h-8 gap-2 border-neutral-800 bg-[#18181d] px-3 text-xs text-neutral-300 hover:border-neutral-700 hover:bg-neutral-800 hover:text-white md:inline-flex"
          render={
            <Link href="/admin/search" className="flex items-center gap-2">
              <Search className="h-3.5 w-3.5 text-neutral-400" />
              <span>Quick search...</span>
            </Link>
          }
        />

        <Button
          type="button"
          size="sm"
          className="h-8 gap-1.5 bg-white px-3 text-xs font-medium text-black hover:bg-neutral-200"
          render={
            <Link
              href="/admin/products/new"
              className="flex items-center gap-1.5"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>New Product</span>
            </Link>
          }
        />

        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-8 gap-1.5 px-2.5 text-xs text-neutral-300 hover:bg-neutral-800 hover:text-white"
          render={
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-1.5"
            >
              <ExternalLink className="h-3.5 w-3.5 text-neutral-400" />
              <span className="hidden sm:inline">Store</span>
            </Link>
          }
        />
      </div>
    </header>
  );
}