import type { ReactNode } from "react";
import { SkipLink } from "@/components/layout/SkipLink";
import { Logo } from "@/components/ui/Logo";
import { roleLabels, type Role } from "@/lib/roles";
import { DashboardFooter } from "./DashboardFooter";
import { DashboardMenu } from "./DashboardMenu";
import { DashboardNav } from "./DashboardNav";

type DashboardShellProps = { role: Role; children: ReactNode };

export function DashboardShell({ role, children }: DashboardShellProps) {
  return (
    <div className="flex flex-1 flex-col lg:flex-row">
      <SkipLink />
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-border bg-surface px-4 pt-5 pb-3 lg:flex">
        <div className="px-3">
          <Logo />
          <p className="mt-6 mb-3 text-sm text-muted">
            {roleLabels[role]} dashboard
          </p>
        </div>
        <div className="flex-1 overflow-y-auto">
          <DashboardNav role={role} />
        </div>
        <DashboardFooter role={role} />
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Small screens only, where the sidebar is a drawer. */}
        <header className="sticky top-0 z-40 flex h-18 items-center justify-between gap-4 border-b border-border bg-background px-5 sm:px-8 lg:hidden">
          <Logo />
          <DashboardMenu role={role} />
        </header>
        <main id="main" className="flex-1 px-5 py-8 sm:px-8 lg:py-10">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
