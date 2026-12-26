import { Link } from "@tanstack/react-router";
import { AnimatePresence, m, useInView, useReducedMotion } from "framer-motion";
import { ArrowDown, Check, PiggyBank, ShieldCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";
import { CoinMark } from "./CoinMark";
import { ctaInteractions, deviceFrameReveal, easeOutSoft } from "./motion/variants";
import { Signed } from "./Signed";
import { useCountUp } from "./use-count-up";

const BASE_BALANCE = 128;
// Wallet gain after the automatic 10% savings split on a +10 task (+9 wallet, +1 savings).
const WALLET_GAIN = 9;
const FINAL_BALANCE = BASE_BALANCE + WALLET_GAIN;

/**
 * Drives the looping in-app demo: idle → task completes → (toast + balance bump) →
 * hold → reset → repeat. Only loops while `run` is true (in view, motion allowed).
 * When paused with `staticDone` it settles on the completed state for a readable
 * reduced-motion baseline.
 */
function useDemoLoop(run: boolean, staticDone: boolean): boolean {
  const [done, setDone] = useState(staticDone);

  useEffect(() => {
    if (!run) {
      if (staticDone) setDone(true);
      return;
    }
    let timers: ReturnType<typeof setTimeout>[] = [];
    const cycle = () => {
      setDone(false);
      const complete = setTimeout(() => setDone(true), 1200);
      const restart = setTimeout(cycle, 4200);
      timers = [complete, restart];
    };
    cycle();
    return () => timers.forEach((t) => clearTimeout(t));
  }, [run, staticDone]);

  return done;
}

/**
 * True after the visitor first scrolls, taps, or presses a key. The demo loop waits for this
 * so the hero settles into one static frame for first paint: a page that keeps repainting
 * forever never "finishes" for Speed Index, and mid-fade colors read as contrast failures.
 */
function useFirstInteraction(): boolean {
  const [engaged, setEngaged] = useState(false);

  useEffect(() => {
    const events = ["scroll", "pointerdown", "keydown", "touchstart"] as const;
    const onEngage = () => setEngaged(true);
    events.forEach((e) => window.addEventListener(e, onEngage, { once: true, passive: true }));
    return () => events.forEach((e) => window.removeEventListener(e, onEngage));
  }, []);

  return engaged;
}

/** False while the tab is in the background, so the loop doesn't burn CPU nobody sees. */
function usePageVisible(): boolean {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const onChange = () => setVisible(document.visibilityState === "visible");
    onChange();
    document.addEventListener("visibilitychange", onChange);
    return () => document.removeEventListener("visibilitychange", onChange);
  }, []);

  return visible;
}

export function Hero() {
  return (
    <section
      aria-labelledby="hero-headline"
      className="relative overflow-hidden pt-28 pb-12 md:pt-36 md:pb-16"
    >
      <CyanWash />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 md:grid-cols-[1.05fr_1fr] md:gap-16 md:px-8">
        <div className="text-start">
          <h1
            id="hero-headline"
            className="text-[2.5rem] leading-[1.1] font-bold tracking-tight text-balance text-foreground md:text-6xl md:leading-[1.08]"
          >
            המשפחה לומדת לחסוך, <span className="text-primary">יחד.</span>
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground md:text-xl">
            הילדים מרוויחים מטבעות על משימות, חלק מכל תגמול נחסך אוטומטית, והמטרות מלמדות סבלנות.
            ההורים מאשרים כל צעד, ומקבלים סיבה טבעית לדבר איתם על כסף.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {/* tabIndex=-1: framer-motion adds tabindex=0 to a div with whileTap, which would give
                the CTA a second, unlabeled keyboard stop. The link inside is the only stop. */}
            <m.div {...ctaInteractions} tabIndex={-1}>
              <Link
                to="/signup"
                className="inline-flex h-12 items-center justify-center rounded-xl bg-primary px-6 text-base font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                התחל בחינם
              </Link>
            </m.div>
            <a
              href="#how-it-works"
              className="inline-flex h-12 items-center justify-center gap-1.5 rounded-xl px-4 text-base font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:text-primary"
            >
              איך זה עובד
              <ArrowDown className="h-4 w-4" aria-hidden />
            </a>
          </div>

          <p className="mt-7 flex max-w-md items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
            <span>
              <strong className="font-semibold text-foreground">מטבעות וירטואליים בלבד.</strong> אין
              חיבור לחשבון בנק ואין כסף אמיתי באפליקציה, רק הרגלים אמיתיים.
            </span>
          </p>
        </div>

        <m.div
          variants={deviceFrameReveal}
          initial="hidden"
          animate="visible"
          className="relative mx-auto w-full max-w-md md:max-w-none"
        >
          <HeroDevice />
        </m.div>
      </div>
    </section>
  );
}

