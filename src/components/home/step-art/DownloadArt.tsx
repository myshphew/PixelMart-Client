import { ArtSvg } from "@/components/ui/ArtSvg";
import { ProductTile } from "./ProductTile";

export function DownloadArt() {
  return (
    <ArtSvg width={400} height={300}>
      {/* Back of the folder */}
      <path
        d="M66 116a15 15 0 0 1 15-15h70a15 15 0 0 1 11 5l13 15H319a15 15 0 0 1 15 15V240H66Z"
        className="fill-sky"
      />

      {/* Files already inside: a document and a typeface */}
      <g transform="rotate(-13 118 130)">
        <path d="M84 82a8 8 0 0 1 8-8h34l24 24v96H84Z" fill="#fff" />
        <path d="M126 74l24 24h-16a8 8 0 0 1-8-8Z" className="fill-mint" />
        <g className="fill-ink" opacity=".25">
          <rect x="95" y="94" width="22" height="6" rx="3" />
          <rect x="95" y="108" width="42" height="6" rx="3" />
          <rect x="95" y="122" width="36" height="6" rx="3" />
        </g>
      </g>
      <g transform="translate(9 0) rotate(12 284 130)">
        <path d="M248 92a8 8 0 0 1 8-8h36l24 24v90H248Z" className="fill-coral" />
        <path d="M292 84l24 24h-16a8 8 0 0 1-8-8Z" fill="#fff" />
        <text x="288" y="145" fontSize="28" fontWeight="800" letterSpacing="-1" textAnchor="middle" className="fill-ink">
          Aa
        </text>
      </g>

      {/* The product, dropping in */}
      <ProductTile x={137} y={42} size={114} tilt={-6} />
      <g className="fill-foreground" opacity=".22">
        <rect x="164" y="14" width="7" height="17" rx="3.5" />
        <rect x="186" y="9" width="7" height="19" rx="3.5" />
        <rect x="208" y="14" width="7" height="12" rx="3.5" />
      </g>

      {/* Front of the folder, with the download running */}
      <path
        d="M54 180a15 15 0 0 1 15-15H278a68 68 0 0 1 68 68V267a15 15 0 0 1-15 15H69a15 15 0 0 1-15-15Z"
        className="fill-mint"
      />
      <circle cx="101" cy="224" r="27" className="fill-sunshine" />
      <path
        d="M101 211v25M90.5 226l10.5 10.5 10.5-10.5"
        fill="none"
        className="stroke-ink"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x="144" y="218" fontSize="16" fontWeight="700" letterSpacing="-.2" className="fill-ink">
        dashboard-kit.zip
      </text>
      <rect x="144" y="231" width="168" height="10" rx="5" className="fill-ink" opacity=".25" />
      <rect x="144" y="231" width="122" height="10" rx="5" className="fill-ink" />
    </ArtSvg>
  );
}
