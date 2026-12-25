"use client";

import { useEffect, useRef } from "react";
import {
  FamilyBlock,
  FLOOR,
  type Block,
} from "@/components/layout/FamilyBlock";
import { getGaze } from "@/lib/gaze";

/** The top edge of the drawing, just above the tallest block. */
const TOP = 36;

type LineBlocksProps = { blocks: Block[]; width: number; className?: string };

/** A few blocks standing in a line of text. Their eyes follow the mouse over the heading. */
export function LineBlocks({ blocks, width, className }: LineBlocksProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pupilsRef = useRef<(SVGGElement | null)[]>([]);

  useEffect(() => {
    const svg = svgRef.current;
    const heading = svg?.closest("h1");
    if (!svg || !heading) return;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = svg.getBoundingClientRect();
      const scale = box.width / width;

      blocks.forEach(({ eyes }, index) => {
        const pupils = pupilsRef.current[index];
        if (!pupils) return;
        const { xs, y, radius, rest = { x: 0, y: 0 } } = eyes;
        const middle = {
          x: box.left + ((xs[0] + xs[xs.length - 1]) / 2) * scale,
          y: box.top + (y - TOP) * scale,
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
    heading.addEventListener("pointermove", handleMove);
    heading.addEventListener("pointerleave", handleLeave);
    return () => {
      heading.removeEventListener("pointermove", handleMove);
      heading.removeEventListener("pointerleave", handleLeave);
    };
  }, [blocks, width]);

  return (
    <svg
      ref={svgRef}
      aria-hidden
      viewBox={`0 ${TOP} ${width} ${FLOOR - TOP}`}
      className={className}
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
  );
}
