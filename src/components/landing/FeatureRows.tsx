import { m } from "framer-motion";
import { ArrowDownRight, Bike, BookOpen, Check, PiggyBank } from "lucide-react";

import { CoinMark } from "./CoinMark";

import { cardHoverLift, fadeUpItem, staggerContainer, viewportOnce } from "./motion/variants";
import { Signed } from "./Signed";

export function FeatureRows() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-24 px-5 md:gap-32 md:px-8">
        <FeatureRow
          id="savings"
          headline="חיסכון אוטומטי, בלי לחשוב על זה."
          body="קובעים אחוז פעם אחת בהגדרות המשפחה. בכל אישור משימה התגמול מתפצל לבד: חלק לארנק וחלק לקופת החיסכון. אין מה לזכור ואין מה להעביר ידנית."
          illustration={<SavingsIllustration />}
          reversed={false}
        />
        <FeatureRow
          id="goals"
          headline="מטרה לכל ילד, בקצב שלו."
          body="יוצרים מטרה (אופניים? משחק?), בוחרים סכום קבוע ליום, לשבוע או לחודש, והילד מפקיד מהארנק או מהחיסכון בקצב שלו. ההרגל נבנה מהצעדים הקטנים."
          illustration={<GoalsIllustration />}
          reversed={true}
        />
        <FeatureRow
          id="educate"
          headline="לומדים, וגם מרוויחים."
          body="ההורה בוחר נושאים: אנגלית, חשבון, תורה וכספים, וגם קובע כמה מטבעות מקבלים. הילד עונה על חידון של 5 שאלות שמותאמות לגיל ולכיתה שלו, ומי שעובר מקבל מטבעות לארנק, עם אותו פיצול לחיסכון. נושא אחד ביום."
          illustration={<EducateIllustration />}
          reversed={false}
        />
      </div>
    </section>
  );
}

function FeatureRow({
  id,
  headline,
  body,
  illustration,
  reversed,
}: {
  id: string;
  headline: string;
  body: string;
  illustration: React.ReactNode;
  reversed: boolean;
}) {
  return (
    <m.div
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={staggerContainer}
      className="grid scroll-mt-28 grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16"
    >
      <m.div variants={fadeUpItem} className={reversed ? "md:order-2" : "md:order-1"}>
        <h2 className="text-3xl font-semibold tracking-tight text-balance text-foreground md:text-4xl">
          {headline}
        </h2>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
          {body}
        </p>
      </m.div>
      <m.div
        variants={fadeUpItem}
        {...cardHoverLift}
        className={reversed ? "md:order-1" : "md:order-2"}
        aria-hidden
      >
        {illustration}
      </m.div>
    </m.div>
  );
}

function SavingsIllustration() {
  return (
    <div className="relative">
      <div className="relative isolate rounded-3xl border border-foreground/5 bg-card p-5 shadow-[0_1px_2px_rgba(20,30,60,0.04),0_18px_40px_-24px_rgba(20,30,60,0.15)]">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <PiggyBank className="h-5 w-5" aria-hidden />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-foreground">החיסכון של נועם</p>
              <p className="text-xs text-muted-foreground">‎10% מועבר אוטומטית</p>
            </div>
          </div>
        </div>

        <div className="mt-5">
          <p className="text-xs text-muted-foreground">היתרה</p>
          <div className="mt-0.5 flex items-baseline gap-2">
            <span
              className="text-4xl font-bold tracking-tight text-foreground"
              style={{ fontFeatureSettings: '"tnum"' }}
            >
              34
            </span>
            <span className="text-sm font-medium text-muted-foreground">מטבעות</span>
          </div>
        </div>

        <div className="mt-5 space-y-2">
          <SavingsRow date="היום" amount="+1" />
          <SavingsRow date="אתמול" amount="+2" />
          <SavingsRow date="לפני יומיים" amount="+1" />
        </div>
      </div>

      <Callout className="-top-3 end-4">
        <span className="text-base font-bold" style={{ fontFeatureSettings: '"tnum"' }}>
          10%
        </span>
        <span className="text-xs font-medium opacity-80">מכל משימה</span>
      </Callout>
    </div>
  );
}

function SavingsRow({ date, amount }: { date: string; amount: string }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-foreground/5 bg-background/60 px-3 py-2">
      <div className="flex items-center gap-2">
        <ArrowDownRight className="h-3.5 w-3.5 text-primary" aria-hidden />
        <span className="text-xs text-muted-foreground">{date}</span>
      </div>
      <span className="text-sm font-semibold text-primary">
        <Signed>{amount}</Signed>
      </span>
    </div>
  );
}

