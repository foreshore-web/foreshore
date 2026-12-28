import Link from "next/link";
import { StatusTag, TypeBadges } from "./ProjectBadges";
import ProjectTile, { MaybeLink } from "./ProjectTile";
import { getProjects, getWork, img, projectHref, type Project, type Work as WorkText } from "@/lib/content";

function featuredButton(p: Project, work: WorkText) {
  if (p.hasPage) return work.featuredButtonPage;
  if (p.liveUrl) return work.featuredButtonLive;
  if (p.demoUrl) return work.featuredButtonDemo;
  return work.featuredButtonOther;
}

/* One large featured project, then a row of cards: three more projects and the invitation. The rest are on /work. */
export default function Work() {
  const work = getWork();
  const projects = getProjects();
  const withPicture = projects.filter((p) => p.cover);
  const featured = withPicture.find((p) => p.featured) ?? withPicture[0];
  const others = projects.filter((p) => p !== featured).slice(0, 3);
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
            <div className="project-meta">
              <StatusTag status={featured.status} />
              <TypeBadges types={featured.type} full />
            </div>
            <h3>{featured.title}</h3>
            <p className="muted">{featured.summary}</p>
            <span className="btn btn-accent">{featuredButton(featured, work)}</span>
          </div>
        </MaybeLink>
      )}

      <ul className="work-cards">
        {others.map((p) => (
          <li key={p.slug}>
            <ProjectTile project={p} />
          </li>
        ))}
        {invite.show && (
          <li>
            <Link className="tile tile-invite" href="/#contact">
              <div className="shot" aria-hidden="true" />
              <div className="tile-meta">
                <h3>{invite.title}</h3>
                <span className="status">{invite.label}</span>
              </div>
              <p className="muted">{invite.text}</p>
            </Link>
          </li>
        )}
      </ul>

      <p className="muted note">{work.note}</p>
    </section>
  );
}
