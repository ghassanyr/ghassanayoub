import { mark } from "@/lib/mark";

/** The G follows the text colour and the underscore the accent, so it suits both themes. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox={mark.tightViewBox} fill="none" aria-hidden="true" className={className}>
      <path d={mark.g} stroke="currentColor" strokeWidth={mark.stroke} />
      <rect {...mark.underscore} className="fill-accent" />
    </svg>
  );
}
