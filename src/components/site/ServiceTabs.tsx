"use client";

import { useEffect, useState } from "react";
import ContactButton from "./ContactButton";
import type { Services } from "@/lib/content";

/*
 * One group of services at a time, so the page stays short. A link such as
 * /services#back-office opens that group. Without JavaScript the first group shows.
 */
export default function ServiceTabs({
  groups,
  examplesHeading,
  askLink,
}: Pick<Services, "groups" | "examplesHeading" | "askLink">) {
  const [active, setActive] = useState(groups[0]?.id ?? "");

  useEffect(() => {
    const fromHash = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (groups.some((g) => g.id === id)) setActive(id);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [groups]);

  const group = groups.find((g) => g.id === active) ?? groups[0];
  if (!group) return null;

  return (
    <div>
      <div className="service-tabs">
        {groups.map((g) => (
          <button
            key={g.id}
            type="button"
            aria-pressed={g.id === group.id}
            onClick={() => {
              setActive(g.id);
              history.replaceState(null, "", `#${g.id}`);
            }}
          >
            {g.heading}
          </button>
        ))}
      </div>

      <section aria-live="polite" aria-labelledby="service-group-heading">
        <h3 id="service-group-heading" className="sr-only">
          {group.heading}
        </h3>
        <ul className="service-rows">
          {group.items.map((i) => (
            <li key={i.name}>
              <h4>{i.name}</h4>
              <p className="muted">{i.summary}</p>
              {i.examples.length > 0 && (
                <>
                  <p className="service-examples-label">{examplesHeading}</p>
                  <ul className="tick-list">
                    {i.examples.map((e) => (
                      <li key={e}>{e}</li>
                    ))}
                  </ul>
                </>
              )}
              {askLink && (
                <ContactButton className="more service-ask" interest={i.name}>
                  {askLink}
                  <span className="sr-only">: {i.name}</span>
                </ContactButton>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
