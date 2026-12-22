"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { dashboardNav } from "@/lib/navigation";
import type { Role } from "@/lib/roles";

type DashboardNavProps = { role: Role; onNavigate?: () => void };

export function DashboardNav({ role, onNavigate }: DashboardNavProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Dashboard">
      <ul className="space-y-1">
        {dashboardNav[role].map(({ label, href }) => (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={pathname === href ? "page" : undefined}
              className="flex h-11 items-center rounded-xl px-4 font-medium text-muted transition-colors hover:bg-default hover:text-foreground focus-visible:outline-2 focus-visible:outline-focus aria-[current=page]:bg-default aria-[current=page]:font-semibold aria-[current=page]:text-foreground"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
