import { Check, Hourglass, X } from "lucide-react";
import type { ReactNode } from "react";

import { CoinMark } from "./CoinMark";

/** The same task at the same moment, seen from both sides. */
export function RoleSplit() {
  return (
    <section aria-labelledby="role-headline" className="bg-muted py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl">
          <h2
            id="role-headline"
            className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
          >
            מה רואה כל אחד.
          </h2>
          <p className="mt-4 text-base text-muted-foreground md:text-lg">
            שני מסכים, שני תפקידים. ההורה רואה את כל הבית, והילד רואה רק את עצמו.
          </p>
        </div>

        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-2 md:gap-8">
          <Role
            title="ההורה."
            body="רואה את כל הילדים, מאשר משימות בלחיצה, קובע את אחוז החיסכון ועוקב אחרי כל התנועות במשפחה."
          >
            <p className="text-sm font-medium text-muted-foreground">מחכה לאישור שלך</p>
            <TaskLine title="לקרוא 20 דקות" detail="נועם" />
            <div className="mt-5 flex gap-2 text-sm font-semibold">
              <span className="flex h-11 flex-1 items-center justify-center gap-2 rounded-md bg-primary text-primary-foreground">
                <Check className="size-4" />
                אשר
              </span>
              <span className="flex h-11 flex-1 items-center justify-center gap-2 rounded-md border border-border text-foreground">
                <X className="size-4" />
                דחה
              </span>
            </div>
          </Role>

          <Role
            title="הילד."
            body="רואה רק את עצמו: משימות, ארנק, חיסכון ומטרות. מסך ממוקד, בלי פרסומות, בעברית פשוטה."
          >
            <p className="text-sm font-medium text-muted-foreground">המשימות שלי</p>
            <TaskLine title="לקרוא 20 דקות" detail="סיימתי!" />
            <p className="mt-5 flex h-11 items-center justify-center gap-2 rounded-md bg-accent text-sm font-semibold text-accent-foreground">
              <Hourglass className="size-4" />
              נשלח, מחכה לאישור
            </p>
          </Role>
        </div>
      </div>
    </section>
  );
}

function Role({ title, body, children }: { title: string; body: string; children: ReactNode }) {
  return (
    <article className="flex flex-col">
      <h3 className="text-2xl font-semibold text-foreground">{title}</h3>
      <p className="mt-2 max-w-md text-base leading-relaxed text-muted-foreground">{body}</p>
      <div className="mt-6 md:mt-auto md:pt-6">
        <div aria-hidden className="rounded-2xl border border-border bg-card p-5 shadow-sm md:p-6">
          {children}
        </div>
      </div>
    </article>
  );
}

function TaskLine({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="mt-3 flex items-center justify-between gap-4">
      <div>
        <p className="text-lg font-semibold text-foreground">{title}</p>
        <p className="text-sm text-muted-foreground">{detail}</p>
      </div>
      <p className="flex items-center gap-1.5 text-lg font-bold text-foreground tabular-nums">
        <CoinMark className="size-5" />
        10
      </p>
    </div>
  );
}
