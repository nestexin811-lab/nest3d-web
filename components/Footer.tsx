import Link from "next/link";
import type { Settings } from "@/lib/types";
import { waLink } from "@/lib/site";

export default function Footer({ s }: { s: Settings }) {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link href="/" className="logo">NEST<span style={{ color: "var(--copper)" }}>3D</span></Link>
            <p className="small muted mt-16" style={{ color: "var(--muted-dark)" }}>
              Architectural visualization studio.<br />Studios in Gandhinagar and Mehsana, Gujarat, India.
            </p>
          </div>
          <nav aria-label="Work">
            <h2>Work</h2>
            <ul>
              <li><Link href="/work">Portfolio</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/interactive-vr">Interactive VR sales tool</Link></li>
              <li><Link href="/industries">Industries</Link></li>
              <li><Link href="/markets">Markets</Link></li>
            </ul>
          </nav>
          <nav aria-label="Company">
            <h2>Company</h2>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/insights">Insights</Link></li>
              <li><Link href="/about#careers">Careers</Link></li>
              <li><Link href="/get-a-quote">Get a quote</Link></li>
            </ul>
          </nav>
          <div>
            <h2>Contact</h2>
            <address style={{ fontStyle: "normal" }}>
              <ul>
                <li><a href={`mailto:${s.email}`}>{s.email}</a></li>
                <li><a href={waLink(s.whatsapp)} target="_blank" rel="noopener">WhatsApp {s.whatsappDisplay}</a></li>
                {s.offices.map((o) => (
                  <li key={o.name} style={{ color: "var(--muted-dark)" }}>{o.address}</li>
                ))}
                <li><Link href={s.bookCallUrl} style={{ color: "var(--copper)" }}>Book a 20-minute call</Link></li>
              </ul>
            </address>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {year} Nest 3D. All rights reserved.</span>
          <span>
            <Link href="/privacy">Privacy policy</Link> · <Link href="/terms">Terms</Link> ·{" "}
            <Link href="/markets/usa">USA</Link> · <Link href="/markets/uk">UK</Link> · <Link href="/markets/uae">UAE</Link> ·{" "}
            <Link href="/markets/australia">Australia</Link> · <Link href="/markets/canada">Canada</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
