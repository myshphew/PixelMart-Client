"use client";

import { useEffect, useRef, useState } from "react";
import {
  FamilyBlock,
  FLOOR,
  type Block,
  type Face,
} from "@/components/layout/FamilyBlock";
import { getGaze } from "@/lib/gaze";

const WIDTH = 500;
/** The top edge of the drawing. The tall block starts above 0. */
const TOP = -124;

const deepViolet = "fill-[#2f2189]";

/** From left to right, relatives of the blocks in the footer. */
const blocks: Block[] = [
  {
    shape: "square",
    x: 0,
    width: 140,
    height: 224,
    color: "fill-sunshine",
    eyes: { xs: [41, 99], y: 82, radius: 24, rest: { x: -9, y: -5 } },
    mouth: { x: 70, y: 126, size: 20, color: "fill-ink" },
    face: { eyes: "open", mouth: "smile" },
  },
  {
    shape: "roundRight",
    x: 150,
    width: 190,
    height: 320,
    color: "fill-coral",
    eyes: { xs: [205, 275], y: 8, radius: 30, rest: { x: -12, y: 2 } },
    mouth: { x: 240, y: 62, size: 25, color: deepViolet },
    face: { eyes: "open", mouth: "smile" },
    hat: (
      <rect x="150" y="-124" width="44" height="44" rx="8" className="fill-mint" />
    ),
  },
  {
    shape: "dome",
    x: 350,
    width: 150,
    height: 158,
    color: "fill-sky",
    eyes: { xs: [425], y: 158, radius: 34, rest: { x: -13, y: -7 } },
    mouth: { x: 425, y: 206, size: 13, color: deepViolet },
    face: { eyes: "open", mouth: "small" },
  },
];

type Mood = "watching" | "shy" | "peeking";

/** Each block's eyes, from left to right. */
const moods: Record<Mood, Face["eyes"][]> = {
  watching: ["open", "open", "open"],
  shy: ["closed", "closed", "closed"],
  peeking: ["closed", "wink", "closed"],
};

type Point = { x: number; y: number };

function lookAt(
  svg: SVGSVGElement,
  allPupils: (SVGGElement | null)[],
  point: Point,
) {
  const box = svg.getBoundingClientRect();
  const scale = box.width / WIDTH;

  blocks.forEach(({ eyes }, index) => {
    const pupils = allPupils[index];
    if (!pupils) return;
    const { xs, y, radius, rest = { x: 0, y: 0 } } = eyes;
    const middle = {
      x: box.left + ((xs[0] + xs[xs.length - 1]) / 2) * scale,
      y: box.top + (y - TOP) * scale,
    };
    const gaze = getGaze(middle, point, radius * 0.47);
    pupils.style.translate = `${gaze.x - rest.x}px ${gaze.y - rest.y}px`;
  });
}

/** About where the last letter in a text box is. */
function getTextEnd(input: HTMLInputElement): Point {
  const box = input.getBoundingClientRect();
  const x = Math.min(16 + input.value.length * 9, box.width - 16);
  return { x: box.left + x, y: box.top + box.height / 2 };
}

/**
 * The blocks next to the login and register forms. Their eyes follow the mouse
 * and the text, and shut while someone is in the password field.
 */
export function AuthBlocks({ greeting }: { greeting: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pupilsRef = useRef<(SVGGElement | null)[]>([]);
  const [mood, setMood] = useState<Mood>("watching");

  useEffect(() => {
    const svg = svgRef.current;
    const card = svg?.closest<HTMLElement>("[data-auth-card]");
    if (!svg || !card) return;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      lookAt(svg, pupilsRef.current, { x: event.clientX, y: event.clientY });
    };
    const handleLeave = () => {
      for (const pupils of pupilsRef.current) {
        if (pupils) pupils.style.translate = "";
      }
    };

    let frame = 0;
    // Waits a frame, until the focus has moved and the eye button has done its work.
    const handleForm = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const active = document.activeElement;
        const password = card.querySelector("[data-password]");
        if (password?.contains(active)) {
          const isShown = password.querySelector("input")?.type === "text";
          setMood(isShown ? "peeking" : "shy");
          return;
        }
        setMood("watching");
        if (active instanceof HTMLInputElement && card.contains(active)) {
          lookAt(svg, pupilsRef.current, getTextEnd(active));
        }
      });
    };

    const formEvents = ["focusin", "focusout", "input", "click"];
    card.addEventListener("pointermove", handleMove);
    card.addEventListener("pointerleave", handleLeave);
    for (const name of formEvents) card.addEventListener(name, handleForm);
    return () => {
      cancelAnimationFrame(frame);
      card.removeEventListener("pointermove", handleMove);
      card.removeEventListener("pointerleave", handleLeave);
      for (const name of formEvents) card.removeEventListener(name, handleForm);
    };
  }, []);

  const words: Record<Mood, string> = {
    watching: greeting,
    shy: "Not looking!",
    peeking: "Just one peek.",
  };

  return (
    <div
      aria-hidden
      className="flex items-end gap-4 px-6 pt-5 sm:gap-5 sm:px-10 sm:pt-6 lg:flex-col-reverse lg:items-stretch lg:gap-6 lg:px-8 lg:pt-10"
    >
      <svg
        ref={svgRef}
        viewBox={`0 ${TOP} ${WIDTH} ${FLOOR - TOP}`}
        className="block w-28 shrink-0 sm:w-48 lg:w-full"
      >
        {blocks.map((block, index) => (
          <FamilyBlock
            key={block.x}
            block={{
              ...block,
              face: { ...block.face, eyes: moods[mood][index] },
            }}
            pupilsRef={(element) => {
              pupilsRef.current[index] = element;
            }}
          />
        ))}
      </svg>
      <p className="relative mb-3 rounded-xl bg-white px-3.5 py-2.5 leading-tight font-semibold text-balance text-ink sm:mb-7 sm:px-4 sm:py-3 sm:text-lg lg:mb-0 lg:self-center lg:px-5 lg:py-4 lg:text-xl">
        {words[mood]}
        {/* Points left at the blocks on phones, and down at them on computers. */}
        <span className="absolute bottom-4 -left-1.5 size-4 rotate-45 rounded-[3px] bg-white lg:-bottom-1.5 lg:left-1/2 lg:-ml-2" />
      </p>
    </div>
  );
}
