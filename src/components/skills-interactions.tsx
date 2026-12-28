"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import styles from "./skills-section.module.css";

export function SkillIcon({ name, children }: { name: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <Tooltip open={open} onOpenChange={setOpen} delayDuration={140} disableHoverableContent>
      <TooltipTrigger
        type="button"
        aria-label={name}
        className={styles.icon}
        onPointerLeave={(event) => {
          if (event.currentTarget.matches(":focus-visible")) event.preventDefault();
        }}
        onClick={(event) => {
          // Radix normally dismisses a tooltip on click, including the first tap.
          event.preventDefault();
          setOpen(true);
        }}
      >
        <span aria-hidden="true">{children}</span>
      </TooltipTrigger>
      <TooltipContent sideOffset={8} collisionPadding={12} className={styles.label}>
        {name}
      </TooltipContent>
    </Tooltip>
  );
}

export function TiltCard({ children }: { children: ReactNode }) {
  const face = useRef<HTMLDivElement>(null);
  const light = useRef<HTMLSpanElement>(null);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function tilt(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    const { currentTarget, clientX, clientY } = event;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      if (!face.current || !light.current || !light.current.offsetWidth) return;
      // Measure the stationary wrapper so the moving face never feeds back into the angle.
      const bounds = currentTarget.getBoundingClientRect();
      const x = clientX - bounds.left;
      const y = clientY - bounds.top;
      const dx = Math.max(-1, Math.min(1, 2 * x / bounds.width - 1));
      const dy = Math.max(-1, Math.min(1, 2 * y / bounds.height - 1));
      face.current.style.transform =
        `translate3d(${dx * 6}px, ${dy * 4}px, 0) rotateX(${-dy * 7}deg) rotateY(${dx * 9}deg)`;
      light.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    });
  }

  function reset() {
    cancelAnimationFrame(frame.current);
    face.current?.style.removeProperty("transform");
  }

  return (
    <article
      className={styles.card}
      onPointerMove={tilt}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <div ref={face} className={styles.face}>
        <div className={styles.sheen} aria-hidden="true">
          <span ref={light} className={styles.light} />
        </div>
        {children}
      </div>
    </article>
  );
}

export function SkillsGrid({ children }: { children: ReactNode }) {
  const grid = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = grid.current;
    if (!root || !("IntersectionObserver" in window)) return;

    const cards = Array.from(root.querySelectorAll("article"));

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting && entry.boundingClientRect.top >= window.innerHeight) continue;
        entry.target.setAttribute("data-revealed", "");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px 100px 0px" });

    for (const card of cards) {
      if (card.getBoundingClientRect().top < window.innerHeight + 100) {
        card.setAttribute("data-revealed", "");
      } else {
        observer.observe(card);
      }
    }
    root.setAttribute("data-ready", "");
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={grid} className={styles.grid}>
      {children}
    </div>
  );
}
