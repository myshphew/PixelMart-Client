"use client";

import { Button, toast } from "@heroui/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import { useState } from "react";
import { FormMessage } from "@/components/auth/FormMessage";
import { StatusChip } from "@/components/dashboard/StatusChip";
import { api } from "@/lib/api";
import { formatFileSize, formatPrice } from "@/lib/format";
import type { AdminProductRow } from "@/types/product";
import { Dialog } from "@/components/ui/Dialog";
import { ReasonForm } from "./ReasonForm";

type Change =
  | { status: "approved"; submittedAt: string }
  | { status: "archived" }
  | { status: "rejected"; reason: string }
  | "delete";

type ReviewProductDialogProps = {
  product: AdminProductRow;
  onClose: () => void;
};

export function ReviewProductDialog({
  product,
  onClose,
}: ReviewProductDialogProps) {
  const { status } = product;
  const queryClient = useQueryClient();
  const [isDeleting, setIsDeleting] = useState(false);

  const update = useMutation({
    mutationFn: (change: Change) =>
      change === "delete"
        ? api(`/products/${product.id}`, { method: "DELETE" })
        : api(`/products/${product.id}/status`, {
            method: "PATCH",
            body: change,
          }),
    onSuccess: async (_data, change) => {
      const result = change === "delete" ? "deleted" : change.status;
      toast.success(`${product.name} was ${result}`);
      onClose();
      await queryClient.invalidateQueries({ queryKey: ["admin"] });
    },
  });

  const details = [
    ["Seller", product.sellerName],
    ["Category", product.category],
    [
      "Price",
      product.finalPrice < product.regularPrice
        ? `${formatPrice(product.finalPrice)} (was ${formatPrice(product.regularPrice)})`
        : formatPrice(product.finalPrice),
    ],
    [
      "File",
      `${product.fileType.toUpperCase()}, ${formatFileSize(product.fileSize)}`,
    ],
    ["Works with", product.software.join(", ")],
    ["Tags", product.tags.join(", ")],
    ["Sales", String(product.totalSales)],
    ["Summary", product.shortDescription],
    ["Description", product.description],
    ["Reason for rejection", product.rejectionReason],
  ].filter(([, value]) => value);

  return (
    <Dialog title={product.name} onClose={onClose}>
      <StatusChip status={status} />
      <ul className="mt-4 grid grid-cols-2 gap-2">
        {[product.thumbnail, ...product.previewImages].map((src, index) => (
          <li key={`${index}-${src}`} className="first:col-span-2">
            <Image
              src={src}
              alt={`${product.name}, image ${index + 1}`}
              width={800}
              height={600}
              unoptimized
              className="aspect-4/3 w-full rounded-xl bg-default object-cover"
            />
          </li>
        ))}
      </ul>

      <dl className="mt-5 space-y-3">
        {details.map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="break-words whitespace-pre-line">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 space-y-5 border-t border-border pt-5">
        {update.error && <FormMessage message={update.error.message} />}
        {status !== "approved" && (
          <Button
            fullWidth
            isDisabled={update.isPending}
            onPress={() => update.mutate({
                status: "approved",
                submittedAt: product.submittedAt,
              })}
          >
            {status === "archived" ? "Put back on sale" : "Approve"}
          </Button>
        )}
        {status === "approved" && (
          <div>
            <Button
              variant="outline"
              fullWidth
              isDisabled={update.isPending}
              onPress={() => update.mutate({ status: "archived" })}
            >
              Archive
            </Button>
            <p className="mt-2 text-sm text-pretty text-muted">
              Archiving takes it off sale. Buyers keep their download.
            </p>
          </div>
        )}
        {(status === "pending" || status === "approved") && (
          <ReasonForm
            isDisabled={update.isPending}
            onSubmit={(reason) => update.mutate({ status: "rejected", reason })}
          />
        )}
        {product.totalSales === 0 &&
          (isDeleting ? (
            <div
              ref={(node) => node?.scrollIntoView({ block: "nearest" })}
              role="group"
              aria-label="Confirm deletion"
            >
              <p className="mb-3 font-semibold">
                Delete this product for good? This can’t be undone.
              </p>
              {/* At the far end, so a double click on Delete can't confirm. */}
              <div className="flex justify-between gap-2">
                <Button
                  autoFocus
                  variant="outline"
                  onPress={() => setIsDeleting(false)}
                >
                  Keep it
                </Button>
                <Button
                  variant="danger"
                  isDisabled={update.isPending}
                  onPress={() => update.mutate("delete")}
                >
                  Yes, delete
                </Button>
              </div>
            </div>
          ) : (
            <Button
              variant="ghost"
              className="px-3"
              onPress={() => setIsDeleting(true)}
            >
              Delete product
            </Button>
          ))}
      </div>
    </Dialog>
  );
}
