const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  trailingZeroDisplay: "stripIfInteger",
});

/** 3600 -> "$36", 3650 -> "$36.50" */
export function formatPrice(cents: number) {
  return usd.format(cents / 100);
}
