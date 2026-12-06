/**
 * Wave that sits at the bottom of a hero.
 * Colour it with the NEXT section's background via a text-* class,
 * e.g. className="text-white" or "text-paper".
 */
export function WaveDivider({
  className = "text-paper",
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={`relative z-10 -mb-px block h-12 w-full sm:h-16 lg:h-24 ${className}`}
    >
      <path
        fill="currentColor"
        d="M0,70 C180,118 360,118 560,80 C760,42 960,10 1160,34 C1290,50 1380,70 1440,82 L1440,120 L0,120 Z"
      />
    </svg>
  );
}
