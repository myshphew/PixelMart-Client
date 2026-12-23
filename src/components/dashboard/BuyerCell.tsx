import type { Buyer } from "@/types/order";

export function BuyerCell({ buyer }: { buyer: Buyer }) {
  return (
    <span className="block min-w-40">
      {buyer.name}
      {buyer.email && (
        <span className="block text-sm wrap-anywhere text-muted">
          {buyer.email}
        </span>
      )}
    </span>
  );
}
