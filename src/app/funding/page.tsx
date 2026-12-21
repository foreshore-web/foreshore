import type { Metadata } from "next";
import PageShell from "@/components/site/PageShell";
import FundingSearch from "@/components/site/FundingSearch";
import { getFunding, getFundingPlaces, getSite } from "@/lib/content";

export const metadata: Metadata = {
  title: `${getFunding().pageHeading} | ${getSite().studioName}`,
  description: getFunding().pageIntro,
};

export default function FundingPage() {
  const f = getFunding();
  return (
    <PageShell>
      <section className="section page page-wide pad">
        <FundingSearch
          heading={f.pageHeading}
          intro={f.pageIntro}
          places={getFundingPlaces()}
          searchLabel={f.searchLabel}
          noResults={f.noResults}
        />
        {f.pageDisclaimer && <p className="funding-disclaimer">{f.pageDisclaimer}</p>}
      </section>
    </PageShell>
  );
}
