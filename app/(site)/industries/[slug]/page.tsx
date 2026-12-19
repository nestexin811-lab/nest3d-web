import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand, FaqJsonLd, Faqs, Media, ProjectCard, SectionHead } from "@/components/ui";
import { getIndustries, getProjects, getSettings } from "@/lib/content";

export const revalidate = 60;

export async function generateStaticParams() {
  return (await getIndustries()).map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const x = (await getIndustries()).find((i) => i.slug === slug);
  if (!x) return {};
  return { title: `3D visualization for ${x.name.toLowerCase()}`, description: x.intro, alternates: { canonical: `/industries/${x.slug}` } };
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [list, projects, s] = await Promise.all([getIndustries(), getProjects(), getSettings()]);
  const ind = list.find((i) => i.slug === slug);
  if (!ind) notFound();
  return (
    <>
      <section className="page-hero dark">
        <div className="wrap split">
          <div>
            <span className="eyebrow">{ind.eyebrow}</span>
            <h1 className="h1">{ind.title}</h1>
            <p className="lead muted mt-24">{ind.intro}</p>
            <div className="btn-row mt-32">
              <Link href={`/get-a-quote?industry=${ind.slug}`} className="btn btn-primary">Get a quote</Link>
              <Link href="/work" className="btn btn-secondary">See projects</Link>
            </div>
          </div>
          <Media label={`Hero: ${ind.heroLabel}`} ratio="r43" priority />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow={`Why ${ind.name.toLowerCase()} choose Nest3D`} title="Built around your deadlines" />
          <div className="grid g4 mt-48">
            {ind.reasons.map((r) => <div key={r.title} className="step"><h3 className="h4">{r.title}</h3><p className="muted small mt-8">{r.text}</p></div>)}
          </div>
        </div>
      </section>
      <section className="section sand">
        <div className="wrap">
          <SectionHead eyebrow="Packages" title="Kits for every stage" />
          <div className="grid g3 mt-48">
            {ind.packages.map((p) => (
              <div key={p.name} className="tile-light" style={{ display: "flex", flexDirection: "column" }}>
                <h3 className="h3">{p.name}</h3>
                <p className="muted mt-8" style={{ flex: 1 }}>{p.text}</p>
                <p className="price" style={{ fontSize: 24 }}>{p.price}</p>
                <Link href={`/get-a-quote?industry=${ind.slug}&package=${encodeURIComponent(p.name)}`} className="btn btn-secondary mt-16">Get this kit</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="head-row"><SectionHead eyebrow="Projects" title="Recent work" /><Link href="/work" className="link">All projects →</Link></div>
          <div className="grid g3">{projects.slice(0, 3).map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
        </div>
      </section>
      <div className="sand"><Faqs items={ind.faqs} title={`${ind.name}: questions`} /></div>
      <FaqJsonLd items={ind.faqs} />
      <CtaBand s={s} title={ind.ctaTitle} text={ind.ctaText} />
    </>
  );
}
