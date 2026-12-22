/** Reads and writes the /compare URL, which holds all of the page's state. */

export const MAX_COMPARED = 3;

/** "a,b,a" -> ["a", "b"] */
export function parseCompareIds(value: string | string[] | undefined) {
  const text = Array.isArray(value) ? value[0] : value;
  const ids = (text ?? "").split(",").filter(Boolean);
  return [...new Set(ids)].slice(0, MAX_COMPARED);
}

export function compareHref(ids: string[]) {
  return ids.length > 0
    ? `/compare?ids=${ids.map(encodeURIComponent).join(",")}`
    : "/compare";
}
