import type { ReactNode } from "react";
import { NavList } from "@/components/layout/NavList";
import { Logo } from "@/components/ui/Logo";
import { roleLabels, type Role } from "@/lib/roles";
import { DashboardFooter } from "./DashboardFooter";
import { DashboardMenu } from "./DashboardMenu";
import { DashboardNav } from "./DashboardNav";
import { DashboardProfile } from "./DashboardProfile";

type DashboardShellProps = { role: Role; children: ReactNode };

export function DashboardShell({ role, children }: DashboardShellProps) {
  return (
    <div className="flex flex-1 flex-col lg:flex-row">
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-border bg-surface px-4 py-5 lg:flex">
        <div className="px-3">
          <Logo />
          <p className="mt-6 mb-3 px-1 text-sm text-muted">
            {roleLabels[role]} dashboard
          </p>
        </div>
        <div className="flex-1 overflow-y-auto">
          <DashboardNav role={role} />
        </div>
        <DashboardFooter />
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 flex h-18 items-center justify-between gap-4 border-b border-border bg-background px-5 sm:px-8">
          <div className="lg:hidden">
            <Logo />
          </div>
          <nav aria-label="Main" className="hidden lg:block">
            <NavList className="flex items-center gap-8" />
          </nav>
          <div className="flex items-center gap-2">
            <DashboardProfile role={role} />
            <DashboardMenu role={role} />
          </div>
        </header>
        <main id="main" className="flex-1 px-5 py-8 sm:px-8 lg:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
