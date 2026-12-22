"use client";

import { Button, Skeleton } from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import { StatusChip } from "@/components/dashboard/StatusChip";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { formatLocalDate } from "@/lib/format";
import type { SellerApplication } from "@/types/account";
import type { Category } from "@/types/product";
import { applicationKey } from "./application-key";
import { SellerApplicationForm } from "./SellerApplicationForm";

/** What a buyer sees: the form, or how their application is going. */
export function SellerApplicationPanel({
  categories,
}: {
  categories: Category[];
}) {
  const { data: session } = authClient.useSession();
  const { data, error, isPending, refetch } = useQuery({
    queryKey: applicationKey,
    queryFn: () => api<SellerApplication | null>("/seller-applications/me"),
  });

  if (isPending) return <Skeleton className="h-96 rounded-xl" />;
  if (error) {
    return (
      <div className="space-y-4">
        <p>{error.message}</p>
        <Button onPress={() => refetch()}>Try again</Button>
      </div>
    );
  }

  if (data?.status === "pending") {
    return (
      <div className="space-y-3">
        <StatusChip status="pending" />
        <p className="text-lg font-semibold">{data.storeName}</p>
        <p className="text-pretty text-muted">
          You applied on {formatLocalDate(data.submittedAt)}. We’ll show the result
          here once it has been reviewed.
        </p>
      </div>
    );
  }

  // Approved while this page was open. An admin can also make a seller a buyer
  // again; they keep the old approval but see the form.
  if (session?.user.role === "seller") {
    return (
      <div className="space-y-4">
        <StatusChip status="approved" />
        <p>Your store is open.</p>
        <ButtonLink href="/dashboard">Go to your dashboard</ButtonLink>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {data?.status === "rejected" && (
        <div className="space-y-3">
          <StatusChip status="rejected" />
          <p className="break-words">{data.rejectionReason}</p>
          <p className="text-muted">You can change your details and apply again.</p>
        </div>
      )}
      <SellerApplicationForm categories={categories} previous={data} />
    </div>
  );
}
