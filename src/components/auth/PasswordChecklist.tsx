import { Check } from "lucide-react";
import { passwordRules } from "@/lib/auth-schemas";

/** Ticks off each password rule while typing. */
export function PasswordChecklist({ password }: { password: string }) {
  return (
    <ul aria-label="Password rules" className="mt-1.5 space-y-1.5 text-sm">
      {passwordRules.map(({ label, test }) => {
        const isMet = test(password);
        return (
          <li
            key={label}
            className={`flex items-center gap-2 ${isMet ? "" : "text-muted"}`}
          >
            <span
              aria-hidden
              className={`grid size-4 place-items-center rounded-sm ${
                isMet ? "bg-mint text-ink" : "border border-foreground/25"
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
