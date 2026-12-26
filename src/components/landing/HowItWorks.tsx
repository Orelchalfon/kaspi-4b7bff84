import { ApproveDemo } from "./ApproveDemo";

const steps = [
  {
    title: "ההורה מגדיר משימה",
    body: 'למשל: "לסדר את חדר השינה, 10 מטבעות". ממלאים, שולחים, וזהו.',
  },
  {
    title: 'הילד מסמן "סיימתי!"',
    body: "ההורה מקבל את הבקשה ומאשר או דוחה בלחיצה, בלי לעבור בין מסכים.",
  },
  {
    title: "התגמול מתחלק לבד",
    body: "האחוז שהגדרתם עובר ישר לקופת החיסכון. השאר נכנס לארנק.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-headline"
      className="scroll-mt-20 py-10 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl">
          <h2
            id="how-headline"
            className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
          >
            שגרה אחת, ברורה לכולם.
          </h2>
          <p className="mt-4 text-base text-muted-foreground md:text-lg">
            שלושה צעדים שחוזרים כל שבוע. בלי ניירת ובלי טבלאות לתחזק.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 md:mt-14 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <ol className="flex flex-col gap-6 lg:justify-center lg:gap-9">
            {steps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span
                  aria-hidden
                  className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-ks-navy-deep text-base font-bold text-background tabular-nums"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg leading-9 font-semibold text-foreground md:text-xl md:leading-9">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-base leading-relaxed text-muted-foreground">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <ApproveDemo />
        </div>
      </div>
    </section>
  );
}
