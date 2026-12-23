import type { Buyer } from "./order";

/** A row of GET /payments (admin) */
export type PaymentRow = {
  id: string;
  /** A failed payment has the ID of its payment page instead. */
  transactionId: string;
  orderId: string;
  buyer: Buyer;
  gateway: "stripe";
  /** Cents. */
  amount: number;
  status: "paid" | "failed";
  validatedAt: string;
};

/** GET /payments/:id (admin) */
export type PaymentDetails = PaymentRow & {
  currency: string;
  sessionId: string;
  /** Null when our server asked Stripe, instead of Stripe telling us. */
  eventId: string | null;
  /** Null when the order is gone. */
  orderTotal: number | null;
};
