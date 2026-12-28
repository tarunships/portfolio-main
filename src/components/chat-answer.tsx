import * as React from "react";
import { Github, Globe, Linkedin, Mail } from "lucide-react";
import { siX } from "simple-icons";
import { ChatCards } from "@/components/chat-cards";
import { isAvailabilityQuestion } from "@/lib/availability";

function LinkIcon({ href, label }: { href: string; label: string }) {
  const target = `${href} ${label}`.toLowerCase();
  if (href.toLowerCase().startsWith("mailto:") || /\b(?:email|mail)\b/.test(label.toLowerCase())) {
    return <Mail className="size-3.5 shrink-0" aria-hidden="true" />;
  }
  if (target.includes("github.com") || label.toLowerCase().includes("github")) {
    return <Github className="size-3.5 shrink-0" aria-hidden="true" />;
  }
  if (target.includes("linkedin.com") || label.toLowerCase().includes("linkedin")) {
    return <Linkedin className="size-3.5 shrink-0" aria-hidden="true" />;
  }
  if (target.includes("x.com") || target.includes("twitter.com") || label.trim().toLowerCase() === "x") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-3 shrink-0" aria-hidden="true">
        <path d={siX.path} />
      </svg>
    );
  }
  return <Globe className="size-3.5 shrink-0" aria-hidden="true" />;
}

// A deliberately small Markdown subset. React escapes text, and links only
// accept web/mail destinations. No generated HTML is injected into the page.
export function ChatAnswer({ text, question }: { text: string; question?: string }) {
  if (question && (isAvailabilityQuestion(question) || /\b(contact|connect|reach|email|mail|hire|hiring|linkedin|socials?)\b/i.test(question))) {
    return <ChatCards question={question} answer={text} />;
  }
  const inline = (value: string) =>
    value.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^\s)]+\))/g).map((part, index) => {
      if (part.startsWith("**")) return <strong key={index} className="font-semibold text-white">{part.slice(2, -2)}</strong>;
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link) {
        if (!/^(https?:\/\/|mailto:)/i.test(link[2])) return <React.Fragment key={index}>{link[1]}</React.Fragment>;
        return (
          <a
            key={index}
            href={link[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-0.5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 align-middle text-[0.8125rem] leading-5 font-medium text-white no-underline transition-colors hover:border-white/30 hover:bg-white/18 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <LinkIcon href={link[2]} label={link[1]} />
            <span>{link[1]}</span>
          </a>
        );
      }
      return <React.Fragment key={index}>{part}</React.Fragment>;
    });
  return <div className="space-y-3 break-words">{text.split(/\n\s*\n/).map((block, index) => {
    const lines = block.split("\n");
    if (lines.every(line => /^\s*[-*]\s/.test(line))) {
      return <ul key={index} className="list-disc space-y-2 pl-4">{lines.map((line, i) => <li key={i}>{inline(line.replace(/^\s*[-*]\s/, ""))}</li>)}</ul>;
    }
    return <p key={index} className="whitespace-pre-line">{inline(block.replace(/^#{1,6}\s/gm, ""))}</p>;
  })}{question ? <ChatCards question={question} answer={text} /> : null}</div>;
}
