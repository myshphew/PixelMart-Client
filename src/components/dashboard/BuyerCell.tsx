import type { Buyer } from "@/types/order";

/** Very long emails are cut to one line. The row's details show them in full. */
export function BuyerCell({ buyer }: { buyer: Buyer }) {
  return (
    <span className="block whitespace-nowrap">
      {buyer.name}
      {buyer.email && (
        <span className="block max-w-52 truncate text-sm text-muted">
          {buyer.email}
        </span>
      )}
    </span>
  );
}