function HeroDevice() {
  const reduceMotion = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const engaged = useFirstInteraction();
  const pageVisible = usePageVisible();
  // Until the first interaction the device shows the completed state, same as reduced motion.
  const isStatic = reduceMotion || !engaged;
  const run = !isStatic && inView && pageVisible;
  const done = useDemoLoop(run, isStatic);
  const balance = useCountUp(done ? FINAL_BALANCE : BASE_BALANCE, {
    play: run && done,
    from: BASE_BALANCE,
  });

  const toast = <ApprovalToast />;

  return (
    <div ref={ref} className="relative" aria-hidden>
      <DeviceFrame done={done} balance={balance} />

      {isStatic ? (
        <div className="absolute -bottom-4 start-2 z-10 md:-bottom-6 md:start-[-2rem]">{toast}</div>
      ) : (
        <AnimatePresence>
          {done ? (
            <m.div
              key="toast"
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
              className="absolute -bottom-4 start-2 z-10 md:-bottom-6 md:start-[-2rem]"
            >
              {toast}
            </m.div>
          ) : null}
        </AnimatePresence>
      )}
    </div>
  );
}

function CyanWash() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10"
      style={{
        background: "radial-gradient(60% 50% at 30% 35%, var(--ks-cyan-soft) 0%, transparent 70%)",
      }}
    />
  );
}

function DeviceFrame({ done, balance }: { done: boolean; balance: number }) {
  return (
    <div
      className={cn(
        "relative isolate rounded-[1.75rem] border border-ks-navy-deep/10 bg-card p-3 shadow-[0_1px_2px_rgba(20,30,60,0.06),0_24px_60px_-30px_rgba(20,30,60,0.18)]",
      )}
    >
      <div className="overflow-hidden rounded-2xl bg-background">
        <div className="flex items-center justify-between px-4 pt-4">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-accent-foreground">
              נ
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-foreground">נועם</p>
              <p className="text-xs text-muted-foreground">שלום, איזה כיף שחזרת</p>
            </div>
          </div>
          <span className="text-xs font-medium text-muted-foreground">היום</span>
        </div>

        <div className="mx-4 mt-4 rounded-xl border border-primary/10 bg-gradient-to-b from-primary/[0.04] to-transparent p-4">
          <p className="text-xs font-medium text-muted-foreground">היתרה שלי</p>
          <div className="mt-1 flex items-baseline gap-2">
            <span
              className="text-3xl font-bold tracking-tight text-foreground"
              style={{ fontFeatureSettings: '"tnum"' }}
            >
              {balance}
            </span>
            <span className="text-sm font-medium text-muted-foreground">מטבעות</span>
            <span className="ms-auto flex h-9 w-9 items-center justify-center rounded-full bg-coin/15">
              <CoinMark className="size-6" />
            </span>
          </div>
        </div>

        <div className="mt-4 px-4">
          <p className="text-xs font-medium text-muted-foreground">המשימות שלי</p>
        </div>

        <ul className="mx-4 mt-2 mb-4 space-y-2">
          <li className="flex items-center justify-between rounded-lg border border-success/15 bg-success/5 p-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-success/15 text-success">
                <Check className="h-3.5 w-3.5" aria-hidden />
              </span>
              <span className="text-sm font-medium text-foreground">סידרתי את החדר</span>
            </div>
            <span className="text-xs font-semibold text-success-text">
              <Signed>+10</Signed>
            </span>
          </li>
          <li
            className={cn(
              "flex items-center justify-between rounded-lg border p-3 transition-colors duration-300",
              done ? "border-success/15 bg-success/5" : "border-border bg-card",
            )}
          >
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-6 w-6 items-center justify-center" aria-hidden>
                <AnimatePresence initial={false}>
                  {done ? (
                    <m.span
                      key="check"
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.5 }}
                      transition={{ duration: 0.25, ease: easeOutSoft }}
                      className="absolute inset-0 flex items-center justify-center rounded-full bg-success/15 text-success"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden />
                    </m.span>
                  ) : (
                    <m.span
                      key="dot"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="absolute inset-0 flex items-center justify-center rounded-full border border-border bg-background text-muted-foreground"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-muted-foreground/40"
                        aria-hidden
                      />
                    </m.span>
                  )}
                </AnimatePresence>
              </span>
              <span className="text-sm font-medium text-foreground">לקרוא 20 דקות</span>
            </div>
            <span
              className={cn(
                "text-xs font-semibold transition-colors duration-300",
                done ? "text-success-text" : "text-muted-foreground",
              )}
            >
              <Signed>+10</Signed>
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function ApprovalToast() {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-foreground/5 bg-card px-4 py-3 shadow-[0_8px_30px_-12px_rgba(20,30,60,0.18)]">
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-success/15 text-success">
        <Check className="h-4 w-4" aria-hidden />
      </span>
      <div className="leading-tight">
        <p className="text-sm font-semibold text-foreground">המשימה אושרה</p>
        <p className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1 font-semibold text-coin-foreground">
            <CoinMark className="size-3.5" />
            <Signed>+9</Signed> ארנק
          </span>
          <span className="text-muted-foreground/40">·</span>
          <span className="inline-flex items-center gap-1 font-semibold text-primary">
            <PiggyBank className="h-3 w-3" aria-hidden />
            <Signed>+1</Signed> חיסכון
          </span>
        </p>
      </div>
    </div>
  );
}
