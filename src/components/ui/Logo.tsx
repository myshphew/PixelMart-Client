import Image from "next/image";
import Link from "next/link";

const sizes = {
  sm: { width: 124, height: 24 },
  md: { width: 145, height: 28 },
};

export function Logo({ size = "md" }: { size?: keyof typeof sizes }) {
  return (
    <Link
      href="/"
      aria-label="PixelMart home"
      className="shrink-0 rounded-sm outline-offset-4 focus-visible:outline-2 focus-visible:outline-focus"
    >
      <Image
        {...sizes[size]}
        src="/brand/pixelmart-primary-color.svg"
        alt=""
        loading="eager"
        className="dark:hidden"
      />
      <Image
        {...sizes[size]}
        src="/brand/pixelmart-primary-reversed.svg"
        alt=""
        loading="eager"
        className="hidden dark:block"
      />
    </Link>
  );
}
