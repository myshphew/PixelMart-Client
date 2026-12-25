/** The first stop for the Tab key, past the menu. Hidden until then. */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only z-50 rounded-xl bg-accent px-4 py-2 font-semibold text-accent-foreground focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
    >
      Skip to content
    </a>
  );
}
