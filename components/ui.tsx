import Image from "next/image";
import Link from "next/link";
import type { Faq, Img, Project, Settings, Testimonial } from "@/lib/types";
import { waLink } from "@/lib/site";

export function Media({ img, label, ratio = "", sizes = "(max-width: 760px) 100vw, 50vw", priority = false }: { img?: Img; label: string; ratio?: string; sizes?: string; priority?: boolean }) {
  return (
    <div className={`media ${ratio}`}>
      {img?.url ? (
        <Image src={img.url} alt={img.alt || label} fill sizes={sizes} priority={priority} style={{ objectFit: "cover" }} />
      ) : (
        <span className="ph-label" aria-hidden="true">{label}</span>
      )}
    </div>
  );
}

export function SectionHead({ eyebrow, title, text, as = "h2" }: { eyebrow: string; title: string; text?: string; as?: "h1" | "h2" }) {
  const H = as;
  return (
    <div className="measure">
      <span className="eyebrow">{eyebrow}</span>
      <H className={as === "h1" ? "h1" : "h2"}>{title}</H>
      {text && <p className="lead muted mt-24">{text}</p>}
    </div>
  );
}

export function ProjectCard({ p, dark = false }: { p: Project; dark?: boolean }) {
  return (
    <Link href={`/work/${p.slug}`} className="card">
      <Media img={p.heroImage} label={`${p.title} render`} ratio="r43" sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw" />
      <h3 className="h4 mt-16">{p.title}</h3>
      <p className="meta" style={dark ? { color: "var(--muted-dark)" } : undefined}>
        {p.category} · {p.sector} · {p.city}, {p.country}
      </p>
    </Link>
  );
}

export function Faqs({ items, title = "Questions", eyebrow = "FAQ" }: { items: Faq[]; title?: string; eyebrow?: string }) {
  return (
    <section className="section">
      <div className="wrap split" style={{ alignItems: "start" }}>
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="h2">{title}</h2>
        </div>
        <div className="faq">
          {items.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqJsonLd({ items }: { items: Faq[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }}
    />
  );
}

export function CtaBand({ s, title = "Have a project in mind?", text, primary = "Get a quote", href = "/get-a-quote" }: { s: Settings; title?: string; text?: string; primary?: string; href?: string }) {
  return (
    <section className="cta-band copper-bg">
      <div className="wrap">
        <div className="measure">
          <h2 className="h2">{title}</h2>
          <p className="mt-16">{text ?? `Send your drawings or a short brief. We reply with a quote and timeline within ${s.replyWithin} hours.`}</p>
        </div>
        <div className="btn-row">
          <Link href={href} className="btn btn-ink">{primary}</Link>
          <a href={waLink(s.whatsapp)} target="_blank" rel="noopener" className="btn btn-secondary">WhatsApp us</a>
        </div>
      </div>
    </section>
  );
}

export function Quote({ t, className = "sand" }: { t: Testimonial; className?: string }) {
  return (
    <section className={`section ${className}`}>
      <figure className="wrap quote" style={{ margin: "0 auto" }}>
        <blockquote>“{t.text}”</blockquote>
        <figcaption className="mt-24"><b>{t.name}</b><br /><span className="small muted">{t.role}</span></figcaption>
      </figure>
    </section>
  );
}

export function Logos({ logos, title }: { logos: Img[]; title: string }) {
  return (
    <section className="section-sm">
      <div className="wrap">
        <p className="eyebrow" style={{ textAlign: "center", color: "var(--muted)" }}>{title}</p>
        <div className="logos mt-24">
          {logos.map((l, i) => (
            <Media key={i} img={l} label="Client logo" sizes="200px" />
          ))}
        </div>
      </div>
    </section>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function WhatsAppFloat({ number }: { number: string }) {
  return (
    <a className="wa-float" href={waLink(number)} target="_blank" rel="noopener" aria-label="Chat with Nest3D on WhatsApp">
      <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.7c-2 0-4-.5-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7Zm5.9-8c-.3-.2-1.9-1-2.2-1-.3-.2-.5-.2-.7.1l-1 1.3c-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6.3-.5v-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6 0-.9.4-.3.3-1.2 1.1-1.2 2.8 0 1.6 1.2 3.2 1.3 3.4.2.2 2.3 3.6 5.7 5 2.8 1.1 3.4.9 4 .8.6 0 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5l-.7-.4Z"/></svg>
    </a>
  );
}
