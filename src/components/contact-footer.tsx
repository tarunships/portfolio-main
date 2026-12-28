"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { siteConfig } from "@/data/portfolio";

export function ContactFooter() {
  const [copied, setCopied] = React.useState(false);
  const [localTime, setLocalTime] = React.useState("");
  const [formStatus, setFormStatus] = React.useState("");

  React.useEffect(() => {
    const updateTime = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: siteConfig.timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setLocalTime(formatted);
      } catch {
        setLocalTime("");
      }
    };
    updateTime();
    const timer = window.setInterval(updateTime, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    if (!siteConfig.email) return;
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      setFormStatus("Please enter your name, a valid email, and a short message.");
      return;
    }
    if (!siteConfig.contactEndpoint) {
      setFormStatus(
        "Nothing was sent yet: connect a real form endpoint in src/data/portfolio.ts to enable submissions.",
      );
      return;
    }
    setFormStatus("Form endpoint configured.");
  };

  return (
    <footer
      id="contact"
      aria-label="Contact and portfolio details"
      className="surface-dark bg-[var(--color-paper)] pt-16 pb-0 text-[var(--color-ink)] sm:pt-20"
    >
      <div className="container-page">
        {/* Hairline rule with primary circular trigger */}
        <div className="relative mt-16 flex items-center sm:mt-20">
          <div
            className="h-px w-full bg-[var(--color-rule)]"
            aria-hidden="true"
          />

          <Dialog onOpenChange={(open) => { if (!open) setFormStatus(""); }}>
            <DialogTrigger asChild>
              <button
                type="button"
                className="pressable absolute right-4 flex h-32 w-32 cursor-pointer items-center justify-center rounded-full bg-[var(--color-cyclorama)] text-center text-sm font-medium text-[var(--color-footer)] hover:bg-[var(--color-paper-2)] sm:right-16 sm:h-40 sm:w-40 sm:text-base"
              >
                Get in touch
              </button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Start a conversation</DialogTitle>
                <DialogDescription>
                  Share a short note about your project, role, or timeline.
                </DialogDescription>
              </DialogHeader>

              <form
                data-endpoint={siteConfig.contactEndpoint}
                noValidate
                onSubmit={handleSubmit}
                className="grid gap-4"
              >
                <label className="grid gap-1.5 text-sm font-medium text-[var(--color-ink)]">
                  <span>Name</span>
                  <input
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className="min-h-12 w-full rounded-[var(--radius-sm)] border border-[var(--color-muted)] bg-[var(--color-paper)] px-4 text-base font-normal text-[var(--color-ink)] placeholder:text-[var(--color-muted)]"
                  />
                </label>

                <label className="grid gap-1.5 text-sm font-medium text-[var(--color-ink)]">
                  <span>Email</span>
                  <input
                    name="email"
                    type="email"
                    required
                    spellCheck={false}
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="min-h-12 w-full rounded-[var(--radius-sm)] border border-[var(--color-muted)] bg-[var(--color-paper)] px-4 text-base font-normal text-[var(--color-ink)] placeholder:text-[var(--color-muted)]"
                  />
                </label>

                <label className="grid gap-1.5 text-sm font-medium text-[var(--color-ink)]">
                  <span>Message</span>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder="What are you building?"
                    className="w-full resize-y rounded-[var(--radius-sm)] border border-[var(--color-muted)] bg-[var(--color-paper)] p-4 text-base font-normal text-[var(--color-ink)] placeholder:text-[var(--color-muted)]"
                  />
                </label>

                <p
                  aria-live="polite"
                  className="min-h-[1lh] text-sm text-[var(--color-ink-2)]"
                >
                  {formStatus}
                </p>

                <div className="flex justify-end">
                  <Button type="submit" variant="default" size="lg">
                    Send message
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Direct contact actions */}
        <div className="mt-20 flex flex-wrap items-center gap-4 sm:mt-16">
          {siteConfig.email ? (
            <>
              <Button asChild variant="outline" size="lg">
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </Button>

              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={handleCopyEmail}
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Copied email
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copy email
                  </>
                )}
              </Button>
              <span className="sr-only" aria-live="polite">
                {copied ? "Email address copied to clipboard." : ""}
              </span>
            </>
          ) : (
            <Button asChild variant="outline" size="lg">
              <a href={`https://${siteConfig.domain}`} target="_blank" rel="noreferrer noopener">
                {siteConfig.domain}
              </a>
            </Button>
          )}
        </div>

        {/* Bottom metadata bar */}
        <div className="mt-20 flex flex-col gap-8 border-t border-[var(--color-rule)] pt-8 text-sm text-[var(--color-muted)] sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-wrap gap-10">
            <div>
              <p className="text-[var(--color-muted)]">Based in</p>
              <p className="mt-1 text-[var(--color-ink)]">
                {siteConfig.location}
              </p>
            </div>
            <div>
              <p className="text-[var(--color-muted)]">Local time</p>
              <p className="mt-1 tabular-nums text-[var(--color-ink)]">
                {localTime ? `${localTime} IST` : "Asia/Kolkata"}
              </p>
            </div>
            <div>
              <p className="text-[var(--color-muted)]">Portfolio</p>
              <p className="mt-1 text-[var(--color-ink)]">
                {siteConfig.domain}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {siteConfig.socials.github ? (
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noreferrer noopener"
                className="whitespace-nowrap text-[var(--color-ink)] transition-opacity duration-200 hover:opacity-75"
              >
                GitHub
              </a>
            ) : (
              <span className="whitespace-nowrap text-[var(--color-muted)]">
                GitHub pending
              </span>
            )}
            {siteConfig.socials.linkedin ? (
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="whitespace-nowrap text-[var(--color-ink)] transition-opacity duration-200 hover:opacity-75"
              >
                LinkedIn
              </a>
            ) : (
              <span className="whitespace-nowrap text-[var(--color-muted)]">
                LinkedIn pending
              </span>
            )}
            {siteConfig.socials.x ? (
              <a
                href={siteConfig.socials.x}
                target="_blank"
                rel="noreferrer noopener"
                className="whitespace-nowrap text-[var(--color-ink)] transition-opacity duration-200 hover:opacity-75"
              >
                X
              </a>
            ) : (
              <span className="whitespace-nowrap text-[var(--color-muted)]">
                X pending
              </span>
            )}
          </div>
        </div>
        <a
          href={siteConfig.email ? `mailto:${siteConfig.email}` : `https://${siteConfig.domain}`}
          className="group relative left-1/2 mt-16 flex min-h-36 w-screen -translate-x-1/2 items-start justify-between gap-5 bg-[var(--color-paper-2)] px-[var(--gutter)] py-5 text-[var(--color-ink)] transition-colors hover:bg-white sm:min-h-52 sm:py-7"
        >
          <span>
            <span className="block text-sm sm:text-base">your friendly chaos creator</span>
            <span className="block whitespace-nowrap font-display text-[clamp(4rem,24vw,30rem)] leading-[0.82] font-medium tracking-[-0.07em]">Tarunnn</span>
          </span>
          <span className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-ink)] text-lg text-[var(--color-paper)] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 sm:size-12" aria-hidden="true">↗</span>
        </a>
      </div>
    </footer>
  );
}
