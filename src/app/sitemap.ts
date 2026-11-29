import type { MetadataRoute } from "next";
import { audiences, equipment } from "@/content/guides";
import { serviceCards, siteUrl } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/about", "/contact", "/services", "/service-areas", "/equipment", "/for", "/faq", "/work", "/privacy",
    ...serviceCards.map(({ id }) => `/services/${id}`),
    ...equipment.map(({ id }) => `/equipment/${id}`),
    ...audiences.map(({ id }) => `/for/${id}`),
  ];
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
