import { StatusTag } from "./ProjectBadges";
import { ProjectRow } from "./ProjectTile";
import { getServices } from "@/lib/content";

/* Home page teaser, laid out like the pricing section: one row per group. Nothing links or takes enquiries until the services launch. */
export default function Services() {
  const s = getServices();
  if (s.groups.length === 0) return null;
  return (
    <section id="services" className="services section pad">
      <div className="pricing-intro">
        <StatusTag status="Coming soon" />
        <h2>{s.homeHeading}</h2>
        <p className="muted">{s.homeIntro}</p>
      </div>
      <ul className="project-rows">
        {s.groups.map((g) => (
          <ProjectRow
            key={g.id}
            title={g.heading}
            status=""
            text={g.items.map((i) => i.name).join(", ")}
            href=""
          />
        ))}
      </ul>
    </section>
  );
}
