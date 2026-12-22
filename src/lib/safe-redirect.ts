const BASE = "https://pixelmart.invalid";

/**
 * TODO: send people to their own dashboard once dashboards exist.
 */
const DEFAULT_PATH = "/";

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
