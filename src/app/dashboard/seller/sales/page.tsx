import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { SalesTable } from "@/components/seller/SalesTable";

export const metadata: Metadata = { title: "Sales" };

export default function SalesPage() {
  return (
    <DashboardPage
      role="seller"
      title="Sales"
      description="Every product sold in a paid order. PixelMart keeps 10%."
    >
      <SalesTable />
    </DashboardPage>
  );
}
