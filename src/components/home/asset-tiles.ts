import type { ComponentType } from "react";
import { AudioArt } from "./asset-art/AudioArt";
import { FontsArt } from "./asset-art/FontsArt";
import { IconsArt } from "./asset-art/IconsArt";
import { TemplatesArt } from "./asset-art/TemplatesArt";
import { ThreeDArt } from "./asset-art/ThreeDArt";
import { UiKitsArt } from "./asset-art/UiKitsArt";

type AssetTile = {
  label: string;
  /** Category slug. Must match the slugs created by the server's seed script. */
  slug: string;
  Art: ComponentType;
  className: { cell: string; tile: string };
  /** Offset the tile slides in from. */
  from: { x?: number; y?: number };
};

export const assetTiles: AssetTile[] = [
  {
    label: "UI kits",
    slug: "ui-kits",
    Art: UiKitsArt,
    className: {
      cell: "col-start-1 col-span-2 row-start-1",
      tile: "bg-accent text-white",
    },
    from: { y: -28 },
  },
  {
    label: "Fonts",
    slug: "fonts",
    Art: FontsArt,
    className: {
      cell: "col-start-3 row-start-1",
      tile: "rounded-tr-[100%] bg-surface text-foreground",
    },
    from: { x: 28 },
  },
  {
    label: "Audio",
    slug: "audio",
    Art: AudioArt,
    className: {
      cell: "col-start-1 row-start-2",
      tile: "bg-ink text-white dark:bg-surface",
    },
    from: { x: -28 },
  },
  {
    label: "3D",
    slug: "3d",
    Art: ThreeDArt,
    className: {
      cell: "col-start-3 row-start-2 row-span-2",
      tile: "rounded-br-[100%_50%] bg-coral text-ink",
    },
    from: { x: 28 },
  },
  {
    label: "Icons",
    slug: "icons",
    Art: IconsArt,
    className: {
      cell: "col-start-2 row-start-3",
      tile: "bg-sunshine text-ink",
    },
    from: { y: 28 },
  },
  {
    label: "Templates",
    slug: "templates",
    Art: TemplatesArt,
    className: {
      cell: "col-start-1 row-start-3 row-span-2",
      tile: "bg-sky text-ink",
    },
    from: { y: 28 },
  },
];
