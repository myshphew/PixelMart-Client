"use client";

import { Button, Label, ListBox, Select, Skeleton, toast } from "@heroui/react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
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

/** On phones, as wide and as tall as the Role box. */
const actionClass = "max-sm:h-11 max-sm:w-full";
/** On phones, the two answers share the row equally. */
const answerClass = "max-sm:h-11 max-sm:flex-1 max-sm:px-2";

const aRole: Record<Role, string> = {
  buyer: "a buyer",
  seller: "a seller",
  admin: "an admin",
};

export function ManageUserDialog({ user, onClose }: ManageUserDialogProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: session } = authClient.useSession();
  const [role, setRole] = useState(user.role);
  /** The change they still have to confirm. */
  const [asking, setAsking] = useState<"role" | "block">();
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

        <div className="space-y-3">
          <Select
            value={role}
            onChange={(key) => {
              setRole(key as Role);
              setAsking(undefined);
            }}
            fullWidth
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
          {asking === "role" ? (
            <Confirm
              label="Confirm the new role"
              question={`Make ${user.name} ${aRole[role]}?${user.role === "seller" ? " Their products leave the shop." : ""}`}
              answer="Yes, change it"
              isPending={update.isPending}
              onYes={() => update.mutate({ role })}
              onNo={() => setAsking(undefined)}
            />
          ) : (
            <Button
              className={actionClass}
              isDisabled={role === user.role || update.isPending}
              onPress={() => setAsking("role")}
            >
              Save role
            </Button>
          )}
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
          {asking === "block" ? (
            <Confirm
              isDanger
              label="Confirm the block"
              question={`Block ${user.name}?`}
              answer="Yes, block"
              isPending={update.isPending}
              onYes={() => update.mutate({ status: "blocked" })}
              onNo={() => setAsking(undefined)}
            />
          ) : (
            <Button
              className={actionClass}
              variant={isBlocked ? "outline" : "danger"}
              isDisabled={update.isPending}
              onPress={() =>
                isBlocked
                  ? update.mutate({ status: "active" })
                  : setAsking("block")
              }
            >
              {isBlocked ? "Unblock user" : "Block user"}
            </Button>
          )}
        </div>
      </div>
    </Dialog>
  );
}

type ConfirmProps = {
  label: string;
  question: string;
  answer: string;
  isDanger?: boolean;
  isPending: boolean;
  onYes: () => void;
  onNo: () => void;
};

/** Takes the place of the button that asked for the change. */
function Confirm({
  label,
  question,
  answer,
  isDanger = false,
  isPending,
  onYes,
  onNo,
}: ConfirmProps) {
  // On phones, Yes sits where the button before was. It waits half a second, so
  // the second tap of a double tap can't confirm.
  const isReady = useRef(false);
  useEffect(() => {
    const timer = setTimeout(() => {
      isReady.current = true;
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      ref={(node) => node?.scrollIntoView({ block: "nearest" })}
      role="group"
      aria-label={label}
    >
      <p className="mb-3 font-semibold text-pretty wrap-anywhere">{question}</p>
      {/* At the far end, a double click on the button before can't confirm. */}
      <div className="flex justify-between gap-2">
        <Button
          autoFocus
          variant="outline"
          className={answerClass}
          onPress={onNo}
        >
          Cancel
        </Button>
        <Button
          variant={isDanger ? "danger" : "primary"}
          className={answerClass}
          isDisabled={isPending}
          onPress={() => isReady.current && onYes()}
        >
          {answer}
        </Button>
      </div>
    </div>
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
        ["Status", <StatusChip key="status" status={data.status} />],
        ["Email", data.email],
        ["Phone", data.phone],
        ["Store", data.storeName],
        ["Bio", data.bio],
        ["Registered", formatLocalDate(data.createdAt)],
        [
          "Seller application",
          data.applicationStatus && (
            <StatusChip key="application" status={data.applicationStatus} />
          ),
        ],
        ["Purchases", String(data.purchases)],
        ["Reviews", String(data.reviews)],
        ["Products", data.role === "seller" && String(data.products)],
      ]}
    />
  );
}
