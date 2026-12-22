import { connection } from "next/server";
import { API_URL } from "./api-url";

/**
 * Reads something anyone can see. Server components only.
 * Undefined when it doesn't exist or the ID isn't valid.
 */
export async function getPublic<T>(path: string): Promise<T | undefined> {
  // Read when someone visits, so building the site doesn't need the API.
  await connection();
  const response = await fetch(API_URL + path, {
    signal: AbortSignal.timeout(8_000),
  });
  if (response.status === 404 || response.status === 400) return undefined;
  if (!response.ok) throw new Error(`GET ${path}: ${response.status}`);
  return response.json();
}
