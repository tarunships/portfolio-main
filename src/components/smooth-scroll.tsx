"use client";

import * as React from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export function SmoothScroll() {
  const reducedMotion = useReducedMotion();
  const pathname = usePathname();
  React.useLayoutEffect(() => {
    // Prevent Chrome from restoring deep scroll positions on refresh.
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const shouldResetToTop =
      pathname.startsWith("/articles/") || !window.location.hash;

    if (shouldResetToTop) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    if (reducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.06,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.3,
      prevent: (node) => {
        if (!node) return false;
        return Boolean(
          node.closest?.("[data-lenis-prevent], [role='dialog']"),
        );
      },
    });

    if (shouldResetToTop) {
      lenis.scrollTo(0, { immediate: true, force: true });
    }

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const onAnchorClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#" || href === "#main") return;
      const el = document.getElementById(href.slice(1));
      if (!el) return;

      e.preventDefault();
      lenis.scrollTo(href === "#top" ? 0 : el, { offset: 0, duration: 1.45 });
    };

    document.addEventListener("click", onAnchorClick);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reducedMotion, pathname]);

  return null;
}
