"use client";

import { useState } from "react";
import { StatusTag, TypeBadges } from "./ProjectBadges";
import ProjectTile, { ProjectRow } from "./ProjectTile";
import SearchBox from "./SearchBox";
import type { Work } from "@/lib/content";
import { matchesSearch, projectHref, type Project } from "@/lib/format";

type Props = { projects: Project[]; work: Work };

/* The heading and intro, then a search box with a filter button beside it. The button opens the industry and kind of project filters. */
export default function WorkFilter({ projects, work }: Props) {
  const industries = [...new Set(projects.map((p) => p.industry).filter(Boolean))];
  const types = [...new Set(projects.flatMap((p) => p.type))];
  const [query, setQuery] = useState("");
  const [industry, setIndustry] = useState("");
  const [type, setType] = useState("");
  const [open, setOpen] = useState(false);

  const shown = projects.filter(
    (p) =>
      (!industry || p.industry === industry) &&
      (!type || p.type.includes(type)) &&
      matchesSearch(query, [p.title, p.industry, p.status, p.summary, ...p.type, ...p.tags]),
  );
  const rows = shown.filter((p) => !p.cover);

  const filter = (label: string, options: string[], active: string, pick: (value: string) => void) => (
    <div role="group" aria-label={label}>
      <p className="work-filter-label">{label}</p>
      <div className="work-filter">
        {["", ...options].map((o) => (
          <button key={o || "all"} type="button" aria-pressed={active === o} onClick={() => pick(o)}>
            {o || work.filterAll || "All"}
          </button>
        ))}
      </div>
    </div>
  );
  const applied = [industry, type].filter(Boolean).join(", ");

  return (
    <>
      <h2>{work.pageHeading}</h2>
      <div className="work-intro">
        <p className="page-lead muted">{work.pageIntro}</p>
        <div className="work-tools">
          <SearchBox label={work.searchLabel} value={query} onChange={setQuery} />
          <button
            type="button"
            className="btn btn-outline more-filters"
            aria-label={applied ? `${work.moreFilters}: ${applied}` : work.moreFilters}
            aria-expanded={open}
            aria-controls="work-filters"
            onClick={() => setOpen(!open)}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M3 6h18M6 12h12M9 18h6" />
            </svg>
            {applied && <span className="filter-dot" />}
          </button>
        </div>
      </div>
      <div id="work-filters" className="work-filters" hidden={!open}>
        {filter(work.industryLabel, industries, industry, setIndustry)}
        {filter(work.typeLabel, types, type, setType)}
      </div>

      <div className="work-grid" aria-live="polite">
        {shown.filter((p) => p.cover).map((p) => (
          <ProjectTile key={p.slug} project={p} />
        ))}
      </div>
      {rows.length > 0 && (
        <ul className="project-rows">
          {rows.map((p) => (
            <ProjectRow key={p.slug} title={p.title} status={<StatusTag status={p.status} />} text={p.summary} href={projectHref(p)}>
              <TypeBadges types={p.type} />
            </ProjectRow>
          ))}
        </ul>
      )}
      {shown.length === 0 && <p className="muted" role="status">{work.noResults}</p>}
    </>
  );
}
