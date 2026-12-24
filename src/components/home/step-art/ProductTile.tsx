type ProductTileProps = { x: number; y: number; size: number; tilt?: number };

/** Cover of the product being bought, a dashboard kit. It appears in all three steps. */
export function ProductTile({ x, y, size, tilt = 0 }: ProductTileProps) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt} ${size / 2} ${size / 2}) scale(${size / 100})`}>
      <rect width="100" height="100" rx="13" className="fill-accent" />
      <path d="M52 0H87A13 13 0 0 1 100 13V48A48 48 0 0 1 52 0Z" className="fill-sunshine" />

      {/* App screen, running off the right and bottom edges */}
      <path d="M14 30A8 8 0 0 1 22 22H100V87A13 13 0 0 1 87 100H14Z" fill="#fff" />
      <path d="M14 30A8 8 0 0 1 22 22H31V100H14Z" fill="#2f2189" />
      <circle cx="22.5" cy="32" r="3.5" className="fill-coral" />
      <g fill="#fff" opacity=".45">
        <rect x="19" y="43" width="7" height="4" rx="2" />
        <rect x="19" y="52" width="7" height="4" rx="2" />
        <rect x="19" y="61" width="7" height="4" rx="2" />
      </g>

      {/* Figures and ring chart */}
      <rect x="38" y="30" width="26" height="24" rx="4" className="fill-coral" />
      <rect x="43" y="36" width="10" height="4" rx="2" fill="#fff" />
      <rect x="43" y="44" width="16" height="4" rx="2" fill="#fff" opacity=".6" />
      <circle cx="81" cy="42" r="9" fill="none" className="stroke-mint" strokeWidth="6" />
      <path d="M81 33A9 9 0 0 1 90 42" fill="none" className="stroke-ink" strokeWidth="6" />

      {/* Area chart */}
      <path d="M31 86L48 74L62 80L80 62L100 70V87A13 13 0 0 1 87 100H31Z" className="fill-sky" />
      <path
        d="M31 86L48 74L62 80L80 62L100 70"
        fill="none"
        className="stroke-accent"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <circle cx="80" cy="62" r="5" fill="#fff" className="stroke-accent" strokeWidth="3.5" />
    </g>
  );
}
