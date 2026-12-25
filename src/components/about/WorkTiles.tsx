"use client";

import { useRef, type ReactNode } from "react";
import { AudioArt } from "@/components/home/asset-art/AudioArt";
import { FontsArt } from "@/components/home/asset-art/FontsArt";

/** Plays once on a tile and always ends in the tile's normal look. */
type Reaction = (tile: HTMLElement) => Animation[];

/** The middle line and the tallest bar of the audio drawing. */
const MIDDLE = 60;
const TALLEST = 92;

const getBars = (tile: HTMLElement) => [...tile.querySelectorAll("rect")];

/** Changes a bar's height from its middle, starting and ending as it was. */
function moveBar(
  bar: SVGRectElement,
  heights: number[],
  timing: KeyframeAnimationOptions,
) {
  const usual = Number(bar.getAttribute("height"));
  const all = [usual, ...heights, usual];
  return bar.animate(
    {
      height: all.map((height) => `${height}px`),
      y: all.map((height) => `${MIDDLE - height / 2}px`),
    },
    { easing: "ease-in-out", ...timing },
  );
}

const soundReactions: Reaction[] = [
  // Plays some music
  (tile) =>
    getBars(tile).map((bar) => {
      const heights = Array.from(
        { length: 6 },
        () => 14 + Math.random() * (TALLEST - 14),
      );
      return moveBar(bar, heights, { duration: 1200 });
    }),
  // A wave runs through the bars
  (tile) =>
    getBars(tile).map((bar, index) =>
      moveBar(bar, [TALLEST, 12], { duration: 600, delay: index * 65 }),
    ),
  // Goes quiet for a moment
  (tile) =>
    getBars(tile).map((bar) => moveBar(bar, [7, 7, 7], { duration: 1100 })),
];

const animateText = (tile: HTMLElement, frames: PropertyIndexedKeyframes) =>
  [...tile.querySelectorAll("text")].map((text) =>
    text.animate(frames, { duration: 1100, easing: "ease-in-out" }),
  );

const typeReactions: Reaction[] = [
  // Tries on other typefaces
  (tile) => {
    const serif = "Georgia, serif";
    const mono = "ui-monospace, monospace";
    return animateText(tile, {
      fontFamily: ["inherit", serif, serif, mono, mono, "inherit"],
      fontStyle: ["normal", "italic", "italic", "normal", "normal", "normal"],
    });
  },
  // Leans like italics, both ways
  (tile) =>
    animateText(tile, {
      transform: ["none", "skewX(-18deg)", "skewX(-18deg)", "skewX(12deg)", "none"],
    }),
  // Changes its size
  (tile) =>
    animateText(tile, {
      transform: ["none", "scale(0.55)", "scale(0.55)", "scale(1.15)", "none"],
    }),
];

/** The creators' work in the mission: a sound and a font. They react when the mouse reaches them. */
export function WorkTiles() {
  return (
    // The drawings leave room for a label, so they are moved to the middle here.
    <span
      aria-hidden
      className="inline-flex gap-[0.06em] align-[-0.06em] tracking-normal"
    >
      <Tile
        reactions={soundReactions}
        className="rounded-[0.12em] bg-ink dark:bg-surface [&_svg]:top-[10%]"
      >
        <AudioArt />
      </Tile>
      <Tile
        reactions={typeReactions}
        className="rounded-[0.12em] rounded-tr-[0.5em] bg-mint text-ink [&_svg]:left-[7%] [&_text]:origin-bottom [&_text]:[transform-box:fill-box]"
      >
        <FontsArt />
      </Tile>
    </span>
  );
}

type TileProps = {
  reactions: Reaction[];
  className: string;
  children: ReactNode;
};

function Tile({ reactions, className, children }: TileProps) {
  const lastRef = useRef<Reaction>(undefined);
  const runningRef = useRef<Animation[]>([]);

  const react = (tile: HTMLElement) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (runningRef.current.some(({ playState }) => playState === "running")) {
      return;
    }
    const choices = reactions.filter((reaction) => reaction !== lastRef.current);
    const reaction = choices[Math.floor(Math.random() * choices.length)];
    lastRef.current = reaction;
    runningRef.current = reaction(tile);
  };

  return (
    <span
      onPointerEnter={(event) =>
        event.pointerType !== "touch" && react(event.currentTarget)
      }
      // A finger can't hover. Scrolling past doesn't count as a tap.
      onPointerUp={(event) =>
        event.pointerType === "touch" && react(event.currentTarget)
      }
      className={`relative size-[0.82em] overflow-hidden ${className}`}
    >
      {children}
    </span>
  );
}
