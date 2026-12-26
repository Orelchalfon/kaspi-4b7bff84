import { Check, PiggyBank, Plus, Wallet } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { splitReward } from "@/lib/split-reward";
import { cn } from "@/lib/utils";
import { CoinMark } from "./CoinMark";
import { Signed } from "./Signed";

const REWARD = 10;
const COINS = Array.from({ length: REWARD }, (_, i) => i);
const COIN_STAGGER_MS = 45;
// With this ease-out a coin looks seated well before its 520ms run ends; count it then.
const COIN_LANDS_MS = 300;

/**
 * The visitor plays the parent: pick a savings percentage, approve, and the ten coins divide
 * between the wallet and the savings pot by the app's real rule (`splitReward`).
 */
export function ApproveDemo() {
  const [pct, setPct] = useState(10); // The product's default savings percentage.
  const [approved, setApproved] = useState(false);
  const [totals, setTotals] = useState({ wallet: 0, savings: 0 });
  // Coins that have reached their pot, so the totals count up as each one arrives.
  const [landed, setLanded] = useState(REWARD);
  const stageRef = useRef<HTMLDivElement>(null);
  // Where each coin was before the click, so it can travel from there to its new place.
  const coinsFrom = useRef<Map<string, DOMRect> | null>(null);

  const split = splitReward(REWARD, pct);
  // Coins land in order: the wallet's share first, then the savings share.
  const walletInAir = Math.max(0, split.wallet - landed);
  const savingsInAir = REWARD - landed - walletInAir;

  const coinElements = () =>
    Array.from(stageRef.current?.querySelectorAll<HTMLElement>("[data-coin]") ?? []);

  const toggle = () => {
    coinsFrom.current = new Map(
      coinElements().map((el) => [el.dataset.coin!, el.getBoundingClientRect()]),
    );
    if (!approved) {
      setTotals((t) => ({ wallet: t.wallet + split.wallet, savings: t.savings + split.savings }));
    }
    setLanded(REWARD);
    setApproved(!approved);
  };

  useLayoutEffect(() => {
    const from = coinsFrom.current;
    coinsFrom.current = null;
    // Only approval is a journey. A new task's coins simply appear in the tray.
    if (!from || !approved) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setLanded(0);
    const travels = coinElements().map((el, i) => {
      const start = from.get(el.dataset.coin!)!;
      const end = el.getBoundingClientRect();
      // Centers, not corners: tray coins are larger than pot coins, so the coin also scales.
      const dx = start.left + start.width / 2 - (end.left + end.width / 2);
      const dy = start.top + start.height / 2 - (end.top + end.height / 2);
      const scale = start.width / end.width;
      return el.animate(
        [
          { transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
          {
            transform: `translate(${dx * 0.45}px, ${dy * 0.5 - 28}px) scale(${scale})`,
            offset: 0.45,
          },
          { transform: "none" },
        ],
        {
          duration: 520,
          delay: i * COIN_STAGGER_MS,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "backwards",
        },
      );
    });
    const ticks = COINS.map((i) =>
      window.setTimeout(() => setLanded(i + 1), i * COIN_STAGGER_MS + COIN_LANDS_MS),
    );
    return () => {
      travels.forEach((t) => t.cancel());
      ticks.forEach((t) => window.clearTimeout(t));
    };
  }, [approved]);

  return (
    <div
      ref={stageRef}
      id="savings"
      role="group"
      aria-label="הדגמה: אישור משימה וחלוקת התגמול"
      className="scroll-mt-20 rounded-3xl border border-border bg-card p-5 shadow-sm md:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-lg font-semibold text-foreground md:text-xl">לסדר את חדר השינה</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {approved ? "אושרה. המטבעות חולקו." : 'נועם סימן "סיימתי!"'}
          </p>
        </div>
        <p className="shrink-0 text-sm font-semibold text-foreground">
          <span className="tabular-nums">{REWARD}</span> מטבעות
        </p>
      </div>

      <div
        aria-hidden
        className="mt-5 flex h-14 items-center justify-center gap-1 rounded-2xl bg-muted px-3 sm:gap-2"
      >
        {approved ? (
          <Check className="size-6 animate-in fill-mode-both text-success delay-700 duration-300 fade-in motion-reduce:delay-0" />
        ) : (
          COINS.map((i) => (
            <Coin key={i} id={i} saved={i >= split.wallet} className="size-5 sm:size-7" />
          ))
        )}
      </div>

      <div className="mt-6">
        <h3 className="text-lg font-semibold text-balance text-foreground">
          חיסכון אוטומטי, בלי לחשוב על זה.
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          קובעים אחוז פעם אחת בהגדרות המשפחה. אין מה לזכור ואין מה להעביר ידנית.
        </p>
        <div className="mt-2 flex items-center gap-4">
          <Slider
            aria-label="אחוז החיסכון"
            aria-valuetext={`${pct}%: ${split.wallet} לארנק, ${split.savings} לחיסכון`}
            value={[pct]}
            onValueChange={([v]) => setPct(v)}
            step={10}
            disabled={approved}
          />
          <output className="w-14 shrink-0 text-end text-xl font-bold text-primary tabular-nums">
            <bdi dir="ltr">{pct}%</bdi>
          </output>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <Pot
          icon={<Wallet className="size-4" aria-hidden />}
          label="ארנק"
          total={totals.wallet - walletInAir}
          share={split.wallet}
          approved={approved}
          landed={landed}
          coins={COINS.slice(0, split.wallet)}
        />
        <Pot
          icon={<PiggyBank className="size-4" aria-hidden />}
          label="חיסכון"
          total={totals.savings - savingsInAir}
          share={split.savings}
          approved={approved}
          landed={landed}
          coins={COINS.slice(split.wallet)}
          saved
        />
      </div>

      {/* One button in one place, so keyboard focus survives the state change. */}
      <Button
        onClick={toggle}
        variant={approved ? "outline" : "default"}
        className="mt-5 h-12 w-full rounded-xl text-base font-semibold"
      >
        {approved ? <Plus aria-hidden /> : <Check aria-hidden />}
        {approved ? "עוד משימה" : "אשר משימה"}
      </Button>

      <p className="sr-only" role="status">
        {approved
          ? `המשימה אושרה. ${split.wallet} מטבעות לארנק, ${split.savings} לחיסכון. סך הכול ${totals.wallet} בארנק ו-${totals.savings} בחיסכון.`
          : ""}
      </p>
    </div>
  );
}

function Coin({ id, saved, className }: { id: number; saved: boolean; className: string }) {
  return (
    <span
      data-coin={id}
      className={cn(
        "relative z-10 block size-fit rounded-full ring-2 transition-shadow duration-200",
        saved ? "ring-primary" : "ring-transparent",
      )}
    >
      <CoinMark className={className} />
    </span>
  );
}

function Pot({
  icon,
  label,
  total,
  share,
  approved,
  landed,
  coins,
  saved = false,
}: {
  icon: React.ReactNode;
  label: string;
  total: number;
  share: number;
  approved: boolean;
  landed: number;
  coins: number[];
  saved?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-border bg-background p-4">
      <p
        className={cn(
          "flex items-center gap-1.5 text-sm font-medium",
          saved ? "text-primary" : "text-foreground",
        )}
      >
        {icon}
        {label}
      </p>
      <p className="mt-1 flex items-baseline justify-between gap-2">
        <span className="text-3xl font-bold tracking-tight text-foreground tabular-nums">
          {total}
        </span>
        <span
          className={cn(
            "text-sm font-semibold transition-colors duration-300",
            approved ? "text-success-text" : "text-muted-foreground",
          )}
        >
          <Signed>+{share}</Signed>
        </span>
      </p>
      {/* Each slot previews its coin until that coin lands. Two rows are always reserved. */}
      <div
        aria-hidden
        className="mt-3 grid h-12 content-start sm:h-16 grid-cols-[repeat(5,min-content)] gap-1"
      >
        {coins.map((i) => (
          <span key={i} className="relative size-5 sm:size-7">
            {(!approved || i >= landed) && (
              <span
                className={cn(
                  "absolute inset-0 rounded-full border border-dashed",
                  saved ? "border-primary" : "border-muted-foreground/50",
                )}
              />
            )}
            {approved && <Coin id={i} saved={saved} className="size-5 sm:size-7" />}
          </span>
        ))}
      </div>
    </div>
  );
}
