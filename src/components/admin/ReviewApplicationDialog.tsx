"use client";

import { Button, toast } from "@heroui/react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FormMessage } from "@/components/auth/FormMessage";
import { api } from "@/lib/api";
import type { ApplicationRow } from "@/types/account";
import type { Category } from "@/types/product";
import { Dialog } from "@/components/ui/Dialog";
import { ReasonForm } from "./ReasonForm";

type Review = { status: "approved" } | { status: "rejected"; reason: string };
type ReviewDialogProps = { row: ApplicationRow; onClose: () => void };

export function ReviewApplicationDialog({ row, onClose }: ReviewDialogProps) {
  const { application } = row;
  const queryClient = useQueryClient();
  const review = useMutation({
    mutationFn: (body: Review) =>
      api(`/seller-applications/${row.userId}`, { method: "PATCH", body }),
    onSuccess: async (_data, { status }) => {
      toast.success(
        status === "approved"
          ? `${row.name} is now a seller`
          : `${application.storeName} was rejected`,
      );
      onClose();
      await queryClient.invalidateQueries({ queryKey: ["admin"] });
    },
  });

  // The application only stores the category's slug.
  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: () => api<Category[]>("/categories"),
    staleTime: Infinity,
  });
  const category = categories?.find(({ slug }) => slug === application.category);

  const details = [
    ["Applicant", `${row.name}, ${row.email}`],
    ["Phone", application.phone],
    ["Category", category?.name ?? application.category],
    ["About the store", application.storeDescription],
  ];

  return (
    <Dialog title={application.storeName} onClose={onClose}>
      <dl className="space-y-3">
        {details.map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="break-words whitespace-pre-line">{value}</dd>
          </div>
        ))}
        {application.portfolioUrl && (
          <div>
            <dt className="text-sm text-muted">Portfolio</dt>
            <dd>
              <a
                href={application.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="font-semibold break-all underline underline-offset-4"
              >
                {application.portfolioUrl}
              </a>
            </dd>
          </div>
        )}
        {application.rejectionReason && (
          <div>
            <dt className="text-sm text-muted">Reason for rejection</dt>
            <dd className="break-words">{application.rejectionReason}</dd>
          </div>
        )}
      </dl>

      {application.status === "pending" && (
        <div className="mt-6 space-y-6 border-t border-border pt-5">
          {review.error && <FormMessage message={review.error.message} />}
          <Button
            fullWidth
            isDisabled={review.isPending}
            onPress={() => review.mutate({ status: "approved" })}
          >
            Approve and make seller
          </Button>
          <ReasonForm
            isDisabled={review.isPending}
            onSubmit={(reason) => review.mutate({ status: "rejected", reason })}
          />
        </div>
      )}
    </Dialog>
  );
}
