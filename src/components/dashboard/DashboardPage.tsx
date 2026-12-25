import { Skeleton } from "@heroui/react";
import { Suspense, type ReactNode } from "react";
import { requireRole } from "@/lib/require-role";
import type { Role } from "@/lib/roles";
import { cardCornerClass } from "./styles";

type DashboardPageProps = {
  role: Role;
  title: string;
  description?: string;
  children: ReactNode;
};

/** A dashboard page's title, and content only the right role can load. */
export function DashboardPage({
  role,
  title,
  description,
  children,
}: DashboardPageProps) {
  return (
    <>
      <h1 className="text-3xl font-bold tracking-[-0.025em] text-balance">
        {title}
      </h1>
      {description && <p className="mt-2 text-pretty text-muted">{description}</p>}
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
