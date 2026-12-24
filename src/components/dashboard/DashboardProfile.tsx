"use client";

import { Skeleton } from "@heroui/react";
import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { authClient } from "@/lib/auth-client";
import { roleLabels, type Role } from "@/lib/roles";

type DashboardProfileProps = { role: Role; onNavigate?: () => void };

/** Who is signed in, linked to their profile page. */
export function DashboardProfile({ role, onNavigate }: DashboardProfileProps) {
  const { data: session } = authClient.useSession();
  if (!session) return <Skeleton className="h-13 flex-1 rounded-xl" />;

  const { name, image } = session.user;
  return (
    <Link
      href={`/dashboard/${role}/profile`}
      onClick={onNavigate}
      className="flex h-13 min-w-0 flex-1 items-center gap-3 rounded-xl ps-3 pe-2 transition-colors hover:bg-default focus-visible:outline-2 focus-visible:outline-focus"
    >
      <Avatar name={name} photo={image} />
      <span className="sr-only">Your profile: </span>
      <span className="min-w-0 text-sm leading-tight">
        <span className="block truncate font-semibold">{name}</span>
        <span className="text-muted">{roleLabels[role]}</span>
      </span>
    </Link>
  );
}
