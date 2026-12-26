import { Lock, ShieldCheck, EyeOff } from "lucide-react";

import { CoinMark } from "./CoinMark";

// Outline coin so it matches the blue stroke icons beside it.
function LineCoin({ className }: { className?: string }) {
  return <CoinMark tone="line" className={className} />;
}

// Only claims the current product can back up: virtual coins, parent approval, per-family data
// isolation, and no ads on the child's screen. No absolutes ("never") until the policy exists.
const cells = [
  {
    icon: LineCoin,
    title: "מטבעות וירטואליים בלבד",
    body: "אין חיבור לחשבון בנק ואין כסף אמיתי באפליקציה.",
  },
  {
    icon: ShieldCheck,
    title: "שליטה מלאה להורה",
    body: "כל משימה עוברת אישור, וכל הגדרה בידיים שלכם.",
  },
  {
    icon: Lock,
    title: "פרטיות למשפחה",
    body: "המידע של כל משפחה מופרד משאר המשפחות.",
  },
  {
    icon: EyeOff,
    title: "מסך נקי לילד",
    body: "המסך של הילד ממוקד, בלי פרסומות.",
  },
];

export function TrustStrip() {
  return (
    <section aria-labelledby="trust-headline" className="relative py-8 md:py-14">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <h2
          id="trust-headline"
          className="max-w-2xl text-xl font-semibold tracking-tight text-foreground md:text-2xl"
        >
          מה חשוב להורים לדעת לפני שמתחילים.
        </h2>

        {/* One container with hairline dividers (gap-px over a border-colored track) instead of
            four separate cards: it reads as a single statement of how the product behaves. */}
        <ul className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border shadow-sm sm:grid-cols-2 lg:grid-cols-4">
          {cells.map((cell) => {
            const Icon = cell.icon;
            return (
              <li key={cell.title} className="bg-card p-4 sm:p-5">
                <h3 className="flex items-center gap-2.5 text-base font-semibold text-foreground">
                  <Icon className="size-5 shrink-0 text-primary" />
                  {cell.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{cell.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
