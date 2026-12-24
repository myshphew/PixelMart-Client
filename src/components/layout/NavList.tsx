"use client";

import { authClient } from "@/lib/auth-client";
import { mainNav, type NavItem } from "@/lib/navigation";
import { NavLink, type NavLook } from "./NavLink";

const dashboardLink: NavItem = { label: "Dashboard", href: "/dashboard" };

type NavListProps = {
  className: string;
  look?: NavLook;
  /** Adds the dashboard for signed-in people. */
  hasDashboard?: boolean;
  onNavigate?: () => void;
};

/** The main links, without the ones this user's role doesn't need. */
export function NavList({
  className,
  look,
  hasDashboard = false,
  onNavigate,
}: NavListProps) {
  const { data: session } = authClient.useSession();
  const role = session?.user.role;
  const links = mainNav.filter(
    ({ hiddenFor }) => !hiddenFor?.some((hidden) => hidden === role),
  );
  if (hasDashboard && session) links.push(dashboardLink);

  return (
    <ul className={className}>
      {links.map((item) => (
        <li key={item.href}>
          <NavLink item={item} look={look} onNavigate={onNavigate} />
        </li>
      ))}
    </ul>
  );
}
