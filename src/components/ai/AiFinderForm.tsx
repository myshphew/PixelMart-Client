"use client";

import { Button, FieldError, Label, TextArea, TextField } from "@heroui/react";
import { useState, type FormEvent } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MAX_NEED_LENGTH } from "@/lib/recommendations";

const examples = [
  "A dashboard UI kit for a finance app",
  "A serif font for a magazine",
  "Calm music for a product video",
];

type AiFinderFormProps = {
  onSubmit: (need: string) => void;
  isPending: boolean;
};

export function AiFinderForm({ onSubmit, isPending }: AiFinderFormProps) {
  const [need, setNeed] = useState("");
  const [isInvalid, setIsInvalid] = useState(false);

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
    <div className="light grid items-start gap-8 rounded-xl bg-sunshine p-6 text-ink [--danger:#8f1d1d] [--muted:#403b2c]! sm:p-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:p-14">
      <SectionHeading
        id="ai-finder-heading"
        title="Tell us what you’re making"
        description="Describe it in your own words. Our AI finder picks products from the marketplace that fit."
      />

      <div className="min-w-0">
        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            value={need}
            onChange={handleChange}
            maxLength={MAX_NEED_LENGTH}
            isInvalid={isInvalid}
            validationBehavior="aria"
          >
            <Label className="font-semibold">What do you need?</Label>
            <TextArea
              rows={4}
              placeholder="A minimal portfolio template for a photographer"
              className="resize-none rounded-2xl p-4 text-base sm:text-base"
            />
            <FieldError className="text-sm font-semibold">
              Describe what you need first.
            </FieldError>
          </TextField>
          <div className="mt-3 flex items-center justify-between gap-4">
            <span className="text-sm text-muted tabular-nums">
              {need.length}/{MAX_NEED_LENGTH}
              <span className="sr-only"> characters used</span>
            </span>
            <Button
              type="submit"
              isPending={isPending}
              className="h-11 px-5 md:h-11"
            >
              {isPending ? "Finding products…" : "Find products"}
            </Button>
          </div>
        </form>

        <p id="ai-finder-examples" className="mt-6 text-sm font-semibold">
          Or try one of these
        </p>
        <ul
          aria-labelledby="ai-finder-examples"
          className="mt-2 flex flex-wrap gap-2"
        >
          {examples.map((example) => (
            <li key={example}>
              <Button
                variant="outline"
                isDisabled={isPending}
                onPress={() => handleExample(example)}
                className="h-auto min-h-10 border-ink/30 py-2 text-left font-medium whitespace-normal hover:bg-ink/10 md:h-auto"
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
