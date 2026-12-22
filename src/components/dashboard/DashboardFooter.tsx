"use client";

import { Button } from "@heroui/react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { useLogout } from "@/hooks/useLogout";

/** The two links every role has at the end of the sidebar. */
export function DashboardFooter({ onNavigate }: { onNavigate?: () => void }) {
  const { logout, isLoggingOut } = useLogout(onNavigate);

  return (
    <div className="w-full space-y-2">
      <ButtonLink href="/" variant="ghost" fullWidth onClick={onNavigate}>
        Back to site
      </ButtonLink>
      <Button
        variant="outline"
        fullWidth
        isPending={isLoggingOut}
        onPress={logout}
      >
        Log out
      </Button>
    </div>
  );
}
