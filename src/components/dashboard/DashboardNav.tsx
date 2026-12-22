"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { dashboardNav } from "@/lib/navigation";
import type { Role } from "@/lib/roles";

/**
 * The link for this page or, except for the overview, for a page above it. The
 * longest one wins, so "Add Product" doesn't also mark "My Products".
 */
function findCurrent(pathname: string, role: Role) {
  return dashboardNav[role]
    .map(({ href }) => href)
    .filter(
      (href) =>
        pathname === href ||
        (href !== `/dashboard/${role}` && pathname.startsWith(`${href}/`)),
    )
    .sort((a, b) => b.length - a.length)[0];
}

type DashboardNavProps = { role: Role; onNavigate?: () => void };

export function DashboardNav(props: DashboardNavProps) {
  return (
    <nav aria-label="Dashboard">
      {/* Pages with an ID in their path only know it once someone visits. */}
      <Suspense fallback={<NavItems {...props} pathname="" />}>
        <CurrentNavItems {...props} />
      </Suspense>
    </nav>
  );
}

function CurrentNavItems(props: DashboardNavProps) {
  return <NavItems {...props} pathname={usePathname()} />;
}

function NavItems({
  role,
  onNavigate,
  pathname,
}: DashboardNavProps & { pathname: string }) {
  const current = findCurrent(pathname, role);

  return (
    <ul className="space-y-1">
      {dashboardNav[role].map(({ label, href }) => (
        <li key={href}>
          <Link
            href={href}
            onClick={onNavigate}
            aria-current={href === current ? "page" : undefined}
            className="flex h-11 items-center rounded-xl px-4 font-medium text-muted transition-colors hover:bg-default hover:text-foreground focus-visible:outline-2 focus-visible:outline-focus aria-[current=page]:bg-default aria-[current=page]:font-semibold aria-[current=page]:text-foreground"
          >
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
