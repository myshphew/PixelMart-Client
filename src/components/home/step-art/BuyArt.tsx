import { ArtSvg } from "@/components/ui/ArtSvg";

export function BuyArt() {
  return (
    <ArtSvg width={320} height={200}>
      {/* Order summary */}
      <rect x="90" y="34" width="140" height="132" rx="14" className="fill-default" />
      <rect x="106" y="50" width="28" height="28" rx="7" className="fill-coral" />
      <rect x="144" y="54" width="60" height="7" rx="3.5" className="fill-foreground" />
      <rect x="144" y="67" width="38" height="6" rx="3" className="fill-foreground" opacity=".3" />
      <path d="M106 94H214" className="stroke-foreground" strokeWidth="2" strokeDasharray="4 5" opacity=".3" />
      <rect x="106" y="107" width="34" height="7" rx="3.5" className="fill-foreground" opacity=".3" />
      <rect x="178" y="106" width="36" height="9" rx="4.5" className="fill-foreground" />

      {/* Pay button */}
      <rect x="106" y="128" width="108" height="24" rx="8" className="fill-accent" />
      <rect x="144" y="137" width="32" height="6" rx="3" fill="#fff" />
    </ArtSvg>
  );
}
