"use client";

import { Button } from "@heroui/react";
import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { useLogout } from "@/hooks/useLogout";
import { authClient } from "@/lib/auth-client";
import { AccountMenu } from "./AccountMenu";

type AccountActionsProps = {
  /** Full-width buttons, for the mobile menu. */
  isStacked?: boolean;
  onNavigate?: () => void;
};

/** Login and Register for guests, the profile and Log out for everyone else. */
export function AccountActions({
  isStacked = false,
  onNavigate,
}: AccountActionsProps) {
  const { data: session, isPending } = authClient.useSession();
  const { logout, isLoggingOut } = useLogout(onNavigate);
  const layout = isStacked ? ({ size: "lg", fullWidth: true } as const) : {};

  if (session && !isStacked) return <AccountMenu user={session.user} />;

  if (session) {
    return (
      <>
        <Link
          href="/profile"
          onClick={onNavigate}
          className="flex w-full items-center gap-3 rounded-xl p-2 transition-colors hover:bg-default focus-visible:outline-2 focus-visible:outline-focus"
        >
          <Avatar name={session.user.name} photo={session.user.image} />
          <span className="min-w-0 text-sm leading-tight">
            <span className="block truncate font-semibold">
              {session.user.name}
            </span>
            <span className="text-muted">Your profile</span>
          </span>
        </Link>
        <ButtonLink {...layout} href="/dashboard" onClick={onNavigate}>
          Dashboard
        </ButtonLink>
        <Button
          {...layout}
          variant="outline"
          isPending={isLoggingOut}
          onPress={logout}
        >
          Log out
        </Button>
      </>
    );
  }

  // Hidden until we know, so signed-in people don't see "Login" flash by.
  const visibility = isPending ? "invisible" : "";

  return (
    <>
      <ButtonLink
        {...layout}
        href="/login"
        variant={isStacked ? "outline" : "ghost"}
        onClick={onNavigate}
        className={visibility}
      >
        Login
      </ButtonLink>
      <ButtonLink
        {...layout}
        href="/register"
        onClick={onNavigate}
        className={visibility}
      >
        Register
      </ButtonLink>
    </>
  );
}
