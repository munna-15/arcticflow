import type { MetadataRoute } from "next";
import { site } from "@config/site";
import { seo } from "@config/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  return Object.values(seo.pages).map((p) => ({ url: base + p.path }));
}
