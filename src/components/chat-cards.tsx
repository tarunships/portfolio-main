"use client";

import * as React from "react";
import Image from "next/image";
import { siX } from "simple-icons";
import { ArrowUpRight, Check, Copy, Github, Linkedin } from "lucide-react";
import { projects, siteConfig } from "@/data/portfolio";
import { isAvailabilityQuestion } from "@/lib/availability";

export function ChatCards({ question, answer }: { question: string; answer: string }) {
  const [copied, setCopied] = React.useState(false);
  const [copyError, setCopyError] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  React.useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const availability = isAvailabilityQuestion(question);
  const contact = !availability && /\b(contact|connect|reach|email|mail|hire|hiring|linkedin|socials?)\b/i.test(question);
  const requestedProject = projects.filter(project =>
    project.year === "Live" && new RegExp(`\\b${project.title}\\b`, "i").test(question),
  );
  const projectQuestion = /\b(projects?|built|work|portfolio|demo|live site)\b/i.test(question);
  const featured = requestedProject.length ? requestedProject : projectQuestion
    ? projects.filter(project => project.year === "Live" && (answer.includes(project.liveUrl) || answer.toLowerCase().includes(project.title.toLowerCase())))
    : [];

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setCopyError(false);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopyError(true);
    }
  }

  if (!contact && !featured.length && !availability) return null;

  return (
    <div className="chat-action-cards space-y-3 pt-1">
      {availability ? (
        <section aria-label="Work availability" className="relative mr-1 mb-2 rounded-[20px] border-2 border-black bg-[#c8b6ff] p-5 text-[#1c142c] shadow-[5px_5px_0_#000] sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <h3 className="max-w-[12ch] text-[2rem] leading-[0.98] font-black tracking-[-0.04em] sm:text-[2.5rem]">Let’s build<br />something.</h3>
            <ArrowUpRight className="size-10 shrink-0 stroke-[2.5]" aria-hidden="true" />
          </div>
          <p className="mt-4 max-w-[27ch] text-sm leading-5 font-medium">{siteConfig.availability}.</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a href="https://wa.me/917852826001" target="_blank" rel="noopener noreferrer" aria-label="Let’s talk on WhatsApp" className="inline-flex min-h-11 items-center gap-3 rounded-xl border-2 border-black bg-black px-4 text-sm font-bold text-[#e4dbff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black motion-safe:transition-transform motion-safe:hover:-translate-y-0.5">Let’s talk<ArrowUpRight className="size-4" aria-hidden="true" /></a>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 border-b-2 border-black px-1 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black">View résumé<ArrowUpRight className="size-4" aria-hidden="true" /></a>
          </div>
        </section>
      ) : null}
      {contact ? (
        <section aria-label="Connect with Tarun" className="py-1">
          <p className="mb-3 text-sm text-white/60">Reach Tarun directly.</p>
          {siteConfig.email ? (
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
              <a href={`mailto:${siteConfig.email}`} className="group inline-flex min-h-10 min-w-0 items-center gap-2 text-base font-medium tracking-tight text-white hover:text-sky-200 focus-visible:outline-2 focus-visible:outline-white sm:text-lg">
                <span className="break-all">{siteConfig.email}</span><ArrowUpRight className="size-4 shrink-0 text-white/40" aria-hidden="true" />
              </a>
              <button type="button" onClick={copyEmail} aria-label={copied ? "Email copied" : "Copy email"} className="flex size-10 shrink-0 items-center justify-center rounded-lg text-white/45 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-white">
                {copied ? <Check className="size-4 text-sky-300" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
              </button>
            </div>
          ) : null}
          <div className="flex flex-wrap items-center gap-5 pt-3">
            <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 text-xs text-white/65 hover:text-white focus-visible:outline-2 focus-visible:outline-white"><Linkedin className="size-4 text-[#70aee8]" aria-hidden="true" />LinkedIn</a>
            <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 text-xs text-white/65 hover:text-white focus-visible:outline-2 focus-visible:outline-white"><Github className="size-4" aria-hidden="true" />GitHub</a>
            <a href={siteConfig.socials.x} target="_blank" rel="noopener noreferrer" aria-label="Tarun on X" className="inline-flex size-10 items-center justify-center text-white/65 hover:text-white focus-visible:outline-2 focus-visible:outline-white"><svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5" aria-hidden="true"><path d={siX.path} /></svg></a>
          </div>
          <span role="status" className="text-xs text-white/60">{copyError ? "Couldn’t copy. Use the email link instead." : copied ? "Email copied." : ""}</span>
        </section>
      ) : null}
      {(availability ? [] : featured).map(project => (
        <article key={project.id} aria-label={`${project.title} project`} className="flex items-center gap-4 border-t border-white/10 py-4">
          {project.imageSrc ? <Image src={project.imageSrc} alt={`${project.title} preview`} width={160} height={120} loading="lazy" className="h-20 w-24 shrink-0 rounded-lg object-cover object-top sm:w-28" /> : null}
          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-semibold text-white">{project.title}</h3>
            <p className="mt-1 text-xs leading-5 text-white/50">{project.role}</p>
            <div className="mt-2 flex flex-wrap gap-x-5">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center gap-1 text-xs font-medium text-white hover:text-sky-200 focus-visible:outline-2 focus-visible:outline-white">Live site<ArrowUpRight className="size-3.5" aria-hidden="true" /></a>
              <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center gap-1.5 text-xs text-white/55 hover:text-white focus-visible:outline-2 focus-visible:outline-white"><Github className="size-3.5" aria-hidden="true" />View code</a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
