import { Chip } from "@heroui/react";
import type { AccountStatus, ApplicationStatus } from "@/types/account";
import type { OrderStatus, PaymentStatus } from "@/types/order";
import type { ProductStatus } from "@/types/product";
import type { ReviewStatus } from "@/types/review";

const styles = {
  pending: { label: "Pending", color: "warning" },
  approved: { label: "Approved", color: "success" },
  rejected: { label: "Rejected", color: "danger" },
  archived: { label: "Archived", color: "default" },
  active: { label: "Active", color: "success" },
  blocked: { label: "Blocked", color: "danger" },
  paid: { label: "Paid", color: "success" },
  failed: { label: "Failed", color: "danger" },
  completed: { label: "Completed", color: "success" },
  published: { label: "Published", color: "success" },
  removed: { label: "Removed", color: "danger" },
  cancelled: { label: "Cancelled", color: "default" },
} as const;

/** One colour per status, everywhere. */
export function StatusChip({
  status,
}: {
  status:
    | AccountStatus
    | ApplicationStatus
    | ProductStatus
    | PaymentStatus
    | OrderStatus
    | ReviewStatus;
}) {
  const { label, color } = styles[status];
  return (
    <Chip color={color} variant="soft">
      {label}
    </Chip>
  );
}
