"use client";

import { Dropdown, Label } from "@heroui/react";
import { ChevronDown, CircleUser, LogOut } from "lucide-react";
import Link from "next/link";
import type { ComponentProps } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { useLogout } from "@/hooks/useLogout";

type AccountMenuProps = {
  user: { name: string; email: string; image?: string | null };
};

/** The profile and Log out, behind the person's picture. */
export function AccountMenu({ user }: AccountMenuProps) {
  const { logout, isLoggingOut } = useLogout();

  return (
    <Dropdown>
      <Dropdown.Trigger
        aria-label={`Account menu, ${user.name}`}
        isPending={isLoggingOut}
        className="flex h-11 cursor-pointer items-center gap-1.5 rounded-full pr-2 pl-1 transition-colors hover:bg-default focus-visible:outline-2 focus-visible:outline-focus aria-expanded:bg-default data-pending:opacity-60"
      >
        <Avatar name={user.name} photo={user.image} />
        <ChevronDown aria-hidden className="size-4 text-muted" />
      </Dropdown.Trigger>
      <Dropdown.Popover placement="bottom end" className="w-64">
        <div className="border-b border-border px-4 pt-4 pb-3">
          <p className="truncate font-semibold">{user.name}</p>
          <p className="truncate text-sm text-muted">{user.email}</p>
        </div>
        <Dropdown.Menu
          aria-label="Account"
          onAction={(key) => {
            if (key === "logout") logout();
          }}
        >
          <Dropdown.Item
            id="profile"
            textValue="Your profile"
            href="/profile"
            // A Next.js link, so the page changes without a full reload.
            render={(props) =>
              "href" in props && props.href ? (
                <Link {...props} href={props.href} />
              ) : (
                <div {...(props as ComponentProps<"div">)} />
              )
            }
          >
            <CircleUser aria-hidden className="size-4 text-muted" />
            <Label>Your profile</Label>
          </Dropdown.Item>
          <Dropdown.Item id="logout" textValue="Log out">
            <LogOut aria-hidden className="size-4 text-muted" />
            <Label>Log out</Label>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
}
