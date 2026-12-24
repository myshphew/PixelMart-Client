"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import type { NavItem } from "@/lib/navigation";

const looks = {
  plain: {
    link: "inline-flex py-2 text-[0.9375rem] font-medium outline-offset-4",
    marker: "-bottom-0.5 left-0 size-1.5 rounded-[1px]",
  },
  /** As tall as the navbar, so the marker sits on its bottom edge. */
  bar: {
    link: "flex h-full px-3.5 text-[0.9375rem] font-medium -outline-offset-4",
    marker: "inset-x-3.5 -bottom-px h-0.75",
  },
  /** Full width, for the phone menu. */
  menu: {
    link: "flex min-h-12 text-lg font-semibold",
    marker: "end-1 size-1.5 rounded-[1px]",
  },
};

export type NavLook = keyof typeof looks;

type NavLinkProps = {
  item: NavItem;
  look?: NavLook;
  onNavigate?: () => void;
};

function BaseLink({
  item,
  look = "plain",
  onNavigate,
  isActive = false,
}: NavLinkProps & { isActive?: boolean }) {
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      className={`group relative items-center rounded-sm text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-focus aria-[current=page]:text-foreground ${looks[look].link}`}
    >
      {item.label}
      {/* The active marker has the coral of the logo's pixel. */}
      <span
        aria-hidden
        className={`absolute hidden bg-coral group-aria-[current=page]:block ${looks[look].marker}`}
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
