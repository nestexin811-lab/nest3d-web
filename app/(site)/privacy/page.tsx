import type { Metadata } from "next";
import { getSettings } from "@/lib/content";

export const metadata: Metadata = { title: "Privacy policy", alternates: { canonical: "/privacy" } };

export default async function Privacy() {
  const s = await getSettings();
  return (
    <section className="section"><div className="wrap prose">
      <span className="eyebrow">Legal</span>
      <h1 className="h2" style={{ marginBottom: 32 }}>Privacy policy</h1>
      <p>[Draft for review by a lawyer before launch.]</p>
      <p>Nest 3D (&quot;we&quot;) collects the details you send through our forms (name, company, email, phone and project details) only to reply to your enquiry, prepare quotes and deliver projects.</p>
      <p>We do not sell your data. Drawings and files you share are kept confidential and are covered by an NDA on request.</p>
      <p>We use privacy-friendly analytics to understand which pages are useful. [Name the analytics tool.]</p>
      <p>To see, correct or delete your data, email <a href={`mailto:${s.email}`}>{s.email}</a>.</p>
    </div></section>
  );
}
