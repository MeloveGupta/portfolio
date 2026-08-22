"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Scroll reveal: a section drifts up while it sharpens from a soft blur and
 * fades in — a focus-pull rather than a slide. Fires once, when ~15% of the
 * block enters the viewport. Honors prefers-reduced-motion via framer.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={`w-full ${className}`}
      initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.45,
        delay,
        ease: [0.16, 1, 0.3, 1],
        filter: { duration: 0.35, delay },
      }}
    >
      {children}
    </motion.div>
  );
}
