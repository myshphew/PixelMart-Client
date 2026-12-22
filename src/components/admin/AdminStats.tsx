"use client";

import { Skeleton } from "@heroui/react";
import { useQueries } from "@tanstack/react-query";
import Link from "next/link";
import { api } from "@/lib/api";
import type { Page } from "@/types/account";

const stats = [
  { label: "Users", path: "/users", href: "/dashboard/admin/users" },
  { label: "Buyers", path: "/users?role=buyer", href: "/dashboard/admin/users" },
  { label: "Sellers", path: "/users?role=seller", href: "/dashboard/admin/users" },
  {
    label: "Applications to review",
    path: "/seller-applications?status=pending",
    href: "/dashboard/admin/sellers",
  },
];

/** TODO: use GET /stats/admin once it exists, with orders and revenue. */
export function AdminStats() {
  const results = useQueries({
    queries: stats.map(({ path }) => ({
      queryKey: ["admin", "count", path],
      queryFn: () =>
        api<Page<unknown>>(`${path}${path.includes("?") ? "&" : "?"}limit=1`),
    })),
  });

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map(({ label, href }, index) => {
        const { data, isError } = results[index];
        return (
          <li key={label}>
            <Link
              href={href}
              className="block rounded-xl border border-border bg-surface p-5 transition-colors hover:border-foreground/40 focus-visible:outline-2 focus-visible:outline-focus"
            >
              <span className="text-sm text-muted">{label}</span>
              <span className="mt-2 block text-3xl font-bold">
                {data ? (
                  data.total
                ) : isError ? (
                  <span className="text-base font-medium">Couldn’t load</span>
                ) : (
                  <Skeleton className="h-9 w-12 rounded-lg" />
                )}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
