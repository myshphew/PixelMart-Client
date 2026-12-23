import type { Recommendations } from "@/types/recommendation";
import { API_URL } from "./api-url";

/** The server enforces the same limit. */
export const MAX_NEED_LENGTH = 300;

/** Asks the AI finder. The error's message is safe to show. */
export async function recommendProducts(
  need: string,
): Promise<Recommendations> {
  const response = await fetch(`${API_URL}/ai/recommend`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ need }),
  }).catch(() => undefined);

  if (response?.ok) return response.json();
  throw new Error(
    response?.status === 429
      ? "You’ve used it a lot just now. Wait a minute, or search the marketplace."
      : "Try again, or search the marketplace with the same words.",
  );
}
