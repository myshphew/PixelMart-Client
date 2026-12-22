import type { ReactNode } from "react";

type ArtSvgProps = { width: number; height: number; children: ReactNode };

/** Decorative tile artwork. One grid cell is 150 units, with a 10-unit gap. */
export function ArtSvg({ width, height, children }: ArtSvgProps) {
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${width} ${height}`}
      className="absolute inset-0 size-full"
    >
      {children}
    </svg>
  );
}
