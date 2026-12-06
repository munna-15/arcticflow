import type { Metadata } from "next";
import { seo } from "@config/seo";
import { getImage } from "@/lib/images";

export function pageMetadata(key: keyof typeof seo.pages): Metadata {
  const p = seo.pages[key];
  const og = getImage(p.image ?? seo.ogImage);
  const full = key === "home" ? seo.defaultTitle : seo.titleTemplate.replace("%s", p.title);
  return {
    title: key === "home" ? { absolute: seo.defaultTitle } : p.title,
    description: p.description,
    alternates: { canonical: p.path },
    openGraph: {
      title: full,
      description: p.description,
      url: p.path,
      images: og.ready ? [{ url: og.src, alt: og.alt }] : undefined,
    },
    twitter: { images: og.ready ? [og.src] : undefined },
  };
}
