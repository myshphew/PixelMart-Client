import type { ReactNode, Ref } from "react";
import { useBlockReaction } from "@/hooks/useBlockReaction";

/** The bottom edge that every block stands on. */
export const FLOOR = 250;

export type Face = {
  eyes: "open" | "wide" | "wink" | "annoyed" | "happy" | "closed";
  mouth?: "smile" | "grin" | "small" | "straight" | "round" | "frown";
};

export type Block = {
  shape: "square" | "dome" | "roundLeft" | "roundRight";
  x: number;
  width: number;
  height: number;
  color: string;
  /** The color of closed eyes, when ink would be too dark on the block. */
  line?: string;
  eyes: {
    /** The middle of each eye. */
    xs: number[];
    y: number;
    radius: number;
    /** Where the pupils rest, from the middle of the eye. */
    rest?: { x: number; y: number };
  };
  /** The top middle of the mouth, and half its width. */
  mouth: { x: number; y: number; size: number; color: string };
  /** The usual face. */
  face?: Face;
  hat?: ReactNode;
};

type FamilyBlockProps = { block: Block; pupilsRef: Ref<SVGGElement> };

/** One block of the footer's family. It reacts for a moment when the mouse reaches it. */
export function FamilyBlock({ block, pupilsRef }: FamilyBlockProps) {
  const { color, line = "text-ink", hat, eyes, mouth } = block;
  const { face, faceRef, react } = useBlockReaction(block);

  return (
    <g
      onPointerEnter={(event) => event.pointerType !== "touch" && react()}
      // A finger can't hover. Scrolling past doesn't count as a tap.
      onPointerUp={(event) => event.pointerType === "touch" && react()}
      className={line}
    >
      <path d={getOutline(block)} className={color} />
      {hat}
      {/* Ignored by the mouse, so a changing face can't set off the next reaction. */}
      <g
        ref={faceRef}
        className="pointer-events-none"
        style={{ transformOrigin: `${mouth.x}px ${eyes.y}px` }}
      >
        {face && <Eyes block={block} look={face.eyes} pupilsRef={pupilsRef} />}
        {face?.mouth && <Mouth {...mouth} look={face.mouth} />}
      </g>
    </g>
  );
}

type EyesProps = {
  block: Block;
  look: Face["eyes"];
  pupilsRef: Ref<SVGGElement>;
};

function Eyes({ block, look, pupilsRef }: EyesProps) {
  const { xs, y, radius, rest = { x: 0, y: 0 } } = block.eyes;
  const isShut = (index: number) =>
    look === "happy" || look === "closed" || (look === "wink" && index > 0);
  const size = look === "wide" ? radius * 1.12 : radius;

  return (
    <>
      <g fill="#fff">
        {xs.map((x, index) =>
          isShut(index) ? null : <circle key={x} cx={x} cy={y} r={size} />,
        )}
      </g>
      {/* The pupils stay here while the eyes are shut, so they keep following the mouse. */}
      <g
        ref={pupilsRef}
        className="fill-ink transition-[translate] duration-200 ease-out motion-reduce:translate-none!"
      >
        {xs.map((x, index) => (
          <circle
            key={x}
            cx={x + rest.x}
            cy={y + rest.y}
            r={radius * (look === "wide" ? 0.3 : 0.44)}
            className={isShut(index) ? "hidden" : undefined}
          />
        ))}
      </g>
      {xs.map((x, index) => {
        if (look === "annoyed") {
          const tilt = xs.length === 1 ? 12 : index === 0 ? 18 : -18;
          return (
            <path
              key={x}
              d={getEyelid(radius + 1)}
              transform={`translate(${x} ${y}) rotate(${tilt})`}
              className={block.color}
            />
          );
        }
        if (!isShut(index)) return null;
        return look === "closed" ? (
          <Bar key={x} x={x} y={y} width={radius * 1.9} />
        ) : (
          <Arch key={x} x={x} y={y} radius={radius * 0.7} />
        );
      })}
    </>
  );
}

type MouthProps = Block["mouth"] & { look: NonNullable<Face["mouth"]> };

function Mouth({ x, y, size, color, look }: MouthProps) {
  switch (look) {
    case "round":
      return <circle cx={x} cy={y + size * 0.65} r={size * 0.65} className={color} />;
    case "straight":
      return (
        <g className="text-ink">
          <Bar x={x} y={y + 4} width={size * 2} />
        </g>
      );
    case "frown": {
      const r = size * 0.85;
      return (
        <path
          d={`M${x - r} ${y + r}a${r} ${r} 0 0 1 ${r * 2} 0Z`}
          className={color}
        />
      );
    }
    default: {
      const r = size * { smile: 1, grin: 1.25, small: 0.75 }[look];
      return (
        <path
          d={`M${x - r} ${y}h${r * 2}a${r} ${r} 0 0 1 ${-r * 2} 0Z`}
          className={color}
        />
      );
    }
  }
}

type BarProps = { x: number; y: number; width: number };

/** A straight mouth or a sleeping eye, from its middle. */
function Bar({ x, y, width }: BarProps) {
  return (
    <rect
      x={x - width / 2}
      y={y - 4}
      width={width}
      height="8"
      rx="4"
      fill="currentColor"
    />
  );
}

/** An eye squeezed shut by a smile. */
function Arch({ x, y, radius }: { x: number; y: number; radius: number }) {
  return (
    <path
      d={`M${x - radius} ${y + radius / 2}a${radius} ${radius} 0 0 1 ${radius * 2} 0`}
      fill="none"
      stroke="currentColor"
      strokeWidth="8"
      strokeLinecap="round"
    />
  );
}

/** Covers the top third of an eye around 0,0. */
function getEyelid(radius: number) {
  const y = radius * -0.3;
  const x = Math.sqrt(radius ** 2 - y ** 2);
  return `M${-x} ${y}A${radius} ${radius} 0 0 1 ${x} ${y}Z`;
}

/** A block standing on the floor, with the logo's small or big corners. */
function getOutline({ shape, x, width, height }: Block) {
  const small = 9;
  const big =
    shape === "dome" ? width / 2 : Math.min(width * 0.62, height * 0.7);
  const left = shape === "dome" || shape === "roundLeft" ? big : small;
  const right = shape === "dome" || shape === "roundRight" ? big : small;
  const top = FLOOR - height;
  return `M${x} ${FLOOR}V${top + left}a${left} ${left} 0 0 1 ${left} ${-left}H${x + width - right}a${right} ${right} 0 0 1 ${right} ${right}V${FLOOR}Z`;
}
