"use client";

import { Button, FieldError, Label, TextArea, TextField } from "@heroui/react";
import { useRef, useState, type FormEvent } from "react";
import { MAX_NEED_LENGTH } from "@/lib/recommendations";
import { FinderCharacter } from "./FinderCharacter";

const examples = [
  "A dashboard UI kit for a finance app",
  "A serif font for a magazine",
  "Calm music for a product video",
];

type AiFinderFormProps = {
  hasCharacter?: boolean;
  onSubmit: (need: string) => void;
  isPending: boolean;
};

export function AiFinderForm({
  hasCharacter = false,
  onSubmit,
  isPending,
}: AiFinderFormProps) {
  const [need, setNeed] = useState("");
  const [isInvalid, setIsInvalid] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (isPending) return;

    const trimmed = need.trim();
    setIsInvalid(!trimmed);
    if (trimmed) onSubmit(trimmed);
  }

  function handleChange(value: string) {
    setNeed(value);
    setIsInvalid(false);
  }

  function handleExample(example: string) {
    handleChange(example);
    onSubmit(example);
  }

  return (
    // The panel is yellow in both themes, so its contents stay light.
    <div
      ref={panelRef}
      className="light grid gap-6 overflow-hidden rounded-[3rem] bg-sunshine p-6 text-ink [--danger:#8f1d1d]! [--muted:#403b2c]! sm:p-10 md:grid-cols-[1fr_1.15fr] md:gap-10 lg:gap-16 lg:p-16"
    >
      <div className="flex flex-col">
        {hasCharacter && (
          <FinderCharacter
            text={need}
            textareaRef={textareaRef}
            panelRef={panelRef}
            className="mb-7 w-52 md:order-last md:mt-auto md:-mb-10 md:w-full md:max-w-87.5 lg:-mb-16"
          />
        )}
        <div className="md:pb-8">
          <h2
            id="ai-finder-heading"
            className="text-4xl leading-[1.08] font-extrabold tracking-display text-balance lg:text-5xl"
          >
            Tell us what you’re making
          </h2>
          <p className="mt-4 max-w-md text-lg text-pretty text-muted lg:mt-5">
            Describe it in your own words. Our AI finder picks products from the
            marketplace that fit.
          </p>
        </div>
      </div>

      <div className="min-w-0">
        <form
          onSubmit={handleSubmit}
          className={
            hasCharacter ? "relative rounded-3xl bg-white p-5 sm:p-7" : undefined
          }
        >
          {hasCharacter && <BubbleTail />}
          <TextField
            fullWidth
            value={need}
            onChange={handleChange}
            maxLength={MAX_NEED_LENGTH}
            isInvalid={isInvalid}
            validationBehavior="aria"
          >
            <Label
              className={
                hasCharacter
                  ? "mb-2 text-2xl font-extrabold tracking-[-0.02em]"
                  : "mb-1 text-lg font-bold"
              }
            >
              What do you need?
            </Label>
            <TextArea
              ref={textareaRef}
              rows={3}
              placeholder="A minimal portfolio template for a photographer"
              className={`resize-none rounded-2xl px-5 py-4 text-lg sm:text-lg ${hasCharacter ? "[--field-background:var(--surface-secondary)]" : ""}`}
            />
            <FieldError className="text-base font-semibold">
              Describe what you need first.
            </FieldError>
          </TextField>
          <div className="mt-4 flex items-center justify-between gap-4">
            <span className="text-sm text-muted tabular-nums">
              {need.length}/{MAX_NEED_LENGTH}
              <span className="sr-only"> characters used</span>
            </span>
            <Button
              type="submit"
              isPending={isPending}
              className="h-12 px-6 text-base md:h-12"
            >
              {isPending ? "Finding products…" : "Find products"}
            </Button>
          </div>
        </form>

        <p id="ai-finder-examples" className="mt-7 font-bold">
          Or try one of these
        </p>
        <ul
          aria-labelledby="ai-finder-examples"
          className="mt-3 flex flex-wrap gap-2.5"
        >
          {examples.map((example) => (
            <li key={example}>
              <Button
                variant="outline"
                isDisabled={isPending}
                onPress={() => handleExample(example)}
                className="h-auto min-h-11 border-ink/30 py-2 text-left text-[0.9375rem] font-medium whitespace-normal hover:bg-ink/10 md:h-auto"
              >
                {example}
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Points from the speech bubble to the character. */
function BubbleTail() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 46 46"
      className="absolute right-full bottom-8 -mr-px hidden size-9 fill-white md:block lg:size-11.5"
    >
      <path d="M46 0V46H0C26 44 44 26 46 0Z" />
    </svg>
  );
}
