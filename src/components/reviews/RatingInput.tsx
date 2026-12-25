"use client";

import { Star } from "lucide-react";
import type { Ref } from "react";
import { useController, type Control } from "react-hook-form";
import type { ReviewValues } from "@/lib/review-schema";

const labels = ["Poor", "Fair", "Good", "Very good", "Excellent"];

/** Five radio buttons drawn as stars. */
export function RatingInput({ control }: { control: Control<ReviewValues> }) {
  const { field, fieldState } = useController({ control, name: "rating" });
  const error = fieldState.error?.message;

  return (
    <fieldset aria-describedby={error && "rating-error"}>
      <legend className="font-semibold">Rating</legend>
      <div className="-ml-1.5 mt-2 flex items-center">
        {labels.map((label, index) => {
          const value = index + 1;
          return (
            <label
              key={value}
              className="cursor-pointer rounded-lg p-1.5 has-focus-visible:outline-2 has-focus-visible:outline-focus"
            >
              <input
                // The form focuses the first star when the rating is missing.
                ref={index === 0 ? (field.ref as Ref<HTMLInputElement>) : undefined}
                type="radio"
                name={field.name}
                value={value}
                checked={field.value === value}
                onChange={() => field.onChange(value)}
                onBlur={field.onBlur}
                className="sr-only"
              />
              <span className="sr-only">
                {value} {value === 1 ? "star" : "stars"}, {label}
              </span>
              <Star
                aria-hidden
                className={`size-8 ${
                  value <= field.value
                    ? "fill-sunshine text-sunshine"
                    : "fill-default text-foreground/40"
                }`}
              />
            </label>
          );
        })}
        <span aria-hidden className="ps-2 text-sm text-muted">
          {labels[field.value - 1]}
        </span>
      </div>
      {error && (
        <p id="rating-error" className="mt-1 text-sm text-danger">
          {error}
        </p>
      )}
    </fieldset>
  );
}
