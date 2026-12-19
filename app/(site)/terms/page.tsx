import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <section className="section"><div className="wrap prose">
      <span className="eyebrow">Legal</span>
      <h1 className="h2" style={{ marginBottom: 32 }}>Terms of service</h1>
      <p>[Draft for review by a lawyer before launch: quotes, payment terms, revision rounds, delivery, usage rights of images and films, and governing law (Gujarat, India).]</p>
    </div></section>
  );
}
