import type { Metadata } from "next";
import { siteUrl } from "@/content/site";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | Mobility HQ`, description, url: `${siteUrl}${path}` },
  };
}
