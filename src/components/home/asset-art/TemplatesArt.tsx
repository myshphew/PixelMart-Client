import { ArtSvg } from "@/components/ui/ArtSvg";

export function TemplatesArt() {
  return (
    <ArtSvg width={150} height={310}>
      <rect x="18" y="20" width="114" height="238" rx="10" fill="#fff" />

      {/* Nav bar */}
      <rect x="28" y="31" width="10" height="10" rx="3" className="fill-accent" />
      <rect x="88" y="34" width="14" height="4" rx="2" fill="#d5d2ca" />
      <rect x="108" y="34" width="14" height="4" rx="2" fill="#d5d2ca" />

      {/* Hero */}
      <rect x="28" y="54" width="82" height="9" rx="4.5" className="fill-ink" />
      <rect x="28" y="68" width="54" height="9" rx="4.5" className="fill-ink" />
      <rect x="28" y="86" width="34" height="12" rx="4" className="fill-accent" />
      <rect x="28" y="110" width="94" height="56" rx="6" className="fill-sunshine" />
      <circle cx="104" cy="128" r="8" fill="#fff" />
      <path d="M28 160l26-26 18 16 12-10 26 26H34a6 6 0 0 1-6-6Z" className="fill-coral" />

      {/* Two-up cards */}
      <rect x="28" y="176" width="43" height="40" rx="6" className="fill-mint" />
      <rect x="79" y="176" width="43" height="40" rx="6" fill="#e6e3dc" />
      <rect x="28" y="226" width="94" height="5" rx="2.5" fill="#e6e3dc" />
      <rect x="28" y="237" width="60" height="5" rx="2.5" fill="#e6e3dc" />
    </ArtSvg>
  );
}
