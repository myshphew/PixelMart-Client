import { redirect } from "next/navigation";
import type { Role } from "./roles";
import { getSession } from "./session";

/**
 * Keeps other roles out of a page. Use inside Suspense. This only decides what
 * the website shows: Express checks the role again on every request.
 */
export async function requireRole(role: Role) {
  const session = await getSession();
  if (!session) redirect(`/login?redirect=/dashboard/${role}`);
  if (session.user.role !== role) redirect("/unauthorized");
  return session.user;
}
