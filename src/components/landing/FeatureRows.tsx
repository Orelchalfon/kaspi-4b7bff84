import { Bike, Check, Gamepad2, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { CoinMark } from "./CoinMark";
import { Signed } from "./Signed";

export function FeatureRows() {
  return (
    <section className="py-10 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-5 md:gap-28 md:px-8">
        <Goals />
        <Quiz />
      </div>
    </section>
  );
}

/** Full-width band: the goals sit side by side on one shelf under the headline. */
function Goals() {
  return (
    <div id="goals" className="scroll-mt-28">
      <div className="grid gap-4 md:grid-cols-2 md:items-start md:gap-16">
        <h2 className="text-3xl font-semibold tracking-tight text-balance text-foreground md:text-4xl">
          מטרה לכל ילד, בקצב שלו.
        </h2>
        <p className="max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
          יוצרים מטרה (אופניים? משחק?), בוחרים סכום קבוע ליום, לשבוע או לחודש, והילד מפקיד מהארנק או
          מהחיסכון בקצב שלו. ההרגל נבנה מהצעדים הקטנים.
        </p>
      </div>
      <div
        aria-hidden
        className="mt-8 grid divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card shadow-sm md:mt-12 md:grid-cols-[1.6fr_1fr] md:divide-x md:divide-y-0"
      >
        <Goal
          icon={Bike}
          title="אופניים חדשים"
          deposited={120}
          target={200}
          step={20}
          cycle="20 מטבעות כל שבוע"
        />
        <Goal
          icon={Gamepad2}
          title="משחק חדש"
          deposited={45}
          target={60}
          step={5}
          cycle="5 מטבעות כל יום"
        />
      </div>
    </div>
  );
}

/** One block per deposit, so the bar shows the small steps the copy talks about. */
function Goal({
  icon: Icon,
  title,
  deposited,
  target,
  step,
  cycle,
}: {
  icon: LucideIcon;
  title: string;
  deposited: number;
  target: number;
  step: number;
  cycle: string;
}) {
  const steps = Array.from({ length: target / step }, (_, i) => (i + 1) * step <= deposited);
  return (
    <div className="p-6 md:p-8">
      <div className="flex items-center gap-3">
        <Icon className="size-6 shrink-0 text-primary" />
        <p className="text-lg font-semibold text-foreground">{title}</p>
      </div>
      <p className="mt-6 flex items-baseline gap-2">
        <span className="text-4xl font-bold tracking-tight text-foreground tabular-nums">
          {deposited}
        </span>
        <span className="text-sm font-medium text-muted-foreground">
          מתוך <span className="tabular-nums">{target}</span> מטבעות
        </span>
      </p>
      <div className="mt-4 flex gap-1">
        {steps.map((done, i) => (
          <span
            key={i}
            className={cn("h-3 flex-1 rounded-sm", done ? "bg-primary" : "bg-border")}
          />
        ))}
      </div>
      <p className="mt-3 text-sm text-muted-foreground">{cycle}</p>
    </div>
  );
}

function Quiz() {
  return (
    <div
      id="educate"
      className="grid scroll-mt-28 items-center gap-8 md:grid-cols-[1fr_1.1fr] md:gap-16"
    >
      <div>
        <h2 className="text-3xl font-semibold tracking-tight text-balance text-foreground md:text-4xl">
          לומדים, וגם מרוויחים.
        </h2>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
          ההורה בוחר נושאים: אנגלית, חשבון, תורה וכספים, וגם קובע כמה מטבעות מקבלים. הילד עונה על
          חידון של 5 שאלות שמותאמות לגיל ולכיתה שלו, ומי שעובר מקבל מטבעות לארנק, עם אותו פיצול
          לחיסכון. פעם אחת בכל נושא ביום.
        </p>
      </div>

      <div aria-hidden className="rounded-3xl bg-accent p-6 text-accent-foreground md:p-8">
        <p className="text-sm font-medium">חידון בחשבון, שאלה 5 מתוך 5</p>
        <p className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
          כמה זה <bdi dir="ltr">5 + 7</bdi>?
        </p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          {[11, 12, 13, 14].map((n) => (
            <div
              key={n}
              className={cn(
                "flex h-14 items-center justify-between rounded-xl px-4 text-lg font-semibold tabular-nums",
                n === 12 ? "bg-primary text-primary-foreground" : "bg-card text-foreground",
              )}
            >
              {n}
              {n === 12 && <Check className="size-5" />}
            </div>
          ))}
        </div>
        <p className="mt-6 flex items-center gap-2 text-base font-semibold">
          <CoinMark className="size-6" />
          <span>
            עברת! <Signed>+5</Signed> מטבעות
          </span>
        </p>
      </div>
    </div>
  );
}
