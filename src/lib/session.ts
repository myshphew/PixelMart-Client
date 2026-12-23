import { headers } from "next/headers";
import { cache } from "react";
import { auth } from "./auth";
import { connectDb } from "./db";

/**
 * The signed-in user's session, or null. Server components only.
 * Someone blocked while signed in counts as signed out.
 */
export const getSession = cache(async () => {
  const requestHeaders = await headers();
  await connectDb();
  const session = await auth.api.getSession({ headers: requestHeaders });
  return session?.user.status === "blocked" ? null : session;
});
