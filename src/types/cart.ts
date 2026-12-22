import type { OrderTotals } from "./order";
import type { ProductSummary } from "./product";

/** GET /cart */
export type Cart = OrderTotals & { items: ProductSummary[] };
