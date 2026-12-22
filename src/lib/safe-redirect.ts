const BASE = "https://pixelmart.invalid";

/** Sends each person on to the dashboard for their role. */
export const DEFAULT_PATH = "/dashboard";

/**
 * Returns the path only if it stays on this site. Otherwise a crafted login
 * link could send people to another website.
 */
export function getSafeRedirect(value: string | string[] | undefined) {
  if (typeof value !== "string" || !/^\/(?![/\\])/.test(value)) {
    return DEFAULT_PATH;
  }
  if (!URL.canParse(value, BASE)) return DEFAULT_PATH;

  const url = new URL(value, BASE);
  const isSameSite = url.origin === BASE && !url.pathname.startsWith("//");
  return isSameSite ? url.pathname + url.search + url.hash : DEFAULT_PATH;
}
