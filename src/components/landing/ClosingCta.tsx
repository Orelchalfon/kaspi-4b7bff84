import { Link } from "@tanstack/react-router";
import { m } from "framer-motion";

import { KaspMark } from "@/components/brand/kasp-mark";
import { Button } from "@/components/ui/button";
import { GradientBorderCard } from "@/components/ui/gradient-border-card";

import { ctaInteractions } from "./motion/variants";

export function ClosingCta() {
  return (
    <section aria-labelledby="closing-headline" className="relative overflow-hidden bg-background">
      <div className="relative mx-auto max-w-3xl px-5 py-16 md:py-24">
        <GradientBorderCard contentClassName="px-6 py-12 text-center md:px-12 md:py-16">
          <h2
            id="closing-headline"
            className="text-3xl font-semibold tracking-tight text-balance text-foreground md:text-5xl"
          >
            מוכנים להתחיל את השגרה החדשה?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-balance text-muted-foreground">
            ההרשמה חינם ואין צורך בפרטי תשלום. מתחילים עם משימה אחת, ומשם השגרה בונה את עצמה.
          </p>

          {/* tabIndex=-1: see Hero.tsx. Keeps the button as the only keyboard stop. */}
          <m.div {...ctaInteractions} tabIndex={-1} className="mt-8 inline-block">
            <Button asChild size="lg" className="h-12 rounded-xl px-8 text-base font-semibold">
              <Link to="/signup">מתחילים בחינם</Link>
            </Button>
          </m.div>
        </GradientBorderCard>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-foreground/5 bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-center px-5 py-10 md:justify-start md:px-8">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <KaspMark className="h-4 w-4" />
          </span>
          <span className="text-sm font-semibold text-foreground">
            <bdi>Kasp</bdi>
          </span>
          <span className="text-xs text-muted-foreground">
            <bdi dir="ltr">© OCD&#123;ev&#125; 2026</bdi>
          </span>
        </div>
      </div>
    </footer>
  );
}
