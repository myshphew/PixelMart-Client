"use client";

import { authClient } from "@/lib/auth-client";
import { mainNav } from "@/lib/navigation";
import { NavLink } from "./NavLink";

type NavListProps = {
  className: string;
  /** Full-width links for the phone menu. */
  isLarge?: boolean;
  onNavigate?: () => void;
};

/** The main links, without the ones this user's role doesn't need. */
export function NavList({ className, isLarge, onNavigate }: NavListProps) {
  const { data: session } = authClient.useSession();
  const role = session?.user.role;

  return (
    <ul className={className}>
      {mainNav
        .filter(({ hiddenFor }) => !hiddenFor?.some((hidden) => hidden === role))
        .map((item) => (
          <li key={item.href}>
            <NavLink item={item} isLarge={isLarge} onNavigate={onNavigate} />
          </li>
        ))}
    </ul>
  );
}
