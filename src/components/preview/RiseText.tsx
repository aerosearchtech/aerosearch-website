/** Seconds between one letter and the next. */
const STAGGER = 0.03;

/**
 * Headline lines whose letters rise one by one out of a mask. Pure CSS, so it
 * plays from the static HTML before any script loads; reduced motion shows it set.
 */
export default function RiseText({ lines, accent }: { lines: readonly string[]; accent: number }) {
  let n = 0;
  return lines.map((line, li) => (
    <span key={line} aria-hidden className={`block overflow-hidden pb-[0.05em] ${li === accent ? "text-survey" : ""}`}>
      {[...line].map((ch, ci) => (
        <span
          key={ci}
          className="inline-block whitespace-pre animate-letter-rise motion-reduce:animate-none"
          style={{ animationDelay: `${(n++ * STAGGER).toFixed(2)}s` }}
        >
          {ch}
        </span>
      ))}
    </span>
  ));
}
