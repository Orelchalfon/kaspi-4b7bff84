import { m } from "framer-motion";
import { Lock, ShieldCheck, EyeOff } from "lucide-react";

import { CoinMark } from "./CoinMark";
import { fadeUp, fadeUpItem, staggerContainer, viewportOnce } from "./motion/variants";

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
    body: "כל תגמול עובר אישור, וכל הגדרה בידיים שלכם.",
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
    <section aria-labelledby="trust-headline" className="relative py-10 md:py-14">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <m.h2
          id="trust-headline"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="max-w-2xl text-xl font-semibold tracking-tight text-foreground md:text-2xl"
        >
          מה חשוב להורים לדעת לפני שמתחילים.
        </m.h2>

        {/* One container with hairline dividers (gap-px over a border-colored track) instead of
            four separate cards: it reads as a single statement of how the product behaves. */}
        <m.ul
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border shadow-sm sm:grid-cols-2 lg:grid-cols-4"
        >
          {cells.map((cell) => {
            const Icon = cell.icon;
            return (
              <m.li key={cell.title} variants={fadeUpItem} className="bg-card p-5">
                <h3 className="flex items-center gap-2.5 text-base font-semibold text-foreground">
                  <Icon className="size-5 shrink-0 text-primary" />
                  {cell.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{cell.body}</p>
              </m.li>
            );
          })}
        </m.ul>
      </div>
    </section>
  );
}
