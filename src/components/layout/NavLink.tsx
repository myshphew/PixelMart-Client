"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import type { NavItem } from "@/lib/navigation";

type NavLinkProps = {
  item: NavItem;
  isLarge?: boolean;
  onNavigate?: () => void;
};

function BaseLink({
  item,
  isLarge = false,
  onNavigate,
  isActive = false,
}: NavLinkProps & { isActive?: boolean }) {
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      className={`group relative items-center rounded-sm text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-focus aria-[current=page]:text-foreground ${isLarge ? "flex min-h-12 text-lg font-semibold" : "inline-flex py-2 text-[0.9375rem] font-medium outline-offset-4"}`}
    >
      {item.label}
      {/* The active marker is the logo's single pixel. */}
      <span
        aria-hidden
        className={`absolute hidden size-1.5 rounded-[1px] bg-coral group-aria-[current=page]:block ${isLarge ? "end-1" : "-bottom-0.5 left-0"}`}
      />
    </Link>
  );
}

function ActiveLink(props: NavLinkProps) {
  const pathname = usePathname();
  const { href } = props.item;
  const isActive =
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return <BaseLink {...props} isActive={isActive} />;
}

/** Suspense lets routes with dynamic params prerender the navbar. */
export function NavLink(props: NavLinkProps) {
  return (
    <Suspense fallback={<BaseLink {...props} />}>
      <ActiveLink {...props} />
    </Suspense>
  );
}
