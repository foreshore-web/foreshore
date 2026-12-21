import type { MetadataRoute } from "next";
import { getFundingPlaces, getPackages, getProjects, getSiteUrl } from "@/lib/content";

export const dynamic = "force-static";

/* The list of pages for Google. Built from the content, so new projects and packages are added by themselves. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "/",
    "/work",
    "/services",
    "/pricing",
    "/funding",
    ...getFundingPlaces().map((p) => `/funding/${p.slug}`),
    ...getProjects().filter((p) => p.hasPage).map((p) => `/work/${p.slug}`),
    ...getPackages().map((p) => `/packages/${p.slug}`),
    "/privacy",
    "/terms",
  ];
  return pages.map((page) => ({ url: new URL(page, getSiteUrl()).href }));
}
