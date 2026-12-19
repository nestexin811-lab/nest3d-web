import type { Metadata } from "next";
import QuoteForm from "@/components/QuoteForm";
import { SectionHead } from "@/components/ui";
import { getSettings } from "@/lib/content";
import { waLink } from "@/lib/site";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Get a quote for 3D renders, walkthroughs or VR",
  description: "Tell us about your project in four short steps. You get a price, a timeline and matching samples within 24 hours.",
  alternates: { canonical: "/get-a-quote" },
};

export default async function QuotePage() {
  const s = await getSettings();
  return (
    <>
      <section className="page-hero dark" style={{ paddingBottom: 72 }}>
        <div className="wrap"><SectionHead as="h1" eyebrow="Get a quote" title="Tell us about your project" text={`Four short steps, about two minutes. You get a price, a timeline and matching samples within ${s.replyWithin} hours.`} /></div>
      </section>
      <section className="section" style={{ paddingTop: 64 }}>
        <div className="wrap" style={{ display: "grid", gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr)", gap: 56 }}>
          <div style={{ minWidth: 0 }}><QuoteForm /></div>
          <aside style={{ display: "grid", gap: 24, alignContent: "start" }}>
            <div id="book-call" className="tile-light">
              <h2 className="h4">Prefer to talk?</h2>
              <p className="small muted mt-8">Book a 20-minute call. Times shown in your time zone.</p>
              <a href={waLink(s.whatsapp, "Hi Nest3D, I would like to book a 20-minute call.")} target="_blank" rel="noopener" className="btn btn-secondary mt-16">Book a call</a>
            </div>
            <div className="tile-light">
              <h2 className="h4">Other ways to reach us</h2>
              <ul className="small" style={{ listStyle: "none", padding: 0, margin: "12px 0 0", display: "grid", gap: 10 }}>
                <li>WhatsApp: <a href={waLink(s.whatsapp)} target="_blank" rel="noopener">{s.whatsappDisplay}</a></li>
                <li>Email: <a href={`mailto:${s.email}`}>{s.email}</a></li>
                {s.offices.map((o) => <li key={o.name}><b>{o.name}:</b> {o.address}</li>)}
              </ul>
            </div>
            <div className="tile-light">
              <h2 className="h4">What happens next</h2>
              <ol className="small muted" style={{ paddingLeft: 18, margin: "12px 0 0", display: "grid", gap: 8 }}>
                <li>We review your brief within [4] working hours.</li>
                <li>You get a quote, timeline and samples.</li>
                <li>We sign an NDA if needed and start.</li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
      <style>{`@media (max-width: 900px) { .section > .wrap[style*="grid-template-columns"] { grid-template-columns: 1fr !important; } }`}</style>
    </>
  );
}
