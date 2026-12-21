"use client";

import { useState } from "react";
import ProjectTile, { ProjectRow } from "./ProjectTile";
import { projectHref, type Project } from "@/lib/format";

/* Filter buttons from each project's industry. Hidden when there are fewer than two industries. */
export default function WorkFilter({ projects, allLabel }: { projects: Project[]; allLabel: string }) {
  const industries = [...new Set(projects.map((p) => p.industry).filter(Boolean))];
  const [active, setActive] = useState("");
  const shown = active ? projects.filter((p) => p.industry === active) : projects;
  const rows = shown.filter((p) => !p.cover);

  return (
    <>
      {industries.length > 1 && (
        <div className="work-filter">
          {["", ...industries].map((i) => (
            <button key={i || "all"} type="button" aria-pressed={active === i} onClick={() => setActive(i)}>
              {i || allLabel}
            </button>
          ))}
        </div>
      )}
      <div className="work-grid" aria-live="polite">
        {shown.filter((p) => p.cover).map((p) => (
          <ProjectTile key={p.slug} project={p} />
        ))}
      </div>
      {rows.length > 0 && (
        <ul className="project-rows">
          {rows.map((p) => (
            <ProjectRow key={p.slug} title={p.title} status={p.status} text={p.summary} href={projectHref(p)} />
          ))}
        </ul>
      )}
    </>
  );
}
