"use client";

import { useEffect, useRef } from "react";
import { getGaze } from "@/lib/gaze";
import { FamilyBlock, FLOOR, type Block } from "./FamilyBlock";

const WIDTH = 1610;

const deepViolet = "fill-[#2f2189]";
const calm = { eyes: "open", mouth: "smile" } as const;

/** From left to right. The second one is the AI finder's character. */
const blocks: Block[] = [
  {
    // Shy: its face only shows while it reacts.
    shape: "square",
    x: 0,
    width: 90,
    height: 84,
    color: deepViolet,
    line: "text-white",
    eyes: { xs: [29, 61], y: 194, radius: 13 },
    mouth: { x: 45, y: 216, size: 11, color: "fill-sunshine" },
  },
  {
    shape: "roundLeft",
    x: 100,
    width: 180,
    height: 200,
    color: "fill-accent",
    line: "text-white",
    eyes: { xs: [159, 225], y: 134, radius: 28, rest: { x: 11, y: -6 } },
    mouth: { x: 192, y: 184, size: 24, color: "fill-sunshine" },
    face: calm,
    hat: <rect x="244" y="6" width="34" height="34" rx="7" className="fill-coral" />,
  },
  {
    shape: "dome",
    x: 290,
    width: 176,
    height: 128,
    color: "fill-sky",
    eyes: { xs: [378], y: 186, radius: 36, rest: { x: -12, y: -6 } },
    mouth: { x: 378, y: 228, size: 11, color: deepViolet },
    face: { eyes: "open" },
  },
  {
    shape: "square",
    x: 476,
    width: 126,
    height: 216,
    color: "fill-sunshine",
    eyes: { xs: [512, 566], y: 88, radius: 22, rest: { x: 0, y: 9 } },
    mouth: { x: 539, y: 130, size: 20, color: "fill-ink" },
    face: { eyes: "open", mouth: "straight" },
  },
  {
    shape: "roundRight",
    x: 612,
    width: 184,
    height: 150,
    color: "fill-coral",
    eyes: { xs: [667, 729], y: 156, radius: 26, rest: { x: -11, y: -4 } },
    mouth: { x: 698, y: 200, size: 20, color: deepViolet },
    face: calm,
  },
  {
    shape: "square",
    x: 806,
    width: 104,
    height: 92,
    color: "fill-mint",
    eyes: { xs: [837, 879], y: 194, radius: 17, rest: { x: 0, y: -7 } },
    mouth: { x: 858, y: 219, size: 12, color: deepViolet },
    face: { eyes: "open" },
  },
  {
    shape: "dome",
    x: 920,
    width: 172,
    height: 196,
    color: deepViolet,
    line: "text-white",
    eyes: { xs: [974, 1038], y: 132, radius: 27, rest: { x: 10, y: 4 } },
    mouth: { x: 1006, y: 173, size: 20, color: "fill-coral" },
    face: { eyes: "open", mouth: "round" },
  },
  {
    shape: "square",
    x: 1102,
    width: 150,
    height: 118,
    color: "fill-sunshine",
    eyes: { xs: [1154, 1202], y: 184, radius: 18 },
    mouth: { x: 1178, y: 204, size: 20, color: "fill-coral" },
    face: { eyes: "closed", mouth: "small" },
  },
  {
    shape: "roundLeft",
    x: 1262,
    width: 178,
    height: 164,
    color: "fill-coral",
    eyes: { xs: [1323, 1385], y: 150, radius: 26, rest: { x: 8, y: -9 } },
    mouth: { x: 1354, y: 196, size: 20, color: "fill-ink" },
    face: calm,
  },
  {
    shape: "roundRight",
    x: 1450,
    width: 160,
    height: 220,
    color: "fill-sky",
    eyes: { xs: [1498, 1558], y: 98, radius: 25, rest: { x: -10, y: 5 } },
    mouth: { x: 1528, y: 142, size: 20, color: deepViolet },
    face: calm,
  },
];

/** A row of blocks on the page's bottom edge. They watch the mouse and react when it reaches them. */
export function BlockFamily() {
  const svgRef = useRef<SVGSVGElement>(null);
  const pupilsRef = useRef<(SVGGElement | null)[]>([]);

  useEffect(() => {
    const svg = svgRef.current;
    const footer = svg?.closest("footer");
    if (!svg || !footer) return;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = svg.getBoundingClientRect();
      const scale = box.width / WIDTH;

      blocks.forEach(({ eyes }, index) => {
        const pupils = pupilsRef.current[index];
        if (!pupils) return;
        const { xs, y, radius, rest = { x: 0, y: 0 } } = eyes;
        const middle = {
          x: box.left + ((xs[0] + xs[xs.length - 1]) / 2) * scale,
          y: box.top + y * scale,
        };
        const gaze = getGaze(middle, event, radius * 0.47);
        pupils.style.translate = `${gaze.x - rest.x}px ${gaze.y - rest.y}px`;
      });
    };
    const handleLeave = () => {
      for (const pupils of pupilsRef.current) {
        if (pupils) pupils.style.translate = "";
      }
    };
    footer.addEventListener("pointermove", handleMove);
    footer.addEventListener("pointerleave", handleLeave);
    return () => {
      footer.removeEventListener("pointermove", handleMove);
      footer.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return (
    <div className="overflow-hidden">
      {/* A phone is too narrow for everyone, so it shows the second to the fifth. */}
      <svg
        ref={svgRef}
        aria-hidden
        viewBox={`0 0 ${WIDTH} ${FLOOR}`}
        className="-ml-[13.6%] block w-[228%] max-w-none md:ml-0 md:w-full"
      >
        {blocks.map((block, index) => (
          <FamilyBlock
            key={block.x}
            block={block}
            pupilsRef={(element) => {
              pupilsRef.current[index] = element;
            }}
          />
        ))}
      </svg>
    </div>
  );
}
