"use client";

import * as React from "react";
import { ArrowUpRight, Linkedin, RotateCcw } from "lucide-react";
import { siGithub, siGmail, siX } from "simple-icons";
import { useReducedMotion } from "@/lib/use-reduced-motion";

interface DinoGameProps {
  placement?: "page" | "footer";
}

const CONTACT_OBSTACLES = [
  { label: "GitHub", detail: "tarunships", href: "https://github.com/tarunships" },
  { label: "Email", detail: "devbytarun@gmail.com", href: "mailto:devbytarun@gmail.com" },
  { label: "LinkedIn", detail: "tarunkhadiya", href: "https://www.linkedin.com/in/tarunkhadiya" },
  { label: "X", detail: "@devbytarun", href: "https://x.com/devbytarun" },
] as const;

type ContactObstacle = (typeof CONTACT_OBSTACLES)[number];
const SPRITE_SRC = "/images/dino-player-sheet.png";
const SPRITE_CELL_W = 128;
const SPRITE_CELL_H = 168;
const SPRITE_DRAW_H = 68;
const SPRITE_DRAW_W = Math.round(SPRITE_DRAW_H * (SPRITE_CELL_W / SPRITE_CELL_H));
const RUN_CYCLE = [1, 2, 3, 2] as const;
type MovingObstacle = { x: number; width: number; rotation: number; contact: ContactObstacle };

