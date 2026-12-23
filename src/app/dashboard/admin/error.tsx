"use client";

import { PageError } from "@/components/ui/PageError";

export default function AdminError({ retry }: { retry: () => void }) {
  return (
    <PageError
      retry={retry}
      home={{ href: "/dashboard/admin", label: "Go to Overview" }}
    />
  );
}
