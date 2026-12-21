"use client";

import Link from "next/link";
import { useState } from "react";
import { img } from "@/lib/format";
import type { FundingPlace } from "@/lib/content";

type Props = { heading: string; intro: string; places: FundingPlace[]; searchLabel: string; noResults: string };

/* The heading with a search box beside it, then a photo card per place. Search covers places and their programs. */
export default function FundingSearch({ heading, intro, places, searchLabel, noResults }: Props) {
  const [query, setQuery] = useState("");
  const typed = words(query);
  // Every typed word must start a word in the place or one of its programs, so "web" finds "website" but not "cobweb".
  const shown = places.filter((p) => {
    const have = words([p.name, p.fullName, p.summary, ...p.programs.flatMap((g) => [g.name, g.funder, g.summary])].join(" "));
    return typed.every((t) => have.some((w) => w.startsWith(t)));
  });
  // Suggestions under the box: place and program names. The browser shows only the ones matching what's typed.
  const suggestions = [...new Set(places.flatMap((p) => [p.name, p.fullName, ...p.programs.map((g) => g.name)]).filter(Boolean))];

  return (
    <>
      <div className="funding-head">
        <h2>{heading}</h2>
        <label className="funding-search">
          <span className="sr-only">{searchLabel}</span>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="search"
            list="funding-suggestions"
            autoComplete="off"
            placeholder={searchLabel}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <datalist id="funding-suggestions">
            {suggestions.map((s) => (
              <option key={s} value={s} />
            ))}
          </datalist>
        </label>
      </div>
      {intro && <p className="page-lead muted funding-intro">{intro}</p>}

      <ul className="place-grid" aria-live="polite">
        {shown.map((p) => (
          <li key={p.slug}>
            <Link className="place-card" href={`/funding/${p.slug}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {p.image && <img src={img(p.image)} alt="" loading="lazy" />}
              <span className="place-name">{p.name}</span>
              <span className="sr-only">
                {p.fullName}: {p.summary}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {shown.length === 0 && <p className="muted">{noResults}</p>}
    </>
  );
}

const words = (text: string) => text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
