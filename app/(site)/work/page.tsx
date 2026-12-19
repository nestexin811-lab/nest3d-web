import type { Metadata } from "next";
import WorkGrid from "@/components/WorkGrid";
import { CtaBand, SectionHead } from "@/components/ui";
import { getProjects, getSettings } from "@/lib/content";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Portfolio: 3D renders, walkthroughs and VR projects",
  description: "Selected 3D architectural rendering, walkthrough animation, 360° tour and Interactive VR projects by Nest3D for developers, architects and designers in India and worldwide.",
  alternates: { canonical: "/work" },
};

export default async function WorkPage() {
  const [projects, s] = await Promise.all([getProjects(), getSettings()]);
  return (
    <>
      <section className="page-hero dark">
        <div className="wrap">
          <SectionHead as="h1" eyebrow="Portfolio" title="Our work" text={`A selection of ${s.stats[0]?.value ?? ""} projects for developers, architects and designers across [00] countries. Filter by service, sector or country.`} />
        </div>
      </section>
      <section className="section" style={{ paddingTop: 64 }}>
        <div className="wrap"><WorkGrid projects={projects} /></div>
      </section>
      <CtaBand s={s} title="Want results like these?" text={`Tell us about your project. You get a quote, a timeline and matching samples within ${s.replyWithin} hours.`} />
    </>
  );
}
