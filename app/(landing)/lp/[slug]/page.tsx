import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BeforeAfter from "@/components/BeforeAfter";
import LeadForm from "@/components/LeadForm";
import { FaqJsonLd, Faqs, Logos, Quote, SectionHead, WhatsAppFloat } from "@/components/ui";
import { getLandingPages, getSettings } from "@/lib/content";
import { waLink } from "@/lib/site";

export const revalidate = 60;

export async function generateStaticParams() {
  return (await getLandingPages()).map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const lp = (await getLandingPages()).find((l) => l.slug === slug);
  if (!lp) return {};
  // Campaign pages are for ads, so keep them out of Google to avoid duplicate content.
  return { title: lp.title, description: lp.offer, robots: { index: false, follow: true }, alternates: { canonical: `/lp/${lp.slug}` } };
}

export default async function LandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [list, s] = await Promise.all([getLandingPages(), getSettings()]);
  const lp = list.find((l) => l.slug === slug);
  if (!lp) notFound();
  return (
    <main id="main">
      <header className="header" style={{ position: "relative" }}>
        <div className="wrap header-in">
          <Link href="/" className="logo">NEST<span>3D</span></Link>
          <a href={waLink(s.whatsapp)} target="_blank" rel="noopener" className="small" style={{ textDecoration: "none" }}>WhatsApp {s.whatsappDisplay}</a>
        </div>
      </header>
      <section className="lp-hero">
        <div className="wrap">
          <div>
            <span className="eyebrow">{lp.eyebrow}</span>
            <h1 className="h1">{lp.title}</h1>
            <p className="lead mt-24" style={{ color: "#d6d6d6" }}>{lp.offer}</p>
            <p className="small muted mt-16">{lp.subline}</p>
            <ul className="ticks">{lp.ticks.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div className="form-card"><LeadForm campaign={lp.campaign} /></div>
        </div>
      </section>
      <Logos logos={s.clientLogos} title="Trusted by developers" />
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <SectionHead eyebrow="Why it works" title="Visuals that move buyers to book" />
          <div className="grid g3 mt-48">{lp.reasons.map((r) => <div key={r.title} className="step"><h3 className="h4">{r.title}</h3><p className="muted small mt-8">{r.text}</p></div>)}</div>
        </div>
      </section>
      <section className="section sand">
        <div className="wrap">
          <SectionHead eyebrow="Before and after" title="From your drawings to a sales-ready image" />
          <div className="mt-48"><BeforeAfter before={null} after={null} /></div>
        </div>
      </section>
      <Quote t={lp.quote} className="" />
      <div className="sand"><Faqs items={lp.faqs} title="Before you ask" /></div>
      <FaqJsonLd items={lp.faqs} />
      <section className="cta-band copper-bg">
        <div className="wrap">
          <h2 className="h2" style={{ maxWidth: 640 }}>{lp.closingTitle}</h2>
          <div className="btn-row"><a href="#main" className="btn btn-ink">Get my quote</a><a href={waLink(s.whatsapp)} target="_blank" rel="noopener" className="btn btn-secondary">WhatsApp us</a></div>
        </div>
      </section>
      <footer className="footer" style={{ padding: "24px 0" }}>
        <div className="wrap small" style={{ color: "var(--muted-dark)" }}>© {new Date().getFullYear()} Nest 3D · Gandhinagar and Mehsana, Gujarat, India · <Link href="/privacy">Privacy policy</Link></div>
      </footer>
      <WhatsAppFloat number={s.whatsapp} />
    </main>
  );
}
