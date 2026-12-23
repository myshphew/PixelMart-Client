"use client";

import { Skeleton } from "@heroui/react";
import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { authClient } from "@/lib/auth-client";
import { roleLabels, type Role } from "@/lib/roles";

/** Who is signed in, linked to their profile page. */
export function DashboardProfile({ role }: { role: Role }) {
  const { data: session } = authClient.useSession();
  if (!session) return <Skeleton className="h-11 w-11 rounded-xl sm:w-36" />;

  const { name, image } = session.user;
  return (
    <Link
      href={`/dashboard/${role}/profile`}
      className="flex min-h-11 items-center gap-3 rounded-xl px-1 transition-colors hover:bg-default focus-visible:outline-2 focus-visible:outline-focus sm:pr-3"
    >
      <Avatar name={name} photo={image} />
      <span className="sr-only">Your profile: </span>
      <span className="max-w-40 text-sm leading-tight max-sm:sr-only">
        <span className="block truncate font-semibold">{name}</span>
        <span className="text-muted">{roleLabels[role]}</span>
      </span>
    </Link>
  );
}
