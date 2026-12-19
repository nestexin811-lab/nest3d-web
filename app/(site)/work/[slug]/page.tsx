import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BeforeAfter from "@/components/BeforeAfter";
import VideoEmbed from "@/components/VideoEmbed";
import { CtaBand, JsonLd, Media, Quote, SectionHead } from "@/components/ui";
import { getProject, getProjects, getSettings } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export const revalidate = 60;

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await getProject((await params).slug);
  if (!p) return {};
  return {
    title: `${p.title}: ${p.category} ${p.sector}, ${p.city}`,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: p.heroImage?.url ? { images: [p.heroImage.url] } : undefined,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [p, all, s] = await Promise.all([getProject(slug), getProjects(), getSettings()]);
  if (!p) notFound();
  const i = all.findIndex((x) => x.slug === slug);
  const prev = all[(i - 1 + all.length) % all.length];
  const next = all[(i + 1) % all.length];

  return (
    <>
      <section className="page-hero dark" style={{ paddingBottom: 64 }}>
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="small muted"><Link href="/work">Work</Link> / {p.sector}</nav>
          <h1 className="h1 mt-16">{p.title}</h1>
          <p className="lead muted mt-24 measure">{p.summary}</p>
          <dl className="grid g4 mt-48" style={{ borderTop: "1px solid var(--slate)", paddingTop: 24 }}>
            {[["Client", p.client], ["Location", `${p.city}, ${p.country}`], ["Services", p.servicesDelivered], ["Delivered in", p.deliveredIn]].map(([k, v]) => (
              <div key={k}><dt className="eyebrow" style={{ marginBottom: 6 }}>{k}</dt><dd style={{ margin: 0 }}>{v}</dd></div>
            ))}
          </dl>
        </div>
      </section>
      <div className="dark"><div className="wrap" style={{ paddingBottom: 80 }}><Media img={p.heroImage} label="Hero render of the project (full width)" ratio="r169" sizes="100vw" priority /></div></div>

      <section className="section">
        <div className="wrap grid g3">
          {[["The brief", p.brief], ["The challenge", p.challenge], ["Our approach", p.approach]].map(([h, t]) => (
            <div key={h}><h2 className="h3">{h}</h2><p className="muted mt-16">{t}</p></div>
          ))}
        </div>
      </section>

      <section className="section sand">
        <div className="wrap">
          <SectionHead eyebrow="Before and after" title="From drawing to finished render" text="Drag the handle to compare the client's CAD drawing with the final image." />
          <div className="mt-48"><BeforeAfter before={p.beforeImage} after={p.afterImage} /></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Gallery" title="Every angle the sales team needed" />
          <div className="grid g3 mt-48">
            {p.gallery.map((g, n) => <Media key={n} img={g} label={`Gallery image ${n + 1}`} ratio="r43" sizes="(max-width: 640px) 100vw, 33vw" />)}
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <SectionHead eyebrow="Walkthrough film" title="[90]-second walkthrough" text="Plays inside the page, streamed in the right size for each device." />
          <div className="mt-48"><VideoEmbed url={p.videoUrl} title={`${p.title} walkthrough`} label="Walkthrough" /></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Results" title="What the visuals delivered" />
          <div className="grid g3 mt-48">
            {p.results.map((r) => (
              <div key={r.label} className="step"><b style={{ font: "600 48px/1 var(--head)" }}>{r.value}</b><p className="muted mt-8">{r.label}</p></div>
            ))}
          </div>
        </div>
      </section>

      {p.quote && <Quote t={p.quote} />}

      <nav className="section-sm" aria-label="More projects">
        <div className="wrap" style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
          <Link className="link" href={`/work/${prev.slug}`}>← Previous project</Link>
          <Link className="link" href={`/work/${next.slug}`}>Next project: {next.title} →</Link>
        </div>
      </nav>

      <CtaBand s={s} title="Get a quote for a project like this" text="Send your drawings and we will reply with a price, a timeline and matching samples." />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CreativeWork", name: p.title, description: p.summary, url: `${SITE_URL}/work/${p.slug}`, creator: { "@id": `${SITE_URL}/#org` }, locationCreated: `${p.city}, ${p.country}`, image: p.heroImage?.url }} />
    </>
  );
}
