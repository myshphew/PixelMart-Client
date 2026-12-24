"use client";

import { authClient } from "@/lib/auth-client";
import { mainNav } from "@/lib/navigation";
import { NavLink, type NavLook } from "./NavLink";

type NavListProps = {
  className: string;
  look?: NavLook;
  onNavigate?: () => void;
};

/** The main links, without the ones this user's role doesn't need. */
export function NavList({ className, look, onNavigate }: NavListProps) {
  const { data: session } = authClient.useSession();
  const role = session?.user.role;
  const links = mainNav.filter(
    ({ hiddenFor }) => !hiddenFor?.some((hidden) => hidden === role),
  );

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
