import { experience, projects, siteConfig } from "@/data/portfolio";

const PLACEHOLDER_CONTACT =
  /\b(?:placeholder|todo|not added|example(?:\.(?:com|org|net))?)\b|your[-_\s]?(?:email|profile|domain)|<[^>]+>/i;

function isPublicContact(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.length > 0 && !PLACEHOLDER_CONTACT.test(trimmed);
}

function formatContact(label: string, value: string): string {
  const trimmed = value.trim();
  const url =
    label === "Portfolio" && !/^https?:\/\//i.test(trimmed)
      ? `https://${trimmed}`
      : trimmed;
  return `${label}: ${url}`;
}

const publicContacts = [
  ["Email", siteConfig.email],
  ["GitHub", siteConfig.socials.github],
  ["LinkedIn", siteConfig.socials.linkedin],
  ["X", siteConfig.socials.x],
]
  .filter(([, value]) => isPublicContact(value))
  .map(([label, value]) => formatContact(label, value));

const realProjects = projects.filter(
  (project) => project.year.trim().toLowerCase() !== "slot",
);

export const chatbotSiteContext = [
  `Current portfolio: ${siteConfig.fullName}, ${siteConfig.primaryTitle} and ${siteConfig.secondaryTitle}, based in ${siteConfig.location}.`,
  `Work availability: ${siteConfig.availability}.`,
  publicContacts.length > 0
    ? `Public contact links:\n${publicContacts.join("\n")}`
    : "",
  realProjects.length > 0
    ? `Current projects:\n${realProjects
        .map((project) => {
          const links = [
            isPublicContact(project.liveUrl) ? `Live: ${project.liveUrl}` : "",
            isPublicContact(project.sourceUrl)
              ? `Source: ${project.sourceUrl}`
              : "",
          ].filter(Boolean);
          const stack = project.stack.length
            ? `Stack: ${project.stack.join(", ")}.`
            : "";
          return [
            `${project.title} (${project.category}; ${project.role}; ${project.year})`,
            project.summary,
            stack,
            ...links,
          ]
            .filter(Boolean)
            .join("\n");
        })
        .join("\n\n")}`
    : "",
  experience.length > 0
    ? `Experience:\n${experience
        .map(
          (item) =>
            `${item.role} at ${item.organization} (${item.period}). ${item.highlights.join(" ")}`,
        )
        .join("\n\n")}`
    : "",
]
  .filter(Boolean)
  .join("\n\n");
