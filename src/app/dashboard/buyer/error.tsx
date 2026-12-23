"use client";

import { PageError } from "@/components/ui/PageError";

export default function BuyerError({ retry }: { retry: () => void }) {
  return (
    <PageError
      retry={retry}
      home={{ href: "/dashboard/buyer", label: "Go to Overview" }}
    />
  );
}
