"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table";
import { ArrowUpDown, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export type OrderStatus = "Paid" | "Processing" | "Shipped" | "Cancelled";

export interface RecentOrderItem {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  itemsSummary: string;
  itemCount: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
}

interface RecentOrdersTableProps {
  orders?: RecentOrderItem[];
}

const defaultOrders: RecentOrderItem[] = [
  {
    id: "ord-1",
    orderNumber: "#FSC-1048",
    customerName: "Ayesha Khan",
    customerEmail: "ayesha.k@example.com",
    itemsSummary: "Structured Linen Blazer, Silk Scarf",
    itemCount: 2,
    total: 245,
    status: "Paid",
    createdAt: "2 hrs ago",
  },
  {
    id: "ord-2",
    orderNumber: "#FSC-1047",
    customerName: "Zainab Tariq",
    customerEmail: "zainab.t@example.com",
    itemsSummary: "Relaxed Pleated Trousers",
    itemCount: 1,
    total: 118,
    status: "Processing",
    createdAt: "5 hrs ago",
  },
  {
    id: "ord-3",
    orderNumber: "#FSC-1046",
    customerName: "Bilal Ahmed",
    customerEmail: "bilal.a@example.com",
    itemsSummary: "Heavyweight Overshirt, Leather Belt",
    itemCount: 2,
    total: 189,
    status: "Shipped",
    createdAt: "Yesterday",
  },
  {
    id: "ord-4",
    orderNumber: "#FSC-1045",
    customerName: "Hina Siddiqui",
    customerEmail: "hina.s@example.com",
    itemsSummary: "Minimalist Trench Coat",
    itemCount: 1,
    total: 310,
    status: "Paid",
    createdAt: "Yesterday",
  },
  {
    id: "ord-5",
    orderNumber: "#FSC-1044",
    customerName: "Usman Farooq",
    customerEmail: "usman.f@example.com",
    itemsSummary: "Cotton Poplin Shirt",
    itemCount: 1,
    total: 74,
    status: "Cancelled",
    createdAt: "2 days ago",
  },
];

const statusStyles: Record<OrderStatus, string> = {
  Paid: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  Processing: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  Shipped: "bg-sky-500/10 text-sky-400 border-sky-500/20",
  Cancelled: "bg-rose-500/10 text-rose-400 border-rose-500/20",
};

const filterOptions: Array<"All" | OrderStatus> = [
  "All",
  "Paid",
  "Processing",
  "Shipped",
  "Cancelled",
];

export function RecentOrdersTable({
  orders = defaultOrders,
}: RecentOrdersTableProps) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [selectedStatus, setSelectedStatus] = useState<"All" | OrderStatus>(
    "All"
  );

  const filteredData = useMemo(() => {
    if (selectedStatus === "All") return orders;
    return orders.filter((order) => order.status === selectedStatus);
  }, [orders, selectedStatus]);

  const columns = useMemo<ColumnDef<RecentOrderItem>[]>(
    () => [
      {
        accessorKey: "orderNumber",
        header: "Order",
        cell: ({ row }) => (
          <span className="font-mono font-medium text-white">
            {row.original.orderNumber}
          </span>
        ),
      },
      {
        accessorKey: "customerName",
        header: "Customer",
        cell: ({ row }) => (
          <div className="flex flex-col">
            <span className="font-medium text-neutral-200">
              {row.original.customerName}
            </span>
            <span className="text-[11px] text-neutral-500">
              {row.original.customerEmail}
            </span>
          </div>
        ),
      },
      {
        accessorKey: "itemsSummary",
        header: "Items",
        cell: ({ row }) => (
          <div className="max-w-[240px]">
            <p className="truncate text-neutral-300">
              {row.original.itemsSummary}
            </p>
            <span className="text-[11px] text-neutral-500">
              {row.original.itemCount}{" "}
              {row.original.itemCount === 1 ? "item" : "items"}
            </span>
          </div>
        ),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => (
          <span
            className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium ${
              statusStyles[row.original.status]
            }`}
          >
            {row.original.status}
          </span>
        ),
      },
      {
        accessorKey: "createdAt",
        header: "Date",
        cell: ({ row }) => (
          <span className="text-neutral-400">{row.original.createdAt}</span>
        ),
      },
      {
        accessorKey: "total",
        header: ({ column }) => (
          <button
            type="button"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="ml-auto inline-flex cursor-pointer items-center gap-1 text-right text-[11px] font-medium text-neutral-400 hover:text-white"
          >
            <span>Total</span>
            <ArrowUpDown className="h-3 w-3" />
          </button>
        ),
        cell: ({ row }) => (
          <div className="text-right font-mono font-semibold text-white">
            ${row.original.total.toLocaleString()}
          </div>
        ),
      },
    ],
    []
  );

  const table = useReactTable({
    data: filteredData,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: { pageSize: 5 },
    },
  });

  return (
    <div className="rounded-xl border border-neutral-800/90 bg-[#18181d] p-5 text-neutral-100">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-medium text-neutral-100">
            Recent Orders
          </h2>
          <p className="mt-0.5 text-xs text-neutral-400">
            Latest customer checkouts and fulfillment statuses
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap items-center gap-1 rounded-lg border border-neutral-800 bg-[#121215] p-1">
            {filterOptions.map((status) => {
              const active = selectedStatus === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setSelectedStatus(status)}
                  className={`cursor-pointer rounded-md px-2 py-1 text-[11px] font-medium transition ${
                    active
                      ? "bg-neutral-800 text-white"
                      : "text-neutral-400 hover:text-neutral-200"
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-7 gap-1 px-2.5 text-xs text-neutral-300 hover:bg-neutral-800 hover:text-white"
            render={
              <Link href="/admin/orders" className="flex items-center gap-1">
                <span>View All</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            }
          />
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left text-xs">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr
                key={headerGroup.id}
                className="border-b border-neutral-800/80 text-[11px] font-medium text-neutral-400"
              >
                {headerGroup.headers.map((header) => (
                  <th key={header.id} className="px-3 py-2.5 first:pl-0 last:pr-0">
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-neutral-800/60">
            {table.getRowModel().rows.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="py-8 text-center text-xs text-neutral-400"
                >
                  No orders match the &ldquo;{selectedStatus}&rdquo; filter.
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className="transition hover:bg-neutral-800/35"
                >
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      className="px-3 py-3 first:pl-0 last:pr-0"
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {table.getPageCount() > 1 && (
        <div className="mt-4 flex items-center justify-between border-t border-neutral-800/70 pt-3 text-xs text-neutral-400">
          <span>
            Page {table.getState().pagination.pageIndex + 1} of{" "}
            {table.getPageCount()}
          </span>
          <div className="flex items-center gap-1.5">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={!table.getCanPreviousPage()}
              onClick={() => table.previousPage()}
              className="h-7 border-neutral-800 bg-[#121215] px-2 text-neutral-300 hover:bg-neutral-800 hover:text-white disabled:opacity-40"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={!table.getCanNextPage()}
              onClick={() => table.nextPage()}
              className="h-7 border-neutral-800 bg-[#121215] px-2 text-neutral-300 hover:bg-neutral-800 hover:text-white disabled:opacity-40"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}