import tutorBlink from "@/assets/tutor-blink.webp";
import tutorIdle from "@/assets/tutor-idle.webp";
import { cn } from "@/lib/utils";

/**
 * The AI tutor's face (landing page + child call screen). Decorative: name the tutor in text
 * nearby. Rendered in Blender by `tools/tutor-avatar/render.py`; it blinks unless the visitor
 * prefers reduced motion.
 */
export function TutorAvatar({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("relative block aspect-square", className)}>
      <img src={tutorIdle} alt="" width={640} height={640} className="size-full" />
      <img
        src={tutorBlink}
        alt=""
        width={640}
        height={640}
        className="absolute inset-0 size-full opacity-0 motion-safe:animate-[tutor-blink_5s_linear_infinite]"
      />
    </span>
  );
}
