import Image from "next/image";
import { useState } from "react";

type ProfilePhotoProps = { name: string; photo: string | null };

/** Fills its parent. Shows a letter without a photo, or when it can't load. */
export function ProfilePhoto({ name, photo }: ProfilePhotoProps) {
  const [brokenPhoto, setBrokenPhoto] = useState<string>();

  if (!photo || photo === brokenPhoto) {
    return <LetterArt letter={name.charAt(0).toUpperCase()} />;
  }
  return (
    <Image
      key={photo}
      src={photo}
      alt=""
      fill
      // Photos can come from any host.
      unoptimized
      sizes="(min-width: 1280px) 272px, (min-width: 768px) 208px, 144px"
      onError={() => setBrokenPhoto(photo)}
      className="object-cover"
    />
  );
}

/** A letter with the logo's pixel and quarter circle. */
function LetterArt({ letter }: { letter: string }) {
  return (
    <svg aria-hidden viewBox="0 0 272 272" className="size-full">
      <rect width="272" height="272" className="fill-accent" />
      <path d="M272 130V272H130A142 142 0 0 1 272 130Z" className="fill-coral" />
      <rect x="26" y="26" width="38" height="38" rx="7" className="fill-sunshine" />
      <text
        x="136"
        y="200"
        textAnchor="middle"
        fontSize="178"
        fontWeight="800"
        letterSpacing="-8"
        fill="#fff"
      >
        {letter}
      </text>
    </svg>
  );
}
