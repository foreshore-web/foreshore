import Link from "next/link";
import { StatusTag, TypeBadges } from "./ProjectBadges";
import { img, projectHref, type Project } from "@/lib/format";

type MaybeLinkProps = { href: string; className: string; children: React.ReactNode };

/* Internal addresses use Link, outside ones open in a new tab, and no address means no link. */
export function MaybeLink({ href, className, children }: MaybeLinkProps) {
  if (!href) return <div className={className}>{children}</div>;
  if (href.startsWith("/")) {
    return (
      <Link className={className} href={href}>
        {children}
      </Link>
    );
  }
  return (
    <a className={className} href={href} target="_blank" rel="noopener">
      {children}
    </a>
  );
}

/* A project as a picture card. The picture area stays blank until a cover is added. */
export default function ProjectTile({ project }: { project: Project }) {
  return (
    <MaybeLink className="tile" href={projectHref(project)}>
      <div className="shot">
        {project.cover && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={img(project.cover)} alt="" loading="lazy" />
        )}
      </div>
      <StatusTag status={project.status} />
      <h3>{project.title}</h3>
      <TypeBadges types={project.type} />
      <p className="muted">{project.summary}</p>
    </MaybeLink>
  );
}

type RowProps = { title: string; status: React.ReactNode; text: string; href: string; children?: React.ReactNode };

/* A project with nothing to show yet, listed as text. */
export function ProjectRow({ title, status, text, href, children }: RowProps) {
  return (
    <li>
      <MaybeLink className="project-row" href={href}>
        <div className="tile-meta">
          <h3>{title}</h3>
          <span className="status">{status}</span>
        </div>
        {children}
        <p className="muted">{text}</p>
      </MaybeLink>
    </li>
  );
}
