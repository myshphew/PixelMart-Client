import { ArtSvg } from "@/components/ui/ArtSvg";

/** Isometric cube size: half width, half depth, height. */
const W = 30;
const D = 17;
const H = 35;

/** Grid positions, listed back to front. */
const cubes = [
  [0, 0, 0],
  [0, 0, 1],
  [1, 0, 0],
  [0, 1, 0],
] as const;

function Cube({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M0 0L${W} ${D}L0 ${2 * D}L${-W} ${D}Z`} fill="#fff1ed" />
      <path d={`M${-W} ${D}L0 ${2 * D}V${2 * D + H}L${-W} ${D + H}Z`} fill="#c94a31" />
      <path d={`M${W} ${D}L0 ${2 * D}V${2 * D + H}L${W} ${D + H}Z`} fill="#8f2f1d" />
    </g>
  );
}

export function ThreeDArt() {
  return (
    <ArtSvg width={150} height={310}>
      {cubes.map(([i, j, k]) => (
        <Cube
          key={`${i}${j}${k}`}
          x={75 + (i - j) * W}
          y={104 + (i + j) * D - k * H}
        />
      ))}
    </ArtSvg>
  );
}
