"use client";

import Link from "next/link";
import { useState } from "react";
import SearchBox from "./SearchBox";
import { img, matchesSearch } from "@/lib/format";
import type { FundingPlace } from "@/lib/content";

type Props = { heading: string; intro: string; places: FundingPlace[]; searchLabel: string; noResults: string };

/* The heading with a search box beside it, then a photo card per place. Search covers places and their programs. */
export default function FundingSearch({ heading, intro, places, searchLabel, noResults }: Props) {
  const [query, setQuery] = useState("");
  const shown = places.filter((p) =>
    matchesSearch(query, [p.name, p.fullName, p.summary, ...p.programs.flatMap((g) => [g.name, g.funder, g.summary])]),
  );
  const suggestions = places.flatMap((p) => [p.name, p.fullName, ...p.programs.map((g) => g.name)]);

  return (
    <>
      <div className="funding-head">
        <h2>{heading}</h2>
        <SearchBox label={searchLabel} value={query} onChange={setQuery} suggestions={suggestions} />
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
