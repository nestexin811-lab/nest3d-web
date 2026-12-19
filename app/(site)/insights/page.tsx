import type { Metadata } from "next";
import Link from "next/link";
import InsightsList from "@/components/InsightsList";
import Subscribe from "@/components/Subscribe";
import { Media, SectionHead } from "@/components/ui";
import { getPosts } from "@/lib/content";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Insights: guides for buyers of 3D visualization",
  description: "Prices, checklists and lessons on 3D rendering, walkthroughs and VR sales tools, written for developers, architects and designers.",
  alternates: { canonical: "/insights" },
};

export default async function InsightsPage() {
  const posts = await getPosts();
  const featured = posts.find((p) => p.featured) || posts[0];
  const rest = posts.filter((p) => p.slug !== featured.slug);
  return (
    <>
      <section className="page-hero dark"><div className="wrap"><SectionHead as="h1" eyebrow="Insights" title="Guides for buyers of 3D visualization" text="Prices, checklists and lessons from [000]+ projects, written for developers, architects and designers." /></div></section>
      <section className="section" style={{ paddingTop: 64 }}>
        <div className="wrap">
          <Link href={`/insights/${featured.slug}`} className="card split" style={{ marginBottom: 80 }}>
            <Media img={featured.image} label="Featured article image" ratio="r169" priority />
            <div>
              <span className="eyebrow">{featured.category} · Featured</span>
              <h2 className="h2">{featured.title}</h2>
              <p className="muted mt-16">{featured.excerpt}</p>
              <span className="link mt-24" style={{ display: "inline-block" }}>Read the guide →</span>
            </div>
          </Link>
          <InsightsList posts={rest} />
        </div>
      </section>
      <section className="section-sm sand">
        <div className="wrap split">
          <div><h2 className="h3">Get the 3D price guide</h2><p className="muted mt-8">A free PDF with price ranges and a briefing checklist. One email a month after that, no spam.</p></div>
          <Subscribe />
        </div>
      </section>
    </>
  );
}
