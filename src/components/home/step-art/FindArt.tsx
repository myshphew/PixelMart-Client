import { ArtSvg } from "@/components/ui/ArtSvg";

export function FindArt() {
  return (
    <ArtSvg width={320} height={200}>
      {/* Search bar */}
      <rect x="60" y="42" width="200" height="40" rx="12" className="fill-default" />
      <g className="stroke-foreground" fill="none" strokeWidth="4" strokeLinecap="round">
        <circle cx="82" cy="60" r="7" />
        <path d="M88 66l5 5" />
      </g>
      <rect x="104" y="58" width="72" height="8" rx="4" className="fill-foreground" />

      {/* Results, with the match picked out */}
      <rect x="60" y="96" width="60" height="62" rx="10" className="fill-default" />
      <rect x="130" y="96" width="60" height="62" rx="10" className="fill-accent" />
      <rect x="200" y="96" width="60" height="62" rx="10" className="fill-default" />
      <path
        d="M148 127l9 9 17-18"
        fill="none"
        stroke="#fff"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </ArtSvg>
  );
}
