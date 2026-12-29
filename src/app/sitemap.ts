import type { MetadataRoute } from "next";
import { articles } from "@/data/articles";
import { origin } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: origin + "/" },
    ...articles.map(({ slug }) => ({ url: origin + "/articles/" + slug })),
  ];
}
