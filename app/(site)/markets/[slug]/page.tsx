import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand, FaqJsonLd, Faqs, Logos, ProjectCard, SectionHead } from "@/components/ui";
import { getMarkets, getProjects, getSettings } from "@/lib/content";

export const revalidate = 60;

export async function generateStaticParams() {
  return (await getMarkets()).map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const m = (await getMarkets()).find((x) => x.slug === slug);
  if (!m) return {};
  return { title: m.title, description: m.intro, alternates: { canonical: `/markets/${m.slug}` } };
}

export default async function MarketPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [markets, projects, s] = await Promise.all([getMarkets(), getProjects(), getSettings()]);
  const m = markets.find((x) => x.slug === slug);
  if (!m) notFound();
  const local = projects.filter((p) => p.country.toLowerCase().includes(m.slug === "usa" ? "usa" : m.country.toLowerCase().split(" ")[0]));
  const list = (local.length ? local : projects).slice(0, 3);
  return (
    <>
      <section className="page-hero dark">
        <div className="wrap">
          <SectionHead as="h1" eyebrow={m.country} title={m.title} text={m.intro} />
          <div className="btn-row mt-32">
            <Link href={`/get-a-quote?country=${m.slug}`} className="btn btn-primary">Get a quote in {m.currency}</Link>
            <Link href={s.bookCallUrl} className="btn btn-secondary">Book a call ({m.country === "United States" ? "US" : m.country} time)</Link>
          </div>
        </div>
      </section>
      <Logos logos={s.clientLogos} title={`Trusted by firms in ${m.country === "United States" ? "the US" : m.country}`} />
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <SectionHead eyebrow={`Why ${m.country} firms outsource to Nest3D`} title="Your offshore render team, without the risk" />
          <div className="grid g3 mt-48">
            {[
              ["Overlapping hours", m.hours],
              [`Prices in ${m.currency}`, `Clear per-image and per-project prices in ${m.currency}. Pay by card or wire.`],
              ["Your software, your files", "We work from Revit, SketchUp, 3ds Max, AutoCAD, Rhino and PDF."],
              ["NDA and secure transfer", "Signed NDA before any drawings, and files shared through secure links."],
              ["Revision rounds included", "Two rounds of changes on every image, with clear markup."],
              ["One studio, no freelancers", "Every project is made by our in-house team in India."],
            ].map(([h, t]) => <div key={h} className="tile-light"><h3 className="h4">{h}</h3><p className="muted small mt-8">{t}</p></div>)}
          </div>
        </div>
      </section>
      <section className="section sand">
        <div className="wrap">
          <SectionHead eyebrow="Pricing" title={`Starting prices in ${m.currency}`} text="Final price depends on detail and quantity. Volume and monthly plans available." />
          <div className="grid g3 mt-48">
            {m.prices.map((p) => (
              <div key={p.name} className="tile-light">
                <span className="eyebrow">{p.name}</span>
                <p className="price">{p.price}</p>
                <p className="muted small">{p.text}</p>
                <Link href={`/get-a-quote?country=${m.slug}`} className="btn btn-secondary mt-24">Get an exact quote</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow={`${m.country} projects`} title={`Work for clients in ${m.country === "United States" ? "the United States" : m.country}`} />
          <div className="grid g3 mt-48">{list.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
        </div>
      </section>
      <section className="section dark">
        <div className="wrap split">
          <div>
            <span className="eyebrow">How the time difference helps you</span>
            <h2 className="h2">Brief at the end of your day. Drafts by morning.</h2>
            <p className="muted mt-24">Send drawings at the end of your day. Our studio works through your night, so you review first drafts when you start the next morning.</p>
          </div>
          <ol className="tl">{m.timeline.map((t) => <li key={t.label}><span>{t.label}</span><b>{t.time}</b></li>)}</ol>
        </div>
      </section>
      <Faqs items={m.faqs} title={`Questions from ${m.country} clients`} />
      <FaqJsonLd items={m.faqs} />
      <CtaBand s={s} title={`Get a quote in ${m.currency}`} text="Send your drawings today and get drafts tomorrow morning, your time." href={`/get-a-quote?country=${m.slug}`} />
    </>
  );
}
