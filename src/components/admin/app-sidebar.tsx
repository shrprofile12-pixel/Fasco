"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import {
  BarChart3,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Flame,
  FolderKanban,
  Home,
  Inbox,
  LogOut,
  Mail,
  Package,
  Plus,
  Search,
  Settings,
  Sparkles,
  User2,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";

const applicationItems = [
  { title: "Overview", href: "/admin", icon: Home },
  { title: "Orders", href: "/admin/orders", icon: Inbox, badge: "24" },
  { title: "Analytics", href: "/admin/analytics", icon: BarChart3 },
  { title: "Search Catalog", href: "/admin/search", icon: Search },
  { title: "Settings", href: "/admin/settings", icon: Settings },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const user = session?.user;

  const [storeOpen, setStoreOpen] = useState(true);
  const [nestedOpen, setNestedOpen] = useState(true);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <Sidebar
      collapsible="icon"
      className="border-r border-neutral-800 bg-[#0d0d0f] text-neutral-300"
    >
      {/* Top Brand / Workspace Header */}
      <SidebarHeader className="border-b border-neutral-800/80 bg-[#0d0d0f] px-3.5 py-3.5 text-white">
        <Link href="/admin" className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-500/20 text-xs font-semibold text-amber-300 ring-1 ring-amber-400/30">
            F
          </div>
          <span className="truncate text-sm font-semibold tracking-tight text-white group-data-[collapsible=icon]:hidden">
            FASCO Admin
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent className="bg-[#0d0d0f] px-2 py-2 text-neutral-300">
        {/* Group 1: Application */}
        <SidebarGroup>
          <SidebarGroupLabel className="px-2 text-[11px] font-medium text-neutral-400">
            Application
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-0.5">
              {applicationItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      isActive={active}
                      tooltip={item.title}
                      className={`h-8 w-full justify-start px-2.5 text-xs ${
                        active
                          ? "bg-neutral-800/90 font-medium text-white hover:bg-neutral-800"
                          : "text-neutral-300 hover:bg-neutral-900 hover:text-white"
                      }`}
                      render={
                        <Link
                          href={item.href}
                          className="flex w-full flex-row items-center gap-2.5"
                        >
                          <Icon className="h-3.5 w-3.5 shrink-0 text-neutral-400" />
                          <span className="truncate">{item.title}</span>
                        </Link>
                      }
                    />
                    {item.badge && (
                      <SidebarMenuBadge className="text-[11px] font-medium text-neutral-400">
                        {item.badge}
                      </SidebarMenuBadge>
                    )}
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Group 2: Catalog & Products */}
        <SidebarGroup>
          <SidebarGroupLabel className="px-2 text-[11px] font-medium text-neutral-400">
            Catalog
          </SidebarGroupLabel>
          <SidebarGroupAction
            title="Add Product"
            className="text-neutral-400 hover:bg-neutral-900 hover:text-white"
            render={
              <Link href="/admin/products/new" aria-label="Add Product">
                <Plus className="h-3.5 w-3.5" />
              </Link>
            }
          />
          <SidebarGroupContent>
            <SidebarMenu className="gap-0.5">
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={isActive("/admin/products")}
                  tooltip="See All Products"
                  className="h-8 w-full justify-start px-2.5 text-xs text-neutral-300 hover:bg-neutral-900 hover:text-white"
                  render={
                    <Link
                      href="/admin/products"
                      className="flex w-full flex-row items-center gap-2.5"
                    >
                      <Package className="h-3.5 w-3.5 shrink-0 text-neutral-400" />
                      <span className="truncate">See All Products</span>
                    </Link>
                  }
                />
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={isActive("/admin/products/new")}
                  tooltip="Add Product"
                  className="h-8 w-full justify-start px-2.5 text-xs text-neutral-300 hover:bg-neutral-900 hover:text-white"
                  render={
                    <Link
                      href="/admin/products/new"
                      className="flex w-full flex-row items-center gap-2.5"
                    >
                      <Plus className="h-3.5 w-3.5 shrink-0 text-neutral-400" />
                      <span className="truncate">Add Product</span>
                    </Link>
                  }
                />
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Group 3: Collapsible Storefront Group */}
        <Collapsible open={storeOpen} onOpenChange={setStoreOpen}>
          <SidebarGroup>
            <SidebarGroupLabel className="px-2 text-[11px] font-medium text-neutral-400">
              <CollapsibleTrigger className="flex w-full cursor-pointer items-center justify-between text-neutral-400 hover:text-white">
                <span>Storefront</span>
                {storeOpen ? (
                  <ChevronUp className="h-3.5 w-3.5" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" />
                )}
              </CollapsibleTrigger>
            </SidebarGroupLabel>
            <CollapsibleContent>
              <SidebarGroupContent>
                <SidebarMenu className="gap-0.5">
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      isActive={isActive("/admin/deals")}
                      tooltip="Deals of the Month"
                      className="h-8 w-full justify-start px-2.5 text-xs text-neutral-300 hover:bg-neutral-900 hover:text-white"
                      render={
                        <Link
                          href="/admin/deals"
                          className="flex w-full flex-row items-center gap-2.5"
                        >
                          <Flame className="h-3.5 w-3.5 shrink-0 text-neutral-400" />
                          <span className="truncate">Deals of the Month</span>
                        </Link>
                      }
                    />
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      isActive={isActive("/admin/collections")}
                      tooltip="New Arrivals & Featured"
                      className="h-8 w-full justify-start px-2.5 text-xs text-neutral-300 hover:bg-neutral-900 hover:text-white"
                      render={
                        <Link
                          href="/admin/featured"
                          className="flex w-full flex-row items-center gap-2.5"
                        >
                          <Sparkles className="h-3.5 w-3.5 shrink-0 text-neutral-400" />
                          <span className="truncate">
                            New Arrivals &amp; Featured
                          </span>
                        </Link>
                      }
                    />
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>

        {/* Group 4: Nested Items */}
        <SidebarGroup>
          <SidebarGroupLabel className="px-2 text-[11px] font-medium text-neutral-400">
            Audience &amp; Nested
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-0.5">
              <Collapsible open={nestedOpen} onOpenChange={setNestedOpen}>
                <SidebarMenuItem>
                  <CollapsibleTrigger className="flex w-full">
                    <SidebarMenuButton
                      tooltip="Customers & Leads"
                      className="h-8 w-full justify-start px-2.5 text-xs text-neutral-300 hover:bg-neutral-900 hover:text-white"
                      render={
                        <span className="flex w-full flex-row items-center gap-2.5">
                          <FolderKanban className="h-3.5 w-3.5 shrink-0 text-neutral-400" />
                          <span className="truncate">Customers &amp; Leads</span>
                        </span>
                      }
                    />
                  </CollapsibleTrigger>

                  <CollapsibleContent>
                    <SidebarMenuSub className="ml-4 border-l border-neutral-800">
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton
                          isActive={isActive("/admin/customers")}
                          className="h-7 text-xs text-neutral-300 hover:bg-neutral-900 hover:text-white"
                          render={
                            <Link
                              href="/admin/customers"
                              className="flex flex-row items-center gap-2"
                            >
                              <Users className="h-3 w-3 shrink-0 text-neutral-400" />
                              <span>All Customers</span>
                            </Link>
                          }
                        />
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton
                          isActive={isActive("/admin/newsletter")}
                          className="h-7 text-xs text-neutral-300 hover:bg-neutral-900 hover:text-white"
                          render={
                            <Link
                              href="/admin/newsletter"
                              className="flex flex-row items-center gap-2"
                            >
                              <Mail className="h-3 w-3 shrink-0 text-neutral-400" />
                              <span>Newsletter</span>
                            </Link>
                          }
                        />
                      </SidebarMenuSubItem>
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Bottom User Bar with Shadcn Button */}
      <SidebarFooter className="relative border-t border-neutral-800/80 bg-[#0d0d0f] p-2.5 text-white">
        {accountMenuOpen && (
          <div className="absolute right-2.5 bottom-14 left-2.5 z-40 flex flex-col gap-1 rounded-lg border border-neutral-800 bg-[#141418] p-1.5 shadow-xl">
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start gap-2 text-xs text-neutral-200 hover:bg-neutral-800 hover:text-white"
              render={
                <Link
                  href="/"
                  onClick={() => setAccountMenuOpen(false)}
                  className="flex w-full items-center gap-2"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-neutral-400" />
                  <span>View Storefront</span>
                </Link>
              }
            />

            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => signOut({ callbackUrl: "/" })}
              className="w-full justify-start gap-2 text-xs text-red-400 hover:bg-red-950/40 hover:text-red-300"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </Button>
          </div>
        )}

        <Button
          type="button"
          variant="ghost"
          onClick={() => setAccountMenuOpen((prev) => !prev)}
          className="h-9 w-full justify-between px-2 text-neutral-200 hover:bg-neutral-900 hover:text-white"
        >
          <span className="flex min-w-0 items-center gap-2.5">
            <User2 className="h-4 w-4 shrink-0 text-neutral-300" />
            <span className="truncate text-xs font-medium group-data-[collapsible=icon]:hidden">
              {user?.name || "Admin Account"}
            </span>
          </span>
          {accountMenuOpen ? (
            <ChevronDown className="h-3.5 w-3.5 shrink-0 text-neutral-400 group-data-[collapsible=icon]:hidden" />
          ) : (
            <ChevronUp className="h-3.5 w-3.5 shrink-0 text-neutral-400 group-data-[collapsible=icon]:hidden" />
          )}
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}