import type { Block } from "@/components/layout/FamilyBlock";

const deepViolet = "fill-[#2f2189]";

/** The characters that stand in a line of large text. */
export const creators: Block[] = [
  {
    shape: "roundLeft",
    x: 0,
    width: 190,
    height: 210,
    color: "fill-coral",
    eyes: { xs: [66, 134], y: 130, radius: 29, rest: { x: 11, y: -4 } },
    mouth: { x: 100, y: 180, size: 24, color: deepViolet },
    face: { eyes: "open", mouth: "smile" },
  },
  {
    shape: "square",
    x: 200,
    width: 130,
    height: 150,
    color: "fill-sunshine",
    eyes: { xs: [240, 292], y: 160, radius: 21, rest: { x: 8, y: -5 } },
    mouth: { x: 266, y: 198, size: 17, color: "fill-ink" },
    face: { eyes: "open", mouth: "smile" },
  },
];

export const people: Block[] = [
  {
    shape: "dome",
    x: 0,
    width: 150,
    height: 160,
    color: "fill-sky",
    eyes: { xs: [75], y: 164, radius: 34, rest: { x: -12, y: -5 } },
    mouth: { x: 75, y: 212, size: 13, color: deepViolet },
    face: { eyes: "open", mouth: "small" },
  },
  {
    shape: "roundRight",
    x: 160,
    width: 186,
    height: 206,
    color: "fill-accent",
    line: "text-white",
    eyes: { xs: [218, 286], y: 134, radius: 28, rest: { x: -11, y: -4 } },
    mouth: { x: 252, y: 184, size: 23, color: "fill-sunshine" },
    face: { eyes: "open", mouth: "smile" },
  },
];

/** Sized by the text, so everything in the line grows with it. */
export const blocksClass = "inline-block h-[0.86em] w-auto align-[-0.06em]";
