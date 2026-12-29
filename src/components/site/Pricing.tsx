import Link from "next/link";
import { getPackages, getPricing } from "@/lib/content";
import PackagePrice, { DiscountNote } from "./PackagePrice";

function Ticks({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="tick-list">
      {items.map((f) => (
        <li key={f}>{f}</li>
      ))}
    </ul>
  );
}

/* Each package and care plan is a card that opens to show what's included. */
export default function Pricing() {
  const pricing = getPricing();
  const packages = getPackages();
  return (
    <section id="pricing" className="pricing pad">
      <div className="pricing-intro">
        <h2>{pricing.heading}</h2>
        <p className="muted">{pricing.intro}</p>
        <Link href="/#contact" className="btn btn-accent">
          {pricing.buttonText}
        </Link>
        {pricing.pageLink && (
          <Link className="more pricing-more" href="/pricing">
            {pricing.pageLink}
          </Link>
        )}
        {pricing.notes.map((n) => (
          <p className="pricing-note muted" key={n}>
            {n}
          </p>
        ))}
      </div>

      <div className="pricing-list">
        {packages.map((p) => (
          <details className={`price-card${p.mostPopular ? " is-popular" : ""}`} key={p.slug}>
            <summary>
              <div>
                <h3>{p.name}</h3>
                <p className="price-meta muted">
                  {p.timeline}
                  {p.mostPopular && <span className="price-popular">{pricing.popularLabel}</span>}
                </p>
                <DiscountNote discountedPrice={p.discountedPrice} discountNote={p.discountNote} discountEnds={p.discountEnds} />
              </div>
              <span className="price">
                <PackagePrice price={p.price} discountedPrice={p.discountedPrice} discountEnds={p.discountEnds} />
              </span>
            </summary>
            <div className="price-body">
              <p className="muted">{p.description}</p>
              <Ticks items={p.features} />
              {pricing.detailsLink && (
                <Link className="more" href={`/packages/${p.slug}`}>
                  {pricing.detailsLink}
                  <span className="sr-only">: {p.name}</span>
                </Link>
              )}
            </div>
          </details>
        ))}

        {pricing.basicNote && (
          <p className="basic-note muted">
            {pricing.basicNote} <Link href="/#contact">{pricing.basicNoteLink}</Link>
          </p>
        )}

        {pricing.carePlans.length > 0 && <h3 className="care-heading">{pricing.carePlansHeading}</h3>}
        {pricing.carePlans.map((c) => (
          <details className="price-card" key={c.name}>
            <summary>
              <div>
                <h4>{c.name}</h4>
                <p className="price-meta muted">
                  {c.priceYearly} {c.priceMonthly}
                </p>
              </div>
            </summary>
            <div className="price-body">
              <p className="muted">{c.description}</p>
              <Ticks items={c.features} />
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
