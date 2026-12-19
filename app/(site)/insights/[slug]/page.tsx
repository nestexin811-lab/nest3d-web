import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand, JsonLd, Media } from "@/components/ui";
import { getPost, getPosts, getSettings } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export const revalidate = 60;

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await getPost((await params).slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.excerpt,
    alternates: { canonical: `/insights/${p.slug}` },
    openGraph: { type: "article", publishedTime: p.publishedAt, images: p.image?.url ? [p.image.url] : undefined },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [p, s] = await Promise.all([getPost(slug), getSettings()]);
  if (!p) notFound();
  const date = new Date(p.publishedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  return (
    <>
      <article>
        <header className="page-hero dark" style={{ paddingBottom: 64 }}>
          <div className="wrap measure" style={{ maxWidth: 900 }}>
            <nav aria-label="Breadcrumb" className="small muted"><Link href="/insights">Insights</Link> / {p.category}</nav>
            <h1 className="h1 mt-16" style={{ fontSize: "clamp(34px, 5vw, 56px)" }}>{p.title}</h1>
            <p className="muted mt-24">{p.excerpt}</p>
            <p className="small muted mt-16"><time dateTime={p.publishedAt}>{date}</time> · {p.readTime}</p>
          </div>
        </header>
        <div className="wrap" style={{ maxWidth: 1000 }}><Media img={p.image} label="Article image" ratio="r169" sizes="(max-width: 1000px) 100vw, 1000px" priority /></div>
        <div className="section-sm"><div className="wrap prose">{p.body.map((para, i) => <p key={i}>{para}</p>)}</div></div>
      </article>
      <CtaBand s={s} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: p.title, description: p.excerpt, datePublished: p.publishedAt, author: { "@id": `${SITE_URL}/#org` }, publisher: { "@id": `${SITE_URL}/#org` }, mainEntityOfPage: `${SITE_URL}/insights/${p.slug}`, image: p.image?.url }} />
    </>
  );
}
