import Link from "next/link";
import { ProjectRow } from "./ProjectTile";
import { getServices } from "@/lib/content";

/* Home page teaser, laid out like the pricing section: one row per group, each opening that group on the Services page. */
export default function Services() {
  const s = getServices();
  if (s.groups.length === 0) return null;
  return (
    <section id="services" className="services section pad">
      <div className="pricing-intro">
        <h2>{s.homeHeading}</h2>
        <p className="muted">{s.homeIntro}</p>
        <Link className="btn btn-accent" href="/services">
          {s.homeLink}
        </Link>
      </div>
      <ul className="project-rows">
        {s.groups.map((g) => (
          <ProjectRow
            key={g.id}
            title={g.heading}
            status=""
            text={g.items.map((i) => i.name).join(", ")}
            href={`/services#${g.id}`}
          />
        ))}
      </ul>
    </section>
  );
}
