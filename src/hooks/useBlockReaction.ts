"use client";

import { useEffect, useRef, useState } from "react";
import type { Block, Face } from "@/components/layout/FamilyBlock";

type Reaction = {
  /** The faces to show one after another, each for its time in milliseconds. */
  faces: { face: Partial<Face>; time: number }[];
  /** How the whole face moves meanwhile. One step suits the size of the eyes. */
  move?: (step: number) => string[];
  /** Makes no sense for a block whose eyes are usually shut. */
  needsOpenEyes?: boolean;
  needsTwoEyes?: boolean;
};

const reactions: Reaction[] = [
  {
    // Blinks twice
    faces: [
      { face: { eyes: "closed" }, time: 130 },
      { face: {}, time: 140 },
      { face: { eyes: "closed" }, time: 130 },
    ],
    needsOpenEyes: true,
  },
  {
    // Winks
    faces: [{ face: { eyes: "wink", mouth: "smile" }, time: 750 }],
    move: () => ["none", "rotate(7deg)", "rotate(7deg)", "none"],
    needsTwoEyes: true,
  },
  {
    // Jumps in surprise
    faces: [{ face: { eyes: "wide", mouth: "round" }, time: 800 }],
    move: (step) => [
      "none",
      `translateY(${-step}px) scale(1.08)`,
      "none",
      "none",
      "none",
    ],
  },
  {
    // Laughs
    faces: [{ face: { eyes: "happy", mouth: "grin" }, time: 1000 }],
    move: (step) => bounce(`translateY(${-step * 0.7}px)`, "none", 4),
  },
  {
    // Looks left, then right
    faces: [{ face: {}, time: 1100 }],
    move: (step) => {
      const left = `translateX(${-step * 1.3}px) scaleX(0.92)`;
      const right = `translateX(${step * 1.3}px) scaleX(0.92)`;
      return ["none", left, left, right, right, "none"];
    },
    needsOpenEyes: true,
  },
  {
    // Shakes its head
    faces: [{ face: { eyes: "annoyed", mouth: "frown" }, time: 900 }],
    move: (step) =>
      bounce(`translateX(${-step * 0.8}px)`, `translateX(${step * 0.8}px)`, 3),
  },
  {
    // Nods off, then wakes with a start
    faces: [
      { face: { eyes: "closed", mouth: "small" }, time: 900 },
      { face: { eyes: "wide", mouth: "round" }, time: 350 },
    ],
    move: (step) => [
      "none",
      `translateY(${step * 0.3}px)`,
      `translateY(${step * 0.6}px)`,
      `translateY(${step * 0.8}px)`,
      `translateY(${-step * 0.6}px)`,
      "none",
    ],
    needsOpenEyes: true,
  },
];

/** Plays a random short reaction, then goes back to the block's usual face. */
export function useBlockReaction({ eyes, face: usualFace }: Block) {
  const [face, setFace] = useState<Partial<Face>>();
  const faceRef = useRef<SVGGElement>(null);
  const lastRef = useRef<Reaction>(undefined);
  const timersRef = useRef<number[]>([]);

  // Next.js can hide a page and show it again later, so don't stop halfway.
  useEffect(
    () => () => {
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
      setFace(undefined);
    },
    [],
  );

  const react = () => {
    const isReacting = timersRef.current.length > 0;
    if (isReacting) return;
    const isStill = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const choices = reactions.filter(
      (reaction) =>
        reaction !== lastRef.current &&
        (!reaction.needsOpenEyes || usualFace?.eyes === "open") &&
        (!reaction.needsTwoEyes || eyes.xs.length > 1) &&
        // Without its movement, there has to be a different face to see.
        (!isStill || reaction.faces.some(({ face }) => face.eyes)),
    );
    const reaction = choices[Math.floor(Math.random() * choices.length)];
    lastRef.current = reaction;

    let time = 0;
    for (const step of reaction.faces) {
      if (time === 0) setFace(step.face);
      else timersRef.current.push(window.setTimeout(setFace, time, step.face));
      time += step.time;
    }
    timersRef.current.push(
      window.setTimeout(() => {
        timersRef.current = [];
        setFace(undefined);
      }, time),
    );

    if (reaction.move && !isStill) {
      faceRef.current?.animate(
        { transform: reaction.move(eyes.radius * 0.4), easing: "ease-in-out" },
        time,
      );
    }
  };

  return {
    face: face ? ({ eyes: "open", ...usualFace, ...face } as Face) : usualFace,
    faceRef,
    react,
  };
}

/** Goes back and forth between two places, starting and ending at rest. */
function bounce(there: string, back: string, times: number) {
  return ["none", ...Array.from({ length: times }, () => [there, back]).flat(), "none"];
}
