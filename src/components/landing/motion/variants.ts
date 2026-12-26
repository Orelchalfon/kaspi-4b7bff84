import type { Transition } from "framer-motion";

export const easeOutSoft: Transition["ease"] = [0.22, 1, 0.36, 1];

export const ctaInteractions = {
  whileHover: { scale: 1.015 },
  whileTap: { scale: 0.98 },
  transition: { type: "spring" as const, stiffness: 380, damping: 26 },
};
