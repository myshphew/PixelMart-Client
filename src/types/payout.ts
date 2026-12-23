import type { Buyer } from "./order";

/** Money is integer cents. */
export type PayoutBalance = {
  /** Can be paid now. */
  available: number;
  /** Too new: buyers can still ask for a refund. */
  onHold: number;
  paidOut: number;
};

/** GET /payouts/me/balance */
export type SellerPayoutBalance = PayoutBalance & { holdDays: number };

/** A row of GET /payouts/balances (admin) */
export type SellerBalanceRow = PayoutBalance & {
  sellerId: string;
  /** The store's name. */
  name: string;
  email: string | null;
  phone: string | null;
};

/** A row of GET /payouts/me, or GET /payouts for admins. */
export type PayoutRow = {
  id: string;
  amount: number;
  reference: string;
  paidAt: string;
  /** Admins only. */
  seller?: Buyer;
};
