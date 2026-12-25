import { ArtSvg } from "@/components/ui/ArtSvg";
import { Pointer } from "./Pointer";
import { ProductTile } from "./ProductTile";

const card = "fill-surface dark:fill-surface-tertiary";

export function FindArt() {
  return (
    <ArtSvg width={400} height={300}>
      {/* Search bar */}
      <rect x="36" y="20" width="328" height="52" rx="14" className={card} />
      <g className="stroke-foreground" fill="none" strokeWidth="4.5" strokeLinecap="round">
        <circle cx="62" cy="44" r="8" />
        <path d="M68.5 50.5l5.5 5.5" />
      </g>
      <text x="87" y="52.5" fontSize="19" fontWeight="600" className="fill-foreground">
        dashboard
      </text>
      <rect x="189" y="33" width="3" height="26" rx="1.5" className="fill-accent" />
      <rect x="274" y="27" width="83" height="38" rx="9" className="fill-accent" />
      <text x="315.5" y="51" fontSize="15" fontWeight="700" textAnchor="middle" fill="#fff">
        Search
      </text>

      {/* Filters, with one chosen */}
      <rect x="36" y="82" width="66" height="25" rx="8" className="fill-foreground" />
      <rect x="110" y="82" width="56" height="25" rx="8" className={card} />
      <rect x="174" y="82" width="58" height="25" rx="8" className={card} />
      <rect x="280" y="82" width="84" height="25" rx="8" className="fill-sunshine" />
      <path d="M296 87.5q1.3 5.7 7 7q-5.7 1.3-7 7q-1.3-5.7-7-7q5.7-1.3 7-7Z" className="fill-ink" />
      <g fontSize="12" fontWeight="600">
        <text x="69" y="98.8" textAnchor="middle" className="fill-background">UI Kits</text>
        <text x="138" y="98.8" textAnchor="middle" className="fill-foreground">Fonts</text>
        <text x="203" y="98.8" textAnchor="middle" className="fill-foreground">Audio</text>
        <text x="307" y="98.8" className="fill-ink">AI finder</text>
      </g>

      {/* Other results: a sales screen and a bar chart */}
      <rect x="36" y="134" width="92" height="92" rx="12" className={card} />
      <rect x="272" y="134" width="92" height="92" rx="12" className={card} />
      <g className="fill-foreground" opacity=".1">
        <rect x="46" y="162" width="33" height="22" rx="4" />
        <rect x="85" y="162" width="33" height="22" rx="4" />
        <path d="M46 212L62 199L77 206L96 192L118 201V212A4 4 0 0 1 114 216H50A4 4 0 0 1 46 212Z" />
        <rect x="286" y="190" width="11" height="26" rx="3" />
        <rect x="318" y="180" width="11" height="36" rx="3" />
        <rect x="339" y="166" width="11" height="50" rx="3" />
      </g>
      <g className="fill-foreground" opacity=".22">
        <circle cx="50" cy="148" r="4" />
        <rect x="60" y="145" width="34" height="6" rx="3" />
        <circle cx="286" cy="148" r="4" />
        <rect x="296" y="145" width="34" height="6" rx="3" />
        <rect x="302" y="172" width="11" height="44" rx="3" />
        <rect x="36" y="237" width="62" height="8" rx="4" />
        <rect x="36" y="252" width="38" height="7" rx="3.5" />
        <rect x="272" y="237" width="62" height="8" rx="4" />
        <rect x="272" y="252" width="38" height="7" rx="3.5" />
      </g>
      <path
        d="M46 212L62 199L77 206L96 192L118 201"
        fill="none"
        className="stroke-foreground"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity=".22"
      />

      {/* The match, picked out */}
      <rect x="138" y="121" width="124" height="124" rx="20" fill="none" className="stroke-accent" strokeWidth="4.5" />
      <ProductTile x={145} y={128} size={110} />
      <rect x="146" y="259" width="62" height="9" rx="4.5" className="fill-foreground" />
      <rect x="146" y="275" width="40" height="7" rx="3.5" className="fill-foreground" opacity=".22" />
      <text x="255" y="271" fontSize="18" fontWeight="800" letterSpacing="-.5" textAnchor="end" className="fill-foreground">
        $24
      </text>
      <Pointer x={232} y={210} />
    </ArtSvg>
  );
}
