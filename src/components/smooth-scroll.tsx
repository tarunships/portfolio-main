"use client";

import * as React from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export function SmoothScroll() {
  const reducedMotion = useReducedMotion();
  const pathname = usePathname();

  React.useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  React.useLayoutEffect(() => {
    // Article navigation must not inherit the homepage's deep scroll position.
    if (pathname.startsWith("/articles/")) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }

    const isTouchOrMobile =
      window.matchMedia("(hover: none) and (pointer: coarse)").matches ||
      window.matchMedia("(max-width: 767px)").matches;

    // Keep native 120Hz scrolling on touch/mobile and when reduced motion is enabled.
    if (reducedMotion || isTouchOrMobile) {
      const onNativeAnchorClick = (e: MouseEvent) => {
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const target = e.target as HTMLElement | null;
        const anchor = target?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
        if (!anchor) return;
        const href = anchor.getAttribute("href");
        if (!href || href === "#" || href === "#main") return;
        const el = document.getElementById(href.slice(1));
        if (!el) return;

        e.preventDefault();
        if (href === "#top") {
          window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
        } else {
          el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
        }
      };

      document.addEventListener("click", onNativeAnchorClick);
      return () => document.removeEventListener("click", onNativeAnchorClick);
    }

    const lenis = new Lenis({
      lerp: 0.12,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      prevent: (node) => {
        if (!node) return false;
        return Boolean(
          node.closest?.("[data-lenis-prevent], [role='dialog']"),
        );
      },
    });

    if (pathname.startsWith("/articles/")) {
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