function ContactIcon({ label }: { label: ContactObstacle["label"] }) {
  if (label === "Email") {
    return (
      <svg aria-hidden="true" className="size-5 shrink-0 fill-current text-[#EA4335]" viewBox="0 0 24 24">
        <path d={siGmail.path} />
      </svg>
    );
  }

  if (label === "LinkedIn") {
    return <Linkedin aria-hidden="true" className="size-5 shrink-0 text-[#0A66C2]" strokeWidth={2} />;
  }

  if (label === "X") {
    return (
      <svg aria-hidden="true" className="size-4 shrink-0 fill-current text-[#141517]" viewBox="0 0 24 24">
        <path d={siX.path} />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" className="size-5 shrink-0 fill-current text-[#7238cf]" viewBox="0 0 24 24">
      <path d={siGithub.path} />
    </svg>
  );
}

export function DinoGame({ placement = "page" }: DinoGameProps) {
  const isFooter = placement === "footer";
  // Leave room for the full jump above the track, including the dinosaur's crest.
  const height = isFooter ? 228 : 250;
  const reducedMotion = useReducedMotion();
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const runningRef = React.useRef(false);
  const gameOverRef = React.useRef(false);
  const inViewRef = React.useRef(false);
  const keyboardArmedRef = React.useRef(false);
  const playerYRef = React.useRef(0);
  const velocityRef = React.useRef(0);
  const obstaclesRef = React.useRef<MovingObstacle[]>([]);
  const nextContact = React.useRef<number | null>(null);
  const scoreRef = React.useRef(0);
  const [running, setRunning] = React.useState(false);
  const [gameOver, setGameOver] = React.useState(false);
  const [score, setScore] = React.useState(0);
  const [contactHit, setContactHit] = React.useState<ContactObstacle | null>(null);
  const [best, setBest] = React.useState(0);

  React.useEffect(() => {
    const savedBest = Number(window.localStorage.getItem("tarun-dino-best") || 0);
    if (Number.isFinite(savedBest)) setBest(savedBest);
  }, []);

  const start = React.useCallback(() => {
    playerYRef.current = 0;
    velocityRef.current = 0;
    obstaclesRef.current = [];
    scoreRef.current = 0;
    runningRef.current = true;
    gameOverRef.current = false;
    setScore(0);
    setGameOver(false);
    setContactHit(null);
    setRunning(true);
  }, []);

  const jumpOrStart = React.useCallback(() => {
    if (!runningRef.current) {
      start();
      return;
    }
    if (playerYRef.current === 0) velocityRef.current = -690;
  }, [start]);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const dpr = Math.max(1, window.devicePixelRatio || 1);
    let width = 0;
    const sprite = new Image();
    let spriteReady = false;
    sprite.onload = () => {
      spriteReady = true;
    };
    sprite.src = SPRITE_SRC;
    const githubPath = new Path2D(siGithub.path);
    const gmailPath = new Path2D(siGmail.path);
    const xPath = new Path2D(siX.path);
    let lastTime = 0;
    let spawnIn = 0.8;
    let groundOffset = 0;
    let scorePaintAt = 0;
    let runTime = 0;
    let landTimer = 0;
    let wasAirborne = false;
    let shakeTimer = 0;
    let sparks: { x: number; y: number; vx: number; vy: number; life: number; maxLife: number; color: string }[] = [];
    let raf = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(320, rect.width);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawPlayer = (x: number, groundY: number, yOffset: number) => {
      if (!spriteReady) return;
      const isActiveOrAttract = runningRef.current || (!gameOverRef.current && !reducedMotion);
      let frameIndex = 0;
      if (gameOverRef.current) {
        frameIndex = 5;
      } else if (isActiveOrAttract) {
        if (yOffset < 0) {
          frameIndex = 4;
        } else if (landTimer > 0 && !reducedMotion) {
          frameIndex = 5;
        } else {
          frameIndex = reducedMotion ? 1 : RUN_CYCLE[Math.floor(runTime * 11) % RUN_CYCLE.length];
        }
      }
      const prevSmoothing = context.imageSmoothingEnabled;
      context.imageSmoothingEnabled = false;
      context.drawImage(
        sprite,
        frameIndex * SPRITE_CELL_W,
        0,
        SPRITE_CELL_W,
        SPRITE_CELL_H,
        Math.round(x),
        Math.round(groundY - SPRITE_DRAW_H + yOffset),
        SPRITE_DRAW_W,
        SPRITE_DRAW_H,
      );
      context.imageSmoothingEnabled = prevSmoothing;
    };

    const draw = (now: number) => {
      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.04) : 0;
      lastTime = now;
      const ground = height - 34;
      const dinoX = width < 520 ? 24 : 60;
      const isAttract = !runningRef.current && !gameOverRef.current && !reducedMotion;

      if (runningRef.current || isAttract) {
        // In attract mode, auto-jump when an obstacle approaches the player.
        if (isAttract && playerYRef.current === 0) {
          const approaching = obstaclesRef.current.some((obstacle) => {
            const distance = obstacle.x - (dinoX + SPRITE_DRAW_W - 10);
            return distance > -12 && distance < 95;
          });
          if (approaching) velocityRef.current = -690;
        }

        velocityRef.current += 1900 * dt;
        playerYRef.current += velocityRef.current * dt;
        if (playerYRef.current > 0) {
          playerYRef.current = 0;
          velocityRef.current = 0;
          if (wasAirborne) landTimer = 0.12;
        }
        wasAirborne = playerYRef.current < 0;
        if (landTimer > 0) landTimer = Math.max(0, landTimer - dt);
        runTime += dt;

        const speed = runningRef.current ? 310 + Math.min(scoreRef.current * 2.5, 210) : 250;
        spawnIn -= dt;
        // Wait until the oldest icon leaves the track before reusing it.
        if (spawnIn <= 0 && obstaclesRef.current.length < CONTACT_OBSTACLES.length) {
          const index = nextContact.current ?? Math.floor(Math.random() * CONTACT_OBSTACLES.length);
          const contact = CONTACT_OBSTACLES[index];
          nextContact.current = (index + 1) % CONTACT_OBSTACLES.length;
          obstaclesRef.current.push({ x: width + 20, width: 32, rotation: 0, contact });
          spawnIn = runningRef.current ? 1 + Math.random() * 0.75 : 1.35 + Math.random() * 0.65;
        }
        obstaclesRef.current.forEach((obstacle) => {
          obstacle.x -= speed * dt;
          if (!reducedMotion) obstacle.rotation += (speed * dt) / 70;
        });
        obstaclesRef.current = obstaclesRef.current.filter((obstacle) => obstacle.x + obstacle.width > -10);
        groundOffset = (groundOffset + speed * dt) % 48;

        if (runningRef.current) {
          scoreRef.current += dt * 10;
          const playerBottom = ground + playerYRef.current;
          const hitObstacle = obstaclesRef.current.find((obstacle) =>
            obstacle.x < dinoX + SPRITE_DRAW_W - 10 &&
            obstacle.x + obstacle.width > dinoX + 10 &&
            playerBottom > ground - 40 + 5,
          );
          if (hitObstacle) {
            runningRef.current = false;
            gameOverRef.current = true;
            playerYRef.current = 0;
            velocityRef.current = 0;
            wasAirborne = false;
            landTimer = 0;
            shakeTimer = reducedMotion ? 0 : 0.22;
            const sparkColor =
              hitObstacle.contact.label === "Email"
                ? "#e13b30"
                : hitObstacle.contact.label === "LinkedIn"
                  ? "#0879dc"
                  : hitObstacle.contact.label === "X"
                    ? "#e4e4e7"
                    : "#8545df";
            const burstX = dinoX + SPRITE_DRAW_W - 8;
            const burstY = ground - 22;
            if (!reducedMotion) {
              sparks = Array.from({ length: 14 }, (_, idx) => {
                const angle = (Math.PI * 2 * idx) / 14 + (Math.random() - 0.5) * 0.35;
                const spd = 90 + Math.random() * 170;
                return {
                  x: burstX,
                  y: burstY,
                  vx: Math.cos(angle) * spd,
                  vy: Math.sin(angle) * spd - 80,
                  life: 0.45 + Math.random() * 0.2,
                  maxLife: 0.65,
                  color: idx % 3 === 0 ? "#ffffff" : sparkColor,
                };
              });
            }
            // Remove the colliding obstacle so it never covers the character's face.
            obstaclesRef.current = obstaclesRef.current.filter((obstacle) => obstacle !== hitObstacle);
            setRunning(false);
            setGameOver(true);
            setContactHit(hitObstacle.contact);
            const finalScore = Math.floor(scoreRef.current);
            setScore(finalScore);
            setBest((previous) => {
              const next = Math.max(previous, finalScore);
              window.localStorage.setItem("tarun-dino-best", String(next));
              return next;
            });
          } else if (now - scorePaintAt > 100) {
            setScore(Math.floor(scoreRef.current));
            scorePaintAt = now;
          }
        }
      }

      if (shakeTimer > 0) shakeTimer = Math.max(0, shakeTimer - dt);
      if (sparks.length > 0) {
        sparks.forEach((spark) => {
          spark.vy += 460 * dt;
          spark.x += spark.vx * dt;
          spark.y += spark.vy * dt;
          spark.life -= dt;
        });
        sparks = sparks.filter((spark) => spark.life > 0);
      }

      const shakeX = shakeTimer > 0 && !reducedMotion ? Math.sin(shakeTimer * 75) * 5 * (shakeTimer / 0.22) : 0;

      context.clearRect(0, 0, width, height);
      context.save();
      context.translate(shakeX, 0);
      if (!isFooter) {
        context.fillStyle = "#f4f5f6";
        context.fillRect(0, 0, width, height);
      }
      context.strokeStyle = isFooter ? "rgba(244, 245, 246, 0.72)" : "#141517";
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(0, ground + 1);
      context.lineTo(width, ground + 1);
      context.stroke();
      context.fillStyle = isFooter ? "rgba(244, 245, 246, 0.28)" : "rgba(20, 21, 23, 0.38)";
      for (let x = -groundOffset; x < width; x += 48) context.fillRect(x, ground + 12, 18, 2);
      const idleBob = runningRef.current || isAttract || gameOverRef.current || reducedMotion ? 0 : Math.sin(now / 260) * 2;
      drawPlayer(dinoX, ground, playerYRef.current + idleBob);
      obstaclesRef.current.forEach((obstacle) => {
        const tokenHeight = 36;
        const tokenTop = ground - tokenHeight - 4;
        const chipSize = 32;
        const iconSize = 21;
        const isEmail = obstacle.contact.label === "Email";
        const isLinkedIn = obstacle.contact.label === "LinkedIn";
        const isX = obstacle.contact.label === "X";
        context.save();
        if (gameOverRef.current) context.globalAlpha = 0.35;
        context.translate(obstacle.x + obstacle.width / 2, tokenTop + tokenHeight / 2);
        context.rotate(reducedMotion ? 0 : Math.sin(obstacle.rotation) * 0.12);
        context.fillStyle = isEmail ? "#e13b30" : isLinkedIn ? "#0879dc" : isX ? "#2e3136" : "#8545df";
        context.beginPath();
        context.roundRect(-chipSize / 2, -chipSize / 2, chipSize, chipSize, 7);
        context.fill();
        context.fillStyle = "#FFFFFF";
        if (isLinkedIn) {
          context.font = "700 18px Arial, sans-serif";
          context.textAlign = "center";
          context.textBaseline = "middle";
          context.fillText("in", 0, 1);
        } else {
          context.scale(iconSize / 24, iconSize / 24);
          context.translate(-12, -12);
          context.fill(isEmail ? gmailPath : isX ? xPath : githubPath);
        }
        context.restore();
      });
      sparks.forEach((spark) => {
        context.save();
        context.globalAlpha = Math.max(0, spark.life / spark.maxLife);
        context.fillStyle = spark.color;
        context.fillRect(Math.round(spark.x), Math.round(spark.y), 4, 4);
        context.restore();
      });
      context.restore();
      raf = window.requestAnimationFrame(draw);
    };

    const syncLoop = () => {
      window.cancelAnimationFrame(raf);
      lastTime = 0;
      if (inViewRef.current && document.visibilityState === "visible") {
        raf = window.requestAnimationFrame(draw);
      }
    };

    const visibility = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        keyboardArmedRef.current = entry.intersectionRatio >= 0.6;
        syncLoop();
      },
      { threshold: [0, 0.6] },
    );

    resize();
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", syncLoop);
    visibility.observe(canvas);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", syncLoop);
      visibility.disconnect();
    };
  }, [height, isFooter, reducedMotion]);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key !== " " && event.key !== "ArrowUp") return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      // Never hijack ArrowUp when the game is not actively running so keyboard users can scroll up from the footer.
      if (event.key === "ArrowUp" && !runningRef.current) return;
      const canvasFocused = document.activeElement === canvasRef.current;
      if (!runningRef.current && !canvasFocused && !keyboardArmedRef.current) return;
      event.preventDefault();
      // Held Space must not fall through to native page scrolling.
      if (event.repeat) return;
      jumpOrStart();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [jumpOrStart]);

  return (
    <section
      id="dino-game"
      aria-label={isFooter ? "Dinosaur runner game" : undefined}
      aria-labelledby={isFooter ? undefined : "dino-game-title"}
      className={isFooter ? "-mt-12 w-full py-4 text-white" : "bg-[var(--color-paper)] px-[var(--gutter)] py-20 text-[var(--color-ink)] sm:py-28"}
    >
      <div className={isFooter ? "w-full" : "mx-auto max-w-[100rem]"}>
        {!isFooter && (
          <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mb-2 text-sm text-[var(--color-muted)]">One more run?</p>
              <h2 id="dino-game-title" className="font-display text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">Dino Dash</h2>
              <p className="mt-3 text-sm text-[var(--color-muted)] sm:text-base">Jump over the cacti. Press space, tap the game, or use the button.</p>
            </div>
            <div className="flex gap-6 text-right text-sm sm:gap-10 sm:text-base">
              <p><span className="block text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">Score</span><span className="mt-1 block tabular-nums font-semibold">{String(score).padStart(5, "0")}</span></p>
              <p><span className="block text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">Best</span><span className="mt-1 block tabular-nums font-semibold">{String(best).padStart(5, "0")}</span></p>
            </div>
          </div>
        )}
        <div className="relative w-full overflow-hidden">
          {isFooter && (
            <div className="absolute top-0 right-1 z-10 flex gap-4 text-right text-xs sm:top-6 sm:right-0 sm:gap-7 sm:text-sm">
              <p><span className="block text-[0.6rem] uppercase tracking-[0.12em] text-white/50">Score</span><span className="mt-1 block tabular-nums font-semibold">{String(score).padStart(5, "0")}</span></p>
              <p><span className="block text-[0.6rem] uppercase tracking-[0.12em] text-white/50">Best</span><span className="mt-1 block tabular-nums font-semibold">{String(best).padStart(5, "0")}</span></p>
            </div>
          )}
          {isFooter && !running && !gameOver && (
            <p className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center pb-2 text-xs text-white/70 sm:text-sm">
              <span className="sm:hidden">Tap to take over</span>
              <span className="hidden sm:inline">Press Space to take over</span>
            </p>
          )}
          {isFooter && gameOver && contactHit && (
            <div role="status" className="absolute top-14 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1.5 sm:top-6 sm:gap-2">
              <a
                href={contactHit.href}
                target={contactHit.label === "Email" ? undefined : "_blank"}
                rel={contactHit.label === "Email" ? undefined : "noreferrer noopener"}
                title={contactHit.detail}
                className="group inline-flex min-h-10 items-center gap-2 rounded-full bg-white py-1 pr-1 pl-3 text-xs font-semibold whitespace-nowrap text-[#141517] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 sm:min-h-12 sm:gap-2.5 sm:py-1.5 sm:pr-1.5 sm:pl-4 sm:text-sm"
              >
                <ContactIcon label={contactHit.label} />
                {contactHit.label === "Email"
                  ? "Email Tarun"
                  : contactHit.label === "GitHub"
                    ? "View my GitHub"
                    : contactHit.label === "X"
                      ? "Follow on X"
                      : "Connect on LinkedIn"}
                <span className="grid size-8 place-items-center rounded-full bg-black text-white sm:size-9">
                  <ArrowUpRight aria-hidden="true" className="size-4 sm:size-5 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                </span>
              </a>
              <p className="pointer-events-none text-[0.7rem] whitespace-nowrap text-white/60 sm:text-xs">Tap to restart</p>
            </div>
          )}
          <canvas
            ref={canvasRef}
            role={isFooter ? "button" : undefined}
            tabIndex={isFooter ? 0 : undefined}
            aria-label={isFooter ? "Dinosaur runner. Press Space to jump, or tap to start." : "Dinosaur runner game. Press space or use the jump button to start and jump."}
            onPointerDown={jumpOrStart}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                jumpOrStart();
              }
            }}
            style={{ height }}
            className="block w-full cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          />
          {!running && !isFooter && (
            <div className="absolute inset-x-0 bottom-12 flex justify-center">
              <button type="button" onClick={start} className="inline-flex min-h-12 items-center gap-2 bg-[var(--color-ink)] px-6 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus)]">
                {gameOver ? <><RotateCcw aria-hidden="true" className="size-4" /> Run again</> : "Start running"}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
