import { buttonVariants, type ButtonVariants } from "@heroui/styles";
import Link from "next/link";
import type { ComponentProps } from "react";

type ButtonLinkProps = ComponentProps<typeof Link> &
  Pick<ButtonVariants, "variant" | "size" | "fullWidth">;

/** A Next.js link that looks like a HeroUI button. */
export function ButtonLink({
  variant,
  size,
  fullWidth,
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={buttonVariants({ variant, size, fullWidth, className })}
      {...props}
    />
  );
}
