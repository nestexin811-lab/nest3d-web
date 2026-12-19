import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero dark" style={{ minHeight: "60vh" }}>
      <div className="wrap">
        <span className="eyebrow">404</span>
        <h1 className="h1">This page is not built yet.</h1>
        <p className="lead muted mt-24">The page you are looking for has moved or does not exist.</p>
        <div className="btn-row mt-32"><Link href="/" className="btn btn-primary">Go to homepage</Link><Link href="/work" className="btn btn-secondary">See our work</Link></div>
      </div>
    </section>
  );
}
