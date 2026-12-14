import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import { getSite, getThankYou, paragraphs } from "@/lib/content";

export const metadata: Metadata = {
  title: `${getThankYou().heading} | ${getSite().studioName}`,
  robots: { index: false },
};

/* Shown after someone sends the contact form. */
export default function ThankYouPage() {
  const text = getThankYou();
  return (
    <PageShell>
      <section className="section page pad">
        <h2>{text.heading}</h2>
        {paragraphs(text.text).map((p) => (
          <p className="page-lead muted" key={p}>
            {p}
          </p>
        ))}
        <div className="page-actions">
          <Link className="btn btn-accent" href="/work">
            {text.workButton}
          </Link>
          <Link className="btn btn-outline" href="/">
            {text.homeButton}
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
