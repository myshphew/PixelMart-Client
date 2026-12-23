import type { Buyer } from "./order";

/** A row of GET /payments (admin). Only confirmed payments are saved. */
export type PaymentRow = {
  id: string;
  transactionId: string;
  orderId: string;
  buyer: Buyer;
  gateway: "stripe";
  /** Cents. */
  amount: number;
  status: "paid";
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
