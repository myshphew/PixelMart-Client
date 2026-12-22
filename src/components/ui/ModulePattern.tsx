/** Loose modules from the logo's grid, bleeding off the panel's edge. */
export function ModulePattern({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 480 400"
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      <path d="M160 0H320V150H170A10 10 0 0 1 160 140Z" fill="#2f2189" />
      <path d="M330 0H480V150A150 150 0 0 1 330 0Z" className="fill-sunshine" />
      <path d="M10 310V170A10 10 0 0 1 20 160H160V310Z" fill="#fff" />
      <path d="M170 160H320A150 150 0 0 1 170 310Z" className="fill-coral" />
      <rect x="330" y="160" width="150" height="150" rx="10" className="fill-sky" />
      <path d="M170 400V330A10 10 0 0 1 180 320H310A10 10 0 0 1 320 330V400Z" className="fill-mint" />
      <path d="M330 400A150 150 0 0 1 480 320V400Z" fill="#fff" />
    </svg>
  );
}
