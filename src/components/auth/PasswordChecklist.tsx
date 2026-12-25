import { Check } from "lucide-react";
import { passwordRules } from "@/lib/auth-schemas";

/** Ticks off each password rule while typing. */
export function PasswordChecklist({ password }: { password: string }) {
  return (
    <ul
      aria-label="Password rules"
      className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-sm"
    >
      {passwordRules.map(({ label, test }) => {
        const isMet = test(password);
        return (
          <li
            key={label}
            className={`flex items-center gap-1.5 ${isMet ? "" : "text-muted"}`}
          >
            {/* Round, so it doesn't look like a box to tick. */}
            <span
              aria-hidden
              className={`grid size-4 place-items-center rounded-full ${
                isMet ? "bg-mint text-ink" : "bg-default"
              }`}
            >
              {isMet && <Check className="size-3" strokeWidth={3} />}
            </span>
            {label}
            <span className="sr-only">{isMet ? ": done" : ": not yet"}</span>
          </li>
        );
      })}
    </ul>
  );
}
