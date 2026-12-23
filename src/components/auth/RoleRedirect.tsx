import { redirect } from "next/navigation";
import { Suspense } from "react";
import type { Role } from "@/lib/roles";
import { getSession } from "@/lib/session";

type RoleRedirectProps = {
  /** This page's own path. Login sends guests back to it. */
  from: string;
  to: Record<Role, string>;
};

/** A page that only sends each person to the right page for their role. */
export function RoleRedirect(props: RoleRedirectProps) {
  return (
    <Suspense>
      <Redirect {...props} />
    </Suspense>
  );
}

async function Redirect({ from, to }: RoleRedirectProps): Promise<never> {
  const session = await getSession();
  redirect(
    session
      ? to[session.user.role as Role]
      : `/login?redirect=${encodeURIComponent(from)}`,
  );
}
