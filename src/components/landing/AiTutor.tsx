import { CheckCircle2 } from "lucide-react";

import { TutorAvatar } from "@/components/tutor-avatar";
import { cn } from "@/lib/utils";

const points = [
  "שיחת קול בזמן אמת, לא צ'אט טקסט.",
  "ההורה קובע נושא, תת-נושא, אישיות (ידידותי / משעשע / רגוע / רציני) וקול.",
  "כל שיחה נשמרת כתמליל, וההורה יכול לעבור עליה בכל עת.",
];

const sampleCall = [
  { speaker: "החונך", text: "אם חוסכים 2 מטבעות בכל שבוע, כמה יהיו אחרי 4 שבועות?" },
  { speaker: "נועם", text: "רגע... 8?" },
  { speaker: "החונך", text: "נכון! ואיך הגעת לזה?" },
];

export function AiTutor() {
  return (
    <section
      id="ai-tutor"
      aria-labelledby="ai-tutor-headline"
      className="scroll-mt-20 py-12 md:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2 md:gap-16 md:px-8">
        <div>
          <h2
            id="ai-tutor-headline"
            className="text-3xl font-semibold tracking-tight text-balance text-foreground md:text-4xl"
          >
            חונך ש<span className="text-primary">מדבר איתו</span>, לא רק כותב לו.
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
            ההורה בוחר נושא, תת-נושא ואישיות, והילד מנהל שיחת קול חיה עם החונך, כמו שיחת טלפון. זו
            לא הודעת טקסט וגם לא חידון: זו שיחה מודרכת שמלמדת צעד אחר צעד, בעברית ובקצב של הילד.
          </p>
          <ul className="mt-6 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-base text-foreground">
                <CheckCircle2 className="mt-1 size-4 shrink-0 text-primary" aria-hidden />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <figure className="flex flex-col items-center">
          <TutorAvatar className="w-44 md:w-60" />
          <figcaption className="mt-6 text-sm font-medium text-muted-foreground">
            שיחה לדוגמה
          </figcaption>
          <dl className="mt-3 w-full max-w-md space-y-3">
            {sampleCall.map((line) => (
              <div key={line.text} className="flex gap-3 text-base leading-relaxed">
                <dt
                  className={cn(
                    "w-14 shrink-0 font-semibold",
                    line.speaker === "החונך" ? "text-primary" : "text-foreground",
                  )}
                >
                  {line.speaker}
                </dt>
                <dd className="text-foreground">{line.text}</dd>
              </div>
            ))}
          </dl>
        </figure>
      </div>
    </section>
  );
}
