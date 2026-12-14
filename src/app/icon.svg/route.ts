import { getSite } from "@/lib/content";
import { markPath } from "@/lib/mark";

export const dynamic = "force-static";

/* The browser tab icon. Same drawing as the logo, so it follows the business name too. */
export function GET() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect x="6" y="12" width="88" height="76" rx="18" fill="#637545"/><rect x="16" y="30" width="68" height="48" rx="9" fill="#f6f6ec"/><g fill="#f6f6ec"><circle cx="20" cy="21" r="3.2"/><circle cx="28" cy="21" r="3.2"/><circle cx="36" cy="21" r="3.2"/></g><path d="${markPath(getSite().studioName)}" fill="none" stroke="#455230" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml" } });
}
