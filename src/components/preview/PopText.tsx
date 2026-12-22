/** Seconds between one letter appearing and the next. */
const STAGGER = 0.05;

/**
 * Order in which the letters appear: a fixed shuffle (seeded, so the server
 * and the browser agree), which reads as random and never changes per visit.
 */
function shuffledOrder(count: number): number[] {
  const order = Array.from({ length: count }, (_, i) => i);
  let seed = 7;
  for (let i = count - 1; i > 0; i--) {
    seed = (seed * 16807) % 2147483647;
    const j = seed % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  // order[k] is the k-th letter to appear; invert it to a rank per letter.
  const rank = new Array<number>(count);
  order.forEach((letter, k) => (rank[letter] = k));
  return rank;
}

/**
 * Headline lines whose letters pop in one at a time, in random order, until
 * the words are whole. Pure CSS, so it plays from the static HTML before any
 * script loads; reduced motion shows it set.
 */
export default function PopText({ lines, accent }: { lines: readonly string[]; accent: number }) {
  const rank = shuffledOrder(lines.join("").length);
  let n = 0;
  return lines.map((line, li) => (
    <span key={line} aria-hidden className={`block ${li === accent ? "text-survey" : ""}`}>
      {[...line].map((ch, ci) => (
        <span
          key={ci}
          className="inline-block animate-letter-pop motion-reduce:animate-none"
          style={{ animationDelay: `${(rank[n++] * STAGGER).toFixed(2)}s` }}
        >
          {ch}
        </span>
      ))}
    </span>
  ));
}
