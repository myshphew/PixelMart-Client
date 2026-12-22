import { ArtSvg } from "@/components/ui/ArtSvg";

const barHeights = [18, 38, 62, 30, 78, 50, 66, 34, 20];

export function AudioArt() {
  return (
    <ArtSvg width={150} height={150}>
      {barHeights.map((height, index) => (
        <rect
          key={index}
          x={18 + index * 13}
          y={60 - height / 2}
          width="7"
          height={height}
          rx="3.5"
          className="fill-mint"
        />
      ))}
    </ArtSvg>
  );
}
