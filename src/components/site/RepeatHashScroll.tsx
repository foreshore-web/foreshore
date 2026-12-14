"use client";

import { useEffect } from "react";

/*
 * Next.js ignores a click on a link to the address you're already on, so
 * pressing "Start your project" twice (both /#contact) only scrolled the first
 * time. This scrolls to the section again. It covers every link on the site.
 */
export default function RepeatHashScroll() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest<HTMLAnchorElement>("a[href*='#']");
      if (!link || link.target === "_blank" || link.href !== window.location.href) return;
      document.getElementById(decodeURIComponent(link.hash.slice(1)))?.scrollIntoView();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
