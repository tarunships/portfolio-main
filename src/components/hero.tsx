"use client";

import * as React from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { ArrowDownRight } from "lucide-react";
import { FogOverlay } from "@/components/fog-overlay";
import { useFog } from "@/components/fog-context";
import { siteConfig } from "@/data/portfolio";

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Hero() {
  const { fogCleared } = useFog();
  const shouldReduceMotion = useReducedMotion();
  const [marqueeRunning, setMarqueeRunning] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    setIsMobile(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setIsMobile(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const marqueeItems = [
    `${siteConfig.marqueeText} -`,
    `${siteConfig.marqueeText} -`,
    `${siteConfig.marqueeText} -`,
    `${siteConfig.marqueeText} -`,
  ];

  const revealed = fogCleared || Boolean(shouldReduceMotion);

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex h-[100svh] min-h-[660px] max-h-[900px] w-full flex-col justify-start overflow-hidden bg-[#fbf9fb] text-[var(--color-ink)] sm:h-[100dvh] sm:min-h-[640px] sm:max-h-[1080px] sm:justify-between"
    >
      {/* Top edge bar: brand slides in from LEFT, bio slides in from RIGHT once fog clears */}
      <header className="relative z-30 mx-auto flex w-full max-w-[1680px] flex-col gap-3 px-[var(--gutter)] pt-6 sm:flex-row sm:items-start sm:justify-between sm:gap-6 sm:pt-8">
        <motion.a
          href="#top"
          initial={shouldReduceMotion ? false : { x: isMobile ? 0 : -56, opacity: 0 }}
          animate={revealed ? { x: 0, opacity: 1 } : { x: isMobile ? 0 : -56, opacity: 0 }}
          transition={shouldReduceMotion ? { duration: 0 } : isMobile ? { duration: 0.95, delay: 0.18, ease: EASE_OUT } : { duration: 1.8, delay: 0.45, ease: EASE_OUT }}
          className="whitespace-nowrap text-sm font-medium tracking-[-0.01em] text-[var(--color-ink)] transition-opacity duration-200 hover:opacity-70 sm:text-[0.95rem]"
        >
          &copy; {siteConfig.brandLabel}
        </motion.a>

        <motion.p
          initial={shouldReduceMotion ? false : { x: isMobile ? 0 : 64, opacity: 0 }}
          animate={revealed ? { x: 0, opacity: 1 } : { x: isMobile ? 0 : 64, opacity: 0 }}
          transition={shouldReduceMotion ? { duration: 0 } : isMobile ? { duration: 1.0, delay: 0.28, ease: EASE_OUT } : { duration: 1.9, delay: 0.65, ease: EASE_OUT }}
          className="hidden max-w-[44ch] text-right text-sm leading-[1.55] font-normal text-[var(--color-ink-2)] sm:block md:text-[0.9375rem]"
        >
          {siteConfig.heroBio}
        </motion.p>
      </header>

      {/* Layer 1: Full-bleed luminous aura gradient backdrop */}
      <div
        className="hero-aura pointer-events-none absolute inset-0 z-[5] overflow-hidden"
        aria-hidden="true"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero-bg.webp"
          alt=""
          width={1200}
          height={675}
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="h-full w-full transform-gpu object-cover object-center select-none will-change-transform"
        />
      </div>

      {/* Layer 2: Role cue slides in from RIGHT with subtle stagger */}
      <div className="pointer-events-none relative z-30 mx-auto mt-16 flex w-full max-w-[1680px] items-start justify-center px-[var(--gutter)] sm:mt-0 sm:flex-none sm:absolute sm:top-[34%] sm:right-0 sm:left-0 sm:justify-end">
        <motion.div
          initial={shouldReduceMotion ? false : { x: isMobile ? 0 : 56, opacity: 0 }}
          animate={revealed ? { x: 0, opacity: 1 } : { x: isMobile ? 0 : 56, opacity: 0 }}
          transition={shouldReduceMotion ? { duration: 0 } : isMobile ? { duration: 1.05, delay: 0.38, ease: EASE_OUT } : { duration: 1.95, delay: 0.85, ease: EASE_OUT }}
          className="flex flex-col items-center gap-2 pr-0 text-center sm:items-start sm:gap-5 sm:pr-[6%] sm:text-left md:pr-[10%] lg:gap-6 lg:pr-[12%]"
        >
          <ArrowDownRight
            className="hidden text-[var(--color-ink)] sm:block sm:h-6 sm:w-6"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <p className="font-display text-[clamp(1.75rem,7.5vw,2.25rem)] leading-[1.15] font-medium tracking-[-0.03em] text-[var(--color-ink)] sm:text-xl sm:leading-[1.35] sm:font-normal sm:tracking-[-0.01em] md:text-2xl">
            <span className="block">{siteConfig.roleLines[0]}</span>
            <span className="block">{siteConfig.roleLines[1]}</span>
          </p>
          <p className="mt-2 max-w-[34ch] text-center text-[0.8125rem] leading-[1.55] font-normal text-[var(--color-ink-2)] sm:hidden">{siteConfig.heroBio}</p>
        </motion.div>
      </div>

      {/* Layer 3: Giant background marquee rises slowly BOTTOM -> UP while paused, then starts scrolling */}
      <motion.div
        initial={shouldReduceMotion ? false : { y: isMobile ? 56 : 150, opacity: 0 }}
        animate={revealed ? { y: 0, opacity: 1 } : { y: isMobile ? 56 : 150, opacity: 0 }}
        transition={shouldReduceMotion ? { duration: 0 } : isMobile ? { duration: 1.15, delay: 0.24, ease: EASE_OUT } : { duration: 2.1, delay: 0.35, ease: EASE_OUT }}
        onAnimationComplete={() => {
          if (revealed && !shouldReduceMotion) {
            setMarqueeRunning(true);
          }
        }}
        data-running={marqueeRunning ? "true" : "false"}
        className="marquee-region pointer-events-none absolute inset-x-0 top-[67%] z-[15] w-full sm:relative sm:top-auto sm:mt-auto sm:pb-32 md:pb-[130px] lg:pb-[160px]"
      >
        <h1 className="sr-only">
          {siteConfig.fullName} - {siteConfig.marqueeText}
        </h1>

        <div className="overflow-hidden" aria-hidden="true">
          <div className="marquee-track">
            {marqueeItems.map((item, idx) => (
              <span
                key={`a-${idx}`}
                className="font-display shrink-0 pr-10 text-[clamp(3.75rem,21vw,5.5rem)] leading-[0.95] font-medium tracking-[-0.035em] text-[var(--color-cyclorama-ink)] whitespace-nowrap select-none sm:pr-14 sm:text-[length:var(--text-marquee)]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Layer 4: Transparent color portrait cutout layered in FRONT of the marquee */}
      <motion.div
        initial={
          shouldReduceMotion
            ? false
            : isMobile
              ? { y: 32, scale: 1.04, opacity: 0 }
              : { scale: 1.03, opacity: 1 }
        }
        animate={
          revealed
            ? { y: 0, scale: 1, opacity: 1 }
            : isMobile
              ? { y: 32, scale: 1.04, opacity: 0 }
              : { scale: 1.03, opacity: 1 }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : isMobile
              ? { duration: 1.2, delay: 0.12, ease: EASE_OUT }
              : { duration: 1.6, delay: 0.1, ease: EASE_OUT }
        }
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex h-[62%] origin-bottom items-end justify-center sm:inset-0 sm:h-full"
        aria-hidden="false"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/portrait-color-cutout-v7.webp"
          alt={siteConfig.portraitAlt}
          width={1344}
          height={756}
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="h-full w-full transform-gpu object-cover object-[50%_18%] select-none"
        />
      </motion.div>

      {/* Layer 5: Interactive frosted fog wiped away on mouse hover / touch drag */}
      <FogOverlay />
    </section>
  );
}
