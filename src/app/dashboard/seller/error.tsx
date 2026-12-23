"use client";

import { PageError } from "@/components/ui/PageError";

export default function SellerError({ retry }: { retry: () => void }) {
  return (
    <PageError
      retry={retry}
      home={{ href: "/dashboard/seller", label: "Go to Overview" }}
    />
  );
}
