"use client";

import { buttonVariants } from "@heroui/styles";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/hooks/useCart";
import { authClient } from "@/lib/auth-client";

/** The cart with its number of products. Buyers only. */
export function CartLink() {
  const { data: session } = authClient.useSession();
  const isBuyer = session?.user.role === "buyer";
  const { data: cart } = useCart({ enabled: isBuyer });
  if (!isBuyer) return null;

  const count = cart?.items.length ?? 0;

  return (
    <Link
      href="/cart"
      aria-label={count > 0 ? `Cart, ${count} in it` : "Cart"}
      className={buttonVariants({
        variant: "ghost",
        isIconOnly: true,
        className: "relative size-11 md:size-11 lg:size-10",
      })}
    >
      <ShoppingCart aria-hidden className="size-5" />
      {count > 0 && (
        <span
          aria-hidden
          className="absolute top-0.5 right-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-xs font-bold text-accent-foreground"
        >
          {count}
        </span>
      )}
    </Link>
  );
}
