"use client";

import { Button, toast } from "@heroui/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { FormMessage } from "@/components/auth/FormMessage";
import { Dialog } from "@/components/ui/Dialog";
import { api } from "@/lib/api";
import type { SellerProductRow } from "@/types/product";

type RemoveProductButtonProps = {
  product: Pick<SellerProductRow, "id" | "name" | "status" | "totalSales">;
  size?: "sm" | "md";
  /** Called before the product's own page would find it missing. */
  onDeleted?: () => void;
};

/** Deletes an unsold product, or takes a sold one off sale. */
export function RemoveProductButton({
  product,
  size = "md",
  onDeleted,
}: RemoveProductButtonProps) {
  const { id, name, status, totalSales } = product;
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const isSold = totalSales > 0;
  const action = isSold ? "Archive" : "Delete";

  const remove = useMutation({
    mutationFn: () =>
      api<{ result: "deleted" | "archived" }>(`/products/${id}`, {
        method: "DELETE",
      }),
    onSuccess: async ({ result }) => {
      setIsOpen(false);
      toast.success(
        result === "archived" && !isSold
          ? `${name} was archived, because someone is buying it`
          : `${name} was ${result}`,
      );
      if (result === "deleted") onDeleted?.();
      await queryClient.invalidateQueries({
        queryKey: ["seller"],
        // The deleted product's page may still be open for a moment.
        predicate: ({ queryKey }) =>
          result === "archived" || !queryKey.includes(id),
      });
    },
  });

  if (isSold && status === "archived") return null;

  return (
    <>
      <Button
        size={size}
        variant="ghost"
        aria-label={`${action} ${name}`}
        onPress={() => setIsOpen(true)}
      >
        {action}
      </Button>
      {isOpen && (
        <Dialog title={`${action} ${name}?`} onClose={() => setIsOpen(false)}>
          <p className="text-pretty">
            {isSold
              ? "It leaves the shop, and buyers keep their download. To sell it again, edit it and send it for review."
              : "The product and its file are deleted for good. This can’t be undone."}
          </p>
          <div className="mt-5 space-y-4">
            <FormMessage message={remove.error?.message} />
            <div className="flex gap-2">
              <Button
                variant={isSold ? "primary" : "danger"}
                isPending={remove.isPending}
                onPress={() => remove.mutate()}
              >
                {isSold ? "Yes, archive" : "Yes, delete"}
              </Button>
              <Button
                autoFocus
                variant="outline"
                onPress={() => setIsOpen(false)}
              >
                Keep it
              </Button>
            </div>
          </div>
        </Dialog>
      )}
    </>
  );
}
