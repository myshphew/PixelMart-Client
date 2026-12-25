type PointerProps = { x: number; y: number };

/** Mouse pointer, with its tip at x and y. */
export function Pointer({ x, y }: PointerProps) {
  return (
    <path
      transform={`translate(${x} ${y})`}
      d="M0 0L34 13.5L19.5 19.5L13.5 34Z"
      className="fill-ink"
      stroke="#fff"
      strokeWidth="5"
      strokeLinejoin="round"
      paintOrder="stroke"
    />
  );
}
