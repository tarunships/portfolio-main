"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MetalFx } from "metal-fx";
import { BorderBeam } from "border-beam";
import { ThinkingOrb } from "thinking-orbs";
import {
  ArrowUp,
  Box,
  FileText,
  Gamepad2,
  Github,
  Home,
  Plus,
  Terminal,
  X,
} from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useFog } from "@/components/fog-context";
import { siteConfig } from "@/data/portfolio";
import {
  getSuccessfulChatHistory,
  type ChatHistoryMessage,
} from "@/lib/chat-history";
import { quickPrompts } from "@/lib/portfolio-qa";
import { ChatAnswer } from "@/components/chat-answer";
import { cn } from "@/lib/utils";

interface DockItem {
  id: string;
  label: string;
  href?: string;
  external?: boolean;
  isAiButton?: boolean;
  icon?: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

interface ChatMessage extends ChatHistoryMessage {
  id: string;
  pending?: boolean;
}

const dockItems: DockItem[] = [
  { id: "top", label: "Home", href: "#top", icon: Home },
  { id: "work", label: "Projects", href: "#work", icon: Box },
  { id: "stack", label: "Stack", href: "#stack", icon: Terminal },
  { id: "ai", label: "Ask AI", isAiButton: true },
  { id: "resume", label: "Resume", href: "/resume.pdf", external: true, icon: FileText },
  {
    id: "github",
    label: "GitHub",
    href: siteConfig.socials.github,
    external: true,
    icon: Github,
  },
  { id: "dino-game", label: "Play Dino Dash", href: "#dino-game", icon: Gamepad2 },
];

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

const typingPlaceholders = [
  "Explore my projects and experience…",
  "What AI systems does Tarun build?",
  "Tell me about Tarun's tech stack…",
  "How can I connect with Tarun?",
] as const;

export function FloatingDock() {
  const { fogCleared } = useFog();
  const [activeId, setActiveId] = React.useState("top");
  const [articleSectionVisible, setArticleSectionVisible] = React.useState(false);
  const [footerVisible, setFooterVisible] = React.useState(false);
  const [aiOpen, setAiOpen] = React.useState(false);
  const [promptsOpen, setPromptsOpen] = React.useState(false);
  const [input, setInput] = React.useState("");
  
  const [typedPlaceholder, setTypedPlaceholder] = React.useState("");
  const [messages, setMessages] = React.useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);

