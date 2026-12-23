import Image from "next/image";

type AvatarProps = { name: string; photo: string | null | undefined };

/** A small round photo, or the first letter of the name without one. */
export function Avatar({ name, photo }: AvatarProps) {
  return (
    <span
      aria-hidden
      className="relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-accent font-bold text-white"
    >
      {photo ? (
        // Photos can come from any host.
        <Image src={photo} alt="" fill unoptimized sizes="36px" className="object-cover" />
      ) : (
        name.charAt(0).toUpperCase()
      )}
    </span>
  );
}
