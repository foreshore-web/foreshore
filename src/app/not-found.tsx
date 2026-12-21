import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import { getNotFound, getSite, paragraphs } from "@/lib/content";

export const metadata: Metadata = {
  title: `${getNotFound().heading} | ${getSite().studioName}`,
};

/* Shown for any address that doesn't exist. The static build writes it to out/404.html. */
export default function NotFound() {
  const text = getNotFound();
  return (
    <PageShell>
      <section className="section page pad">
        <p className="status">404</p>
        <h2>{text.heading}</h2>
        {paragraphs(text.text).map((p) => (
          <p className="page-lead muted" key={p}>
            {p}
          </p>
        ))}
        <div className="page-actions">
          <Link className="btn btn-accent" href="/">
            {text.homeButton}
          </Link>
          {text.secondButton && text.secondLink && (
            <Link className="btn btn-outline" href={text.secondLink}>
              {text.secondButton}
            </Link>
          )}
        </div>
      </section>
    </PageShell>
  );
}
