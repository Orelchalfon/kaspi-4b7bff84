/**
 * A drawn coin. Lucide's `Coins` glyph reads as a chain link at 12-16px, so the landing page
 * draws its own.
 *
 * - `gold` (default): the filled gold coin used inside the demo UI, where gold means coins
 *   (DESIGN.md: The Coin Rarity Rule).
 * - `line`: a stroked outline in `currentColor`, matching the Lucide icons around it so it takes
 *   the surrounding brand blue (e.g. the trust strip).
 */
export function CoinMark({
  className,
  tone = "gold",
}: {
  className?: string;
  tone?: "gold" | "line";
}) {
  if (tone === "line") {
    return (
      <svg
        viewBox="0 0 24 24"
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        focusable="false"
      >
        <circle cx="12" cy="12" r="9.5" />
        <circle cx="12" cy="12" r="5.75" />
        <path d="M9.4 10.4A3.2 3.2 0 0 1 12 8.8" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden focusable="false">
      <circle cx="12" cy="12" r="10.5" fill="var(--coin)" />
      <circle
        cx="12"
        cy="12"
        r="7.25"
        fill="none"
        stroke="var(--coin-foreground)"
        strokeOpacity="0.4"
        strokeWidth="1.5"
      />
      <path
        d="M8.6 10.2A4 4 0 0 1 12 8"
        fill="none"
        stroke="var(--coin-foreground)"
        strokeOpacity="0.55"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
