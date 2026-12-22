import { ArtSvg } from "@/components/ui/ArtSvg";

export function DownloadArt() {
  return (
    <ArtSvg width={320} height={200}>
      {/* Folder, with a file dropping in */}
      <path
        d="M92 82a10 10 0 0 1 10-10h34l12 12h70a10 10 0 0 1 10 10v62a10 10 0 0 1-10 10H102a10 10 0 0 1-10-10Z"
        className="fill-sky"
      />
      <rect x="130" y="28" width="60" height="84" rx="9" className="fill-sunshine" />
      <path
        d="M160 46v36M146 69l14 14 14-14"
        fill="none"
        className="stroke-ink"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M92 108a8 8 0 0 1 8-8H220a8 8 0 0 1 8 8v48a10 10 0 0 1-10 10H102a10 10 0 0 1-10-10Z"
        className="fill-accent"
      />
    </ArtSvg>
  );
}
