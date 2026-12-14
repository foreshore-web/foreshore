import Link from "next/link";
import { MaybeLink, ProjectRow } from "./ProjectTile";
import { getProjects, getWork, img, projectHref, type Project, type Work as WorkText } from "@/lib/content";

function featuredButton(p: Project, work: WorkText) {
  if (p.hasPage) return work.featuredButtonPage;
  if (p.liveUrl) return work.featuredButtonLive;
  if (p.demoUrl) return work.featuredButtonDemo;
  return work.featuredButtonOther;
}

/* One large featured project with its picture, then everything else as text. */
export default function Work() {
  const work = getWork();
  const projects = getProjects();
  const withPicture = projects.filter((p) => p.cover);
  const featured = withPicture.find((p) => p.featured) ?? withPicture[0];
  const others = projects.filter((p) => p !== featured);
  const invite = work.inviteTile;

  return (
    <section id="work" className="section work pad">
      <div className="work-head">
        <h2>{work.heading}</h2>
        <Link className="more" href="/work">
          {work.allWorkLink}
        </Link>
      </div>

      {featured && (
        <MaybeLink className="featured" href={projectHref(featured) || "/#contact"}>
          <div className="featured-stage">
            <div className="shot">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img(featured.cover)} alt="" loading="lazy" />
            </div>
            {featured.mobileScreenshot && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img className="phone" src={img(featured.mobileScreenshot)} alt="" loading="lazy" />
            )}
          </div>
          <div className="featured-copy">
            <p className="status">{[featured.type, featured.status].filter(Boolean).join(" · ")}</p>
            <h3>{featured.title}</h3>
            <p className="muted">{featured.summary}</p>
            <span className="btn btn-accent">{featuredButton(featured, work)}</span>
          </div>
        </MaybeLink>
      )}

      <ul className="project-rows project-rows-home">
        {others.map((p) => (
          <ProjectRow key={p.slug} title={p.title} status={p.status} text={p.summary} href={projectHref(p)} />
        ))}
        {invite.show && (
          <ProjectRow title={invite.title} status={invite.label} text={invite.text} href="/#contact" />
        )}
      </ul>

      <p className="muted note">{work.note}</p>
    </section>
  );
}
