"use client";

import { Button, Popover, useOverlayState } from "@heroui/react";
import { buttonVariants } from "@heroui/styles";
import {
  ArrowUpRight,
  ChevronDown,
  LayoutDashboard,
  LogOut,
} from "lucide-react";
import Link from "next/link";
import { useLogout } from "@/hooks/useLogout";
import { ProfileSummary } from "./ProfileSummary";

type AccountMenuProps = {
  user: {
    name: string;
    email: string;
    image?: string | null;
    role?: string | null;
  };
};

const rowClass =
  "flex h-10 w-full cursor-pointer items-center gap-3 rounded-2xl px-2 text-sm font-medium transition-colors hover:bg-default focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus disabled:opacity-60";

/** The profile, dashboard and Log out, behind the person's picture, first name and role. */
export function AccountMenu({ user }: AccountMenuProps) {
  const popup = useOverlayState();
  const { logout, isLoggingOut } = useLogout(popup.close);

  return (
    <Popover isOpen={popup.isOpen} onOpenChange={popup.setOpen}>
      <Button
        variant="ghost"
        className="h-10 max-w-48 min-w-0 gap-1.5 rounded-full pr-2 pl-1 font-normal aria-expanded:bg-default md:h-10"
      >
        <span className="sr-only">Account menu: </span>
        <ProfileSummary user={user} />
        <ChevronDown aria-hidden className="text-muted" />
      </Button>
      <Popover.Content placement="bottom end" className="w-72">
        <Popover.Dialog aria-label="Account" className="p-0">
          <div className="flex items-center gap-3 border-b border-border py-3.5 pr-2 pl-4">
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{user.name}</p>
              <p className="truncate text-muted">{user.email}</p>
            </div>
            <Link
              href="/profile"
              aria-label="Your profile"
              onClick={popup.close}
              className={buttonVariants({
                variant: "ghost",
                isIconOnly: true,
                className: "size-10 shrink-0 md:size-10",
              })}
            >
              <ArrowUpRight aria-hidden className="size-5" />
            </Link>
          </div>
          <div className="p-2">
            <Link href="/dashboard" onClick={popup.close} className={rowClass}>
              <LayoutDashboard aria-hidden className="size-4 text-muted" />
              Dashboard
            </Link>
            <button
              type="button"
              disabled={isLoggingOut}
              onClick={logout}
              className={rowClass}
            >
              <LogOut aria-hidden className="size-4 text-muted" />
              Log out
            </button>
          </div>
        </Popover.Dialog>
      </Popover.Content>
    </Popover>
  );
}
