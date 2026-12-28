"use client";

import * as React from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

interface ScrollLoopRibbonProps {
  variant: "left" | "right";
  className?: string;
}

const LEFT_PATH =
  "M -50 75 C 125 270, 480 370, 565 218 C 640 85, 420 68, 398 205 C 374 345, 600 440, 945 390";

const RIGHT_PATH =
  "M 1490 75 C 1315 270, 960 370, 875 218 C 800 85, 1020 68, 1042 205 C 1066 345, 840 440, 495 390";

export function ScrollLoopRibbon({
  variant,
  className = "",
}: ScrollLoopRibbonProps) {
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const gradientId = `work-ribbon-${variant}`;

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start 92%", "end 32%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    mass: 0.6,
  });

  const pathLength = useTransform(smoothProgress, [0, 1], [0, 1]);
  const strokeOpacity = useTransform(smoothProgress, [0, 0.06], [0, 1]);

  const d = variant === "left" ? LEFT_PATH : RIGHT_PATH;

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className={`pointer-events-none relative z-0 w-full overflow-visible select-none ${className}`}
    >
      <svg
        viewBox={variant === "right" ? "0 0 1440 446" : "0 0 1440 490"}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block h-auto w-full overflow-visible"
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1={variant === "left" ? "0%" : "100%"}
            y1="0%"
            x2={variant === "left" ? "100%" : "0%"}
            y2="100%"
          >
            <stop stopColor="var(--color-ribbon-stone)" />
            <stop offset="55%" stopColor="var(--color-ribbon-mist)" />
            <stop offset="100%" stopColor="var(--color-ribbon-slate)" />
          </linearGradient>
        </defs>

        <motion.path
          d={d}
          stroke={`url(#${gradientId})`}
          strokeWidth={32}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={shouldReduceMotion ? 1 : pathLength}
          opacity={shouldReduceMotion ? 1 : strokeOpacity}
        />
      </svg>
    </div>
  );
}
