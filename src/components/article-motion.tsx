"use client";

import type { ReactNode } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function ArticleProgressBar() {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (reducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-[var(--color-ink)]"
      style={{ scaleX }}
    />
  );
}

export function ArticleReveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reducedMotion ? { opacity: 0 } : { y: 18, opacity: 0 }}
      animate={reducedMotion ? { opacity: 1 } : { y: 0, opacity: 1 }}
      transition={{ duration: reducedMotion ? 0.2 : 0.45, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

export function ArticleImageReveal({ children, className }: { children: ReactNode; className?: string }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reducedMotion ? { opacity: 0 } : { transform: "translateY(24px) scale(1.015)", opacity: 0 }}
      animate={reducedMotion ? { opacity: 1 } : { transform: "translateY(0px) scale(1)", opacity: 1 }}
      transition={{ duration: reducedMotion ? 0.2 : 0.6, delay: reducedMotion ? 0 : 0.1, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

export function ArticleSectionReveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.section
      className={className}
      initial={reducedMotion ? { opacity: 0 } : { y: 16, opacity: 0 }}
      whileInView={reducedMotion ? { opacity: 1 } : { y: 0, opacity: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: reducedMotion ? 0.2 : 0.42, ease: EASE_OUT }}
    >
      {children}
    </motion.section>
  );
}

export function FieldNoteReveal({
  children,
  index,
  className,
}: {
  children: ReactNode;
  index: number;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reducedMotion ? { opacity: 0 } : { y: 22, opacity: 0 }}
      whileInView={reducedMotion ? { opacity: 1 } : { y: 0, opacity: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: reducedMotion ? 0.2 : 0.48,
        delay: reducedMotion ? 0 : index * 0.06,
        ease: EASE_OUT,
      }}
    >
      {children}
    </motion.div>
  );
}
