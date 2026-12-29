import type { Metadata } from "next";
import Link from "next/link";
import ContactButton from "@/components/site/ContactButton";
import PageShell from "@/components/site/PageShell";
import PackagePrice, { DiscountNote } from "@/components/site/PackagePrice";
import Funding from "@/components/site/Funding";
import { getPackagePage, getPackages, getPricing, getSite } from "@/lib/content";

export const metadata: Metadata = {
  title: `Pricing | ${getSite().studioName}`,
  description: getPricing().intro,
};

/* Every package side by side with its full description, then the care plans. */
export default function PricingPage() {
  const pricing = getPricing();
  const packages = getPackages();
  const text = getPackagePage();
  return (
    <PageShell>
      <section className="pricing-page pad">
        <h2>{pricing.heading}</h2>
        <p className="page-lead muted">{pricing.intro}</p>

        <div className="plans">
          {packages.map((p) => (
            <article className={`plan${p.mostPopular ? " is-popular" : ""}`} key={p.slug}>
              <div>
                <h3>{p.name}</h3>
                <p className="price-meta muted">
                  {p.timeline}
                  {p.mostPopular && <span className="price-popular">{pricing.popularLabel}</span>}
                </p>
              </div>
              <div>
                <p className="plan-price">
                  <PackagePrice price={p.price} discountedPrice={p.discountedPrice} discountEnds={p.discountEnds} />
                </p>
                <DiscountNote discountedPrice={p.discountedPrice} discountNote={p.discountNote} discountEnds={p.discountEnds} />
              </div>
              <p className="muted">{p.pageIntro || p.description}</p>
              {p.features.length > 0 && (
                <>
                  <h4>{text.includedHeading}</h4>
                  <ul className="tick-list">
                    {p.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </>
              )}
              {p.whoItsFor && (
                <>
                  <h4>{text.whoItsForHeading}</h4>
                  <p className="muted">{p.whoItsFor}</p>
                </>
              )}
              <Link className="btn btn-accent" href={`/packages/${p.slug}`}>
                {pricing.detailsLink}
                <span className="sr-only">: {p.name}</span>
              </Link>
            </article>
          ))}
        </div>

        {pricing.basicNote && (
          <p className="basic-note muted">
            {pricing.basicNote} <ContactButton>{pricing.basicNoteLink}</ContactButton>
          </p>
        )}

        {pricing.carePlans.length > 0 && (
          <>
            <h3 className="care-heading">{pricing.carePlansHeading}</h3>
            <div className="plans plans-care">
              {pricing.carePlans.map((c) => (
                <article className="plan" key={c.name}>
                  <div>
                    <h3>{c.name}</h3>
                    <p className="price-meta muted">
                      {c.priceYearly} {c.priceMonthly}
                    </p>
                  </div>
                  <p className="muted">{c.description}</p>
                  <ul className="tick-list">
                    {c.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </>
        )}

        {pricing.notes.map((n) => (
          <p className="pricing-note muted" key={n}>
            {n}
          </p>
        ))}
        <div className="page-actions">
          <ContactButton className="btn btn-accent">{pricing.buttonText}</ContactButton>
        </div>
        <Funding />
      </section>
    </PageShell>
  );
}
