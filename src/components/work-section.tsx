"use client";

import * as React from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { ArrowUpRight, Github, Layers, Plug } from "lucide-react";
import type { SimpleIcon } from "simple-icons";
import {
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siTailwindcss,
  siTypescript,
  siVercel,
} from "simple-icons";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ScrollLoopRibbon } from "@/components/scroll-loop-ribbon";
import { projects, type ProjectItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";

function BuildingStatus() {
  return (
    <Button disabled aria-label="Crafting" className="h-10 min-h-10 gap-0 rounded-full border-0 bg-black/[0.07] px-5 text-sm font-medium text-black/55 shadow-none disabled:opacity-100">
      Crafting<span aria-hidden="true" className="building-dots inline-flex"><span>.</span><span>.</span><span>.</span></span>
    </Button>
  );
}

const stackLogoMap: Record<string, { icon: SimpleIcon; color: string }> = {
  "Next.js": { icon: siNextdotjs, color: "#141517" },
  TypeScript: { icon: siTypescript, color: "#3178C6" },
  PostgreSQL: { icon: siPostgresql, color: "#4169E1" },
  Python: { icon: siPython, color: "#3776AB" },
  React: { icon: siReact, color: "#087EA4" },
  "Node.js": { icon: siNodedotjs, color: "#339933" },
  MongoDB: { icon: siMongodb, color: "#47A248" },
  "Tailwind CSS": { icon: siTailwindcss, color: "#06B6D4" },
  Vercel: { icon: siVercel, color: "#141517" },
};

function StackChip({ tech, compact = false }: { tech: string; compact?: boolean }) {
  const brand = stackLogoMap[tech];
  return (
    <span className={cn("inline-flex items-center font-medium tracking-[-0.01em] text-[var(--color-ink)]", compact ? "gap-1 text-[0.6875rem] [&_svg]:size-3" : "gap-1.5 text-[0.8125rem]")}>
      {brand ? (
        <svg
          role="img"
          viewBox="0 0 24 24"
          className="h-3.5 w-3.5 shrink-0"
          fill={brand.color}
          aria-hidden="true"
        >
          <path d={brand.icon.path} />
        </svg>
      ) : tech === "REST APIs" ? (
        <Plug
          className="h-3.5 w-3.5 shrink-0 text-[var(--color-muted)]"
          strokeWidth={1.9}
          aria-hidden="true"
        />
      ) : (
        <Layers
          className="h-3.5 w-3.5 shrink-0 text-[var(--color-muted)]"
          strokeWidth={1.9}
          aria-hidden="true"
        />
      )}
      <span>{tech}</span>
    </span>
  );
}

const toneSurface: Record<ProjectItem["accentTone"], string> = {
  slate: "bg-[var(--color-slate-surface)] text-[var(--color-footer-ink)]",
  charcoal: "bg-[var(--color-dock)] text-[var(--color-dock-ink)]",
  mist: "bg-[var(--color-paper-2)] text-[var(--color-ink)] border border-[var(--color-rule)]",
  stone: "bg-[var(--color-footer-surface)] text-[var(--color-footer-ink)]",
};

const toneMeta: Record<ProjectItem["accentTone"], string> = {
  slate: "text-[var(--color-footer-muted)]",
  charcoal: "text-[var(--color-dock-muted)]",
  mist: "text-[var(--color-muted)]",
  stone: "text-[var(--color-footer-muted)]",
};

interface ScrollProjectRowProps {
  project: ProjectItem;
  from: "left" | "right";
  index: number;
  onSelect: (project: ProjectItem) => void;
}

function ScrollProjectRow({
  project,
  from,
  index,
  onSelect,
}: ScrollProjectRowProps) {
  const rowRef = React.useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    setIsMobile(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setIsMobile(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "center 60%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    mass: 0.55,
  });

  const cardX = useTransform(
    smoothProgress,
    [0, 1],
    [from === "left" ? -76 : 76, 0],
  );
  const copyX = useTransform(
    smoothProgress,
    [0, 1],
    [from === "left" ? 36 : -36, 0],
  );
  const mobileY = useTransform(smoothProgress, [0, 1], [28, 0]);
  const rowOpacity = useTransform(smoothProgress, [0, 0.85], [0.28, 1]);

  return (
    <motion.div
      ref={rowRef}
      id={project.id}
      style={
        shouldReduceMotion || !isMobile
          ? undefined
          : { y: mobileY, opacity: rowOpacity }
      }
      className="relative z-10 grid grid-cols-1 items-center gap-0 overflow-hidden rounded-[22px] border border-[var(--color-rule)] bg-white/90 shadow-[0_8px_28px_rgba(20,21,23,0.06)] backdrop-blur-xs lg:grid-cols-12 lg:gap-12 lg:overflow-visible lg:rounded-none lg:border-0 lg:bg-transparent lg:shadow-none lg:backdrop-blur-none"
    >
      {/* Visual showcase card */}
      <motion.div
        style={
          shouldReduceMotion || isMobile
            ? { x: 0, y: 0, opacity: 1 }
            : { x: cardX, opacity: rowOpacity }
        }
        className={cn(
          "lg:col-span-7",
          from === "right" ? "lg:order-2 lg:col-start-6" : "lg:order-1",
        )}
      >
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="group flex w-full min-w-0 cursor-pointer flex-col text-left lg:gap-4"
        >
          <div
            className={cn(
              "pressable relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border-b border-[var(--color-rule)] transition-[transform,box-shadow] duration-200 ease-[var(--ease-out)] lg:rounded-[24px] lg:border-0 lg:group-hover:-translate-y-1 lg:group-hover:shadow-[0_22px_48px_rgba(20,21,23,0.14)]",
              project.imageSrc
                ? project.id === "halo" ? "bg-[#e6e3e3]" : project.id === "flint" ? "bg-white" : "bg-[#06133a]"
                : cn("p-7 sm:p-10", toneSurface[project.accentTone]),
            )}
          >
            {project.imageSrc ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={project.imageSrc}
                alt={project.title}
                width={1024}
                height={964}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
            ) : (
              <>
                <div className="flex items-center justify-between gap-4">
                  <span
                    className={cn(
                      "text-xs font-medium",
                      toneMeta[project.accentTone],
                    )}
                  >
                    {project.category}
                  </span>
                  <span
                    className={cn(
                      "text-xs tabular-nums",
                      toneMeta[project.accentTone],
                    )}
                  >
                    0{index + 1}
                  </span>
                </div>

                <div className="my-auto">
                  <p className="font-display text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.06] font-medium tracking-[-0.03em]">
                    {project.title}
                  </p>
                  <p
                    className={cn(
                      "mt-2.5 max-w-[38ch] text-sm leading-[1.5]",
                      toneMeta[project.accentTone],
                    )}
                  >
                    {project.role}
                  </p>
                </div>

                <span className={cn("text-xs", toneMeta[project.accentTone])}>
                  Preview slot - click for details
                </span>
              </>
            )}
          </div>
        </button>
      </motion.div>

      {/* Free-side Swiss editorial project dossier */}
      <motion.div
        style={
          shouldReduceMotion || isMobile
            ? { x: 0, y: 0, opacity: 1 }
            : { x: copyX, opacity: rowOpacity }
        }
        className={cn(
          "flex w-full flex-col items-start p-5 lg:col-span-4 lg:p-0",
          from === "right"
            ? "lg:order-1 lg:col-start-1"
            : "lg:order-2 lg:col-start-9",
        )}
      >
        {/* Index + hairline divider + category */}
        <div className="flex w-full items-center gap-3.5 text-xs font-medium tracking-[0.06em] text-[var(--color-muted)] uppercase">
          <span className="tabular-nums text-[var(--color-ink)]">
            0{index + 1}
          </span>
          <span className="h-px flex-1 bg-[var(--color-rule)]" aria-hidden="true" />
          <span>{project.category}</span>
        </div>

        {/* Sculpted display title */}
        <h3 className="font-display mt-3.5 text-[clamp(2rem,8vw,2.5rem)] leading-[1.04] font-medium tracking-[-0.04em] text-[var(--color-ink)] lg:mt-5 lg:text-[clamp(2.25rem,3.6vw,3.15rem)] lg:leading-[1.02]">
          {project.title}
        </h3>

        {project.year === "Building" ? <span className="mt-3 inline-flex rounded-full border border-[var(--color-rule)] bg-white px-3 py-1 text-xs font-medium text-[var(--color-ink)]">Building</span> : null}

        {/* Clean editorial summary */}
        <p className="mt-2.5 max-w-[38ch] text-[0.9375rem] leading-[1.55] text-[var(--color-ink-2)] lg:mt-4 lg:text-[0.98rem] lg:leading-[1.6]">
          {project.summary}
        </p>

        {/* Structured hairline metadata table (Role + Stack) */}
        <dl className="mt-4 w-full border-t border-[var(--color-rule)] text-sm lg:mt-6">
          <div className="flex items-baseline justify-between gap-4 border-b border-[var(--color-rule)] py-2.5 lg:py-3">
            <dt className="shrink-0 text-xs font-medium tracking-[0.04em] text-[var(--color-muted)] uppercase">
              Role
            </dt>
            <dd className="text-right text-[0.8125rem] font-medium text-[var(--color-ink)] lg:text-sm">
              {project.role}
            </dd>
          </div>

          <div className="flex flex-col gap-2 py-3 lg:gap-2.5 lg:border-b lg:border-[var(--color-rule)] lg:py-3.5">
            <dt className="text-xs font-medium tracking-[0.04em] text-[var(--color-muted)] uppercase">
              Stack
            </dt>
            <dd className={cn("flex flex-wrap items-center", project.id === "halo" ? "gap-x-3 gap-y-1.5" : "gap-2 lg:gap-x-4 lg:gap-y-2")}>
              {project.stack.length === 0 ? <span className="text-xs text-[var(--color-muted)]">Technology choices in progress</span> : null}
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex rounded-full border border-[var(--color-rule)] bg-[var(--color-paper)] px-2.5 py-1 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0"
                >
                  <StackChip tech={tech} compact={project.id === "halo"} />
                </span>
              ))}
            </dd>
          </div>
        </dl>

        {/* Clean action hierarchy: paired full-width pills on mobile, editorial inline links on desktop */}
        <div className="mt-4 grid w-full grid-cols-2 items-center gap-2.5 lg:mt-6 lg:flex lg:w-auto lg:flex-wrap lg:gap-6">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="group/live pressable relative inline-flex h-11 items-center justify-center gap-2 overflow-hidden rounded-full border border-[var(--color-ink)] bg-[var(--color-ink)] px-4 text-sm font-medium text-white transition-colors duration-250 ease-[var(--ease-out)] lg:h-10 lg:justify-start lg:bg-transparent lg:px-5 lg:text-[var(--color-ink)] lg:hover:text-[var(--color-paper)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hidden -translate-x-full bg-[var(--color-ink)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/live:translate-x-0 lg:block"
              />
              <span className="relative z-10 tracking-[-0.01em]">
                Live site
              </span>
              <ArrowUpRight
                className="relative z-10 h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          ) : project.year === "Building" ? (
            <BuildingStatus />
          ) : (
            <span className="inline-flex h-11 cursor-not-allowed items-center justify-center gap-2 rounded-full bg-[var(--color-ink)]/12 px-4 text-sm font-medium text-[var(--color-muted)] lg:h-auto lg:justify-start lg:bg-[var(--color-ink)]/15 lg:px-5 lg:py-2.5">
              Live pending
            </span>
          )}

          {project.sourceUrl ? (
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="group/gh inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[var(--color-rule)] bg-white px-4 text-sm font-medium text-[var(--color-ink)] transition-colors duration-150 ease-[var(--ease-out)] hover:border-[var(--color-ink)] lg:h-auto lg:justify-start lg:rounded-none lg:border-0 lg:border-b lg:border-[var(--color-ink)]/35 lg:bg-transparent lg:px-0 lg:pb-0.5"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-[var(--color-muted)] transition-transform duration-150 ease-[var(--ease-out)] group-hover/gh:translate-x-0.5 group-hover/gh:-translate-y-0.5 group-hover/gh:text-[var(--color-ink)]"
                aria-hidden="true"
              />
            </a>
          ) : (
            <span className="inline-flex h-11 cursor-not-allowed items-center justify-center gap-2 rounded-full border border-[var(--color-rule)] bg-white/60 px-4 text-sm text-[var(--color-muted)] lg:h-auto lg:justify-start lg:rounded-none lg:border-0 lg:bg-transparent lg:px-0">
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
            </span>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function WorkSection() {
  const [selectedProject, setSelectedProject] =
    React.useState<ProjectItem | null>(null);
  const headerRef = React.useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    setIsMobile(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setIsMobile(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const { scrollYProgress: headerProgress } = useScroll({
    target: headerRef,
    offset: ["start 92%", "center 52%"],
  });

  const smoothHeader = useSpring(headerProgress, {
    stiffness: 110,
    damping: 28,
    mass: 0.55,
  });

  const titleX = useTransform(smoothHeader, [0, 1], [-44, 0]);
  const titleY = useTransform(smoothHeader, [0, 1], [24, 0]);
  const titleOpacity = useTransform(smoothHeader, [0, 0.85], [0.18, 1]);
  const introX = useTransform(smoothHeader, [0, 1], [36, 0]);
  const introY = useTransform(smoothHeader, [0, 1], [24, 0]);
  const introOpacity = useTransform(smoothHeader, [0.1, 0.95], [0.15, 1]);

  const featuredProjects = projects.slice(0, 3);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="work-background relative overflow-clip bg-[var(--color-paper)] pt-14 pb-8 sm:pt-20 sm:pb-12 lg:pb-14"
    >
      <div className="container-page relative z-10">
        <div
          ref={headerRef}
          className="grid grid-cols-1 gap-6 pb-14 lg:grid-cols-12 lg:items-start lg:gap-12 sm:pb-16"
        >
          <motion.div
            style={
              shouldReduceMotion
                ? { x: 0, y: 0, opacity: 1 }
                : isMobile
                  ? { x: 0, y: titleY, opacity: titleOpacity }
                  : { x: titleX, y: titleY, opacity: titleOpacity }
            }
            className="lg:col-span-7"
          >
            <h2
              id="work-heading"
              className="font-display text-[clamp(3rem,6.2vw,5.25rem)] leading-[0.98] font-normal tracking-[-0.035em] text-[var(--color-ink)] lg:-ml-1"
            >
              Impressive Works
            </h2>
          </motion.div>

          <motion.div
            style={
              shouldReduceMotion
                ? { x: 0, y: 0, opacity: 1 }
                : isMobile
                  ? { x: 0, y: introY, opacity: introOpacity }
                  : { x: introX, y: introY, opacity: introOpacity }
            }
            className="lg:col-span-5 lg:col-start-8 lg:flex lg:justify-end"
          >
            <p className="text-left text-[1rem] leading-[1.45] font-normal tracking-[0.015em] text-[var(--color-ink)] uppercase sm:whitespace-nowrap">
              Here&apos;s a selection of projects that
              <br />
              showcase my focus on AI engineering,
              <br />
              backend systems, and full-stack
              <br />
              product craft.
            </p>
          </motion.div>
        </div>

        {/* 3 alternating scroll-linked rows with bold gradient loop ribbons from left (after 01) and right (under 03) */}
        <div className="flex flex-col">
          <ScrollProjectRow
            project={featuredProjects[0]}
            index={0}
            from="left"
            onSelect={setSelectedProject}
          />

          <div className="-mx-[var(--gutter)] -mt-8 -mb-6 sm:-mt-16 sm:-mb-10 lg:-mx-[calc((100vw-100%)/2)] lg:-mt-28 lg:-mb-16">
            <ScrollLoopRibbon variant="left" />
          </div>

          <ScrollProjectRow
            project={featuredProjects[1]}
            index={1}
            from="right"
            onSelect={setSelectedProject}
          />

          <div className="h-14 sm:h-28 lg:h-32" aria-hidden="true" />

          <ScrollProjectRow
            project={featuredProjects[2]}
            index={2}
            from="left"
            onSelect={setSelectedProject}
          />

          <div className="-mx-[var(--gutter)] -mt-4 sm:-mt-12 lg:-mx-[calc((100vw-100%)/2)] lg:-mt-20">
            <ScrollLoopRibbon variant="right" />
          </div>
        </div>
      </div>

      {/* Case-study detail modal (shadcn/ui Dialog) */}
      <Dialog
        open={Boolean(selectedProject)}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        {selectedProject ? (
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{selectedProject.title}</DialogTitle>
              <DialogDescription>{selectedProject.summary}</DialogDescription>
            </DialogHeader>

            <div
              className={cn(
                "relative flex min-h-44 flex-col justify-between overflow-hidden rounded-[var(--radius-md)] p-6",
                !selectedProject.imageSrc &&
                  toneSurface[selectedProject.accentTone],
              )}
            >
              {selectedProject.imageSrc ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={selectedProject.imageSrc}
                  alt={selectedProject.title}
                  width={1024}
                  height={964}
                  className={cn("absolute inset-0 h-full w-full object-cover", selectedProject.id === "halo" || selectedProject.id === "flint" ? "object-center" : "object-top")}
                />
              ) : (
                <>
                  <span className="text-sm font-medium opacity-85">
                    {selectedProject.role}
                  </span>
                  <span className="font-display text-xl font-medium">
                    {selectedProject.year} entry - ready for screenshot
                  </span>
                </>
              )}
            </div>

            <p className="text-base leading-[1.65] text-[var(--color-ink-2)]">
              {selectedProject.details}
            </p>

            <div className="flex flex-wrap gap-2">
              {selectedProject.stack.map((tech) => (
                <StackChip key={tech} tech={tech} compact={selectedProject.id === "halo"} />
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {selectedProject.liveUrl ? (
                <Button asChild variant="default">
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    Live site
                  </a>
                </Button>
              ) : selectedProject.year === "Building" ? (
                <BuildingStatus />
              ) : (
                <Button variant="default" disabled>
                  Live link pending
                </Button>
              )}

              {selectedProject.sourceUrl ? (
                <Button asChild variant="outline">
                  <a
                    href={selectedProject.sourceUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    Source code
                  </a>
                </Button>
              ) : null}
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </section>
  );
}
