import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getSession } from "@/lib/session";

/** Sends each person to the dashboard for their role. */
export default function DashboardPage() {
  return (
    <Suspense>
      <RoleRedirect />
    </Suspense>
  );
}

async function RoleRedirect(): Promise<never> {
  const session = await getSession();
  redirect(session ? `/dashboard/${session.user.role}` : "/login");
}
