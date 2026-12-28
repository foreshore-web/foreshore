import type { Metadata } from "next";
import PageShell from "@/components/site/PageShell";
import WorkFilter from "@/components/site/WorkFilter";
import { getProjects, getSite, getWork } from "@/lib/content";

export const metadata: Metadata = {
  title: `${getWork().pageHeading} | ${getSite().studioName}`,
  description: getWork().pageIntro,
};

export default function WorkPage() {
  const work = getWork();
  return (
    <PageShell>
      <section className="section page page-wide pad">
        <WorkFilter projects={getProjects()} work={work} />
        <p className="muted note">{work.note}</p>
      </section>
    </PageShell>
  );
}
