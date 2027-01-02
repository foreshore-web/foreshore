import type { Metadata } from "next";
import ContactButton from "@/components/site/ContactButton";
import PageShell from "@/components/site/PageShell";
import ServiceTabs from "@/components/site/ServiceTabs";
import { getServices, getSite, paragraphs } from "@/lib/content";

export const metadata: Metadata = {
  title: `Services | ${getSite().studioName}`,
  description: paragraphs(getServices().intro)[0],
};

/* Hidden for now: the underscore in the folder name keeps this page off the site. Rename it to "services" to bring it back. */

/* Same split as the pricing section: intro on the left, the services on the right. */
export default function ServicesPage() {
  const s = getServices();
  return (
    <PageShell>
      <section className="services services-page pad">
        <div className="pricing-intro">
          <h2>{s.heading}</h2>
          {paragraphs(s.intro).map((p) => (
            <p className="muted" key={p}>
              {p}
            </p>
          ))}
          <ContactButton className="btn btn-accent">{s.buttonText}</ContactButton>
          {s.note && <p className="pricing-note muted">{s.note}</p>}
        </div>
        <ServiceTabs groups={s.groups} examplesHeading={s.examplesHeading} askLink={s.askLink} />
      </section>
    </PageShell>
  );
}
