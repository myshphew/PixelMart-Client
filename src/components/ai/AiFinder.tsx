"use client";

import { useMutation } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import { recommendProducts } from "@/lib/recommendations";
import { AiFinderForm } from "./AiFinderForm";
import { AiFinderResults } from "./AiFinderResults";

type AiFinderProps = {
  /** Adds the finder's character, asking its question in a speech bubble. */
  hasCharacter?: boolean;
};

/** Describe a need, get matching products. Used on Home and Explore Products. */
export function AiFinder({ hasCharacter }: AiFinderProps) {
  const finder = useMutation({ mutationFn: recommendProducts });
  const resultsRef = useRef<HTMLDivElement>(null);

  // Results sit below the form, often off screen, so bring them into view.
  useEffect(() => {
    if (!finder.isPending) return;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    resultsRef.current?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "nearest",
    });
  }, [finder.isPending]);

  return (
    <div>
      <AiFinderForm
        hasCharacter={hasCharacter}
        onSubmit={finder.mutate}
        isPending={finder.isPending}
      />
      <div ref={resultsRef} className="scroll-mt-24">
        <AiFinderResults
          need={finder.variables ?? ""}
          status={finder.status}
          result={finder.data}
          errorMessage={finder.error?.message}
          onRetry={finder.mutate}
        />
      </div>
    </div>
  );
}
