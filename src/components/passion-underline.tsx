"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export function PassionUnderline() {
  const ref = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "center 48%"],
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      style={{ position: "absolute", top: "103%", left: "-5%", width: "110%" }}
    >
      <svg
        viewBox="0 0 400 34"
        fill="none"
        style={{ position: "static", width: "100%", display: "block" }}
      >
        <motion.path
          d="M6 27 Q 142 -6 394 15"
          stroke="var(--color-skills-accent)"
          strokeWidth="5"
          strokeLinecap="round"
          style={reducedMotion ? undefined : { pathLength }}
        />
      </svg>
    </span>
  );
}
