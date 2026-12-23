"use client";

import { Button, Label, ListBox, Select, Skeleton, toast } from "@heroui/react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FormMessage } from "@/components/auth/FormMessage";
import { StatusChip } from "@/components/dashboard/StatusChip";
import { api } from "@/lib/api";
import { formatLocalDate } from "@/lib/format";
import { authClient } from "@/lib/auth-client";
import { roleLabels, ROLES, type Role } from "@/lib/roles";
import type { UserDetails, UserRow } from "@/types/account";
import { Dialog } from "@/components/ui/Dialog";
import { Facts } from "./DetailsDialog";

type ManageUserDialogProps = { user: UserRow; onClose: () => void };
type Change = { role: Role } | { status: UserRow["status"] };

export function ManageUserDialog({ user, onClose }: ManageUserDialogProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: session } = authClient.useSession();
  const [role, setRole] = useState(user.role);
  const isBlocked = user.status === "blocked";
  const isSelf = session?.user.id === user.id;

  const update = useMutation({
    mutationFn: (change: Change) =>
      api<UserRow>(`/users/${user.id}/${"role" in change ? "role" : "status"}`, {
        method: "PATCH",
        body: change,
      }),
    onSuccess: async (updated) => {
      toast.success(
        updated.role === user.role
          ? `${user.name} is now ${updated.status}`
          : `${user.name}’s role is now ${roleLabels[updated.role]}`,
      );
      onClose();
      await queryClient.invalidateQueries({ queryKey: ["admin"] });
      if (isSelf) router.refresh();
    },
  });

  return (
    <Dialog title={user.name} onClose={onClose}>
      <Details user={user} />
      <div className="mt-6 space-y-6 border-t border-border pt-5">
        {update.error && <FormMessage message={update.error.message} />}
        {isSelf && (
          <p className="text-sm font-semibold">
            This is your own account. You can lose access to this page.
          </p>
        )}

        <div className="flex items-end gap-3">
          <Select
            value={role}
            onChange={(key) => setRole(key as Role)}
            className="flex-1"
          >
            <Label className="font-semibold">Role</Label>
            <Select.Trigger className="min-h-11 items-center rounded-xl border border-foreground/25">
              <Select.Value />
              <Select.Indicator />
            </Select.Trigger>
            <Select.Popover>
              <ListBox>
                {ROLES.map((option) => (
                  <ListBox.Item
                    key={option}
                    id={option}
                    textValue={roleLabels[option]}
                  >
                    {roleLabels[option]}
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                ))}
              </ListBox>
            </Select.Popover>
          </Select>
          <Button
            className="h-11 md:h-11"
            isDisabled={role === user.role || update.isPending}
            onPress={() => update.mutate({ role })}
          >
            Save role
          </Button>
        </div>

        <div className="border-t border-border pt-5">
          <p className="mb-3 text-sm text-pretty text-muted">
            {isBlocked
              ? "Unblocking lets this person log in again."
              : "Blocking signs this person out everywhere and stops them from logging in."}
            {user.role === "seller" &&
              (isBlocked
                ? " Their approved products go back on sale."
                : " Their products leave the shop. Buyers keep their downloads.")}
          </p>
          <Button
            variant={isBlocked ? "outline" : "danger"}
            isDisabled={update.isPending}
            onPress={() =>
              update.mutate({ status: isBlocked ? "active" : "blocked" })
            }
          >
            {isBlocked ? "Unblock user" : "Block user"}
          </Button>
        </div>
      </div>
    </Dialog>
  );
}

function Details({ user }: { user: UserRow }) {
  const { data, error } = useQuery({
    queryKey: ["admin", "user", user.id],
    queryFn: () => api<UserDetails>(`/users/${user.id}`),
  });

  if (error) return <FormMessage message={error.message} />;
  if (!data) return <Skeleton className="h-56 rounded-xl" />;
  return (
    <Facts
      facts={[
        ["Email", data.email],
        ["Phone", data.phone],
        ["Store", data.storeName],
        ["Bio", data.bio],
        ["Registered", formatLocalDate(data.createdAt)],
        ["Seller application", data.applicationStatus && <StatusChip status={data.applicationStatus} />],
        ["Purchases", String(data.purchases)],
        ["Reviews", String(data.reviews)],
        ["Products", data.role === "seller" && String(data.products)],
      ]}
    />
  );
}
