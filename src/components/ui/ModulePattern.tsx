/**
 * Loose modules from the logo's grid, bleeding off the panel's edge. When there
 * isn't room for all of them, the right and bottom ones stay.
 */
export function ModulePattern({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 480 400"
      preserveAspectRatio="xMaxYMax slice"
      className={className}
    >
      <path d="M170 0H320V150H180A10 10 0 0 1 170 140Z" fill="#2f2189" />
      <path d="M330 0H480V150A150 150 0 0 1 330 0Z" className="fill-sunshine" />
      {/* Hidden at the widths that would cut it in half. */}
      <path d="M10 310V170A10 10 0 0 1 20 160H160V310Z" className="fill-white md:max-xl:hidden" />
      <path d="M170 160H320A150 150 0 0 1 170 310Z" className="fill-coral" />
      <path d="M480 160V310H340A10 10 0 0 1 330 300V170A10 10 0 0 1 340 160Z" className="fill-sky" />
      <path d="M170 400V330A10 10 0 0 1 180 320H310A10 10 0 0 1 320 330V400Z" className="fill-mint" />
      <path d="M330 470A150 150 0 0 1 480 320V470Z" fill="#2f2189" />
    </svg>
  );
}