function GoalsIllustration() {
  return (
    <div className="relative">
      <div className="relative isolate rounded-3xl border border-foreground/5 bg-card p-5 shadow-[0_1px_2px_rgba(20,30,60,0.04),0_18px_40px_-24px_rgba(20,30,60,0.15)]">
        <GoalCard title="אופניים חדשים" deposited={120} target={200} cycle="‎20 מטבעות כל שבוע" />
        <div className="mt-3">
          <GoalCard
            title="משחק חדש"
            deposited={45}
            target={60}
            cycle="‎5 מטבעות כל יום"
            secondary
          />
        </div>
      </div>

      <Callout className="-top-3 start-4">
        <span className="text-base font-bold" style={{ fontFeatureSettings: '"tnum"' }}>
          20
        </span>
        <span className="text-xs font-medium opacity-80">כל שבוע</span>
      </Callout>
    </div>
  );
}

function GoalCard({
  title,
  deposited,
  target,
  cycle,
  secondary = false,
}: {
  title: string;
  deposited: number;
  target: number;
  cycle: string;
  secondary?: boolean;
}) {
  const pct = Math.min(100, Math.round((deposited / target) * 100));
  return (
    <div className="rounded-2xl border border-foreground/5 bg-background/60 p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Bike className="h-4 w-4" aria-hidden />
          </span>
          <p className="text-sm font-semibold text-foreground">{title}</p>
        </div>
        <span
          className="text-xs font-medium text-muted-foreground"
          style={{ fontFeatureSettings: '"tnum"' }}
        >
          <bdi dir="ltr">
            {deposited} / {target}
          </bdi>
        </span>
      </div>

      <div className="mt-3 h-2 overflow-hidden rounded-full bg-foreground/[0.06]">
        <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} aria-hidden />
      </div>

      <div className="mt-3 flex items-center justify-between">
        <p className="text-xs text-muted-foreground">{cycle}</p>
        {!secondary && (
          <span className="inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">
            <CoinMark className="size-3.5" />
            הפקד 20
          </span>
        )}
      </div>
    </div>
  );
}

function EducateIllustration() {
  return (
    <div className="relative">
      <div className="relative isolate rounded-3xl border border-foreground/5 bg-card p-5 shadow-[0_1px_2px_rgba(20,30,60,0.04),0_18px_40px_-24px_rgba(20,30,60,0.15)]">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <BookOpen className="h-5 w-5" aria-hidden />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-foreground">חידון בחשבון</p>
            <p className="text-xs text-muted-foreground">שאלה 3 מתוך 5</p>
          </div>
        </div>

        <p className="mt-5 text-base leading-snug font-semibold text-foreground">
          כמה זה <bdi dir="ltr">5 + 7</bdi>?
        </p>

        <div className="mt-3 grid grid-cols-1 gap-2">
          <QuizChoice label="11" />
          <QuizChoice label="12" selected />
          <QuizChoice label="13" />
          <QuizChoice label="14" />
        </div>

        <div className="mt-4 flex items-center justify-between rounded-xl border border-foreground/5 bg-background/60 px-3 py-2">
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Check className="h-3.5 w-3.5 text-success" aria-hidden />
            עברת! המטבעות נוספו אוטומטית
          </span>
          <span className="text-sm font-semibold text-primary">
            <Signed>+5</Signed>
          </span>
        </div>
      </div>

      <Callout className="-top-3 end-4">
        <span className="text-base font-bold">
          <Signed>+5</Signed>
        </span>
        <span className="text-xs font-medium opacity-80">לכל נושא ביום</span>
      </Callout>
    </div>
  );
}

function QuizChoice({ label, selected = false }: { label: string; selected?: boolean }) {
  return (
    <div
      className={
        selected
          ? "rounded-lg border border-primary bg-primary/10 px-3 py-2 text-xs font-semibold text-accent-foreground"
          : "rounded-lg border border-border bg-background/60 px-3 py-2 text-xs text-foreground"
      }
      style={{ fontFeatureSettings: '"tnum"' }}
    >
      {label}
    </div>
  );
}

function Callout({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`absolute z-10 flex flex-col items-center rounded-2xl border border-primary/15 bg-ks-cyan-soft px-3.5 py-2 text-ks-navy-deep shadow-[0_8px_24px_-12px_rgba(20,30,60,0.18)] ${className}`}
    >
      {children}
    </div>
  );
}
