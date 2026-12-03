import React from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AdminHeader } from "@/components/admin/admin-header";
import { AppSidebar } from "@/components/admin/app-sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider className="min-h-screen w-full bg-[#121215] text-neutral-100">
      <AppSidebar />
      <SidebarInset className="flex min-h-screen min-w-0 flex-1 flex-col overflow-x-hidden bg-[#121215] text-neutral-100">
        <AdminHeader />
        <main className="mx-auto w-full max-w-[1600px] min-w-0 flex-1 p-4 md:p-6">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}