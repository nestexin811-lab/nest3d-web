import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, Media, SectionHead } from "@/components/ui";
import { getIndustries, getSettings } from "@/lib/content";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Industries: developers, architects, interior designers, hospitality",
  description: "3D visualization for real estate developers, architects, interior designers, hotels and retail. See how Nest3D helps each sell space before it is built.",
  alternates: { canonical: "/industries" },
};

export default async function IndustriesPage() {
  const [list, s] = await Promise.all([getIndustries(), getSettings()]);
  return (
    <>
      <section className="page-hero dark"><div className="wrap"><SectionHead as="h1" eyebrow="Industries" title="Built for the people who sell space" text="Every industry buys visuals for a different reason. Pick yours to see packages, projects and answers." /></div></section>
      <section className="section">
        <div className="wrap grid g2" style={{ rowGap: 48 }}>
          {list.map((ind) => (
            <Link key={ind.slug} href={`/industries/${ind.slug}`} className="card">
              <Media label={ind.heroLabel} ratio="r169" />
              <h2 className="h3 mt-16">{ind.name}</h2>
              <p className="muted mt-8">{ind.intro}</p>
              <span className="link mt-16" style={{ display: "inline-block" }}>Learn more →</span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand s={s} />
    </>
  );
}
