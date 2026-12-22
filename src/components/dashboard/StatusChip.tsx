import { Chip } from "@heroui/react";
import type { AccountStatus, ApplicationStatus } from "@/types/account";
import type { ProductStatus } from "@/types/product";

const styles = {
  pending: { label: "Pending", color: "warning" },
  approved: { label: "Approved", color: "success" },
  rejected: { label: "Rejected", color: "danger" },
  archived: { label: "Archived", color: "default" },
  active: { label: "Active", color: "success" },
  blocked: { label: "Blocked", color: "danger" },
} as const;

/** One colour per status, everywhere. */
export function StatusChip({
  status,
}: {
  status: AccountStatus | ApplicationStatus | ProductStatus;
}) {
  const { label, color } = styles[status];
  return (
    <Chip color={color} variant="soft">
      {label}
    </Chip>
  );
}
