"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function FooterWordmark({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const reducedMotion = useReducedMotion();

  return (
    <div ref={ref} className="overflow-hidden">
      <motion.h2
        initial={reducedMotion ? { opacity: 0 } : { y: "100%", opacity: 0 }}
        animate={
          inView
            ? reducedMotion
              ? { opacity: 1 }
              : { y: "0%", opacity: 1 }
            : undefined
        }
        transition={{ duration: reducedMotion ? 0.25 : 0.72, ease: EASE_OUT }}
        className="translate-y-1 whitespace-nowrap break-normal font-display text-[clamp(3.15rem,19vw,4.85rem)] leading-[0.84] font-medium tracking-[-0.06em] sm:translate-y-2 sm:text-[clamp(4rem,20vw,26rem)] sm:leading-[0.82]"
      >
        {text}
      </motion.h2>
    </div>
  );
}
