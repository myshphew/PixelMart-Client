/** GET /earnings/me. Money is integer cents. Months look like "2026-12". */
export type EarningsTotals = {
  gross: number;
  /** PixelMart's 10%. */
  commission: number;
  /** What the seller keeps. */
  net: number;
  /** The last 12 months, oldest first. */
  monthlyNet: { month: string; net: number }[];
};

/** A row of GET /earnings/me/history */
export type EarningsMonth = Omit<EarningsTotals, "monthlyNet"> & {
  month: string;
  sales: number;
};
