import type { OwnReview } from "./review";

export type PaymentStatus = "pending" | "paid" | "failed";
export type OrderStatus = "pending" | "completed" | "cancelled";

/** A row of GET /orders/me. Money is integer cents. */
export type OrderRow = {
  id: string;
  productNames: string[];
  total: number;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  createdAt: string;
};

/** A row of GET /sales/me: one product sold. Money is integer cents. */
export type SaleRow = {
  orderId: string;
  productId: string;
  productName: string;
  paidAt: string;
  quantity: number;
  gross: number;
  /** PixelMart's 10%. */
  commission: number;
  /** What the seller keeps. */
  net: number;
};

export type OrderItem = {
  productId: string;
  name: string;
  thumbnail: string;
  fileType: string;
  /** Bytes. */
  fileSize: number;
  sellerName: string;
  regularPrice: number;
  price: number;
  review: OwnReview | null;
};

/** What a set of products costs. */
export type OrderTotals = {
  subtotal: number;
  discount: number;
  total: number;
};

/** POST /orders/preview */
export type CheckoutPreview = OrderTotals & {
  items: Pick<
    OrderItem,
    | "productId"
    | "name"
    | "thumbnail"
    | "sellerName"
    | "regularPrice"
    | "price"
  >[];
};

/** GET /orders/me/:id */
export type OrderDetails = OrderTotals & {
  id: string;
  items: OrderItem[];
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  gateway: "stripe";
  transactionId: string | null;
  paidAt: string | null;
  createdAt: string;
};
