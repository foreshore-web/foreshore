import type { Metadata } from "next";
import CalEmbed from "@/components/site/CalEmbed";
import PageShell from "@/components/site/PageShell";
import { getBooking, getSite } from "@/lib/content";

export const metadata: Metadata = {
  title: `${getBooking().heading} | ${getSite().studioName}`,
  description: getBooking().intro,
};

/* The Cal.com calendar has its own page, so its script loads only for people who want to book. */
export default function BookPage() {
  const b = getBooking();
  return (
    <PageShell>
      <section className="section page page-wide pad">
        <h2>{b.heading}</h2>
        <p className="page-lead muted">{b.intro}</p>
        {b.calLink && (
          <>
            <CalEmbed calLink={b.calLink} />
            <p className="muted page-small">
              {b.fallbackText}{" "}
              <a href={`https://cal.com/${b.calLink}`} target="_blank" rel="noopener">
                {b.fallbackLink}
              </a>
            </p>
          </>
        )}
      </section>
    </PageShell>
  );
}
