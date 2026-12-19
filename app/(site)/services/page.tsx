import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, JsonLd, Media, SectionHead } from "@/components/ui";
import { getServices, getSettings } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "3D rendering services: still images, walkthroughs, VR and 360° tours",
  description: "Photoreal exterior and interior 3D renders, walkthrough animations, Interactive VR sales tools built in Unreal Engine, and 360° virtual tours, made in-house by Nest3D.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const [services, s] = await Promise.all([getServices(), getSettings()]);
  return (
    <>
      <section className="page-hero dark">
        <div className="wrap"><SectionHead as="h1" eyebrow="Services" title="Four ways to show a building before it exists" text="Every service is made in our own studio, by the same team, so your renders, films and VR all match." /></div>
      </section>
      {services.map((sv, i) => (
        <section key={sv.slug} id={sv.slug} className="section" style={{ paddingBottom: i === services.length - 1 ? 120 : 40, scrollMarginTop: 80 }}>
          <div className={`wrap split${i % 2 ? " rev" : ""}`}>
            {i % 2 === 0 && <Media img={sv.image} label={`${sv.title} example`} ratio="r43" />}
            <div>
              <span className="num">{sv.number}</span>
              <h2 className="h2 mt-8">{sv.title}</h2>
              <p className="muted mt-16">{sv.description}</p>
              <ul className="dots">{sv.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
              <p className="small muted">{sv.turnaround}</p>
              <Link href={sv.ctaHref} className="btn btn-primary mt-24">{sv.ctaLabel}</Link>
            </div>
            {i % 2 === 1 && <Media img={sv.image} label={`${sv.title} example`} ratio="r43" />}
          </div>
        </section>
      ))}
      <CtaBand s={s} />
      <JsonLd data={{ "@context": "https://schema.org", "@graph": services.map((sv) => ({ "@type": "Service", name: sv.title, description: sv.description, provider: { "@id": `${SITE_URL}/#org` }, areaServed: ["IN", "US", "GB", "AE", "AU", "CA"], url: `${SITE_URL}/services#${sv.slug}` })) }} />
    </>
  );
}
