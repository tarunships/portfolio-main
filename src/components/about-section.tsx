"use client";

import * as React from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { CircleArrowRight } from "lucide-react";
import { siteConfig } from "@/data/portfolio";

export function AboutSection() {
  const hasLinkedIn = Boolean(siteConfig.socials.linkedin);
  const [hovered, setHovered] = React.useState(false);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const sectionRef = React.useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (shouldReduceMotion) video.pause();
    else void video.play().catch(() => {});
  }, [shouldReduceMotion]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 92%", "center 48%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    mass: 0.55,
  });

  const headingY = useTransform(smoothProgress, [0, 1], [46, 0]);
  const headingOpacity = useTransform(smoothProgress, [0, 0.85], [0.18, 1]);
  const sideX = useTransform(smoothProgress, [0, 1], [30, 0]);
  const sideY = useTransform(smoothProgress, [0, 1], [32, 0]);
  const sideOpacity = useTransform(smoothProgress, [0.1, 0.95], [0.15, 1]);
  const linkY = useTransform(smoothProgress, [0.18, 1], [24, 0]);
  const linkOpacity = useTransform(smoothProgress, [0.2, 1], [0.12, 1]);

  const handleEnter = () => {
    setHovered(true);
    const v = videoRef.current;
    if (v && v.paused && !shouldReduceMotion) {
      void v.play().catch(() => {});
    }
  };

  const handleLeave = () => {
    setHovered(false);
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="bg-[var(--color-paper)] pt-10 pb-8 sm:pt-14 sm:pb-12"
    >
      <div className="container-page grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-8">
        {/* Left: wider, shorter editorial statement */}
        <motion.div
          style={
            shouldReduceMotion
              ? { y: 0, opacity: 1 }
              : { y: headingY, opacity: headingOpacity }
          }
          className="lg:col-span-8"
        >
          <h2
            id="about-heading"
            className="font-display max-w-[46ch] text-[clamp(1.55rem,2.25vw,2.1rem)] leading-[1.48] font-normal tracking-[-0.02em] text-[var(--color-ink)]"
          >
            Driven by engineering fundamentals and modern{" "}
            <span
              tabIndex={0}
              onMouseEnter={handleEnter}
              onMouseLeave={handleLeave}
              onFocus={handleEnter}
              onBlur={handleLeave}
              aria-label="AI"
              className="relative z-30 mx-[0.14em] inline-block h-[1.42em] w-[1.42em] -translate-y-[0.06em] cursor-pointer align-middle rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus)]"
            >
              {/* Fixed-footprint anchor prevents text reflow; inner circle expands cleanly via GPU scale */}
              <span
                className="pointer-events-none absolute top-1/2 left-1/2 flex h-[1.42em] w-[1.42em] items-center justify-center rounded-full bg-[var(--color-dock)] transition-transform duration-[400ms] ease-[var(--ease-out)] motion-reduce:transition-none"
                style={{ transform: `translate(-50%, -50%) scale(${hovered && !shouldReduceMotion ? 2.4 : 1})` }}
              >
                <span aria-hidden="true" className={`absolute inset-0 rounded-full shadow-[0_8px_18px_rgba(20,21,23,0.22)] transition-opacity duration-300 motion-reduce:transition-none ${hovered ? "opacity-100" : "opacity-0"}`} />
                <video
                  ref={videoRef}
                  src="/videos/about-ai.mp4"
                  autoPlay={!shouldReduceMotion}
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-hidden="true"
                  className="relative h-full w-full rounded-full object-cover"
                />

                {/* Centered AI label on the circle, vanishes on hover */}
                <span
                  className={`pointer-events-none absolute inset-0 flex items-center justify-center rounded-full bg-black/32 text-[0.42em] font-semibold tracking-[0.02em] text-white transition-[transform,opacity] duration-200 ease-[var(--ease-out)] motion-reduce:transition-none ${
                    hovered ? "scale-90 opacity-0" : "scale-100 opacity-100"
                  }`}
                >
                  AI
                </span>
              </span>
            </span>
            , I build intelligent systems, backend architectures, and practical
            full-stack products. Always learning and exploring what comes next.
          </h2>
        </motion.div>

        {/* Right: muted micro-summary + LinkedIn trigger */}
        <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end lg:pt-0.5 lg:text-right">
          <motion.p
            style={
              shouldReduceMotion
                ? { x: 0, y: 0, opacity: 1 }
                : { x: sideX, y: sideY, opacity: sideOpacity }
            }
            className="max-w-[33ch] text-[0.8125rem] leading-[1.42] font-normal text-[var(--color-muted)]"
          >
            I’m {siteConfig.fullName}, an AI Solutions Engineer based in {siteConfig.location}.
            I build full-stack apps, backend APIs and AI tools.
          </motion.p>

          <motion.a
            style={
              shouldReduceMotion
                ? { y: 0, opacity: 1 }
                : { y: linkY, opacity: linkOpacity }
            }
            href={hasLinkedIn ? siteConfig.socials.linkedin : "#contact"}
            target={hasLinkedIn ? "_blank" : undefined}
            rel={hasLinkedIn ? "noreferrer noopener" : undefined}
            className="pressable group inline-flex items-center gap-2.5 text-[1.1875rem] font-medium tracking-[-0.015em] text-[var(--color-ink)]"
          >
            <span>
              {hasLinkedIn ? (
                <span className="text-gradient-glow">LinkedIn</span>
              ) : (
                <>
                  Connect on{" "}
                  <span className="text-gradient-glow">LinkedIn</span>
                </>
              )}
            </span>
            <CircleArrowRight
              className="h-[26px] w-[26px] shrink-0 -rotate-45 text-[var(--color-ink)] transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.35}
              aria-hidden="true"
            />
          </motion.a>
        </div>
      </div>
    </section>
  );
}
