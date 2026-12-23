"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Button, toast } from "@heroui/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { FormMessage } from "@/components/auth/FormMessage";
import { Dialog } from "@/components/ui/Dialog";
import { FormField } from "@/components/ui/FormField";
import { api } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import { getPayoutSchema, type PayoutValues } from "@/lib/payout-schema";
import { toCents, toDollars } from "@/lib/product-schema";
import type { SellerBalanceRow } from "@/types/payout";
import { Facts } from "./DetailsDialog";

type PayoutDialogProps = { seller: SellerBalanceRow; onClose: () => void };

/** Records money that was already sent. It doesn't send any. */
export function PayoutDialog({ seller, onClose }: PayoutDialogProps) {
  const queryClient = useQueryClient();
  const { control, handleSubmit } = useForm<PayoutValues>({
    resolver: zodResolver(getPayoutSchema(seller.available)),
    defaultValues: { amount: toDollars(seller.available), reference: "" },
  });
  const record = useMutation({
    mutationFn: ({ amount, reference }: PayoutValues) =>
      api("/payouts", {
        method: "POST",
        body: { sellerId: seller.sellerId, amount: toCents(amount), reference },
      }),
    onSuccess: async () => {
      toast.success("The payout was recorded");
      onClose();
      await queryClient.invalidateQueries({ queryKey: ["admin"] });
    },
  });

  return (
    <Dialog title={`Pay ${seller.name}`} onClose={onClose}>
      <Facts
        facts={[
          ["Ready to pay", formatPrice(seller.available)],
          ["Email", seller.email],
          ["Phone", seller.phone],
        ]}
      />
      <p className="mt-5 text-sm text-pretty text-muted">
        Send the money first, for example by bank transfer. Then record it here,
        so the seller sees it. PixelMart doesn’t send money itself, and a
        recorded payout can’t be undone.
      </p>
      <form
        noValidate
        onSubmit={handleSubmit((values) => record.mutate(values))}
        className="mt-5 space-y-4"
      >
        <FormMessage message={record.error?.message} />
        <FormField
          control={control}
          name="amount"
          label="Amount sent (USD)"
          inputMode="decimal"
        />
        <FormField
          control={control}
          name="reference"
          label="Transfer reference"
          placeholder="The ID from your bank"
        />
        <Button type="submit" fullWidth isPending={record.isPending}>
          Record payout
        </Button>
      </form>
    </Dialog>
  );
}
