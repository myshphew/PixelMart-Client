"use client";

import { Button } from "@heroui/react";
import { ArrowLeft, LogOut } from "lucide-react";
import Link from "next/link";
import { useLogout } from "@/hooks/useLogout";
import type { Role } from "@/lib/roles";
import { navItemClass } from "./DashboardNav";
import { DashboardProfile } from "./DashboardProfile";

type DashboardFooterProps = { role: Role; onNavigate?: () => void };

/** The end of the sidebar: back to the site, then who is signed in and Log out. */
export function DashboardFooter({ role, onNavigate }: DashboardFooterProps) {
  const { logout, isLoggingOut } = useLogout(onNavigate);

  return (
    <div className="w-full">
      <Link href="/" onClick={onNavigate} className={navItemClass}>
        <ArrowLeft aria-hidden className="size-4.5 shrink-0" />
        Back to site
      </Link>
      <div className="mt-3 flex items-center gap-1 border-t border-border pt-3">
        <DashboardProfile role={role} onNavigate={onNavigate} />
        <Button
          isIconOnly
          variant="ghost"
          aria-label="Log out"
          isPending={isLoggingOut}
          onPress={logout}
          className="size-11 shrink-0 text-muted hover:text-foreground md:size-11"
        >
          <LogOut aria-hidden className="size-4.5" />
        </Button>
      </div>
    </div>
  );
}
