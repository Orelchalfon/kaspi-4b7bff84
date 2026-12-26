import { m } from "framer-motion";
import { Users, Wallet, CheckCircle2 } from "lucide-react";

import { fadeUp, fadeUpItem, staggerContainer, viewportOnce } from "./motion/variants";

export function RoleSplit() {
  return (
    <section aria-labelledby="role-headline" className="relative bg-muted/30 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="max-w-2xl"
        >
          <h2
            id="role-headline"
            className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
          >
            מה רואה כל אחד.
          </h2>
          <p className="mt-4 text-base text-muted-foreground md:text-lg">
            שני מסכים, שני תפקידים. ההורה רואה את כל הבית, והילד רואה רק את עצמו.
          </p>
        </m.div>

        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-2"
        >
          <m.div variants={fadeUpItem}>
            <RoleCard
              badgeIcon={<Users className="size-5" aria-hidden />}
              headline="ההורה."
              body="רואה את כל הילדים, מאשר משימות בלחיצה, קובע את אחוז החיסכון ועוקב אחרי כל התנועות במשפחה."
              accent="cyan"
              bullets={[
                "אישור משימות במקום, בלי מסך נוסף",
                "אחוז חיסכון אחד לכל המשפחה",
                "היסטוריית תנועות מלאה",
              ]}
            />
          </m.div>
          <m.div variants={fadeUpItem}>
            <RoleCard
              badgeIcon={<Wallet className="size-5" aria-hidden />}
              headline="הילד."
              body="רואה רק את עצמו: משימות, ארנק, חיסכון ומטרות. מסך ממוקד, בלי פרסומות, בעברית פשוטה."
              accent="gold"
              bullets={['כפתור "סיימתי!" אחד', "קופה נפרדת לחיסכון", "מטרות עם סכום מחזורי"]}
            />
          </m.div>
        </m.div>
      </div>
    </section>
  );
}

function RoleCard({
  badgeIcon,
  headline,
  body,
  bullets,
  accent,
}: {
  badgeIcon: React.ReactNode;
  headline: string;
  body: string;
  bullets: string[];
  accent: "cyan" | "gold";
}) {
  const iconColor = accent === "cyan" ? "text-primary" : "text-coin-foreground";
  // The role is carried by a tinted icon tile beside the headline, not a side stripe or a
  // label above it.
  const tileBg =
    accent === "cyan" ? "bg-primary/10 text-primary" : "bg-coin/20 text-coin-foreground";

  return (
    <article className="relative overflow-hidden rounded-3xl border border-foreground/5 bg-card p-6 shadow-sm md:p-8">
      <div>
        <h3 className="flex items-center gap-3 text-2xl font-semibold text-foreground md:text-3xl">
          <span
            className={`flex size-11 shrink-0 items-center justify-center rounded-2xl ${tileBg}`}
          >
            {badgeIcon}
          </span>
          {headline}
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">{body}</p>

        <ul className="mt-5 space-y-2.5">
          {bullets.map((b) => (
            <li key={b} className="flex items-start gap-2 text-sm text-foreground">
              <CheckCircle2 className={`mt-0.5 h-4 w-4 flex-shrink-0 ${iconColor}`} aria-hidden />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
