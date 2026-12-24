import { useEffect, useRef, type RefObject } from "react";
import { getGaze } from "@/lib/gaze";
import { getLineProgress } from "@/lib/line-progress";

/** Where the pupils are drawn, from the middle of each eye. */
const rest = { x: 15, y: -7 };
/** The pupils at the start and end of a line of text. */
const paths = {
  beside: { start: 0, end: 15, y: -7 },
  below: { start: -13, end: 13, y: 10 },
};
/** How far a pupil can go from the middle of its eye. */
const REACH = 17;

function look(pupils: SVGGElement, x: number, y: number) {
  pupils.style.translate = `${x - rest.x}px ${y - rest.y}px`;
}

function lookAtText(
  eyes: SVGGElement,
  pupils: SVGGElement,
  textarea: HTMLTextAreaElement,
) {
  if (!textarea.value) return look(pupils, rest.x, rest.y);

  // The box is beside the character, or below it on a phone.
  const isBeside =
    textarea.getBoundingClientRect().left > eyes.getBoundingClientRect().right;
  const { start, end, y } = isBeside ? paths.beside : paths.below;
  look(pupils, start + (end - start) * getLineProgress(textarea), y);
}

function lookAtMouse(
  eyes: SVGGElement,
  pupils: SVGGElement,
  mouse: PointerEvent,
) {
  const box = eyes.getBoundingClientRect();
  const middle = { x: box.left + box.width / 2, y: box.top + box.height / 2 };
  const { x, y } = getGaze(middle, mouse, REACH);
  look(pupils, x, y);
}

type FinderCharacterProps = {
  text: string;
  textareaRef: RefObject<HTMLTextAreaElement | null>;
  /** The area where the eyes follow the mouse. */
  panelRef: RefObject<HTMLElement | null>;
  className?: string;
};

/**
 * The AI finder's face, made of the logo's blocks. Its eyes follow the text
 * and the mouse, whichever moved last.
 */
export function FinderCharacter({
  text,
  textareaRef,
  panelRef,
  className,
}: FinderCharacterProps) {
  const eyesRef = useRef<SVGGElement>(null);
  const pupilsRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (!eyesRef.current || !pupilsRef.current || !textareaRef.current) return;
    lookAtText(eyesRef.current, pupilsRef.current, textareaRef.current);
  }, [text, textareaRef]);

  useEffect(() => {
    const panel = panelRef.current;
    const eyes = eyesRef.current;
    const pupils = pupilsRef.current;
    const textarea = textareaRef.current;
    if (!panel || !eyes || !pupils || !textarea) return;

    // Without React state, so moving the mouse doesn't render the form again.
    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === "mouse") lookAtMouse(eyes, pupils, event);
    };
    const handleLeave = () => lookAtText(eyes, pupils, textarea);
    panel.addEventListener("pointermove", handleMove);
    panel.addEventListener("pointerleave", handleLeave);
    return () => {
      panel.removeEventListener("pointermove", handleMove);
      panel.removeEventListener("pointerleave", handleLeave);
    };
  }, [panelRef, textareaRef]);

  return (
    <svg
      aria-hidden
      viewBox="0 -52 350 312"
      className={`overflow-visible ${className}`}
    >
      {/* Runs off the panel's edge */}
      <path d="M-118 150H-18A10 10 0 0 1 -8 160V260H-118Z" fill="#2f2189" />
      <path d="M240 150A110 110 0 0 1 350 260H240Z" className="fill-sky" />

      <path
        d="M0 260V116A116 116 0 0 1 116 0H222A10 10 0 0 1 232 10V260Z"
        className="fill-accent"
      />
      <rect x="184" y="-52" width="44" height="44" rx="8" className="fill-coral" />

      <g ref={eyesRef} fill="#fff">
        <circle cx="88" cy="112" r="36" />
        <circle cx="174" cy="112" r="36" />
      </g>
      <g
        ref={pupilsRef}
        className="fill-ink transition-[translate] duration-200 ease-out motion-reduce:translate-none!"
      >
        <circle cx="103" cy="105" r="16" />
        <circle cx="189" cy="105" r="16" />
      </g>
      <path d="M99 176H163A32 32 0 0 1 99 176Z" className="fill-sunshine" />
    </svg>
  );
}
