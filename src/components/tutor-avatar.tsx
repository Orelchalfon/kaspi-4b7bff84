import { useEffect, useRef } from "react";

import tutorBall from "@/assets/tutor-ball.webp";
import { cn } from "@/lib/utils";

const DEG = Math.PI / 180;
// Where the eyes rest on the ball, and how far the gaze turns them. The limits keep both eyes
// inside the pocket's rim.
const EYE_LON = 13;
const EYE_LAT = 10;
const MAX_YAW = 30;
const MAX_PITCH = 20;
const IDLE_MS = 2500;

/** Places an eye on the sphere for a gaze of x, y in -1..1 (right and up are positive). */
function eyeTransform(side: number, x: number, y: number) {
  const lon = (side * EYE_LON + x * MAX_YAW) * DEG;
  const lat = (EYE_LAT + y * MAX_PITCH) * DEG;
  const left = 49.8 * Math.sin(lon) * Math.cos(lat);
  const top = -49.8 * Math.sin(lat);
  return `translate(${left.toFixed(2)}cqw, ${top.toFixed(2)}cqw) scale(${Math.cos(lon).toFixed(3)}, ${Math.cos(lat).toFixed(3)})`;
}

/**
 * The AI tutor's face (landing page + child call screen). Decorative: name the tutor in text
 * nearby. The ball is rendered in Blender by `tools/tutor-avatar/render.py`. The eyes follow the
 * pointer and glance around without one; everything is still under reduced motion.
 */
export function TutorAvatar({ className }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const eyes = [...root.querySelectorAll<HTMLElement>("[data-eye]")];
    const look = (x: number, y: number) =>
      eyes.forEach((eye) => {
        eye.style.transform = eyeTransform(Number(eye.dataset.eye), x, y);
      });

    let lastMove = -IDLE_MS;
    const follow = (event: PointerEvent) => {
      lastMove = performance.now();
      const box = root.getBoundingClientRect();
      const dx = event.clientX - (box.left + box.width / 2);
      const dy = event.clientY - (box.top + box.height / 2);
      // Full turn once the pointer is 1.5 ball widths away.
      const reach = Math.max(box.width * 1.5, Math.hypot(dx, dy));
      look(dx / reach, -dy / reach);
    };
    const glance = window.setInterval(() => {
      if (performance.now() - lastMove < IDLE_MS) return;
      if (Math.random() < 0.4) look(0, 0);
      else look(Math.random() * 1.4 - 0.7, Math.random() - 0.5);
    }, IDLE_MS);
    window.addEventListener("pointermove", follow, { passive: true });
    return () => {
      window.clearInterval(glance);
      window.removeEventListener("pointermove", follow);
    };
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden
      className={cn("@container relative isolate block aspect-square", className)}
    >
      {["", "[animation-delay:-2.5s]"].map((delay) => (
        <span
          key={delay}
          className={cn(
            "absolute inset-0 -z-10 rounded-full border-2 border-primary/50 opacity-0 motion-safe:animate-[tutor-ring_5s_ease-out_infinite]",
            delay,
          )}
        />
      ))}
      <img src={tutorBall} alt="" width={640} height={640} className="size-full" />
      <span className="absolute inset-[1%] overflow-hidden rounded-full">
        <span className="absolute inset-0 bg-[radial-gradient(45%_40%_at_30%_28%,rgb(140_205_255/0.5),transparent),radial-gradient(50%_45%_at_72%_70%,rgb(0_40_150/0.45),transparent)] motion-safe:animate-[spin_14s_linear_infinite]" />
        <span className="absolute inset-0 bg-[radial-gradient(38%_30%_at_70%_32%,rgb(90_170_255/0.45),transparent)] motion-safe:animate-[spin_9s_linear_infinite_reverse]" />
      </span>
      {[-1, 1].map((side) => (
        <span
          key={side}
          data-eye={side}
          className="absolute start-[46%] top-[40.25%] h-[19.5%] w-[8%] transition-transform duration-300 ease-out"
          style={{ transform: eyeTransform(side, 0, 0) }}
        >
          <span className="block size-full rounded-full bg-white motion-safe:animate-[tutor-blink_5s_linear_infinite]" />
        </span>
      ))}
    </span>
  );
}
