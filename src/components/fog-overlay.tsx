"use client";

import * as React from "react";
import { useFog } from "@/components/fog-context";

interface Point {
  x: number;
  y: number;
}

const GRID_COLS = 32;
const GRID_ROWS = 18;
const CLEAR_THRESHOLD = 0.78;

function drawObjectCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  targetW: number,
  targetH: number,
  posX = 0.5,
  posY = 0.18,
) {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const targetRatio = targetW / targetH;
  let drawW: number;
  let drawH: number;

  if (targetRatio > imgRatio) {
    drawW = targetW;
    drawH = targetW / imgRatio;
  } else {
    drawH = targetH;
    drawW = targetH * imgRatio;
  }

  const dx = (targetW - drawW) * posX;
  const dy = (targetH - drawH) * posY;
  ctx.drawImage(img, dx, dy, drawW, drawH);
}

function paintBlurredFog(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  bgImg: HTMLImageElement | null,
  portraitImg: HTMLImageElement | null,
) {
  ctx.save();
  ctx.globalCompositeOperation = "source-over";
  ctx.clearRect(0, 0, width, height);

  ctx.fillStyle = "#fbf9fb";
  ctx.fillRect(0, 0, width, height);

  // Softly blurred snapshot of the aura backdrop + portrait cutout inside the fog layer
  // so unwiped regions look genuinely frosted/blurred while wiped regions are razor sharp
  const bleed = 22;
  if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
    ctx.save();
    ctx.filter = "blur(10px)";
    ctx.translate(-bleed, -bleed);
    drawObjectCover(ctx, bgImg, width + bleed * 2, height + bleed * 2, 0.5, 0.5);
    ctx.restore();
  }

  if (portraitImg && portraitImg.complete && portraitImg.naturalWidth > 0) {
    ctx.save();
    ctx.filter = "blur(9px)";
    ctx.translate(-bleed, -bleed);
    drawObjectCover(ctx, portraitImg, width + bleed * 2, height + bleed * 2, 0.5, 0.18);
    ctx.restore();
  }

  // Luminous soft frosted mist veil matching the light aura backdrop
  const baseGrad = ctx.createLinearGradient(0, 0, width, height);
  baseGrad.addColorStop(0, "rgba(255, 255, 255, 0.48)");
  baseGrad.addColorStop(0.5, "rgba(248, 246, 252, 0.44)");
  baseGrad.addColorStop(1, "rgba(242, 240, 248, 0.5)");
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, width, height);

  // Gentle soft cloud billows for organic depth
  const puffs = [
    { x: 0.16, y: 0.24, r: 0.44, a: 0.3 },
    { x: 0.82, y: 0.2, r: 0.46, a: 0.26 },
    { x: 0.5, y: 0.48, r: 0.48, a: 0.24 },
    { x: 0.26, y: 0.8, r: 0.42, a: 0.28 },
    { x: 0.86, y: 0.76, r: 0.4, a: 0.24 },
  ];

  const maxDim = Math.max(width, height);
  for (const puff of puffs) {
    const px = puff.x * width;
    const py = puff.y * height;
    const pr = puff.r * maxDim;
    const grad = ctx.createRadialGradient(px, py, 0, px, py, pr);
    grad.addColorStop(0, `rgba(255, 255, 255, ${puff.a})`);
    grad.addColorStop(0.55, `rgba(248, 248, 252, ${(puff.a * 0.42).toFixed(3)})`);
    grad.addColorStop(1, "rgba(248, 248, 252, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export function FogOverlay() {
  const { fogCleared, setFogCleared } = useFog();
  const containerRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const lastPointRef = React.useRef<Point | null>(null);
  const wipedCellsRef = React.useRef<Uint8Array>(
    new Uint8Array(GRID_COLS * GRID_ROWS),
  );
  const wipedCountRef = React.useRef(0);
  const clearedRef = React.useRef(false);
  const sizeRef = React.useRef<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });

  const [hasInteracted, setHasInteracted] = React.useState(false);
  const [reducedMotion, setReducedMotion] = React.useState(false);
  const [isTouch, setIsTouch] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqTouch = window.matchMedia("(hover: none) and (pointer: coarse)");
    const mqMobile = window.matchMedia("(max-width: 639px)");

    const sync = () => {
      setReducedMotion(mqMotion.matches);
      setIsTouch(mqTouch.matches);
      setIsMobile(mqMobile.matches);
      if (mqMotion.matches || mqTouch.matches || mqMobile.matches) {
        clearedRef.current = true;
        setFogCleared(true);
      }
    };

    sync();
    mqMotion.addEventListener("change", sync);
    mqTouch.addEventListener("change", sync);
    mqMobile.addEventListener("change", sync);
    return () => {
      mqMotion.removeEventListener("change", sync);
      mqTouch.removeEventListener("change", sync);
      mqMobile.removeEventListener("change", sync);
    };
  }, [setFogCleared]);

  React.useEffect(() => {
    if (
      reducedMotion ||
      isTouch ||
      isMobile ||
      fogCleared ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(hover: none) and (pointer: coarse)").matches ||
      window.matchMedia("(max-width: 639px)").matches
    ) {
      return;
    }

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let isDisposed = false;
    const bgImg = new Image();
    bgImg.decoding = "async";
    bgImg.src = "/images/hero-bg.webp";

    const portraitImg = new Image();
    portraitImg.decoding = "async";
    portraitImg.src = "/images/portrait-color-cutout-v7.webp";

    const redrawFog = () => {
      const { width, height } = sizeRef.current;
      if (width && height && wipedCountRef.current === 0) {
        paintBlurredFog(ctx, width, height, bgImg, portraitImg);
      }
    };

    const setup = () => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      sizeRef.current = { width: rect.width, height: rect.height };
      wipedCellsRef.current = new Uint8Array(GRID_COLS * GRID_ROWS);
      wipedCountRef.current = 0;
      lastPointRef.current = null;

      paintBlurredFog(ctx, rect.width, rect.height, bgImg, portraitImg);
    };

    setup();

    bgImg.onload = () => {
      if (!isDisposed) redrawFog();
    };
    portraitImg.onload = () => {
      if (!isDisposed) redrawFog();
    };

    const ro = new ResizeObserver(() => {
      const rect = container.getBoundingClientRect();
      if (
        Math.abs(rect.width - sizeRef.current.width) > 8 ||
        Math.abs(rect.height - sizeRef.current.height) > 8
      ) {
        setup();
      }
    });
    ro.observe(container);

    const completeClear = () => {
      if (clearedRef.current) return;
      clearedRef.current = true;
      setFogCleared(true);
    };

    const markCell = (x: number, y: number, radius: number) => {
      const { width, height } = sizeRef.current;
      if (!width || !height) return;

      const hit = radius * 0.48;
      const minCol = Math.max(0, Math.floor(((x - hit) / width) * GRID_COLS));
      const maxCol = Math.min(
        GRID_COLS - 1,
        Math.floor(((x + hit) / width) * GRID_COLS),
      );
      const minRow = Math.max(0, Math.floor(((y - hit) / height) * GRID_ROWS));
      const maxRow = Math.min(
        GRID_ROWS - 1,
        Math.floor(((y + hit) / height) * GRID_ROWS),
      );

      const cells = wipedCellsRef.current;
      for (let r = minRow; r <= maxRow; r++) {
        for (let c = minCol; c <= maxCol; c++) {
          const idx = r * GRID_COLS + c;
          if (!cells[idx]) {
            cells[idx] = 1;
            wipedCountRef.current += 1;
          }
        }
      }

      if (wipedCountRef.current / (GRID_COLS * GRID_ROWS) >= CLEAR_THRESHOLD) {
        completeClear();
      }
    };

    const eraseAt = (x: number, y: number) => {
      const { width } = sizeRef.current;
      // Tight fingertip-sized wipe brush
      const radius = Math.min(72, Math.max(44, width * 0.048));

      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      const grad = ctx.createRadialGradient(x, y, radius * 0.14, x, y, radius);
      grad.addColorStop(0, "rgba(0, 0, 0, 1)");
      grad.addColorStop(0.55, "rgba(0, 0, 0, 0.72)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      markCell(x, y, radius);
    };

    const wipeTo = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      if (x < -80 || x > rect.width + 80 || y < -80 || y > rect.height + 80) {
        lastPointRef.current = null;
        return;
      }

      setHasInteracted(true);

      const prev = lastPointRef.current;
      if (prev) {
        const dx = x - prev.x;
        const dy = y - prev.y;
        const dist = Math.hypot(dx, dy);
        const step = 10;
        const steps = Math.max(1, Math.ceil(dist / step));
        for (let i = 1; i <= steps; i++) {
          const t = i / steps;
          eraseAt(prev.x + dx * t, prev.y + dy * t);
        }
      } else {
        eraseAt(x, y);
      }

      lastPointRef.current = { x, y };
    };

    const onPointerMove = (e: PointerEvent) => wipeTo(e.clientX, e.clientY);
    const onPointerLeave = () => {
      lastPointRef.current = null;
    };
    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (touch) wipeTo(touch.clientX, touch.clientY);
    };
    const onTouchEnd = () => {
      lastPointRef.current = null;
    };
    const onScroll = () => {
      if (window.scrollY > window.innerHeight * 0.45) {
        completeClear();
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      isDisposed = true;
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reducedMotion, isTouch, isMobile, fogCleared, setFogCleared]);

  if (reducedMotion || isTouch || isMobile) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-[35] hidden overflow-hidden transition-opacity duration-[750ms] ease-out sm:block [@media(hover:none)_and_(pointer:coarse)]:hidden ${
        fogCleared ? "opacity-0" : "opacity-100"
      }`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />

      <div
        className={`absolute inset-x-0 bottom-12 flex justify-center transition-opacity duration-500 ease-out ${
          hasInteracted || fogCleared ? "opacity-0" : "opacity-100"
        }`}
      >
        <span className="rounded-full bg-[var(--color-dock)]/72 px-4 py-1.5 text-sm font-medium tracking-[0.01em] text-[var(--color-dock-ink)] backdrop-blur-xs">
          Move cursor to clear the fog
        </span>
      </div>
    </div>
  );
}
