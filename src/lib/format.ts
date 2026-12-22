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

const month = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** "2026-12" -> "Dec 2026" */
export function formatMonth(isoMonth: string) {
  return month.format(new Date(`${isoMonth}-01`));
}

const localDate = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" });

/**
 * The date something happened, in the reader's own time zone. Only for data
 * loaded in the browser: the server doesn't know the reader's time zone.
 */
export function formatLocalDate(iso: string) {
  return localDate.format(new Date(iso));
}

const localDateTime = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeStyle: "short",
});

/** Like formatLocalDate, with the time. */
export function formatLocalDateTime(iso: string) {
  return localDateTime.format(new Date(iso));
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

/** The end of an order's ID, short enough to read out: "#1A2B3C4D" */
export function formatOrderId(id: string) {
  return `#${id.slice(-8).toUpperCase()}`;
}
