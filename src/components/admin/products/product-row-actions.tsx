"use client";

import React, { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Pencil, Trash2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { deleteProduct } from "@/app/admin/products/action";

interface ProductRowActionsProps {
  productId: string;
  productTitle: string;
}

export function ProductRowActions({
  productId,
  productTitle,
}: ProductRowActionsProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleDelete = () => {
    setErrorMsg(null);
    const confirmed = window.confirm(
      `"${productTitle}" ko permanently delete karna chahti hain?`
    );
    if (!confirmed) return;

    startTransition(async () => {
      const res = await deleteProduct(productId);
      if (!res.ok) {
        setErrorMsg(res.error);
        return;
      }
      router.refresh();
    });
  };

  return (
    <div className="flex flex-col items-end gap-1">
      <div className="flex items-center justify-end gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="h-8 gap-1.5 border-neutral-700 bg-[#121215] px-2.5 text-xs text-neutral-200 hover:bg-neutral-800 hover:text-white"
          render={
            <Link href={`/admin/products/${productId}/edit`}>
              <Pencil className="h-3.5 w-3.5" />
              <span>Edit</span>
            </Link>
          }
        />

        <Button
          type="button"
          variant="destructive"
          size="sm"
          disabled={isPending}
          onClick={handleDelete}
          className="h-8 gap-1.5 px-2.5 text-xs"
        >
          {isPending ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Trash2 className="h-3.5 w-3.5" />
          )}
          <span>{isPending ? "Deleting..." : "Delete"}</span>
        </Button>
      </div>

      {errorMsg && <p className="text-xs text-rose-400">{errorMsg}</p>}
    </div>
  );
}