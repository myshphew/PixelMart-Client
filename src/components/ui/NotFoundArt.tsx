import { ArtSvg } from "./ArtSvg";

/** "404" on the logo's modules, with one that slipped out of place. */
export function NotFoundArt() {
  return (
    <ArtSvg width={480} height={180}>
      <path d="M10 10H150V160H20A10 10 0 0 1 10 150Z" className="fill-accent" />
      <rect
        x="170"
        y="16"
        width="140"
        height="150"
        rx="10"
        transform="rotate(8 240 90)"
        className="fill-sunshine"
      />
      <path d="M330 10H470A150 150 0 0 1 330 160Z" className="fill-coral" />
      <g
        textAnchor="middle"
        fontSize="96"
        fontWeight="800"
        className="fill-ink"
      >
        <text x="80" y="119" className="fill-white">4</text>
        <text x="240" y="125" transform="rotate(8 240 90)">0</text>
        <text x="382" y="106">4</text>
      </g>
    </ArtSvg>
  );
}
