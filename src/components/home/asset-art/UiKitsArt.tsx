import { ArtSvg } from "@/components/ui/ArtSvg";

export function UiKitsArt() {
  return (
    <ArtSvg width={310} height={150}>
      {/* Toggle and slider */}
      <rect x="20" y="22" width="56" height="30" rx="15" fill="#fff" />
      <circle cx="61" cy="37" r="10" className="fill-accent" />
      <rect x="20" y="74" width="104" height="6" rx="3" fill="#fff" opacity=".35" />
      <rect x="20" y="74" width="62" height="6" rx="3" fill="#fff" />
      <circle cx="82" cy="77" r="9" fill="#fff" />

      {/* Card */}
      <rect x="152" y="22" width="138" height="106" rx="12" fill="#fff" />
      <rect x="166" y="36" width="24" height="24" rx="6" className="fill-coral" />
      <rect x="200" y="39" width="62" height="7" rx="3.5" className="fill-ink" />
      <rect x="200" y="52" width="40" height="6" rx="3" fill="#d5d2ca" />
      <rect x="166" y="74" width="110" height="6" rx="3" fill="#e6e3dc" />
      <rect x="166" y="98" width="50" height="18" rx="6" className="fill-accent" />
      <rect x="222" y="98" width="50" height="18" rx="6" fill="#e6e3dc" />
    </ArtSvg>
  );
}
