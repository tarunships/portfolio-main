import type { Metadata } from "next";
import { siteConfig } from "@/data/portfolio";

export const origin = `https://${siteConfig.domain}`;
export const person = {
  "@type": "Person",
  "@id": origin + "/#tarun",
  name: siteConfig.fullName,
  alternateName: siteConfig.brandLabel,
  url: origin + "/",
  jobTitle: siteConfig.primaryTitle,
  image: origin + siteConfig.portraitSrc,
  sameAs: Object.values(siteConfig.socials),
};

export function pageMetadata(title: string, description: string, path: string, image: string): Metadata {
  const url = origin + path;
  const images = [origin + image];
  return {
    title,
    description,
    authors: [{ name: person.name, url: person.url }],
    alternates: { canonical: url },
    openGraph: {
      type: path === "/" ? "website" : "article",
      siteName: person.name,
      url, title, description, images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function jsonLd(data: object) {
  return { __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") };
}
