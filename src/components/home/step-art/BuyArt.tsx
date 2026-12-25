import { ArtSvg } from "@/components/ui/ArtSvg";
import { Pointer } from "./Pointer";
import { ProductTile } from "./ProductTile";

export function BuyArt() {
  return (
    <ArtSvg width={400} height={300}>
      {/* Bank card, tucked behind the order */}
      <g transform="translate(222 44) rotate(14)">
        <rect width="168" height="110" rx="14" className="fill-ink dark:fill-canvas" />
        <path d="M168 40V96A14 14 0 0 1 154 110H98A70 70 0 0 1 168 40Z" className="fill-coral" />
        <rect x="58" y="16" width="28" height="21" rx="5" className="fill-sunshine" />
        <path d="M58 26.5H86M72 16V37" className="stroke-ink" strokeWidth="2" opacity=".5" />
        <g fill="none" className="stroke-white dark:stroke-ink" strokeWidth="3" strokeLinecap="round">
          <path d="M97 21a9 9 0 0 1 0 11" />
          <path d="M104 17a15 15 0 0 1 0 19" />
        </g>
        <g className="fill-white dark:fill-ink" opacity=".6">
          <rect x="58" y="54" width="22" height="6" rx="3" />
          <rect x="86" y="54" width="22" height="6" rx="3" />
        </g>
      </g>

      {/* Order summary */}
      <rect x="66" y="16" width="208" height="268" rx="18" className="fill-surface dark:fill-surface-tertiary" />
      <ProductTile x={82} y={32} size={60} />
      <g className="fill-foreground">
        <text x="154" y="57" fontSize="15" fontWeight="700" letterSpacing="-.3">
          Dashboard kit
        </text>
        <text x="154" y="77" fontSize="13" opacity=".65">
          UI Kit
        </text>
      </g>
      <path
        d="M84 108H256"
        className="stroke-foreground"
        strokeWidth="3"
        strokeDasharray=".1 9"
        strokeLinecap="round"
        opacity=".35"
      />

      {/* Chosen bank card */}
      <rect x="82" y="122" width="176" height="38" rx="10" className="fill-default" />
      <rect x="92" y="132" width="27" height="18" rx="4" className="fill-ink dark:fill-canvas" />
      <path d="M119 137V146A4 4 0 0 1 115 150H106A13 13 0 0 1 119 137Z" className="fill-coral" />
      <g className="fill-foreground">
        <circle cx="131" cy="141" r="2.5" />
        <circle cx="139" cy="141" r="2.5" />
        <circle cx="147" cy="141" r="2.5" />
        <circle cx="155" cy="141" r="2.5" />
        <text x="164" y="146" fontSize="14" fontWeight="600">
          4242
        </text>
      </g>
      <circle cx="239" cy="141" r="10" className="fill-mint" />
      <path
        d="M234.5 141.5l3.2 3.2 6-6.5"
        fill="none"
        className="stroke-ink"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Total and pay button */}
      <g className="fill-foreground">
        <text x="82" y="195" fontSize="17" fontWeight="600">
          Total
        </text>
        <text x="258" y="197" fontSize="27" fontWeight="800" letterSpacing="-.8" textAnchor="end">
          $24
        </text>
      </g>
      <rect x="82" y="216" width="176" height="50" rx="13" className="fill-accent" />
      <text x="170" y="247" fontSize="18" fontWeight="700" textAnchor="middle" fill="#fff">
        Pay now
      </text>
      <Pointer x={226} y={246} />
    </ArtSvg>
  );
}
