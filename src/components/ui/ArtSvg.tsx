import type { ReactNode } from "react";

type ArtSvgProps = { width: number; height: number; children: ReactNode };

/** Decorative artwork that fills its parent. Hidden from screen readers. */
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
