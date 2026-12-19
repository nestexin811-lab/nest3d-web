import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, SectionHead } from "@/components/ui";
import { getMarkets, getSettings } from "@/lib/content";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Outsource 3D rendering to India: USA, UK, UAE, Australia, Canada",
  description: "Nest3D works with architects and developers worldwide: prices in your currency, calls in your time zone and drafts by your next morning.",
  alternates: { canonical: "/markets" },
};

export default async function MarketsPage() {
  const [markets, s] = await Promise.all([getMarkets(), getSettings()]);
  return (
    <>
      <section className="page-hero dark"><div className="wrap"><SectionHead as="h1" eyebrow="Markets" title="One studio in India. Clients around the world." text="Prices in your currency, calls in your time zone and drafts in your inbox by morning." /></div></section>
      <section className="section">
        <div className="wrap grid g3">
          {markets.map((m) => (
            <Link key={m.slug} href={`/markets/${m.slug}`} className="card tile-light">
              <span className="eyebrow">{m.currency}</span>
              <h2 className="h3">{m.country}</h2>
              <p className="muted small mt-8">{m.intro}</p>
              <span className="link mt-16" style={{ display: "inline-block" }}>See {m.country} page →</span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand s={s} />
    </>
  );
}
