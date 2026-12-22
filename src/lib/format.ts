const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  trailingZeroDisplay: "stripIfInteger",
});

/** 3600 -> "$36", 3650 -> "$36.50" */
export function formatPrice(cents: number) {
  return usd.format(cents / 100);
}

const date = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "UTC",
});

/** "2026-12-20" -> "Dec 20, 2026" */
export function formatDate(iso: string) {
  return date.format(new Date(iso));
}

/** 25_600_000 -> "25.6 MB" */
export function formatFileSize(bytes: number) {
  const units = ["B", "KB", "MB", "GB"];
  let size = bytes;
  let unit = 0;
  while (size >= 1000 && unit < units.length - 1) {
    size /= 1000;
    unit += 1;
  }
  return `${Number(size.toFixed(1))} ${units[unit]}`;
}