  const shouldReduceMotion = useReducedMotion();
  const inputRef = React.useRef<HTMLInputElement>(null);
  const logEndRef = React.useRef<HTMLDivElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const mobileVideoRef = React.useRef<HTMLVideoElement>(null);
  const sendMetalRef = React.useRef<HTMLDivElement>(null);
  const requestInFlightRef = React.useRef(false);
  const messageSequenceRef = React.useRef(0);

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileMq = window.matchMedia("(max-width: 639px)");
    const syncVideo = () => {
      for (const video of [videoRef.current, mobileVideoRef.current]) {
        if (!video) continue;
        if (mq.matches || video.offsetParent === null) video.pause();
        else video.play().catch(() => {});
      }
    };
    syncVideo();
    mq.addEventListener("change", syncVideo);
    mobileMq.addEventListener("change", syncVideo);
    return () => {
      mq.removeEventListener("change", syncVideo);
      mobileMq.removeEventListener("change", syncVideo);
    };
  }, [aiOpen, fogCleared]);

  React.useEffect(() => {
    const sectionIds = ["top", "about", "work", "stack", "field-notes", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -35% 0px",
        threshold: [0.15, 0.35, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    const section = document.getElementById("field-notes");
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => setArticleSectionVisible(entry.isIntersecting),
      { rootMargin: "0px", threshold: 0 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  // Close AI bar on Escape
  React.useEffect(() => {
    if (!aiOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPromptsOpen(false);
        setAiOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [aiOpen]);

  // Typewriter placeholder animation when prompt input is focused and empty
  React.useEffect(() => {
    if (!aiOpen || input.length > 0 || shouldReduceMotion) {
      setTypedPlaceholder("");
      return;
    }

    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timerId: number;

    const tick = () => {
      const phrase = typingPlaceholders[phraseIndex];

      if (!deleting) {
        charIndex += 1;
        setTypedPlaceholder(phrase.slice(0, charIndex));

        if (charIndex === phrase.length) {
          deleting = true;
          timerId = window.setTimeout(tick, 1300);
          return;
        }
        timerId = window.setTimeout(tick, 42);
      } else {
        charIndex -= 1;
        setTypedPlaceholder(phrase.slice(0, charIndex));

        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % typingPlaceholders.length;
          timerId = window.setTimeout(tick, 220);
          return;
        }
        timerId = window.setTimeout(tick, 22);
      }
    };

    timerId = window.setTimeout(tick, 120);
    return () => window.clearTimeout(timerId);
  }, [aiOpen, input.length, shouldReduceMotion]);

  React.useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  const sendQuestion = async (raw: string) => {
    const text = raw.trim();
    if (!text || requestInFlightRef.current) return;

    requestInFlightRef.current = true;
    setIsLoading(true);
    const userId = `u-${++messageSequenceRef.current}`;
    const assistantId = `a-${++messageSequenceRef.current}`;
    setMessages((prev) => [
      ...prev,
      { id: userId, role: "user", text },
      { id: assistantId, role: "assistant", text: "Thinking...", pending: true },
    ]);
    setInput("");
    setPromptsOpen(false);

    let answer = "The AI service could not complete the request. Please try again.";
    let failed = true;
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: text,
          history: getSuccessfulChatHistory(messages),
        }),
        signal: AbortSignal.timeout(20_000),
      });

      let payload: unknown;
      try {
        payload = await response.json();
      } catch {
        answer = "The AI service returned an invalid response. Please try again.";
        return;
      }

      if (
        response.ok &&
        typeof payload === "object" &&
        payload !== null &&
        "answer" in payload &&
        typeof payload.answer === "string"
      ) {
        answer = payload.answer;
        failed = false;
      } else if (
        !response.ok &&
        typeof payload === "object" &&
        payload !== null &&
        "error" in payload &&
        typeof payload.error === "string"
      ) {
        answer = payload.error;
      } else {
        answer = "The AI service returned an unexpected response. Please try again.";
      }
    } catch (error) {
      answer =
        typeof error === "object" &&
        error !== null &&
        "name" in error &&
        (error.name === "TimeoutError" || error.name === "AbortError")
          ? "That took too long. Please try again."
          : "Could not reach the AI service. Check your connection and try again.";
    } finally {
      setMessages((prev) =>
        prev.map((message) =>
          message.id === assistantId
            ? { ...message, text: answer, failed, pending: false }
            : message,
        ),
      );
      requestInFlightRef.current = false;
      setIsLoading(false);
      window.requestAnimationFrame(() => {
        inputRef.current?.focus({ preventScroll: true });
      });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  const handleCloseAi = () => {
    setPromptsOpen(false);
    setAiOpen(false);
  };

  const motionProps = shouldReduceMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.14 },
      }
    : {
        initial: { opacity: 0, scale: 0.94, y: 6 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.94, y: 6 },
        transition: { duration: 0.2, ease: EASE_OUT },
      };

  return (
    <div className="surface-dark fixed inset-x-0 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-[var(--z-dock)] flex flex-col items-center pointer-events-none px-3 sm:bottom-[14px]">
      <AnimatePresence mode="wait">
        {!fogCleared ? null : !aiOpen ? (
          <motion.nav
            key="dock-nav"
            aria-label="Primary navigation"
            className={cn("pointer-events-auto flex w-full justify-end sm:block sm:w-auto", (articleSectionVisible || footerVisible || activeId === "contact") && "hidden sm:hidden")}
            {...motionProps}
          >
            <ul className="hidden items-center gap-0.5 rounded-[var(--radius-dock)] border border-[var(--color-dock-glass-border)] bg-[var(--color-dock-glass)] px-1.5 py-1.5 shadow-[0_14px_38px_rgba(20,21,23,0.34)] backdrop-blur-xl backdrop-saturate-150 sm:flex sm:gap-1 sm:px-2.5">
              {dockItems.map((item) => {
                const isActive = activeId === item.id;
                const Icon = item.icon;

                if (item.isAiButton) {
                  return (
                    <li key={item.id} className="flex items-center">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            type="button"
                            onClick={() => setAiOpen(true)}
                            aria-label={item.label}
                            aria-expanded={aiOpen}
                            className="dock-item mx-1.5 -my-3 inline-flex h-[50px] w-[50px] shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border-0 bg-[var(--color-dock-orb)] p-0 shadow-[0_10px_28px_rgba(20,21,23,0.5)] sm:mx-2 sm:h-[56px] sm:w-[56px]"
                          >
                            <video
                              ref={videoRef}
                              src={siteConfig.dockVideoSrc}
                              autoPlay
                              loop
                              muted
                              playsInline
                              preload="auto"
                              disableRemotePlayback
                              aria-hidden="true"
                              width={56}
                              height={56}
                              className="h-full w-full scale-[1.55] object-cover object-center"
                            />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent side="top">{item.label}</TooltipContent>
                      </Tooltip>
                    </li>
                  );
                }

                return (
                  <li key={item.id} className="flex items-center">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <a
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noreferrer noopener" : undefined}
                          aria-label={item.label}
                          aria-current={isActive ? "page" : undefined}
                          className={cn(
                            "dock-item inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--color-dock-muted)] hover:bg-[var(--color-dock-elevated)] hover:text-[var(--color-dock-ink)]",
                            isActive &&
                              "bg-[var(--color-dock-elevated)] text-[var(--color-dock-ink)]",
                          )}
                        >
                          {Icon ? (
                            <Icon className="h-4 w-4" strokeWidth={1.75} />
                          ) : null}
                        </a>
                      </TooltipTrigger>
                      <TooltipContent side="top">{item.label}</TooltipContent>
                    </Tooltip>
                  </li>
                );
              })}
            </ul>
            <button
              type="button"
              onClick={() => setAiOpen(true)}
              aria-label="Ask AI"
              aria-expanded={aiOpen}
              className="mb-2 flex size-14 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-[var(--color-dock-orb)] shadow-[0_6px_24px_rgba(0,0,0,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:hidden"
            >
              <video ref={mobileVideoRef} src={siteConfig.dockVideoSrc} autoPlay={!shouldReduceMotion} loop muted playsInline preload="auto" disableRemotePlayback aria-hidden="true" width={56} height={56} className="h-full w-full scale-[1.55] object-cover object-center" />
            </button>
          </motion.nav>
        ) : (
          <motion.div
            key="ai-prompt-bar"
            role="region"
            aria-label="Ask AI about Tarun Khadiya"
            className={cn("pointer-events-auto flex w-full max-w-[580px] flex-col items-stretch gap-2.5", (articleSectionVisible || footerVisible || activeId === "contact") && "hidden")}
            {...motionProps}
          >
            {/* Floating answer panel above prompt pill once a question is asked */}
            <AnimatePresence>
              {messages.length > 0 ? (
                <motion.div
                  key="ai-response-panel"
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.96, y: 8 }
                  }
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 1, scale: 1, y: 0 }
                  }
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.96, y: 8 }
                  }
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className="flex max-h-[55dvh] flex-col gap-3 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-dock-glass-border)] bg-[#18191c] p-5 text-[var(--color-dock-ink)] shadow-[0_20px_50px_rgba(20,21,23,0.45)]"
                >
                  <div className="flex items-center justify-between gap-3 border-b border-[var(--color-dock-glass-border)] pb-2.5">
                    <span className="text-xs font-medium text-[var(--color-dock-muted)]">
                      A little more about Tarun
                    </span>
                    <button
                      type="button"
                      onClick={() => setMessages([])}
                      disabled={isLoading}
                      className="pressable cursor-pointer text-xs font-medium text-[var(--color-dock-muted)] hover:text-[var(--color-dock-ink)]"
                    >
                      Clear
                    </button>
                  </div>

                  <div
                    role="log"
                    aria-live="polite"
                    data-lenis-prevent
                    className="no-scrollbar flex flex-col gap-2.5 overflow-y-auto overscroll-contain pb-1"
                  >
                    {messages.map((msg, index) => (
                      <div
                        key={msg.id}
                        className={cn(
                          "max-w-full text-sm leading-[1.75]",
                          msg.role === "user"
                            ? "self-end max-w-[85%] rounded-2xl bg-white/10 px-4 py-2 text-white"
                            : "self-stretch py-3 text-[#e2e4e9]",
                        )}
                      >
                        {msg.role === "user" ? (
                          msg.text
                        ) : msg.pending ? (
                          <div className="flex items-center gap-2.5 text-[var(--color-dock-muted)]">
                            <ThinkingOrb
                              state="composing"
                              size={32}
                              theme="dark"
                              paused={Boolean(shouldReduceMotion)}
                            />
                            <span>Thinking...</span>
                          </div>
                        ) : (
                          <ChatAnswer text={msg.text} question={msg.failed ? undefined : messages[index - 1]?.text} />
                        )}
                      </div>
                    ))}
                    <div ref={logEndRef} />
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>

            {/* Quick prompts popover triggered by the + button */}
            <AnimatePresence>
              {promptsOpen ? (
                <motion.div
                  key="ai-quick-prompts"
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.96, y: 6 }
                  }
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 1, scale: 1, y: 0 }
                  }
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.96, y: 6 }
                  }
                  transition={{ duration: 0.16, ease: EASE_OUT }}
                  className="flex w-fit flex-wrap gap-1.5 rounded-[var(--radius-lg)] border border-[var(--color-dock-glass-border)] bg-[rgb(20_21_23/0.92)] p-2 shadow-[0_16px_40px_rgba(20,21,23,0.42)] origin-bottom-left"
                >
                  {quickPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendQuestion(prompt)}
                      disabled={isLoading}
                      className="pressable min-h-8 cursor-pointer rounded-full border border-[var(--color-dock-glass-border)] bg-[var(--color-dock-elevated)] px-3 text-xs font-medium text-[var(--color-dock-ink)] hover:bg-[var(--color-dock-ink)] hover:text-[var(--color-dock)]"
                    >
                      {prompt}
                    </button>
                  ))}
                </motion.div>
              ) : null}
            </AnimatePresence>

            <BorderBeam
              size="sm"
              colorVariant="ocean"
              staticColors
              strength={1}
              glowSize={0.65}
              theme="dark"
              active={!shouldReduceMotion}
              borderRadius={26}
              duration={6.8}
              className="w-full"
            >
            <form
              onSubmit={handleSubmit}
              className="flex h-[52px] w-full items-center gap-1.5 rounded-full border border-[var(--color-dock-glass-border)] bg-[rgb(18_19_22/0.92)] px-2 shadow-[0_16px_44px_rgba(20,21,23,0.4)] sm:gap-2 sm:px-2.5"
            >
              <button
                type="button"
                onClick={() => setPromptsOpen((prev) => !prev)}
                aria-label={promptsOpen ? "Hide quick prompts" : "Show quick prompts"}
                aria-expanded={promptsOpen}
                className="pressable inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--color-dock-muted)] hover:bg-[var(--color-dock-elevated)] hover:text-[var(--color-dock-ink)]"
              >
                <Plus
                  className={cn(
                    "h-[18px] w-[18px] transition-transform duration-150 ease-[var(--ease-out)]",
                    promptsOpen && "rotate-45",
                  )}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </button>

              <label htmlFor="dock-ai-input" className="sr-only">
                Ask anything about {siteConfig.fullName}
              </label>
              <div className="relative flex min-w-0 flex-1 items-center">
                <input
                  ref={(node) => {
                    inputRef.current = node;
                    if (node && aiOpen) {
                      window.requestAnimationFrame(() => {
                        node.focus({ preventScroll: true });
                      });
                    }
                  }}
                  id="dock-ai-input"
                  name="query"
                  type="text"
                  autoFocus
                  autoComplete="off"
                  maxLength={1000}
                  disabled={isLoading}
                  value={input}
                  
                  
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={
                    aiOpen && !shouldReduceMotion
                      ? ""
                      : `Ask anything about ${siteConfig.fullName}…`
                  }
                  className={cn(
                    "w-full min-w-0 bg-transparent px-1 text-base text-[var(--color-dock-ink)] placeholder:text-[var(--color-dock-muted)] focus:outline-none sm:text-[0.9375rem]",
                    aiOpen && !input && !shouldReduceMotion
                      ? "caret-transparent"
                      : "caret-[var(--color-dock-ink)]",
                  )}
                />

                {aiOpen && !input && !shouldReduceMotion ? (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-1 right-1 flex items-center overflow-hidden whitespace-nowrap text-sm font-normal text-white/45 sm:text-[0.9375rem]"
                  >
                    <span>{typedPlaceholder}</span>
                    <span className="typing-caret ml-0.5 inline-block h-[1.05em] w-[1.5px] shrink-0 bg-white/35" />
                  </span>
                ) : null}
              </div>

              <button
                type="button"
                onClick={handleCloseAi}
                aria-label="Close AI bar and return to navigation"
                className="pressable inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-full px-2.5 text-xs font-medium text-[var(--color-dock-muted)] hover:bg-[var(--color-dock-elevated)] hover:text-[var(--color-dock-ink)]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Esc</span>
              </button>

              <MetalFx
                ref={sendMetalRef}
                preset="chromatic"
                variant="circle"
                theme="dark"
                innerShadow
                strength={0.9}
                disableGlow
                paused={false}
                className="chat-send-metal shrink-0"
              >
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  aria-label="Send question"
                  className="pressable inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--color-dock)] text-[var(--color-dock-ink)] transition-colors duration-150 ease-[var(--ease-out)] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <ArrowUp className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                </button>
              </MetalFx>
            </form>
            </BorderBeam>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

