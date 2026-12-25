import { Skeleton } from "@heroui/react";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { requireRole } from "@/lib/require-role";
import type { Role } from "@/lib/roles";
import { cardCornerClass } from "./styles";

type DashboardPageProps = {
  role: Role;
  title: string;
  description?: string;
  /** The list this page belongs to. */
  back?: { href: string; label: string };
  children: ReactNode;
};

/** A dashboard page's title, and content only the right role can load. */
export function DashboardPage({
  role,
  title,
  description,
  back,
  children,
}: DashboardPageProps) {
  return (
    <>
      {back && (
        <Link
          href={back.href}
          className="-mt-2.5 mb-2 inline-flex h-10 items-center gap-2 rounded-lg text-sm font-medium text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-focus"
        >
          <ArrowLeft aria-hidden className="size-4.5" />
          {back.label}
        </Link>
      )}
      <h1 className="text-3xl font-bold tracking-title text-balance">
        {title}
      </h1>
      {description && (
        <p className="mt-2 text-pretty text-muted">{description}</p>
      )}
      <div className="mt-8">
        <Suspense fallback={<Skeleton className={`h-80 ${cardCornerClass}`} />}>
          <RoleGate role={role}>{children}</RoleGate>
        </Suspense>
      </div>
    </>
  );
}

async function RoleGate({
  role,
  children,
}: Pick<DashboardPageProps, "role" | "children">) {
  await requireRole(role);
  return children;
}
