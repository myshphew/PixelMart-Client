import Image from "next/image";

type RowPictureProps = {
  src?: string | null;
  /** For pages that are one list, not the short lists on an overview. */
  isLarge?: boolean;
};

/** A product's picture beside its name. A plain box when there isn't one. */
export function RowPicture({ src, isLarge = false }: RowPictureProps) {
  const className = `aspect-4/3 shrink-0 rounded-xl bg-default object-cover ${isLarge ? "w-20 sm:w-24" : "w-16"}`;
  if (!src) return <div aria-hidden className={className} />;
  return (
    <Image src={src} alt="" width={96} height={72} className={className} />
  );
}
