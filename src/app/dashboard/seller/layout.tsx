import type { ReactNode } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

export default function SellerLayout({ children }: { children: ReactNode }) {
  return <DashboardShell role="seller">{children}</DashboardShell>;
}
