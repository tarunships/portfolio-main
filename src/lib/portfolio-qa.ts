import {
  aboutContent,
  capabilities,
  currentInterests,
  education,
  siteConfig,
} from "@/data/portfolio";

export const quickPrompts = [
  "What does Tarun build?",
  "AI & tech stack",
  "Education & background",
  "How to connect",
] as const;

export function answerFromPortfolio(query: string): string {
  const q = query.toLowerCase();

  if (
    q.includes("stack") ||
    q.includes("tech") ||
    q.includes("skill") ||
    q.includes("rag") ||
    q.includes("llm") ||
    q.includes("agent") ||
    q.includes("tool") ||
    q.includes("focus")
  ) {
    return capabilities
      .map((group) => `${group.title}: ${group.items.join(", ")}.`)
      .join("\n\n");
  }

  if (
    q.includes("edu") ||
    q.includes("college") ||
    q.includes("degree") ||
    q.includes("bca") ||
    q.includes("riet") ||
    q.includes("university") ||
    q.includes("background") ||
    q.includes("experience")
  ) {
    return [
      `${education.role} at ${education.organization}. ${education.note}`,
      `Philosophy: ${aboutContent.philosophy}`,
    ].join("\n\n");
  }

  if (
    q.includes("contact") ||
    q.includes("connect") ||
    q.includes("email") ||
    q.includes("hire") ||
    q.includes("reach") ||
    q.includes("link") ||
    q.includes("github") ||
    q.includes("linkedin")
  ) {
    const links = [
      siteConfig.domain ? `Portfolio: ${siteConfig.domain}` : null,
      siteConfig.email
        ? `Email: ${siteConfig.email}`
        : "Email: not added yet in src/data/portfolio.ts",
      siteConfig.socials.github ? `GitHub: ${siteConfig.socials.github}` : null,
      siteConfig.socials.linkedin
        ? `LinkedIn: ${siteConfig.socials.linkedin}`
        : null,
      siteConfig.socials.x ? `X: ${siteConfig.socials.x}` : null,
    ].filter(Boolean);

    return `${siteConfig.fullName} is based in ${siteConfig.location}.\n\n${links.join("\n")}`;
  }

  if (q.includes("interest") || q.includes("explore") || q.includes("open")) {
    return `Current interests:\n- ${currentInterests.join("\n- ")}`;
  }

  if (q.includes("motto") || q.includes("quote") || q.includes("philosophy")) {
    return `"${siteConfig.motto}"\n\n${aboutContent.philosophy}`;
  }

  return [
    aboutContent.paragraphs[0],
    aboutContent.paragraphs[1],
    `Motto: "${siteConfig.motto}"`,
  ].join("\n\n");
}
