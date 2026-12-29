/*
 * Small helpers with no file access, safe to use in browser-side components.
 */

/**
 * Turns an image value from the content files into a usable address.
 * Accepts a plain file name ("logo.png", looked up in public/images),
 * a site path ("/images/logo.png", what Pages CMS writes) or a full URL.
 */
export function img(value?: string): string {
  if (!value) return "";
  if (value.startsWith("/") || /^https?:\/\//.test(value)) return value;
  return `/images/${value}`;
}

/** Splits a block of text on blank lines, so one field can hold several paragraphs. */
export function paragraphs(text?: string): string[] {
  return (text ?? "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

export type Section = { heading: string; text: string };

export type Project = {
  slug: string;
  title: string;
  /** Kinds of project, such as Website or SaaS. */
  type: string[];
  /** Used for the filter on the Work page, such as Healthcare. */
  industry: string;
  status: string;
  summary: string;
  cover: string;
  screenshots: string[];
  beforeAfter: { before: string; after: string }[];
  /** Tall phone screenshot shown beside the featured project. */
  mobileScreenshot: string;
  liveUrl: string;
  demoUrl: string;
  tags: string[];
  featured: boolean;
  order: number;
  hasPage: boolean;
  details: Section[];
};

const words = (text: string) => text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];

/** Every typed word must start a word in the fields, so "web" finds "website" but not "cobweb". */
export function matchesSearch(query: string, fields: string[]): boolean {
  // Each field is also tried with its spaces and hyphens removed, so "ecommerce" finds "E-commerce".
  const have = fields.flatMap((f) => [...words(f), words(f).join("")]);
  return words(query).every((t) => have.some((w) => w.startsWith(t)));
}

/** Where a project goes when clicked: its own page, else its live site or demo. */
export function projectHref(p: Project): string {
  if (p.hasPage) return `/work/${p.slug}`;
  return p.liveUrl || p.demoUrl || "";
}

/* "2026-12-20" as "December 20, 2026". Read as a calendar date so the day never shifts with time zones. */
export function formatDate(value: string) {
  const [y, m, d] = value.split("-").map(Number);
  if (!y || !m || !d) return value;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/* A discount runs through its last day, Prince Edward Island time. No date means it never ends by itself. */
export const discountEnded = (ends: string) =>
  ends !== "" && ends < new Date().toLocaleDateString("en-CA", { timeZone: "America/Halifax" });
