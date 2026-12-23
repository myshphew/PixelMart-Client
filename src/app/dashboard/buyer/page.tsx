import type { Metadata } from "next";
import Link from "next/link";
import { BuyerOverview } from "@/components/buyer/BuyerOverview";
import { DashboardPage } from "@/components/dashboard/DashboardPage";

export const metadata: Metadata = { title: "Your dashboard" };

export default function BuyerOverviewPage() {
  return (
    <DashboardPage role="buyer" title="Overview">
      <BuyerOverview />
      <p className="mt-6 text-muted">
        Do you make digital products?{" "}
        <Link
          href="/become-a-seller"
          className="font-semibold text-foreground underline underline-offset-4"
        >
          Become a seller
        </Link>
      </p>
    </DashboardPage>
  );
}
