import Image from "next/image";

type SellerPhotoProps = {
  name: string;
  photo: string | null;
  sizes: string;
  preload?: boolean;
};

/** Fills its parent. Shows the first letter for sellers without a photo. */
export function SellerPhoto({ name, photo, sizes, preload }: SellerPhotoProps) {
  if (!photo) {
    return (
      <span
        aria-hidden
        className="grid size-full place-items-center bg-accent text-5xl font-bold text-white"
      >
        {name.charAt(0).toUpperCase()}
      </span>
    );
  }
  return (
    <Image
      src={photo}
      alt=""
      fill
      preload={preload}
      // Sellers' photos can come from any host.
      unoptimized
      sizes={sizes}
      className="object-cover"
    />
  );
}
