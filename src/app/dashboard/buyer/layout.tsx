import type { ReactNode } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

export default function BuyerLayout({ children }: { children: ReactNode }) {
  return <DashboardShell role="buyer">{children}</DashboardShell>;
}
