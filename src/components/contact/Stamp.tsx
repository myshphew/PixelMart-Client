const WIDTH = 100;
const HEIGHT = 116;
/** How many gaps there are between the holes on each side. */
const GAPS = 6;

/** A stamp with one of the site's blocks, and the postmark that crosses its edge. */
export function Stamp({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="-54 0 160 120" className={className}>
      <mask id="stamp-edge">
        <rect width={WIDTH} height={HEIGHT} fill="#fff" />
        {Array.from({ length: GAPS + 1 }, (_, index) => {
          const x = (index * WIDTH) / GAPS;
          const y = (index * HEIGHT) / GAPS;
          return (
            <g key={index}>
              <circle cx={x} cy="0" r="4.6" />
              <circle cx={x} cy={HEIGHT} r="4.6" />
              <circle cx="0" cy={y} r="4.6" />
              <circle cx={WIDTH} cy={y} r="4.6" />
            </g>
          );
        })}
      </mask>
      <g mask="url(#stamp-edge)">
        <rect width={WIDTH} height={HEIGHT} className="fill-sunshine" />
        <path d="M12 104V46A34 34 0 0 1 46 12H88V104Z" className="fill-accent" />
        <rect x="70" y="86" width="18" height="18" className="fill-coral" />
        <g fill="#fff">
          <circle cx="42" cy="48" r="11" />
          <circle cx="68" cy="48" r="11" />
        </g>
        <g className="fill-ink">
          <circle cx="38" cy="52" r="5" />
          <circle cx="64" cy="52" r="5" />
        </g>
        <path d="M45 70H65A10 10 0 0 1 45 70Z" className="fill-sunshine" />
      </g>

      {/* Postmark */}
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        className="text-foreground/45"
      >
        <circle cx="-22" cy="58" r="30" />
        <circle cx="-22" cy="58" r="21" />
        <path d="M6 46q5-6 10 0t10 0M8 58q5-6 10 0t10 0M6 70q5-6 10 0t10 0" />
      </g>
    </svg>
  );
}
