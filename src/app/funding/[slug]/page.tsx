import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactButton from "@/components/site/ContactButton";
import PageShell from "@/components/site/PageShell";
import { getFunding, getFundingPlaces, getSite, img } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

/* Every page here is built ahead of time. Any other address is "not found". */
export const dynamicParams = false;

export function generateStaticParams() {
  return getFundingPlaces().map((p) => ({ slug: p.slug }));
}

const findPlace = (slug: string) => getFundingPlaces().find((p) => p.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const place = findPlace((await params).slug);
  if (!place) return {};
  return {
    title: `${getFunding().pageHeading}: ${place.fullName || place.name} | ${getSite().studioName}`,
    description: place.summary,
  };
}

/* "2026-12-20" as "December 20, 2026". Read as a calendar date so the day never shifts with time zones. */
function formatDate(value: string) {
  const [y, m, d] = value.split("-").map(Number);
  if (!y || !m || !d) return value;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default async function FundingPlacePage({ params }: Props) {
  const place = findPlace((await params).slug);
  if (!place) notFound();
  const f = getFunding();

  return (
    <PageShell>
      <article className="section page page-wide pad">
        <Link className="more page-back" href="/funding">
          ← {f.backLink}
        </Link>

        {/* Phones: the photo with the name on it. Larger screens: text on the left, photo on the right. */}
        <div className={place.image ? "place-top" : "place-top no-image"}>
          <div className="place-hero">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {place.image && <img src={img(place.image)} alt="" />}
            <h2 className="place-name">{place.fullName || place.name}</h2>
          </div>
          <div className="place-text">
            <p className="page-lead muted">{place.summary}</p>
            <p className="page-meta">
              {f.lastUpdatedLabel}: <time dateTime={place.lastUpdated}>{formatDate(place.lastUpdated)}</time>
              {place.source && (
                <>
                  {" · "}
                  <a href={place.source} target="_blank" rel="noopener">
                    {f.sourceLinkText}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </>
              )}
            </p>
            <p className="funding-disclaimer place-disclaimer" role="note">
              {f.pageDisclaimer}
            </p>
          </div>
        </div>

        {place.programs.length > 0 && (
          <section className="page-section">
            <h3>{f.programsHeading}</h3>
            <ul className="program-list">
              {place.programs.map((p) => (
                <li className="program" key={p.name}>
                  <div>
                    <h4>{p.name}</h4>
                    {p.funder && <p className="status">{p.funder}</p>}
                  </div>
                  <p className="muted">{p.summary}</p>
                  {p.whoItsFor && (
                    <p>
                      <strong>{f.whoItsForLabel}:</strong> {p.whoItsFor}
                    </p>
                  )}
                  {p.link && (
                    <a className="more" href={p.link} target="_blank" rel="noopener">
                      {f.officialLinkText}
                      <span className="sr-only">: {p.name} (opens in a new tab)</span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="page-cta">
          <h3>{f.pageCtaHeading}</h3>
          <ContactButton className="btn btn-accent">{f.buttonText}</ContactButton>
        </div>
      </article>
    </PageShell>
  );
}
