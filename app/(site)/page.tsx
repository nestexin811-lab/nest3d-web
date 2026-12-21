import Link from "next/link";
import SalesToolDemo from "@/components/SalesToolDemo";
import Embed360 from "@/components/Embed360";
import VideoEmbed from "@/components/VideoEmbed";
import { CtaBand, Logos, Media, ProjectCard, Quote, SectionHead } from "@/components/ui";
import { getIndustries, getPosts, getProjects, getServices, getSettings, getTestimonial } from "@/lib/content";

export const revalidate = 60;

export default async function Home() {
  const [s, services, projects, industries, posts, t] = await Promise.all([getSettings(), getServices(), getProjects(), getIndustries(), getPosts(), getTestimonial()]);
  const featured = (projects.filter((p) => p.featured).length ? projects.filter((p) => p.featured) : projects).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-media" aria-hidden="true">
          {s.showreelUrl ? (
            <video src={s.showreelUrl} autoPlay muted loop playsInline preload="none" />
          ) : (
            <div className="hero-ph"><span className="hero-ph-label">[Hero: showreel video or signature render]</span></div>
          )}
        </div>
        <div className="wrap hero-in reveal">
          <span className="eyebrow">Architectural visualization studio · India to the world</span>
          <h1 className="h1" style={{ maxWidth: 900 }}>We help your buildings sell before they are built.</h1>
          <p className="lead mt-24" style={{ maxWidth: 640, color: "#d6d6d6" }}>
            Photoreal 3D renders, walkthrough films and Interactive VR sales tools for developers, architects and interior designers in India, the USA, UK, UAE and Australia.
          </p>
          <div className="btn-row mt-32">
            <Link href="/get-a-quote" className="btn btn-primary">Get a quote</Link>
            <Link href="/work" className="btn btn-secondary">View our work</Link>
          </div>
          <dl className="stats">
            {s.stats.map((x) => (
              <div className="stat" key={x.label}><dt className="sr-only">{x.label}</dt><dd style={{ margin: 0 }}><b>{x.value}</b><span>{x.label}</span></dd></div>
            ))}
          </dl>
        </div>
      </section>

      <Logos logos={s.clientLogos} title="Trusted by developers, architects and designers" />

      {/* Services */}
      <section className="section" style={{ paddingTop: 80 }}>
        <div className="wrap">
          <SectionHead eyebrow="What we do" title="Four ways to sell a space before it is built" text="Still images, walkthrough animations, an Interactive VR sales tool and 360° tours, all from one studio and one 3D model." />
          <div className="grid g2 mt-48">
            {services.map((sv) => (
              <Link key={sv.slug} href={sv.slug === "interactive-vr-sales-tool" ? "/interactive-vr" : `/services#${sv.slug}`} className="card card-box">
                <Media img={sv.image} label={sv.imageLabel} ratio="r169" />
                <div className="card-body">
                  <span className="num">{sv.number}</span>
                  <h3 className="h3 mt-8">{sv.title}</h3>
                  <p className="muted mt-8">{sv.short}</p>
                  <span className="link mt-16" style={{ display: "inline-block" }}>Learn more →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Selected work */}
      <section className="section dark">
        <div className="wrap">
          <div className="head-row">
            <SectionHead eyebrow="Selected work" title="Projects that sold out" />
            <Link href="/work" className="btn btn-secondary">See all projects</Link>
          </div>
          <div className="grid g3">
            {featured.map((p) => <ProjectCard key={p.slug} p={p} dark />)}
          </div>
        </div>
      </section>

      {/* See it live */}
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="See it live" title="Try our work right here" text="No download, no app. A real 360° tour and our Unreal Interactive demo, inside the page." />
          <div className="grid g2 mt-48">
            <div>
              <Embed360 src={s.demo360Url} title="360° virtual tour: Bungalows demo" />
              <h3 className="h4 mt-24">360° virtual tour: Bungalows demo</h3>
              <p className="muted mt-8">Our own 360° tour, running in the browser and free for every visitor. Click to load, look around every room, go full screen or use a VR headset.</p>
            </div>
            <div>
              <VideoEmbed title="Interactive demo video (90 seconds)" label="Interactive · Unreal Engine" />
              <h3 className="h4 mt-24">Interactive VR sales tool: [Project name]</h3>
              <p className="muted mt-8">Our full Unreal Engine tool. Watch the 90-second demo, or start a 3-minute live session after entering your email.</p>
              <div className="btn-row mt-24">
                <Link href="/interactive-vr#live-demo" className="btn btn-primary">Start live demo (3 min)</Link>
                <Link href={s.bookCallUrl} className="btn btn-secondary">Book a guided demo</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive VR */}
      <section className="section dark">
        <div className="wrap">
          <div className="vr-demo-head">
            <div>
              <span className="eyebrow">Interactive VR sales tool</span>
              <h2 className="h2">Let buyers walk through the flat before the first brick is laid.</h2>
            </div>
            <div>
              <ul className="dash" style={{ marginTop: 0 }}>
                <li>Walk every room at true scale on a VR headset, tablet or phone</li>
                <li>Switch flooring, colours and furniture while the buyer watches</li>
                <li>Show the real view from each floor and each balcony</li>
              </ul>
            </div>
          </div>
          <SalesToolDemo />
          <div className="btn-row mt-32" style={{ alignItems: "center" }}>
            <Link href="/interactive-vr" className="btn btn-primary">See the VR sales tool</Link>
            <Link href={s.bookCallUrl} className="btn btn-secondary">Book a live demo</Link>
            <p className="small muted">Liked the preview? The real tool runs in Unreal Engine, at full quality. Book a live demo and walk through your own project.</p>
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="How we work" title="From drawings to final files in four steps" />
          <ol className="grid g4 mt-48 steps" style={{ padding: 0, listStyle: "none" }}>
            {[
              ["Share your brief", "Send CAD, SketchUp, Revit or even hand sketches, plus reference images."],
              ["First draft", "We return a first draft in [X] working days for your comments."],
              ["Two rounds of changes", "Camera angles, materials and lighting refined with you."],
              ["Final delivery", "High-resolution files, films and tours, ready for print and web."],
            ].map(([h, p], i) => (
              <li key={h} className="step"><span className="num">0{i + 1}</span><h3 className="h4">{h}</h3><p className="muted mt-8 small">{p}</p></li>
            ))}
          </ol>
        </div>
      </section>

      {/* Who we work with */}
      <section className="section graphite">
        <div className="wrap">
          <SectionHead eyebrow="Who we work with" title="Built for the people who sell space" />
          <div className="grid g4 mt-48">
            {industries.map((ind) => (
              <Link key={ind.slug} href={`/industries/${ind.slug}`} className="card tile">
                <h3 className="h4">{ind.name}</h3>
                <p className="muted small mt-8">{ind.short}</p>
              </Link>
            ))}
          </div>
          <div className="split mt-48" style={{ paddingTop: 48, borderTop: "1px solid var(--slate)" }}>
            <h2 className="h3">Brief us in your evening. Review in your morning.</h2>
            <p className="muted">Our studios in Gandhinagar and Mehsana work while you sleep. Clients in the USA, UK, UAE and Australia get prices in their own currency and calls in their own time zone. <Link href="/markets" className="link">See markets →</Link></p>
          </div>
        </div>
      </section>

      <Quote t={t} />

      {/* Insights */}
      <section className="section">
        <div className="wrap">
          <div className="head-row">
            <SectionHead eyebrow="Insights" title="Guides for buyers of 3D visualization" />
            <Link href="/insights" className="link">All articles →</Link>
          </div>
          <div className="grid g3">
            {posts.slice(0, 3).map((p) => (
              <Link key={p.slug} href={`/insights/${p.slug}`} className="card">
                <Media img={p.image} label="Article image" ratio="r169" sizes="(max-width: 640px) 100vw, 33vw" />
                <span className="eyebrow mt-16">{p.category}</span>
                <h3 className="h4">{p.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand s={s} />
    </>
  );
}
