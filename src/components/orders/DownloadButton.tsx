"use client";

import { Button, toast } from "@heroui/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Download } from "lucide-react";
import type { ComponentProps } from "react";
import { api } from "@/lib/api";

type DownloadButtonProps = {
  orderId: string;
  productId: string;
  productName: string;
} & Pick<ComponentProps<typeof Button>, "size" | "fullWidth" | "className">;

/** Asks for a new link each time, as links stop working after a minute. */
export function DownloadButton({
  orderId,
  productId,
  productName,
  ...buttonProps
}: DownloadButtonProps) {
  const queryClient = useQueryClient();
  const download = useMutation({
    mutationFn: () =>
      api<{ url: string }>(
        `/orders/me/${orderId}/items/${productId}/download`,
        { method: "POST" },
      ),
    // The link is sent as a file, so this page stays open.
    onSuccess: ({ url }) => {
      window.location.assign(url);
      return queryClient.invalidateQueries({ queryKey: ["buyer", "stats"] });
    },
    onError: (error) => toast.danger(error.message),
  });

  return (
    <Button
      {...buttonProps}
      aria-label={`Download ${productName}`}
      isPending={download.isPending}
      onPress={() => download.mutate()}
    >
      <Download aria-hidden />
      Download
    </Button>
  );
}
