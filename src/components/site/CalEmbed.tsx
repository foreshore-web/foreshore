"use client";

import { useEffect, useRef } from "react";

type CalApi = ((...args: unknown[]) => void) & { q?: unknown[]; ns?: Record<string, CalApi>; loaded?: boolean; config?: object };

const NAMESPACE = "booking";

/* Cal.com's inline embed code, adapted to React. Calls wait in a queue until their script has loaded. */
function getCal(): CalApi {
  const w = window as unknown as { Cal?: CalApi };
  if (!w.Cal) {
    const queue = (api: CalApi, args: unknown[]) => (api.q = api.q ?? []).push(args);
    const cal: CalApi = (...args) => {
      if (args[0] !== "init") return void queue(cal, args);
      const name = args[1] as string;
      const api: CalApi = (...a) => void queue(api, a);
      cal.ns![name] ??= api;
      queue(cal.ns![name], args);
      queue(cal, ["initNamespace", name]);
    };
    cal.ns = {};
    cal.q = [];
    cal.loaded = true;
    cal.config = { forwardQueryParams: true };
    w.Cal = cal;
    const script = document.createElement("script");
    script.src = "https://app.cal.com/embed/embed.js";
    document.head.appendChild(script);
    cal("init", NAMESPACE, { origin: "https://app.cal.com" });
  }
  return w.Cal.ns![NAMESPACE];
}

export default function CalEmbed({ calLink }: { calLink: string }) {
  const box = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    // React runs effects twice in development; a second call would add a second calendar.
    if (started.current) return;
    started.current = true;
    const cal = getCal();
    cal("inline", {
      elementOrSelector: box.current,
      calLink,
      config: { layout: "month_view", useSlotsViewOnSmallScreen: "true", theme: "light" },
    });
    // --green from globals.css; the calendar is in an iframe and can't read it.
    cal("ui", { theme: "light", layout: "month_view", hideEventTypeDetails: false, cssVarsPerTheme: { light: { "cal-brand": "#3f6b2e" } } });
  }, [calLink]);

  return <div ref={box} className="booking-calendar" />;
}
