"use client";

import { Button, toast } from "@heroui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { authClient } from "@/lib/auth-client";

type AccountActionsProps = {
  /** Full-width buttons, for the mobile menu. */
  isStacked?: boolean;
  onNavigate?: () => void;
};

/** Login and Register for guests, Logout for everyone else. */
export function AccountActions({
  isStacked = false,
  onNavigate,
}: AccountActionsProps) {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const layout = isStacked ? ({ size: "lg", fullWidth: true } as const) : {};

  async function handleLogout() {
    setIsLoggingOut(true);
    const { error } = await authClient.signOut();
    setIsLoggingOut(false);
    if (error) {
      toast.danger("We couldn’t log you out. Please try again.");
      return;
    }
    onNavigate?.();
    router.push("/");
    router.refresh();
  }

  if (session) {
    return (
      <>
        <span className="max-w-40 truncate px-2 text-sm font-semibold">
          {session.user.name}
        </span>
        <Button
          {...layout}
          variant="outline"
          isPending={isLoggingOut}
          onPress={handleLogout}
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
